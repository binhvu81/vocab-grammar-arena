#!/usr/bin/env python3
"""
Generate 6 Neural dialogue MP3 files for Grade 6 Listening Comprehension (Units 1-6)
directly from data-listening-6.js using edge-tts.
"""

import asyncio
import json
import os
import subprocess
import tempfile
import edge_tts

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_JS = os.path.join(ROOT_DIR, "data-listening-6.js")
OUT_DIR = os.path.join(ROOT_DIR, "audio", "listening")
JSC_BIN = "/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc"
PAUSE_MS = 450
RATE = "-5%"


def load_listening_data():
    if os.path.exists(JSC_BIN):
        cmd = [
            JSC_BIN,
            "-e",
            f'load({json.dumps(DATA_JS)}); print(JSON.stringify(LISTENING_DATA));',
        ]
        res = subprocess.run(cmd, capture_output=True, text=True, check=True)
        return json.loads(res.stdout)
    raise RuntimeError(f"JSC not found at {JSC_BIN}")


def strip_id3(mp3_bytes: bytes) -> bytes:
    data = mp3_bytes
    if data[:3] == b"ID3" and len(data) >= 10:
        size = (
            ((data[6] & 0x7F) << 21)
            | ((data[7] & 0x7F) << 14)
            | ((data[8] & 0x7F) << 7)
            | (data[9] & 0x7F)
        )
        data = data[10 + size :]
    if len(data) >= 128 and data[-128:-125] == b"TAG":
        data = data[:-128]
    return data


def make_silence_mp3(sample_chunk: bytes, pause_ms: int = PAUSE_MS) -> bytes:
    """Create valid silent MP3 frames matching the exact MPEG header of sample_chunk."""
    # Find first MPEG frame sync (11 bits set)
    idx = 0
    while idx + 4 <= len(sample_chunk):
        b0, b1, b2, b3 = sample_chunk[idx : idx + 4]
        if b0 == 0xFF and (b1 & 0xE0) == 0xE0:
            version_bits = (b1 >> 3) & 0x03  # 3=MPEG1, 2=MPEG2, 0=MPEG2.5
            layer_bits = (b1 >> 1) & 0x03    # 1=Layer III
            bitrate_idx = (b2 >> 4) & 0x0F
            sr_idx = (b2 >> 2) & 0x03
            if layer_bits == 1 and bitrate_idx not in (0, 15) and sr_idx != 3:
                # MPEG1/2 Layer III bitrate & sample rate tables
                if version_bits == 3:
                    bitrates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]
                    srs = [44100, 48000, 32000]
                    samples_per_frame = 1152
                    coef = 144
                else:
                    bitrates = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160]
                    srs = [22050, 24000, 16000] if version_bits == 2 else [11025, 12000, 8000]
                    samples_per_frame = 576
                    coef = 72
                bitrate = bitrates[bitrate_idx] * 1000
                sr = srs[sr_idx]
                frame_len = (coef * bitrate) // sr
                frame_ms = (samples_per_frame * 1000.0) / sr
                num_frames = max(1, round(pause_ms / frame_ms))
                # Clear padding bit & CRC bit for clean silent frame
                hdr = bytes([b0, b1 | 0x01, b2 & 0xFD, b3])
                silent_frame = hdr + bytes(frame_len - 4)
                return silent_frame * num_frames
        idx += 1
    return b""


async def synth_turn(text: str, voice: str, tmp_path: str) -> bytes:
    for attempt in range(3):
        try:
            comm = edge_tts.Communicate(text, voice, rate=RATE)
            await comm.save(tmp_path)
            with open(tmp_path, "rb") as f:
                return strip_id3(f.read())
        except Exception:
            if attempt == 2:
                raise
            await asyncio.sleep(1.5 * (attempt + 1))


async def build_unit_mp3(unit_id: str, unit_obj: dict):
    os.makedirs(OUT_DIR, exist_ok=True)
    out_path = os.path.join(OUT_DIR, f"{unit_id}.mp3")
    if os.path.exists(out_path) and os.path.getsize(out_path) > 10000:
        size_kb = os.path.getsize(out_path) / 1024.0
        print(f"Skipping existing {out_path} ({size_kb:.1f} KB)")
        return
    chunks = []
    silence = None

    with tempfile.TemporaryDirectory() as tmpdir:
        for i, turn in enumerate(unit_obj["transcript"]):
            tmp_mp3 = os.path.join(tmpdir, f"turn_{i}.mp3")
            chunk = await synth_turn(turn["en"], turn["voice"], tmp_mp3)
            if silence is None:
                silence = make_silence_mp3(chunk, PAUSE_MS)
            if i > 0 and silence:
                chunks.append(silence)
            chunks.append(chunk)

    with open(out_path, "wb") as f:
        for c in chunks:
            f.write(c)

    size_kb = os.path.getsize(out_path) / 1024.0
    print(f"Generated {out_path} ({size_kb:.1f} KB, {len(unit_obj['transcript'])} turns)")


async def main():
    data = load_listening_data()
    for unit_id in sorted(data.keys()):
        await build_unit_mp3(unit_id, data[unit_id])


if __name__ == "__main__":
    asyncio.run(main())
