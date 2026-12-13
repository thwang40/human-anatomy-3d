// v11: map every vocabulary word (ID / JA / EN decks) to a 3D focus + an animated SVG schematic.
const L5 = (en, zh, id, ja, fr) => ({ en, "zh-TW": zh, id, ja, fr });

// [regex on English gloss/word, template, organ (ORGANS key) or null, system (when no organ), camera view preset or null, variant]
const RULES = [
  [/blood pressure/, "pressure", "arteries", null, "chest"],
  [/bleed/, "blood", "arteries", null, null, "bleed"],
  [/heart|to beat|pound|ventricle|valve/, "heart", "ventricles", null, "chest"],
  [/coronary|blockage/, "heart", "coronaryArteries", null, "chest"],
  [/vein/, "blood", "veins", null, "front"],
  [/blood vessel|artery|capillary|to flow/, "blood", "arteries", null, "front"],
  [/hormone/, "blood", null, "circulatory", "front"],
  [/^blood$/, "blood", "arteries", null, "front"],
  [/runny nose|^a cold$/, "nose", "trachea", null, "head", "cold"],
  [/nose/, "nose", "trachea", null, "head"],
  [/throat/, "cough", "trachea", null, "head", "throat"],
  [/cough|throw up/, "cough", "lungs", null, "chest"],
  [/diaphragm/, "lungs", "diaphragm", null, "chest"],
  [/lung|breath|respiratory/, "lungs", "lungs", null, "chest"],
  [/mouth/, "eat", "esophagus", null, "head"],
  [/tooth|chew/, "eat", "mandible", null, "head", "chew"],
  [/swallow|esophagus/, "swallow", "esophagus", null, "chest"],
  [/hungry/, "stomach", "stomach", null, "abdomen", "hungry"],
  [/full \(after/, "stomach", "stomach", null, "abdomen", "full"],
  [/stomach|belly/, "stomach", "stomach", null, "abdomen"],
  [/insulin/, "stomach", "pancreas", null, "abdomen"],
  [/intestine|nutrient/, "intestine", "smallIntestine", null, "abdomen"],
  [/take medicine|medicine/, "pill", "stomach", null, "abdomen"],
  [/to eat/, "eat", "stomach", null, "abdomen"],
  [/thirsty/, "drink", "kidneys", null, "abdomen", "thirst"],
  [/drink/, "drink", "esophagus", null, "chest"],
  [/^water$/, "drink", "kidneys", null, "abdomen", "water"],
  [/headache/, "headache", "cerebrum", null, "head"],
  [/dizzy/, "dizzy", "cerebellum", null, "head"],
  [/sleep|go to bed/, "sleep", "cerebrum", null, "head"],
  [/rest|day off/, "sleep", null, "body", "full", "rest"],
  [/think|remember|forget|memorize|brain|^head$/, "brain", "cerebrum", null, "head"],
  [/reflex/, "nerve", "spinalCord", null, "front"],
  [/nerve/, "nerve", "nerves", null, "front"],
  [/knee/, "joint", "patella", null, null],
  [/shoulder/, "joint", "shoulderGirdle", null, "chest", "shoulder"],
  [/joint|cartilage|tendon/, "joint", "lowerLimbBones", null, null],
  [/broken|break/, "bone", "lowerLimbBones", null, null, "break"],
  [/neck|back|waist|spine/, "spine", "spine", null, "back"],
  [/pelvis/, "spine", "pelvis", null, "abdomen", "pelvis"],
  [/bone/, "bone", "upperLimbBones", null, null],
  [/stand|sit|walk|run|foot|leg/, "walk", "lowerLimbBones", null, "full"],
  [/tears/, "tears", "eyeball", null, "head"],
  [/blink/, "eye", "eyeball", null, "head", "blink"],
  [/retina|^eye$|see|look|watch|visible|read/, "eye", "eyeball", null, "head", "look"],
  [/bright|^light$/, "light", "iris", null, "head"],
  [/dark/, "light", "iris", null, "head", "dark"],
  [/kidney/, "kidney", "kidneys", null, "abdomen"],
  [/toilet|urinate|pee|urinary/, "toilet", "bladder", null, "abdomen"],
  [/fever/, "fever", "lymphNodes", null, "full"],
  [/germ|immune/, "germs", "lymphNodes", null, "full"],
  [/gland|tissue/, "germs", "lymphNodes", null, "full", "nodes"],
  [/healthy|recover|get better|well/, "heal", "thymus", null, "chest"],
  [/sick|pain|hurt|illness/, "pain", null, "body", "full"],
  [/man, male/, "baby", "testes", null, "abdomen", "male"],
  [/woman, female/, "baby", "uterus", null, "abdomen", "female"],
  [/pregnant|born|birth|baby/, "baby", "uterus", null, "abdomen"],
  [/grow/, "grow", null, "skeletal", "full"],
  [/ear/, "ear", null, "nervous", "head"],
  [/hand|finger|touch|feel/, "hand", "handBones", null, null],
  [/hot/, "temp", null, "body", "full", "hot"],
  [/cold/, "temp", null, "body", "full", "cold"],
  [/face/, "body", "skull", null, "head", "face"],
  [/skin|body/, "body", null, "body", "full"],
];
const SYS_FALLBACK = { circulatory: "blood", heart: "heart", respiratory: "lungs", digestive: "stomach", nervous: "brain", skeletal: "bone", eyes: "eye", urinary: "kidney", lymphatic: "germs", reproductive: "baby", body: "body" };

export function visualFor(gloss, sysHint) {
  const g = String(gloss || "").toLowerCase().trim();
  for (const [re, tpl, organ, sys, view, variant] of RULES) if (re.test(g)) return { tpl, organ, sys, view, variant: variant || "" };
  const s = String(sysHint || "body").replace(/^reproductive_.*/, "reproductive");
  return { tpl: SYS_FALLBACK[s] || "body", organ: null, sys: s, view: "full", variant: "" };
}

// ---------- animated SVG schematics (CSS keyframes in style.css: .vv-*) ----------
const HEART = "M50 84C20 63 11 45 21 30C30 17 45 21 50 33C55 21 70 17 79 30C89 45 80 63 50 84Z";
const BODY = "M50 8a9 9 0 1 1 0 18a9 9 0 1 1 0-18M38 30h24l7 30h-8l-3-14v46h-8V66h-4v26h-8V46l-3 14h-8z";
const T = {
  heart: () => '<path class="vv-beat" d="' + HEART + '" fill="#ff4b5c"/><path class="vv-dash" d="M8 52h20l5-10 6 20 6-28 6 30 5-12h36" fill="none" stroke="#ffd1d6" stroke-width="2.4"/>',
  blood: (v) => v === "bleed"
    ? '<path d="M22 30h56" stroke="#ffb3b3" stroke-width="3"/><path d="M34 22l10 16" stroke="#cfe1f5" stroke-width="3"/>' + [0, 1, 2].map((i) => '<path class="vv-drop" style="animation-delay:' + i * 0.5 + 's" d="M' + (40 + i * 10) + ' 40c-5 8-6 12-6 15a6 6 0 0 0 12 0c0-3-1-7-6-15z" fill="#ff3b4b"/>').join("")
    : '<path d="M4 34h92M4 66h92" stroke="#ff8c8c" stroke-width="3"/>' + [0, 1, 2, 3, 4].map((i) => '<ellipse class="vv-flowx" style="animation-delay:' + -i * 0.55 + 's" cx="10" cy="' + (44 + (i % 3) * 6) + '" rx="7" ry="5" fill="#ff3b4b" stroke="#ffd1d6" stroke-width="1"/>').join(""),
  pressure: () => '<path d="M14 66a36 36 0 0 1 72 0" fill="none" stroke="#2e4a6e" stroke-width="9"/><path d="M14 66a36 36 0 0 1 36-36" fill="none" stroke="#5fe08a" stroke-width="9"/><path d="M50 30a36 36 0 0 1 36 36" fill="none" stroke="#ff6b6b" stroke-width="9"/><g class="vv-needle"><path d="M50 66L50 34" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g><circle cx="50" cy="66" r="5" fill="#fff"/><text x="50" y="88" text-anchor="middle" font-size="11" fill="#cfe1f5">120/80</text>',
  lungs: () => '<path d="M50 10v30M50 40l-10 8M50 40l10 8" stroke="#9fdcff" stroke-width="4" fill="none"/><path class="vv-breathe" d="M42 44C30 40 18 56 18 74c0 10 8 14 22 10c4-1 5-6 5-12V48z" fill="#ff8fa3" opacity=".9"/><path class="vv-breathe" d="M58 44C70 40 82 56 82 74c0 10-8 14-22 10c-4-1-5-6-5-12V48z" fill="#ff8fa3" opacity=".9"/><path class="vv-dash" d="M50 2v20" stroke="#49e8ff" stroke-width="3"/>',
  nose: (v) => '<path d="M44 14c0 22-14 38-14 50 0 8 8 10 14 8 4 6 14 6 18 0 6 2 12-2 10-8" fill="none" stroke="#ffd8b8" stroke-width="4" stroke-linecap="round"/>' +
    (v === "cold" ? '<path class="vv-drop" d="M44 74c-4 7-5 10-5 12a5 5 0 0 0 10 0c0-2-1-5-5-12z" fill="#9fdcff"/>' : '<path class="vv-dash" d="M84 64H56M88 74H60" stroke="#49e8ff" stroke-width="3"/>'),
  cough: (v) => '<circle cx="34" cy="50" r="22" fill="#ffd8b8"/><circle cx="40" cy="44" r="2.5" fill="#333"/><ellipse class="vv-chew" cx="50" cy="58" rx="5" ry="4" fill="#7a2b2b"/>' + (v === "throat" ? '<path d="M30 72v20M38 72v20" stroke="#ff6b6b" stroke-width="3"/><circle class="vv-flash" cx="34" cy="80" r="6" fill="#ff4b5c" opacity=".7"/>' : "") + [0, 1, 2].map((i) => '<path class="vv-wave" style="animation-delay:' + i * 0.35 + 's" d="M62 40q10 10 0 20" fill="none" stroke="#cfeeff" stroke-width="3"/>').join(""),
  eat: (v) => '<circle cx="38" cy="50" r="26" fill="#ffd8b8"/><circle cx="32" cy="40" r="3" fill="#333"/><circle cx="46" cy="40" r="3" fill="#333"/>' + (v === "chew" ? '<rect x="28" y="56" width="22" height="8" rx="2" fill="#fff" class="vv-chew"/>' : '<ellipse class="vv-chew" cx="40" cy="60" rx="9" ry="6" fill="#7a2b2b"/><circle class="vv-in" cx="86" cy="60" r="6" fill="#ffb347"/>'),
  swallow: () => '<path d="M40 6v88M60 6v88" stroke="#ffb38a" stroke-width="3"/><circle class="vv-down" cx="50" cy="12" r="7" fill="#ffb347"/><path d="M32 86c0 6 36 6 36 0" stroke="#ffb38a" stroke-width="3" fill="none"/>',
  stomach: (v) => '<path class="vv-squeeze" d="M40 8c0 14 2 18-6 28-10 12-10 30 4 40 14 10 34 6 40-8 6-14-2-26-14-28-8-1-10-8-10-32" fill="#ffb38a" stroke="#ff8c5a" stroke-width="2"/>' +
    (v === "hungry" ? [0, 1].map((i) => '<path class="vv-wave" style="animation-delay:' + i * 0.4 + 's" d="M84 46q8 8 0 16" fill="none" stroke="#ffd166" stroke-width="3"/>').join("") : v === "full" ? '<rect class="vv-rise" x="38" y="50" width="34" height="22" rx="8" fill="#ffd166" opacity=".8"/>' : '<circle class="vv-bob" cx="54" cy="58" r="5" fill="#ffd166"/>'),
  intestine: () => '<path d="M20 20h60v14H20v14h60v14H20v14h60" fill="none" stroke="#ffb38a" stroke-width="9" stroke-linejoin="round"/><path class="vv-dash" d="M20 20h60v14H20v14h60v14H20v14h60" fill="none" stroke="#ffd166" stroke-width="3"/>',
  drink: (v) => '<path d="M30 20h40l-5 70H35z" fill="none" stroke="#cfe1f5" stroke-width="3"/><path class="vv-level" d="M33 46h34l-3 42H36z" fill="#49b8ff" opacity=".85"/>' + (v === "thirst" ? '<path class="vv-flash" d="M82 18c-5 8-6 12-6 14a6 6 0 0 0 12 0c0-2-1-6-6-14z" fill="#9fdcff"/>' : ""),
  brain: () => '<path d="M50 20c-8-8-24-6-26 6-12 2-14 18-6 24-6 10 2 22 14 20 4 8 14 8 18 2 4 6 14 6 18-2 12 2 20-10 14-20 8-6 6-22-6-24-2-12-18-14-26-6z" fill="#ffb8d2" stroke="#ff8fb8" stroke-width="2"/><path d="M50 20v54" stroke="#ff8fb8" stroke-width="2"/>' + [[34, 40], [64, 36], [44, 60], [66, 58]].map(([x, y], i) => '<circle class="vv-spark" style="animation-delay:' + i * 0.3 + 's" cx="' + x + '" cy="' + y + '" r="4" fill="#ffd84a"/>').join(""),
  nerve: () => '<path d="M50 6v88M50 30L22 50M50 30l28 20M50 60L26 84M50 60l24 24" stroke="#56607a" stroke-width="4" fill="none"/><path class="vv-dash" d="M50 6v88M50 30L22 50M50 30l28 20M50 60L26 84M50 60l24 24" stroke="#ffd84a" stroke-width="3" fill="none"/>',
  headache: () => '<circle cx="46" cy="54" r="28" fill="#ffd8b8"/><path d="M36 50l6 3M56 50l-6 3M38 66q8-5 16 0" stroke="#333" stroke-width="3" fill="none"/><path class="vv-flash" d="M74 8L62 30h10L60 50l24-28H72l8-14z" fill="#ffd84a"/>',
  dizzy: () => '<circle cx="50" cy="56" r="28" fill="#ffd8b8"/><g class="vv-spin"><path d="M50 18c8 0 12 6 8 10s-12 2-12-4 8-10 16-8" fill="none" stroke="#b48cff" stroke-width="3"/></g><path d="M38 52l6 6M44 52l-6 6M56 52l6 6M62 52l-6 6" stroke="#333" stroke-width="2.5"/>',
  sleep: (v) => '<path d="M60 22a30 30 0 1 0 18 50a24 24 0 0 1-18-50z" fill="#ffe08a"/>' + ["Z", "z", "z"].map((z, i) => '<text class="vv-float" style="animation-delay:' + i * 0.6 + 's" x="' + (66 + i * 8) + '" y="' + (40 - i * 8) + '" font-size="' + (16 - i * 3) + '" fill="#cfeeff" font-weight="700">' + z + "</text>").join("") + (v === "rest" ? '<rect x="10" y="80" width="80" height="8" rx="4" fill="#5fb8ff"/>' : ""),
  bone: (v) => '<g class="' + (v === "break" ? "vv-shake" : "vv-beat") + '"><path d="M22 22a8 8 0 1 1 10-6l52 52a8 8 0 1 1 6 10a8 8 0 1 1-10 6L28 32a8 8 0 1 1-6-10z" fill="#fff1d6" stroke="#e8d3a8" stroke-width="2"/>' + (v === "break" ? '<path d="M44 46l6 4-4 4 6 4" stroke="#ff4b5c" stroke-width="3" fill="none"/>' : "") + "</g>",
  joint: () => '<path d="M50 8v42" stroke="#fff1d6" stroke-width="10" stroke-linecap="round"/><g class="vv-bend"><path d="M50 50v40" stroke="#fff1d6" stroke-width="10" stroke-linecap="round"/></g><circle cx="50" cy="50" r="9" fill="#5fe0ff" class="vv-spark"/>',
  spine: () => [0, 1, 2, 3, 4, 5].map((i) => '<rect class="vv-spark" style="animation-delay:' + i * 0.18 + 's" x="38" y="' + (8 + i * 14) + '" width="24" height="10" rx="3" fill="#fff1d6"/>').join("") + '<path d="M50 4v90" stroke="#ffd84a" stroke-width="2" opacity=".6"/>',
  walk: () => '<circle cx="50" cy="14" r="8" fill="#cfe1f5"/><path d="M50 22v32M50 30l-14 12M50 30l14 12" stroke="#cfe1f5" stroke-width="5" stroke-linecap="round"/><g class="vv-swa"><path d="M50 54l-4 34" stroke="#5fe0ff" stroke-width="6" stroke-linecap="round"/></g><g class="vv-swb"><path d="M50 54l4 34" stroke="#5fe0ff" stroke-width="6" stroke-linecap="round"/></g>',
  eye: (v) => '<path d="M8 50q42-34 84 0q-42 34-84 0z" fill="#fff" stroke="#cfe1f5" stroke-width="2"/><circle cx="50" cy="50" r="14" fill="#3a8dde"/><circle cx="50" cy="50" r="6" fill="#111"/><path class="vv-blink" d="M6 50q44-38 88 0q-44-12-88 0z" fill="#ffd8b8"/>' + (v === "look" ? '<path class="vv-dash" d="M92 50h8" stroke="#fff6c8" stroke-width="3"/>' : ""),
  light: (v) => v === "dark"
    ? '<path d="M58 18a32 32 0 1 0 22 52a26 26 0 0 1-22-52z" fill="#c9d6ff"/>' + [[20, 20], [80, 26], [70, 80]].map(([x, y], i) => '<circle class="vv-spark" style="animation-delay:' + i * 0.4 + 's" cx="' + x + '" cy="' + y + '" r="3" fill="#fff"/>').join("")
    : '<g class="vv-spin">' + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => '<path d="M50 8v12" stroke="#ffd84a" stroke-width="4" stroke-linecap="round" transform="rotate(' + a + ' 50 50)"/>').join("") + '</g><circle class="vv-beat" cx="50" cy="50" r="18" fill="#ffd84a"/>',
  tears: () => '<path d="M10 40q40-30 80 0q-40 30-80 0z" fill="#fff"/><circle cx="50" cy="40" r="11" fill="#3a8dde"/>' + [0, 1].map((i) => '<path class="vv-drop" style="animation-delay:' + i * 0.7 + 's" d="M' + (30 + i * 40) + ' 58c-4 7-5 10-5 12a5 5 0 0 0 10 0c0-2-1-5-5-12z" fill="#7fd1ff"/>').join(""),
  kidney: () => '<path d="M20 20c-12 6-12 30 0 36 8 4 14-2 12-10-2-6-2-10 2-14 4-6-6-16-14-12z" fill="#c2556b"/><path d="M80 20c12 6 12 30 0 36-8 4-14-2-12-10 2-6 2-10-2-14-4-6 6-16 14-12z" fill="#c2556b"/><path d="M32 46q8 20 14 34M68 46q-8 20-14 34" stroke="#ffc93c" stroke-width="2.5" fill="none"/><circle class="vv-down2" cx="38" cy="52" r="3" fill="#ffc93c"/><circle class="vv-down2" style="animation-delay:.6s" cx="62" cy="52" r="3" fill="#ffc93c"/><ellipse cx="50" cy="86" rx="14" ry="9" fill="#ffd166" opacity=".8"/>',
  toilet: () => '<ellipse class="vv-beat" cx="50" cy="40" rx="22" ry="18" fill="#ffd166" opacity=".9"/><path d="M50 58v10" stroke="#ffc93c" stroke-width="4"/>' + [0, 1, 2].map((i) => '<path class="vv-drop" style="animation-delay:' + i * 0.4 + 's" d="M50 66c-4 7-5 10-5 12a5 5 0 0 0 10 0c0-2-1-5-5-12z" fill="#ffd84a"/>').join(""),
  fever: () => '<rect x="42" y="8" width="16" height="66" rx="8" fill="#22324a" stroke="#cfe1f5" stroke-width="2"/><circle cx="50" cy="80" r="12" fill="#ff4b5c"/><rect class="vv-rise" x="46" y="20" width="8" height="58" rx="4" fill="#ff4b5c"/><text x="66" y="28" font-size="12" fill="#ffb3b3">38°</text>',
  temp: (v) => v === "cold"
    ? '<g class="vv-spin">' + [0, 60, 120].map((a) => '<path d="M50 14v72M44 20l6 6 6-6M44 80l6-6 6 6" stroke="#9fdcff" stroke-width="4" fill="none" transform="rotate(' + a + ' 50 50)"/>').join("") + "</g>"
    : [0, 1, 2].map((i) => '<path class="vv-float" style="animation-delay:' + i * 0.4 + 's" d="M' + (30 + i * 20) + ' 86q-8-10 0-20t0-20 0-20" fill="none" stroke="#ff6b4b" stroke-width="4" stroke-linecap="round"/>').join(""),
  germs: (v) => v === "nodes"
    ? '<path d="M50 6v88M50 30L20 56M50 30l30 26" stroke="#3dffb4" stroke-width="2" opacity=".6"/>' + [[50, 30], [20, 56], [80, 56], [50, 70]].map(([x, y], i) => '<circle class="vv-spark" style="animation-delay:' + i * 0.3 + 's" cx="' + x + '" cy="' + y + '" r="8" fill="#3dffb4"/>').join("")
    : [[30, 34], [70, 30], [50, 70]].map(([x, y], i) => '<g class="vv-bob" style="animation-delay:' + i * 0.4 + 's"><circle cx="' + x + '" cy="' + y + '" r="11" fill="#8be04b"/>' + [0, 60, 120, 180, 240, 300].map((a) => '<path d="M' + x + " " + (y - 11) + "v-6" + '" stroke="#8be04b" stroke-width="3" transform="rotate(' + a + " " + x + " " + y + ')"/>').join("") + '<circle cx="' + (x - 3) + '" cy="' + (y - 2) + '" r="2" fill="#222"/><circle cx="' + (x + 4) + '" cy="' + (y - 2) + '" r="2" fill="#222"/></g>').join(""),
  pill: () => '<g class="vv-spin2"><rect x="24" y="38" width="52" height="24" rx="12" fill="#fff"/><path d="M50 38h14a12 12 0 0 1 0 24H50z" fill="#ff6b8a"/></g><path class="vv-down" d="M50 66v0" stroke="#9fdcff" stroke-width="0"/><path d="M70 72h18l-3 22H73z" fill="#49b8ff" opacity=".8"/>',
  heal: () => '<path class="vv-beat" d="M50 10l32 12v24c0 22-14 36-32 44C32 82 18 68 18 46V22z" fill="#2fbf71" opacity=".9"/><path d="M50 32v28M36 46h28" stroke="#fff" stroke-width="7" stroke-linecap="round"/>',
  pain: () => '<path d="' + BODY + '" fill="#cfe1f5" opacity=".85"/><g class="vv-flash"><path d="M60 40l6-8 2 9 9-3-6 8 8 4-9 2 3 9-8-5-4 8-1-9-9 1 7-7z" fill="#ff4b5c"/></g>',
  baby: (v) => v === "male" ? '<g class="vv-beat"><circle cx="44" cy="56" r="20" fill="none" stroke="#5fb8ff" stroke-width="6"/><path d="M58 42l18-18M62 24h14v14" stroke="#5fb8ff" stroke-width="6" fill="none"/></g>'
    : v === "female" ? '<g class="vv-beat"><circle cx="50" cy="38" r="20" fill="none" stroke="#ff8fd8" stroke-width="6"/><path d="M50 58v30M38 76h24" stroke="#ff8fd8" stroke-width="6"/></g>'
    : '<g class="vv-bob"><circle cx="50" cy="32" r="16" fill="#ffd8b8"/><path d="M28 60q22-14 44 0v20q-22 12-44 0z" fill="#ffb8d2"/><circle cx="44" cy="32" r="2" fill="#333"/><circle cx="56" cy="32" r="2" fill="#333"/><path d="M45 39q5 4 10 0" stroke="#333" stroke-width="2" fill="none"/></g><path class="vv-beat" d="M76 14c-4-4-10 0-6 5l6 6 6-6c4-5-2-9-6-5z" fill="#ff6b8a"/>',
  grow: () => [0, 1, 2].map((i) => '<rect class="vv-rise" style="animation-delay:' + i * 0.3 + 's" x="' + (16 + i * 26) + '" y="' + (60 - i * 18) + '" width="16" height="' + (30 + i * 18) + '" rx="3" fill="#5fe08a"/>').join("") + '<path d="M14 92h72" stroke="#cfe1f5" stroke-width="2"/>',
  ear: () => '<path d="M40 82c-8 0-10-8-6-14s6-10 6-18c0-10-4-14-4-20 0-12 10-20 22-20s22 10 22 22c0 14-14 18-14 30 0 12-10 20-20 20" fill="#ffd8b8" stroke="#e8b48a" stroke-width="3"/>' + [0, 1, 2].map((i) => '<path class="vv-wave" style="animation-delay:' + i * 0.35 + 's" d="M14 40q-8 10 0 20" fill="none" stroke="#7fd1ff" stroke-width="3"/>').join(""),
  hand: () => '<path d="M34 90V52l-8-10c-3-4 2-9 6-5l6 6V18c0-5 7-5 7 0v24-30c0-5 7-5 7 0v30-26c0-5 7-5 7 0v28-20c0-5 7-5 7 0v40c0 14-8 26-20 26z" fill="#ffd8b8" stroke="#e8b48a" stroke-width="2"/>' + [0, 1].map((i) => '<circle class="vv-ring" style="animation-delay:' + i * 0.6 + 's" cx="48" cy="12" r="6" fill="none" stroke="#7fd1ff" stroke-width="2.5"/>').join(""),
  body: (v) => v === "face" ? '<circle cx="50" cy="50" r="34" fill="#ffd8b8"/><circle cx="38" cy="44" r="4" fill="#333"/><circle cx="62" cy="44" r="4" fill="#333"/><path d="M38 62q12 10 24 0" stroke="#333" stroke-width="3" fill="none"/><rect class="vv-scan" x="10" y="14" width="80" height="4" fill="#7fe0ff" opacity=".7"/>'
    : '<path d="' + BODY + '" fill="#ffd8b8" opacity=".9"/><rect class="vv-scan" x="20" y="6" width="60" height="4" fill="#7fe0ff" opacity=".8"/>',
};
export const VV_TEMPLATES = Object.keys(T);
export function svgFor(tpl, variant) { return '<svg class="vv-svg vv-' + tpl + '" viewBox="0 0 100 100" aria-hidden="true">' + (T[tpl] || T.body)(variant || "") + "</svg>"; }

