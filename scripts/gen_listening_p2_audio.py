#!/usr/bin/env python3
"""
Generate Part 2 (monologue/announcement) MP3 files for all 48 units (Grades 6-9)
from data-listening-6..9.js into audio/listening/gX-uY-p2.mp3 using edge-tts + ffmpeg (64k).
Skips existing valid MP3 files (> 8KB).
"""

import argparse
import asyncio
import glob
import json
import os
import shutil
import subprocess
import tempfile
import edge_tts

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "audio", "listening")
NODE_BIN = shutil.which("node") or "/usr/local/bin/node"
FFMPEG_BIN = shutil.which("ffmpeg") or "/opt/homebrew/bin/ffmpeg"
RATE = "-5%"


def load_listening_part2(grade_arg: str):
    if grade_arg == "all":
        files = sorted(glob.glob(os.path.join(ROOT_DIR, "data-listening-*.js")))
    else:
        p = os.path.join(ROOT_DIR, f"data-listening-{grade_arg}.js")
        files = [p] if os.path.exists(p) else []

    if not files:
        return {}

    req_js = " ".join(f"require({json.dumps(f)});" for f in files)
    cmd = [NODE_BIN, "-e", f"{req_js} console.log(JSON.stringify(globalThis.LISTENING_DATA || {{}}));"]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    all_data = json.loads(res.stdout)
    return {uid: obj["part2"] for uid, obj in all_data.items() if isinstance(obj, dict) and obj.get("part2")}


def natural_sort_key(unit_id: str):
    parts = unit_id.replace("g", "").split("-u")
    if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():
        return (int(parts[0]), int(parts[1]))
    return (99, 99)


async def synth_unit_p2(unit_id: str, p2: dict, sem: asyncio.Semaphore):
    os.makedirs(OUT_DIR, exist_ok=True)
    out_path = os.path.join(OUT_DIR, f"{unit_id}-p2.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 8192:
        print(f"Skipping existing {unit_id}-p2.mp3 ({os.path.getsize(out_path)/1024:.1f} KB)")
        return

    transcript = p2.get("transcript") or []
    full_text = " ".join(str(t.get("en", "")).strip() for t in transcript if t.get("en"))
    if not full_text:
        return
    voice = str(transcript[0].get("voice") or "en-GB-SoniaNeural")

    async with sem:
        with tempfile.TemporaryDirectory() as tmpdir:
            raw_mp3 = os.path.join(tmpdir, "raw.mp3")
            for attempt in range(4):
                try:
                    comm = edge_tts.Communicate(full_text, voice, rate=RATE)
                    await comm.save(raw_mp3)
                    break
                except Exception:
                    if attempt == 3:
                        raise
                    await asyncio.sleep(1.5 * (attempt + 1))

            if os.path.exists(FFMPEG_BIN):
                subprocess.run(
                    [FFMPEG_BIN, "-y", "-i", raw_mp3, "-b:a", "64k", "-ac", "1", out_path],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=True,
                )
            else:
                shutil.copyfile(raw_mp3, out_path)

    print(f"Generated {unit_id}-p2.mp3 ({os.path.getsize(out_path)/1024:.1f} KB, voice={voice})")


async def main():
    parser = argparse.ArgumentParser(description="Generate Part 2 listening MP3s")
    parser.add_argument("--grade", default="all", choices=["6", "7", "8", "9", "all"])
    parser.add_argument("--concurrency", type=int, default=4)
    args = parser.parse_args()

    p2_map = load_listening_part2(args.grade)
    sem = asyncio.Semaphore(max(1, args.concurrency))
    tasks = [
        synth_unit_p2(uid, p2_map[uid], sem)
        for uid in sorted(p2_map.keys(), key=natural_sort_key)
    ]
    await asyncio.gather(*tasks)


if __name__ == "__main__":
    asyncio.run(main())
