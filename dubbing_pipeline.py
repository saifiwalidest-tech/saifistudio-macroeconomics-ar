#!/usr/bin/env python3
"""Reusable local Arabic video dubbing pipeline (saifistudio).

Usage (with an authorized local video file and Arabic SRT/JSON script):
    python3 dubbing_pipeline.py --video input.mp4 --script script_ar.json --output dubbed_ar.mp4

Notes:
- Keeps the original video stream and optionally attenuates the original audio bed
  so sound effects remain audible under the Arabic voiceover.
- Uses edge-tts (Arabic neural voice) + ffmpeg.
- Does NOT download copyrighted videos automatically.
"""

import argparse
import asyncio
import json
import subprocess
from pathlib import Path
import edge_tts


def run(cmd: list[str]) -> None:
    subprocess.run(cmd, check=True)


async def synth(text: str, voice: str, rate: str, out_mp3: Path) -> None:
    await edge_tts.Communicate(text=text, voice=voice, rate=rate).save(str(out_mp3))


async def build_dub(video: Path, script_json: Path, output: Path, voice: str, rate: str, bg_volume: float) -> None:
    segments = json.loads(script_json.read_text(encoding="utf-8"))
    work = output.parent / "_dub_work"
    work.mkdir(parents=True, exist_ok=True)

    inputs = ["-i", str(video)]
    filter_parts = [f"[0:a]volume={bg_volume}[bg]"]
    mix_labels = ["[bg]"]

    for idx, seg in enumerate(segments, start=1):
        mp3 = work / f"seg_{idx:03d}.mp3"
        await synth(seg["text"], voice, rate, mp3)
        inputs += ["-i", str(mp3)]
        delay_ms = int(float(seg["start"]) * 1000)
        label = f"[v{idx}]"
        filter_parts.append(f"[{idx}:a]adelay={delay_ms}|{delay_ms},volume=1.0{label}")
        mix_labels.append(label)

    n = len(mix_labels)
    filter_parts.append(
        f"{''.join(mix_labels)}amix=inputs={n}:duration=first:dropout_transition=0,"
        "alimiter=limit=0.95[aout]"
    )

    cmd = [
        "ffmpeg", "-y", *inputs,
        "-filter_complex", ";".join(filter_parts),
        "-map", "0:v:0", "-map", "[aout]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-metadata", "artist=saifistudio",
        "-metadata", "copyright=© 2026 saifistudio",
        str(output),
    ]
    run(cmd)
    print(f"Dubbed video created: {output}")


def main() -> None:
    p = argparse.ArgumentParser(description="Local Arabic dubbing pipeline by saifistudio")
    p.add_argument("--video", type=Path, required=True)
    p.add_argument("--script", type=Path, required=True, help='JSON list: [{"start": 0.5, "text": "..."}]')
    p.add_argument("--output", type=Path, default=Path("dubbed_ar.mp4"))
    p.add_argument("--voice", default="ar-SA-HamedNeural")
    p.add_argument("--rate", default="-4%")
    p.add_argument("--bg-volume", type=float, default=0.18, help="Original audio bed level (SFX preservation)")
    args = p.parse_args()
    asyncio.run(build_dub(args.video, args.script, args.output, args.voice, args.rate, args.bg_volume))


if __name__ == "__main__":
    main()
