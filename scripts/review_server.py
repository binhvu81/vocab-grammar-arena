#!/usr/bin/env python3
"""
Vocab & Grammar Arena v5.2 — Local 1-Click Image Review & Curation Server
Runs at http://localhost:8765/scripts/review_images.html

Endpoints:
  GET  /api/data          -> returns all grades/units/vocab + candidates + counters
  POST /api/select-image  -> downloads candidate URL, saves 360px WebP, updates data-[X].js
  POST /api/search        -> live Pixabay search (up to 6 fresh horizontal photos)
  POST /api/remove-image  -> clears image: "" in data-[X].js & removes orphan .webp
"""

import argparse
import hashlib
import io
import json
import os
import re
import threading
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from PIL import Image, ImageOps

ROOT_DIR = Path(__file__).resolve().parent.parent
IMG_DIR = ROOT_DIR / "assets" / "img"
CACHE_DIR = ROOT_DIR / "scripts" / ".cache"
CACHE_FILE = CACHE_DIR / "pixabay_cache.json"
CANDIDATES_FILE = ROOT_DIR / "scripts" / "image_candidates.json"
ENV_FILE = ROOT_DIR / ".env"

DATA_FILES = {
    "6": ROOT_DIR / "data-6.js",
    "7": ROOT_DIR / "data-7.js",
    "8": ROOT_DIR / "data-8.js",
    "9": ROOT_DIR / "data-9.js",
}

PIXABAY_API = "https://pixabay.com/api/"
TARGET_WIDTH = 360
WEBP_QUALITY = 75
FILE_LOCK = threading.Lock()


def load_api_key() -> str:
    k = os.environ.get("PIXABAY_API_KEY", "").strip()
    if k:
        return k
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf8").splitlines():
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            name, val = line.split("=", 1)
            if name.strip() == "PIXABAY_API_KEY":
                return val.strip().strip('"').strip("'")
    return ""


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
    tmp = path.with_suffix(".js.tmp")
    tmp.write_text(new_text, encoding="utf8")
    os.replace(tmp, path)


def normalize_text(s: str) -> str:
    return re.sub(r"\s+", " ", str(s or "").strip().lower())


def slug_from_vocab(vocab_obj: dict, all_grades_data: dict) -> str:
    cur_img = str(vocab_obj.get("image") or "").strip()
    if cur_img.startswith("assets/img/") and cur_img.endswith(".webp"):
        return Path(cur_img).stem

    # Collect existing slugs mapped to (word, meaning)
    used_slugs = {}
    for gdata in all_grades_data.values():
        for u in gdata.get("units", []):
            for v in u.get("vocab", []):
                img = str(v.get("image") or "").strip()
                if img.startswith("assets/img/") and img.endswith(".webp"):
                    stem = Path(img).stem
                    used_slugs[stem] = f"{normalize_text(v.get('word'))}||{normalize_text(v.get('meaning'))}"

    w_norm = normalize_text(vocab_obj.get("word"))
    m_norm = normalize_text(vocab_obj.get("meaning"))
    item_key = f"{w_norm}||{m_norm}"
    ascii_text = unicodedata.normalize("NFKD", w_norm).encode("ascii", "ignore").decode("ascii")
    base = re.sub(r"[^a-z0-9]+", "-", ascii_text).strip("-") or "vocab"
    if len(base) > 68:
        base = base[:60].rstrip("-") + "-" + hashlib.sha1(w_norm.encode("utf8")).hexdigest()[:5]

    existing_key = used_slugs.get(base)
    if existing_key is None or existing_key == item_key:
        return base
    return f"{base}-{hashlib.sha1(item_key.encode('utf8')).hexdigest()[:4]}"


def load_candidates_file() -> dict:
    if CANDIDATES_FILE.exists():
        try:
            return json.loads(CANDIDATES_FILE.read_text(encoding="utf8"))
        except Exception:
            pass
    return {}


def save_candidates_file(candidates: dict):
    tmp = CANDIDATES_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(candidates, ensure_ascii=False, indent=2), encoding="utf8")
    os.replace(tmp, CANDIDATES_FILE)


def load_cache() -> dict:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    if CACHE_FILE.exists():
        try:
            return json.loads(CACHE_FILE.read_text(encoding="utf8"))
        except Exception:
            pass
    return {"queries": {}, "items": {}}


def save_cache(cache: dict):
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    tmp = CACHE_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf8")
    os.replace(tmp, CACHE_FILE)


