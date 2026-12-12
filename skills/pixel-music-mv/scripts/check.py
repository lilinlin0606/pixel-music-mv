"""Check a contiguous storyboard against an MP3's encoded duration."""
import argparse
import json
import math
from pathlib import Path


def encoded_seconds(path):
    with path.open("rb") as f:
        tag = f.read(10)
        offset = 0
        if tag.startswith(b"ID3"):
            for n in tag[6:10]:
                offset = offset * 128 + n
            offset += 10
        f.seek(offset)
        h = f.read(64)
    if len(h) < 52 or h[0] != 255 or h[1] & 254 != 250:
        raise ValueError("Unsupported MP3 header, supply --duration")
    rate = (44100, 48000, 32000, 0)[(h[2] >> 2) & 3]
    i = 21 if h[3] >> 6 == 3 else 36
    if not rate or h[i:i+4] not in (b'Info', b'Xing') or not h[i+7] & 1:
        raise ValueError("Missing frame count, supply --duration")
    return int.from_bytes(h[i+8:i+12], "big") * 1152 / rate


def check(plan, duration):
    fps, start, seconds = (plan[k] for k in ("fps", "start_ms", "seconds"))
    if type(fps) is not int or fps <= 0 or not (0 <= start and 0 < seconds and
            start / 1000 + seconds <= duration and math.isfinite(duration)):
        raise ValueError("Invalid fps or audio range")
    cursor = 0
    for n, shot in enumerate(plan["shots"], 1):
        a, b = shot["from"], shot["to"]
        if type(a) is not int or type(b) is not int or a != cursor or b <= a or not shot["action"].strip():
            raise ValueError(f"Invalid shot {n}, expected start frame {cursor}")
        cursor = b
    if cursor == 0 or not math.isclose(cursor, seconds * fps, abs_tol=1e-6):
        raise ValueError("Wrong total frame count")
    return cursor


if __name__ == "__main__":
    p = argparse.ArgumentParser()
    p.add_argument("audio", type=Path)
    p.add_argument("plan", type=Path)
    p.add_argument("--duration", type=float)
    args = p.parse_args()
    length = encoded_seconds(args.audio) if args.duration is None else args.duration
    frames = check(json.loads(args.plan.read_text(encoding="utf-8-sig")), length)
    print(f"Audio {length:.3f}s, contiguous timeline {frames} frames")
