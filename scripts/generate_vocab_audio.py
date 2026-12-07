#!/usr/bin/env python3
"""
Generate compact Studio Neural MP3 pronunciations (en-US-AndrewNeural, rate="-5%")
for all unique vocabulary words across data-6.js .. data-9.js, store them under
assets/audio/<slug>.mp3, and update each vocab entry's `audio` field.

Features:
- Deterministic collision-safe ASCII filenames under assets/audio/<slug>.mp3.
- Resumable: skips any existing MP3 file larger than 512 bytes.
- Async concurrency + retries with exponential backoff.
"""

import asyncio
import hashlib
import json
import os
import re
import sys
import unicodedata
from pathlib import Path

import edge_tts

ROOT_DIR = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT_DIR / "assets" / "audio"
VOICE = "en-US-AndrewNeural"
RATE = "-5%"
MIN_VALID_BYTES = 512
MAX_CONCURRENCY = 12
MAX_RETRIES = 4

DATA_FILES = [
    ("6", ROOT_DIR / "data-6.js"),
    ("7", ROOT_DIR / "data-7.js"),
    ("8", ROOT_DIR / "data-8.js"),
    ("9", ROOT_DIR / "data-9.js"),
]


def parse_data_file(path: Path, grade: str):
    text = path.read_text(encoding="utf8")
    pat = re.compile(rf'(window\.APP_DATA\.grades\["{grade}"\]\s*=\s*)(\{{.*\}})(\s*;?\s*)$', re.S)
    m = pat.search(text)
    if not m:
        raise RuntimeError(f"Could not parse JSON object in {path}")
    prefix = m.group(1)
    idx = text.index(prefix)
    header = text[:idx]
    return header, prefix, json.loads(m.group(2))


def write_data_file(path: Path, header: str, prefix: str, data: dict):
    new_text = header + prefix + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    path.write_text(new_text, encoding="utf8")


def normalize_word(word: str) -> str:
    return re.sub(r"\s+", " ", str(word or "").strip().lower())


def slugify_word(word: str, used_slugs: dict) -> str:
    norm = normalize_word(word)
    ascii_text = unicodedata.normalize("NFKD", norm).encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-")
    if not slug:
        slug = "word-" + hashlib.sha1(norm.encode("utf8")).hexdigest()[:8]
    if len(slug) > 72:
        slug = slug[:64].rstrip("-") + "-" + hashlib.sha1(norm.encode("utf8")).hexdigest()[:6]

    existing = used_slugs.get(slug)
    if existing is None or existing == norm:
        used_slugs[slug] = norm
        return slug

    disambig = f"{slug}-{hashlib.sha1(norm.encode('utf8')).hexdigest()[:4]}"
    used_slugs[disambig] = norm
    return disambig


def clean_tts_text(word: str) -> str:
    txt = str(word or "").strip()
    txt = re.sub(r"\s*\([^)]*\)", "", txt).strip()
    txt = txt.replace("...", " ").replace("/", ", ")
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt or str(word or "").strip()


async def synth_one(sem: asyncio.Semaphore, word: str, out_path: Path):
    if out_path.exists() and out_path.stat().st_size > MIN_VALID_BYTES:
        return "skipped", out_path.stat().st_size

    tts_text = clean_tts_text(word)
    tmp_path = out_path.with_suffix(".mp3.tmp")

    async with sem:
        last_err = None
        for attempt in range(1, MAX_RETRIES + 1):
            try:
                communicate = edge_tts.Communicate(text=tts_text, voice=VOICE, rate=RATE)
                await communicate.save(str(tmp_path))
                if tmp_path.exists() and tmp_path.stat().st_size > MIN_VALID_BYTES:
                    os.replace(tmp_path, out_path)
                    return "generated", out_path.stat().st_size
                raise RuntimeError("Empty or tiny MP3 output")
            except Exception as exc:
                last_err = exc
                if tmp_path.exists():
                    try:
                        tmp_path.unlink()
                    except OSError:
                        pass
                await asyncio.sleep(0.8 * (2 ** (attempt - 1)))

        raise RuntimeError(f"Failed TTS for {word!r}: {last_err}")


async def generate_all():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    parsed = []
    used_slugs = {}
    unique_tasks = {}  # norm_word -> (original_word, slug)
    total_entries = 0

    for grade, path in DATA_FILES:
        header, prefix, data = parse_data_file(path, grade)
        for u in data["units"]:
            for v in u["vocab"]:
                total_entries += 1
                norm = normalize_word(v["word"])
                slug = slugify_word(v["word"], used_slugs)
                if norm not in unique_tasks:
                    unique_tasks[norm] = (v["word"].strip(), slug)
                v["audio"] = f"assets/audio/{slug}.mp3"
        parsed.append((path, header, prefix, data))

    total_unique = len(unique_tasks)
    print(f"Found {total_entries} vocab entries ({total_unique} unique words). Voice={VOICE}, Rate={RATE}")

    sem = asyncio.Semaphore(MAX_CONCURRENCY)
    items = list(unique_tasks.items())
    skipped = 0
    generated = 0
    failed = []
    total_bytes = 0

    batch_size = 50
    for start in range(0, len(items), batch_size):
        batch = items[start : start + batch_size]

        async def run_item(norm_w, orig_w, slug_name):
            out_file = AUDIO_DIR / f"{slug_name}.mp3"
            return await synth_one(sem, orig_w, out_file)

        coros = [run_item(n, o, s) for n, (o, s) in batch]
        results = await asyncio.gather(*coros, return_exceptions=True)

        for (norm_w, (orig_w, slug_name)), res in zip(batch, results):
            if isinstance(res, Exception):
                failed.append((orig_w, slug_name, str(res)))
            else:
                status, sz = res
                total_bytes += sz
                if status == "skipped":
                    skipped += 1
                else:
                    generated += 1

        done = min(start + batch_size, total_unique)
        print(f"  Progress: {done}/{total_unique} (generated={generated}, skipped={skipped}, failed={len(failed)})", flush=True)

    if failed:
        print(f"ERROR: {len(failed)} words failed:", file=sys.stderr)
        for orig_w, slug_name, err in failed[:20]:
            print(f"  - {orig_w} ({slug_name}): {err}", file=sys.stderr)
        sys.exit(1)

    for path, header, prefix, data in parsed:
        write_data_file(path, header, prefix, data)
        print(f"Updated audio paths in {path.name}")

    mb = total_bytes / (1024 * 1024)
    print(f"SUCCESS: {total_unique} unique MP3 files ready ({mb:.2f} MB total). Zero failures.")


if __name__ == "__main__":
    asyncio.run(generate_all())
