import asyncio, json, os
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items = json.load(open(os.path.join(ROOT, "scripts", "tinnitus-edge-jobs.json")))
sem = asyncio.Semaphore(8); failed = []; made = 0
async def one(it):
    global made
    out = os.path.join(ROOT, "public", "audio", it["dir"], it["file"])
    os.makedirs(os.path.dirname(out), exist_ok=True)
    if os.path.exists(out) and os.path.getsize(out) > 1000: return
    tmp = out + ".raw.mp3"; ok = False
    async with sem:
        for a in range(5):
            try:
                await edge_tts.Communicate(it["text"], it["voice"], rate=it["rate"]).save(tmp)
                if os.path.getsize(tmp) > 1000: ok = True; break
            except Exception: pass
            await asyncio.sleep(2 + 2 * a)
    if not ok: failed.append(it["dir"] + "/" + it["file"]); return
    p = await asyncio.create_subprocess_exec("ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-ac", "1", "-ar", "24000", "-b:a", "32k", out)
    await p.wait(); os.remove(tmp)
    if os.path.getsize(out) < 1000: failed.append(it["dir"] + "/" + it["file"])
    else: made += 1
async def main():
    await asyncio.gather(*(one(i) for i in items))
    print("edge items:", len(items), "made:", made, "failed:", failed)
asyncio.run(main())
