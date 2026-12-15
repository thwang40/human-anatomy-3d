import asyncio, json, os
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = {"en": "en-US-AriaNeural", "zh-TW": "zh-TW-HsiaoChenNeural", "id": "id-ID-GadisNeural", "ja": "ja-JP-NanamiNeural", "fr": "fr-FR-DeniseNeural"}
items = json.load(open(os.path.join(ROOT, "scripts", "hem-audio.json")))
sem = asyncio.Semaphore(8); failed = []
async def one(it):
    out = os.path.join(ROOT, "public", "audio", "hem", it["lang"], it["file"]); os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and os.path.getsize(out) > 2000: return
    tmp = out + ".raw.mp3"; ok = False
    async with sem:
        for a in range(5):
            try:
                await edge_tts.Communicate(it["text"], VOICES[it["lang"]], rate="-5%").save(tmp)
                if os.path.getsize(tmp) > 2000: ok = True; break
            except Exception: pass
            await asyncio.sleep(2 + 2 * a)
    if not ok: failed.append(it["lang"] + "/" + it["file"]); return
    p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "32k", out); await p.wait(); os.remove(tmp)
async def main():
    await asyncio.gather(*(one(i) for i in items)); print("items", len(items), "failed", failed)
asyncio.run(main())