// short visual cue per template
export const VV_CUE = {
  heart: L5("Heart pumping blood", "心臟跳動、送出血液", "Jantung memompa darah", "心臓が血液を送り出す", "Le cœur pompe le sang"),
  blood: L5("Blood flowing in the vessels", "血液在血管中流動", "Darah mengalir di pembuluh", "血管を流れる血液", "Le sang circule dans les vaisseaux"),
  pressure: L5("Blood pressure gauge", "血壓計指針", "Alat ukur tekanan darah", "血圧計の針", "Tensiomètre"),
  lungs: L5("Lungs breathing in and out", "肺部吸氣、吐氣", "Paru-paru menarik dan membuang napas", "肺が息を吸って吐く", "Les poumons inspirent et expirent"),
  nose: L5("Air through the nose", "空氣經過鼻子", "Udara lewat hidung", "鼻を通る空気", "L’air passe par le nez"),
  cough: L5("Air bursts out — cough", "空氣衝出 — 咳嗽", "Udara keluar — batuk", "空気が出る — 咳", "L’air sort — la toux"),
  eat: L5("Food into the mouth", "食物送進嘴巴", "Makanan masuk ke mulut", "食べ物を口へ", "La nourriture entre dans la bouche"),
  swallow: L5("Food going down the throat", "食物往下吞", "Makanan turun ke kerongkongan", "食べ物が喉を下りる", "La nourriture descend"),
  stomach: L5("Stomach churning food", "胃在蠕動消化", "Lambung mencerna makanan", "胃が食べ物を消化する", "L’estomac brasse les aliments"),
  intestine: L5("Food moving through the gut", "食物在腸道前進", "Makanan bergerak di usus", "腸を進む食べ物", "Les aliments avancent dans l’intestin"),
  drink: L5("Drinking water", "喝水", "Minum air", "水を飲む", "Boire de l’eau"),
  brain: L5("Brain signals sparking", "大腦訊號閃動", "Sinyal otak menyala", "脳の信号がきらめく", "Signaux du cerveau"),
  nerve: L5("Nerve impulses travelling", "神經訊號傳遞", "Impuls saraf berjalan", "神経の信号が伝わる", "Influx nerveux"),
  headache: L5("Throbbing head pain", "頭部陣陣抽痛", "Kepala berdenyut sakit", "頭がズキズキ痛む", "Douleur à la tête"),
  dizzy: L5("Spinning, dizzy feeling", "天旋地轉、頭暈", "Rasa berputar, pusing", "ぐるぐる回る、めまい", "Tête qui tourne"),
  sleep: L5("Resting and sleeping", "休息、睡覺", "Istirahat dan tidur", "休む・眠る", "Se reposer, dormir"),
  bone: L5("Bone structure", "骨骼結構", "Struktur tulang", "骨の構造", "Structure de l’os"),
  joint: L5("Joint bending", "關節彎曲", "Sendi menekuk", "関節が曲がる", "L’articulation plie"),
  spine: L5("Spine and back", "脊椎與背部", "Tulang belakang dan punggung", "背骨と背中", "Colonne et dos"),
  walk: L5("Legs moving", "雙腿活動", "Kaki bergerak", "足が動く", "Les jambes bougent"),
  eye: L5("Eyes seeing and blinking", "眼睛看、眨眼", "Mata melihat dan berkedip", "目で見る・まばたき", "Les yeux voient et clignent"),
  light: L5("Light and dark", "光亮與黑暗", "Terang dan gelap", "明るい・暗い", "Clair et sombre"),
  tears: L5("Tears falling", "流下眼淚", "Air mata menetes", "涙が流れる", "Les larmes coulent"),
  kidney: L5("Kidneys filtering into urine", "腎臟過濾成尿液", "Ginjal menyaring jadi urine", "腎臓がろ過して尿に", "Les reins filtrent l’urine"),
  toilet: L5("Bladder emptying", "膀胱排尿", "Kandung kemih dikosongkan", "膀胱から排尿", "La vessie se vide"),
  fever: L5("Temperature rising — fever", "體溫上升 — 發燒", "Suhu naik — demam", "体温が上がる — 熱", "La température monte — fièvre"),
  temp: L5("Hot or cold to the touch", "摸起來熱或冷", "Terasa panas atau dingin", "熱い・冷たい", "Chaud ou froid au toucher"),
  germs: L5("Germs vs. immune defence", "病菌與免疫防禦", "Kuman vs. pertahanan tubuh", "ばい菌と免疫の防御", "Microbes contre défenses"),
  pill: L5("Taking medicine with water", "配水吃藥", "Minum obat dengan air", "水で薬を飲む", "Prendre un médicament avec de l’eau"),
  heal: L5("Getting healthy again", "恢復健康", "Kembali sehat", "元気になる", "Retrouver la santé"),
  pain: L5("Pain somewhere in the body", "身體某處疼痛", "Rasa sakit di tubuh", "体のどこかが痛い", "Douleur dans le corps"),
  baby: L5("Life, birth and growing", "生命、出生與成長", "Kehidupan, kelahiran, tumbuh", "命・誕生・成長", "Vie, naissance, croissance"),
  grow: L5("Growing taller", "長高、成長", "Tumbuh tinggi", "背が伸びる・育つ", "Grandir"),
  ear: L5("Sound reaching the ear", "聲音傳到耳朵", "Suara sampai ke telinga", "音が耳に届く", "Le son atteint l’oreille"),
  hand: L5("Hand touching and feeling", "用手觸摸、感覺", "Tangan menyentuh dan merasa", "手で触る・感じる", "La main touche et sent"),
  body: L5("The whole body and skin", "全身與皮膚", "Seluruh tubuh dan kulit", "全身と肌", "Le corps entier et la peau"),
};
export const VV_UI = {
  colloc: L5("Collocations & uses", "常用搭配", "Kolokasi & pemakaian", "よく使う組み合わせ", "Collocations et usages"),
  showEn: L5("Tap again to show English", "再點一次顯示英文", "Ketuk lagi untuk lihat bahasa Inggris", "もう一度タップで英語を表示", "Touchez encore pour voir l’anglais"),
  visual: L5("Show 3D + animation", "看 3D 與示意動畫", "Lihat 3D + animasi", "3Dとアニメで見る", "Voir en 3D + animation"),
  close: L5("Close", "關閉", "Tutup", "閉じる", "Fermer"),
  replay: L5("Replay word", "重播單字", "Putar ulang kata", "単語をもう一度", "Réécouter le mot"),
  title: L5("Visual explanation", "簡易示意動畫", "Penjelasan visual", "かんたん図解アニメ", "Explication visuelle"),
  copy: L5("Copy sentence", "複製例句", "Salin kalimat", "例文をコピー", "Copier la phrase"),
  copied: L5("Copied", "已複製", "Tersalin", "コピーしました", "Copié"),
  vhint: L5("🎧 Listen first, then tap a word to see it highlighted in 3D with a simple animation. Revealed sentences can be selected or copied with 📋.",
    "🎧 先聽發音，點單字可看 3D 高亮與示意動畫；展開的例句可選取或按 📋 複製。",
    "🎧 Dengar dulu, lalu ketuk kata untuk melihat sorotan 3D dan animasi. Kalimat yang dibuka bisa dipilih atau disalin dengan 📋.",
    "🎧 まず聞いて、単語をタップすると3Dのハイライトと図解アニメが見られます。表示した例文は選択または📋でコピーできます。",
    "🎧 Écoutez d’abord, puis touchez un mot pour le voir surligné en 3D avec une animation. Les phrases affichées se sélectionnent ou se copient avec 📋."),
};
