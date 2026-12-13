import asyncio, json, os
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.load(open(os.path.join(ROOT, "scripts", "colloc-audio.json")))
sem = asyncio.Semaphore(12); failed = []
async def one(it):
    out = os.path.join(ROOT, "public", "audio", it["dir"], it["file"]); os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and os.path.getsize(out) > 800: return
    tmp = out + ".raw.mp3"; ok = False
    async with sem:
        for a, v in enumerate([it["voice"], it["voice"], it["voice"], it["alt"], it["alt"]]):
            try:
                await edge_tts.Communicate(it["text"], v, rate="-5%").save(tmp)
                if os.path.getsize(tmp) > 800: ok = True; break
            except Exception: pass
            await asyncio.sleep(1.5 + 2 * a)
    if not ok: failed.append(it["file"]); return
    p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "32k", out); await p.wait(); os.remove(tmp)
    if os.path.getsize(out) <= 800: failed.append(it["file"])
async def main():
    await asyncio.gather(*(one(i) for i in items)); print("items", len(items), "failed", failed)
asyncio.run(main())
