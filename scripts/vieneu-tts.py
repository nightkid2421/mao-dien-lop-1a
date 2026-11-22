#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11,<3.14"
# dependencies = [
#   "vieneu",
# ]
# ///
"""Generate studio-quality 48 kHz Vietnamese speech using VieNeu-TTS v3 Turbo (ONNX CPU/GPU)."""

import argparse
import sys
import time
from pathlib import Path
from vieneu import Vieneu


def main() -> None:
    parser = argparse.ArgumentParser(description="VieNeu-TTS v3 Turbo CLI for class.id.vn Reels")
    parser.add_argument("--text", type=str, help="Vietnamese text to synthesize")
    parser.add_argument("--voice", type=str, default="Mai Anh", help="Preset voice name (e.g. Mai Anh, Hải Đăng, Ngọc Huyền, Trúc Ly)")
    parser.add_argument("--out", type=str, help="Output .wav path")
    parser.add_argument("--list-voices", action="store_true", help="List all 25 built-in preset voices")
    args = parser.parse_args()

    tts = Vieneu()

    if args.list_voices:
        voices = tts.list_preset_voices()
        print(f"🎙️  {len(voices)} giọng đọc VieNeu-TTS v3 Turbo (48 kHz):")
        for label, voice_id in voices:
            print(f"  - {label} ({voice_id})")
        return

    if not args.text or not args.out:
        parser.error("--text and --out are required unless --list-voices is set")

    out_path = Path(args.out)
    out_path.parent.mkdir(parents=True, exist_ok=True)

    t0 = time.time()
    audio = tts.infer(args.text, voice=args.voice)
    tts.save(audio, str(out_path))
    elapsed = time.time() - t0
    dur = len(audio) / 48000.0
    print(f"🎙️  VieNeu-TTS ({args.voice}): {dur:.1f}s audio in {elapsed:.1f}s -> {out_path}")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit(130)
