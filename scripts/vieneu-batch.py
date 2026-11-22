#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.11,<3.14"
# dependencies = [
#   "vieneu",
# ]
# ///
"""Batch-generate 48 kHz Vietnamese TTS WAVs with VieNeu-TTS v3 Turbo (loads model once)."""

import json
import sys
import time
from pathlib import Path
from vieneu import Vieneu


def main() -> None:
    if len(sys.argv) < 2:
        print("Usage: vieneu-batch.py <jobs.json>", file=sys.stderr)
        sys.exit(1)

    jobs_path = Path(sys.argv[1])
    jobs = json.loads(jobs_path.read_text(encoding="utf-8"))
    pending = [j for j in jobs if not Path(j["out"]).exists()]
    if not pending:
        print(f"✅ All {len(jobs)} VieNeu-TTS audio files already cached.")
        return

    print(f"🎙️  Loading VieNeu-TTS v3 Turbo once for {len(pending)}/{len(jobs)} audio clips...")
    t_load = time.time()
    tts = Vieneu()
    print(f"   Model ready in {time.time() - t_load:.1f}s")

    for idx, job in enumerate(pending, 1):
        out_path = Path(job["out"])
        out_path.parent.mkdir(parents=True, exist_ok=True)
        voice = job.get("voice", "Mai Anh")
        t0 = time.time()
        audio = tts.infer(job["text"], voice=voice)
        tts.save(audio, str(out_path))
        dur = len(audio) / 48000.0
        print(f"   [{idx}/{len(pending)}] {out_path.name} ({voice}, {dur:.1f}s in {time.time() - t0:.1f}s)")


if __name__ == "__main__":
    main()
