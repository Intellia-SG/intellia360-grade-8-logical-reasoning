"""
Generates missing MP3 audio files from src/audioMap.js using edge-tts neural voice
(used when ElevenLabs API quota is exhausted).
"""
import asyncio
import json
import os
import subprocess
import sys
import edge_tts

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
AUDIO_DIR = os.path.join(ROOT_DIR, "public", "assets", "audio")

# Clear, warm educator voice matching Alice style
VOICE = "en-US-AriaNeural"

STYLE_RATE_PITCH = {
    "celebration": ("+4%", "+4Hz"),
    "encouragement": ("+0%", "+2Hz"),
    "question": ("-2%", "+2Hz"),
    "emphasis": ("-4%", "+1Hz"),
    "thinking": ("-5%", "-1Hz"),
    "statement": ("+0%", "+0Hz"),
}


def load_audio_map():
    res = subprocess.run(
        ["node", "-e", "import('./src/audioMap.js').then(m => console.log(JSON.stringify(m.AUDIO_MAP)))"],
        cwd=ROOT_DIR,
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


async def synth_one(sem, key, entry, idx, total):
    rel_file = entry["file"].lstrip("/")
    out_path = os.path.join(ROOT_DIR, "public", rel_file)
    if os.path.exists(out_path) and os.path.getsize(out_path) > 500:
        return "skipped"

    rate, pitch = STYLE_RATE_PITCH.get(entry.get("style", "statement"), ("+0%", "+0Hz"))
    async with sem:
        for attempt in range(1, 4):
            try:
                comm = edge_tts.Communicate(entry["text"], VOICE, rate=rate, pitch=pitch)
                await comm.save(out_path)
                if idx % 20 == 0 or idx == total:
                    print(f"[{idx}/{total}] Generated {key} -> {rel_file}", flush=True)
                return "generated"
            except Exception as exc:
                if attempt == 3:
                    raise RuntimeError(f"Failed {key}: {exc}") from exc
                await asyncio.sleep(1.0 * attempt)


async def main():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    audio_map = load_audio_map()
    entries = list(audio_map.items())
    total = len(entries)
    print(f"Loaded {total} audio entries from src/audioMap.js", flush=True)

    sem = asyncio.Semaphore(6)
    tasks = [
        synth_one(sem, key, entry, idx + 1, total)
        for idx, (key, entry) in enumerate(entries)
    ]
    results = await asyncio.gather(*tasks)
    gen = sum(1 for r in results if r == "generated")
    skip = sum(1 for r in results if r == "skipped")
    print(f"Done! Generated: {gen}, Skipped existing: {skip}, Total: {total}", flush=True)


if __name__ == "__main__":
    asyncio.run(main())
