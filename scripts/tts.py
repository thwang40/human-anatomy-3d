# Generate MP3 narration with edge-tts (neural voices), re-encode to 32 kbps mono, verify.
import asyncio, json, os, subprocess, sys
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {"en": "en-US-AriaNeural", "zh-TW": "zh-TW-HsiaoChenNeural", "id": "id-ID-GadisNeural", "ja": "ja-JP-NanamiNeural", "fr": "fr-FR-DeniseNeural"}
items = json.load(open(os.path.join(ROOT, "scripts", "narration.json")))
sem = asyncio.Semaphore(6)
failed = []
async def one(it):
    out = os.path.join(ROOT, "public", "audio", it["lang"], it["id"] + ".mp3")
    if os.path.exists(out) and os.path.getsize(out) > 2000 and "--force" not in sys.argv: return
    os.makedirs(os.path.dirname(out), exist_ok=True)
    tmp = out + ".raw.mp3"
    async with sem:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(it["text"], VOICES[it["lang"]], rate="-5%").save(tmp)
                if os.path.getsize(tmp) > 2000: break
            except Exception as e:
                await asyncio.sleep(2 + attempt * 3)
        else:
            failed.append(it["lang"] + "/" + it["id"]); return
    p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "32k", out)
    await p.wait(); os.remove(tmp)
    if not os.path.exists(out) or os.path.getsize(out) < 2000: failed.append(it["lang"] + "/" + it["id"])
async def main():
    await asyncio.gather(*(one(it) for it in items))
    print("items", len(items), "failed", failed)
asyncio.run(main())