def search_pixabay(query: str, per_page: int = 6):
    api_key = load_api_key()
    if not api_key:
        raise RuntimeError("PIXABAY_API_KEY not configured in .env or environment")

    q_clean = re.sub(r"\s+", " ", str(query or "").strip())
    if not q_clean:
        return []

    cache = load_cache()
    q_cache = cache.setdefault("queries", {})
    q_key = q_clean.lower()
    if q_key in q_cache and len(q_cache[q_key]) >= per_page:
        return q_cache[q_key][:per_page]

    params = urllib.parse.urlencode(
        {
            "key": api_key,
            "q": q_clean,
            "image_type": "photo",
            "safesearch": "true",
            "orientation": "horizontal",
            "per_page": max(6, min(int(per_page), 12)),
            "lang": "en",
        }
    )
    req = urllib.request.Request(f"{PIXABAY_API}?{params}", headers={"User-Agent": "VocabGrammarArena-Review/5.2"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        body = json.loads(resp.read().decode("utf8"))

    hits = [
        {
            "id": h.get("id"),
            "previewURL": h.get("previewURL") or h.get("webformatURL"),
            "webformatURL": h.get("webformatURL") or h.get("previewURL"),
            "tags": h.get("tags", ""),
        }
        for h in (body.get("hits") or [])
        if h.get("webformatURL") or h.get("previewURL")
    ]
    q_cache[q_key] = hits
    save_cache(cache)
    return hits[:per_page]


def download_and_save_webp(image_url: str, out_path: Path):
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(image_url, headers={"User-Agent": "VocabGrammarArena-Review/5.2"})
    with urllib.request.urlopen(req, timeout=25) as resp:
        raw_bytes = resp.read()

    with Image.open(io.BytesIO(raw_bytes)) as img:
        img = ImageOps.exif_transpose(img)
        if img.mode == "RGBA":
            bg = Image.new("RGB", img.size, (255, 255, 255))
            bg.paste(img, mask=img.split()[3])
            img = bg
        elif img.mode != "RGB":
            img = img.convert("RGB")
        w, h = img.size
        if h > 0 and (w / h) > 1.85:
            target_w = int(h * 1.65)
            left = max(0, (w - target_w) // 2)
            img = img.crop((left, 0, left + target_w, h))
            w, h = img.size
        if w > TARGET_WIDTH:
            new_h = max(1, round(h * (TARGET_WIDTH / w)))
            img = img.resize((TARGET_WIDTH, new_h), Image.Resampling.LANCZOS)
        tmp = out_path.with_suffix(".webp.tmp")
        img.save(tmp, format="WEBP", quality=WEBP_QUALITY, method=4)
        os.replace(tmp, out_path)


class ReviewRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _send_json(self, status: int, payload: dict):
        body = json.dumps(payload, ensure_ascii=False).encode("utf8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or 0)
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf8"))

    def do_GET(self):
        parsed_url = urllib.parse.urlparse(self.path)
        if parsed_url.path == "/api/data":
            with FILE_LOCK:
                grades_out = {}
                total = 0
                with_image = 0
                without_image = 0
                for g, path in DATA_FILES.items():
                    _, _, data = parse_data_file(path, g)
                    grades_out[g] = data
                    for u in data.get("units", []):
                        for v in u.get("vocab", []):
                            total += 1
                            if str(v.get("image") or "").strip():
                                with_image += 1
                            else:
                                without_image += 1
                candidates = load_candidates_file()
            self._send_json(
                HTTPStatus.OK,
                {
                    "ok": True,
                    "grades": grades_out,
                    "candidates": candidates,
                    "stats": {
                        "total": total,
                        "withImage": with_image,
                        "withoutImage": without_image,
                    },
                },
            )
            return

        super().do_GET()

    def do_POST(self):
        parsed_url = urllib.parse.urlparse(self.path)
        try:
            body = self._read_json_body()
        except Exception as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": f"Invalid JSON: {exc}"})
            return

        if parsed_url.path == "/api/search":
            query = str(body.get("query") or "").strip()
            per_page = int(body.get("perPage") or 6)
            try:
                with FILE_LOCK:
                    hits = search_pixabay(query, per_page=per_page)
                self._send_json(HTTPStatus.OK, {"ok": True, "query": query, "hits": hits})
            except Exception as exc:
                self._send_json(HTTPStatus.BAD_GATEWAY, {"ok": False, "error": str(exc)})
            return

        if parsed_url.path == "/api/select-image":
            grade = str(body.get("grade") or "").strip()
            unit_id = str(body.get("unitId") or "").strip()
            vocab_id = str(body.get("vocabId") or "").strip()
            image_url = str(body.get("url") or "").strip()
            preview_url = str(body.get("previewURL") or image_url).strip()
            hit_id = body.get("hitId")
            tags = str(body.get("tags") or "")
            query_used = str(body.get("query") or "").strip()

            if grade not in DATA_FILES or not vocab_id or not image_url:
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Missing grade, vocabId, or url"})
                return

            try:
                with FILE_LOCK:
                    all_parsed = {}
                    for g, path in DATA_FILES.items():
                        all_parsed[g] = parse_data_file(path, g)

                    header, prefix, gdata = all_parsed[grade]
                    target_vocab = None
                    for u in gdata.get("units", []):
                        if unit_id and u.get("id") != unit_id:
                            continue
                        for v in u.get("vocab", []):
                            if v.get("id") == vocab_id:
                                target_vocab = v
                                break
                        if target_vocab:
                            break

                    if not target_vocab:
                        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Vocab item not found"})
                        return

                    slug = slug_from_vocab(target_vocab, {g: d for g, (_, _, d) in all_parsed.items()})
                    out_path = IMG_DIR / f"{slug}.webp"
                    download_and_save_webp(image_url, out_path)

                    rel_img = f"assets/img/{slug}.webp"
                    target_vocab["image"] = rel_img
                    target_vocab["visualDirect"] = True
                    write_data_file(DATA_FILES[grade], header, prefix, gdata)

                    # Update candidates store so UI remembers newly chosen candidate first
                    cands_map = load_candidates_file()
                    entry = cands_map.get(vocab_id, {
                        "word": target_vocab.get("word", ""),
                        "meaning": target_vocab.get("meaning", ""),
                        "slug": slug,
                        "query": query_used or target_vocab.get("word", ""),
                        "candidates": [],
                    })
                    if query_used:
                        entry["query"] = query_used
                    new_cand = {
                        "id": hit_id or f"custom-{int(time.time())}",
                        "previewURL": preview_url,
                        "webformatURL": image_url,
                        "tags": tags,
                    }
                    existing_list = [
                        c for c in entry.get("candidates", [])
                        if c.get("webformatURL") != image_url and c.get("id") != new_cand["id"]
                    ]
                    entry["candidates"] = ([new_cand] + existing_list)[:6]
                    cands_map[vocab_id] = entry
                    save_candidates_file(cands_map)

                self._send_json(
                    HTTPStatus.OK,
                    {
                        "ok": True,
                        "image": rel_img,
                        "cacheBust": int(time.time() * 1000),
                        "candidates": entry["candidates"],
                    },
                )
            except Exception as exc:
                self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"ok": False, "error": str(exc)})
            return

        if parsed_url.path == "/api/remove-image":
            grade = str(body.get("grade") or "").strip()
            unit_id = str(body.get("unitId") or "").strip()
            vocab_id = str(body.get("vocabId") or "").strip()

            if grade not in DATA_FILES or not vocab_id:
                self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "Missing grade or vocabId"})
                return

            try:
                with FILE_LOCK:
                    all_parsed = {}
                    for g, path in DATA_FILES.items():
                        all_parsed[g] = parse_data_file(path, g)

                    header, prefix, gdata = all_parsed[grade]
                    target_vocab = None
                    for u in gdata.get("units", []):
                        if unit_id and u.get("id") != unit_id:
                            continue
                        for v in u.get("vocab", []):
                            if v.get("id") == vocab_id:
                                target_vocab = v
                                break
                        if target_vocab:
                            break

                    if not target_vocab:
                        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Vocab item not found"})
                        return

                    old_img = str(target_vocab.get("image") or "").strip()
                    target_vocab["image"] = ""
                    target_vocab["visualDirect"] = False
                    write_data_file(DATA_FILES[grade], header, prefix, gdata)

                    still_used = False
                    if old_img:
                        for _, (_, _, gd) in all_parsed.items():
                            for u in gd.get("units", []):
                                for v in u.get("vocab", []):
                                    if str(v.get("image") or "").strip() == old_img:
                                        still_used = True
                                        break
                                if still_used:
                                    break
                            if still_used:
                                break

                    deleted_file = False
                    if old_img and not still_used and old_img.startswith("assets/img/"):
                        img_file = ROOT_DIR / old_img
                        if img_file.exists():
                            img_file.unlink()
                            deleted_file = True

                self._send_json(HTTPStatus.OK, {"ok": True, "deletedFile": deleted_file})
            except Exception as exc:
                self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"ok": False, "error": str(exc)})
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"ok": False, "error": "Unknown API endpoint"})


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()

    handler = partial(ReviewRequestHandler, directory=str(ROOT_DIR))
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"VGA v5.2 Review Server listening at http://localhost:{args.port}/scripts/review_images.html", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
