# 3D Human Anatomy (v2)

Interactive 3D human anatomy atlas built with Three.js + Vite. Live: https://thwang40.github.io/human-anatomy-3d/

- Systems: circulatory (arteries/veins), lymphatic, skeletal, heart, eyes, digestive (GI), nervous/brain, respiratory, urinary, outer body silhouette. All visible by default.
- Languages: English (default), 繁體中文, Bahasa Indonesia, 日本語, Français (saved in localStorage).
- Toggle / isolate each system or organ, click organs for info, camera presets, heartbeat, auto-rotate, body-shell opacity.

Simplified procedural educational model, not for medical diagnosis.

```bash
npm install
npm run dev
npm run build   # base path /human-anatomy-3d/
```

## v2
- Realistic sculpted male and female bodies from the **MakeHuman** base mesh (hm08) with the young-adult male/female macro targets (averaged African/Asian/Caucasian), released under **CC0 1.0** (see public/models/LICENSE-MakeHuman-CC0.md). Preprocessed into compact binary buffers in public/models/ (~0.65 MB total).
- Organs are authored in a canonical frame and warped onto each body using its joints and back-surface profile; limbs, limb vessels, nerves and lymphatics follow the mesh joints.
- Male / Female switch (saved in localStorage) changes body, skeleton fit (shoulders, pelvis) and the new Reproductive System.
- Procedural bump textures (brain gyri, cerebellar folia, myocardium, tissue, bone), clearcoat/sheen wet-organ materials, Fresnel glass skin shader.
