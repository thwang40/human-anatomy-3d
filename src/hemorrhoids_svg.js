// Animated schematic cross-section of the rectum / anal canal for the hemorrhoids topic (tasteful, non-graphic).
import { HEM_LBL } from "./hemorrhoids_data.js";
import { plainJa } from "./vocab_beg.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const lab = (k, l) => esc(plainJa(HEM_LBL[k][l]));

// wall outline: rectum widens at top, narrows through the anal canal
const WALL_L = "M112 22 C112 70 118 104 126 128 C112 150 104 176 104 200 C104 226 118 246 132 262 L118 300";
const WALL_R = "M248 22 C248 70 242 104 234 128 C248 150 256 176 256 200 C256 226 242 246 228 262 L242 300";
const LUMEN = "M112 22 C112 70 118 104 126 128 C112 150 104 176 104 200 C104 226 118 246 132 262 L118 300 L242 300 L228 262 C242 246 256 226 256 200 C256 176 248 150 234 128 C242 104 248 70 248 22 Z";

function defs() {
  return '<defs><linearGradient id="hm-wall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9717c"/><stop offset="0.5" stop-color="#e79aa2"/><stop offset="1" stop-color="#c9717c"/></linearGradient>' +
    '<linearGradient id="hm-lum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1b24"/><stop offset="1" stop-color="#4a222b"/></linearGradient>' +
    '<radialGradient id="hm-cush"><stop offset="0" stop-color="#ff8fa3"/><stop offset="1" stop-color="#d2435e"/></radialGradient>' +
    '<radialGradient id="hm-cush2"><stop offset="0" stop-color="#c9567e"/><stop offset="1" stop-color="#8e2f55"/></radialGradient></defs>';
}
function base(l, o = {}) {
  let s = '<path class="hm-skin" d="M118 300 L60 312 M242 300 L300 312" />';
  s += '<path d="' + LUMEN + '" fill="url(#hm-lum)"/>';
  s += '<path d="' + WALL_L + '" class="hm-wall"/><path d="' + WALL_R + '" class="hm-wall"/>';
  if (!o.noDentate) s += '<path class="hm-dent" d="M104 200 L256 200"/><text class="hm-lbl sm" x="262" y="197">' + lab("dentate", l) + "</text>";
  s += '<text class="hm-lbl" x="180" y="44" text-anchor="middle">' + lab("rectum", l) + "</text>";
  if (!o.noCanal) s += '<text class="hm-lbl sm dim" x="8" y="176">' + lab("canal", l) + "</text>";
  return s;
}
// cushion: cx, cy, rx, ry ; cls extra classes
const cush = (cx, cy, rx, ry, cls = "", fill = "url(#hm-cush)") => '<ellipse class="hm-cush ' + cls + '" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"/>';
const veins = (cx, cy, s = 1) => '<g class="hm-veins" transform="translate(' + cx + " " + cy + ") scale(" + s + ')"><path d="M-6 4 C-3 -4 2 -2 1 3 C0 7 6 6 6 -2"/><path d="M-4 -6 C0 -8 4 -5 3 -1"/></g>';

function mini(l, x, grade) {
  // small grade diagram at x offset; canal simplified
  const dx = { 1: 0, 2: 16, 3: 30, 4: 44 }[grade];
  let s = '<g class="hm-mini" transform="translate(' + x + ' 0)">';
  s += '<path class="hm-minilumen" d="M16 120 L16 196 C16 216 24 228 28 238 L22 270 L58 270 L52 238 C56 228 64 216 64 196 L64 120 Z"/>';
  s += '<path class="hm-miniwall" d="M16 120 L16 196 C16 216 24 228 28 238 L22 270 M64 120 L64 196 C64 216 56 228 52 238 L58 270"/>';
  s += '<path class="hm-skin" d="M22 270 L6 278 M58 270 L74 278"/>';
  s += '<path class="hm-dent" d="M14 214 L66 214"/>';
  const cy = 172 + dx;
  s += '<ellipse class="hm-cush g' + grade + '" cx="30" cy="' + cy + '" rx="10" ry="14" fill="url(#hm-cush)"/>';
  if (grade === 2) s += '<path class="hm-arrow back" d="M52 ' + (cy + 14) + ' L52 ' + (cy - 8) + '"/>';
  if (grade === 3) s += '<path class="hm-arrow push" d="M52 ' + (cy + 16) + ' L52 ' + (cy - 6) + '"/><path class="hm-finger" d="M46 ' + (cy + 30) + ' q8 -10 14 0"/>';
  if (grade === 4) s += '<path class="hm-arrow stay" d="M52 ' + (cy - 12) + ' L52 ' + (cy + 10) + '"/>';
  s += '<text class="hm-grade" x="40" y="106" text-anchor="middle">' + ["", "I", "II", "III", "IV"][grade] + "</text></g>";
  return s;
}

export function hemSvg(art, l) {
  let s = '<svg class="hm-svg art-' + art + '" viewBox="0 0 380 320" role="img" aria-hidden="true">' + defs();
  switch (art) {
    case "normal":
      s += base(l) + cush(121, 184, 11, 17) + cush(239, 184, 11, 17) + veins(121, 184) + veins(239, 184);
      s += '<path class="hm-lead" d="M132 176 L170 150"/><text class="hm-lbl hi" x="174" y="148">' + lab("cushion", l) + "</text>";
      s += '<g class="hm-seal"><path d="M146 268 L166 268 l-6 -5 m6 5 l-6 5"/><path d="M214 268 L194 268 l6 -5 m-6 5 l6 5"/></g>';
      break;
    case "swell":
      s += base(l) + cush(122, 190, 17, 26, "swell") + cush(238, 190, 17, 26, "swell") + veins(122, 190, 1.5) + veins(238, 190, 1.5);
      s += '<g class="hm-press"><path d="M180 60 L180 104"/><path d="M170 94 l10 11 l10 -11"/></g>';
      s += '<text class="hm-lbl warn" x="188" y="86">' + lab("strain", l) + "</text>";
      s += '<g class="hm-slip"><path d="M150 196 L150 226"/><path d="M144 218 l6 8 l6 -8"/></g>';
      break;
    case "types":
      s += base(l) + cush(122, 180, 15, 22, "swell") + cush(238, 180, 15, 22, "swell");
      s += cush(112, 262, 14, 12, "ext", "url(#hm-cush2)") + cush(250, 272, 13, 11, "ext d2", "url(#hm-cush2)");
      s += '<circle class="hm-clot" cx="250" cy="272" r="5"/>';
      s += '<text class="hm-lbl hi" x="180" y="160" text-anchor="middle">' + lab("internal", l) + "</text>";
      s += '<text class="hm-lbl ext" x="70" y="292">' + lab("external", l) + "</text>";
      break;
    case "grades":
      s += mini(l, 6, 1) + mini(l, 98, 2) + mini(l, 190, 3) + mini(l, 282, 4);
      break;
    case "symptoms":
      s += base(l) + cush(122, 190, 16, 24, "swell") + cush(238, 190, 16, 24, "swell") + cush(250, 270, 12, 10, "ext", "url(#hm-cush2)");
      s += '<g class="hm-drops"><path class="d1" d="M178 214 q-5 8 0 11 q5 -3 0 -11z"/><path class="d2" d="M186 236 q-5 8 0 11 q5 -3 0 -11z"/><path class="d3" d="M174 262 q-5 8 0 11 q5 -3 0 -11z"/></g>';
      s += '<g class="hm-paper"><rect x="286" y="214" width="74" height="52" rx="6"/><circle cx="314" cy="240" r="6" class="spot"/><circle cx="334" cy="232" r="4" class="spot"/><circle cx="330" cy="250" r="3" class="spot"/></g>';
      s += '<text class="hm-lbl sm" x="323" y="282" text-anchor="middle">' + lab("blood", l) + "</text>";
      s += '<g class="hm-itch"><path d="M92 262 l-10 -6 M90 272 l-12 0 M94 282 l-10 6"/></g>';
      break;
    case "ladder": {
      const IC = {
        fiber: '<circle cx="0" cy="2" r="13" fill="#7cc35a"/><path d="M0 -10 q6 -10 14 -8 q-2 9 -14 8z" fill="#4f9a3a"/>',
        bath: '<path d="M-16 -2 h32 v6 a10 10 0 0 1 -10 10 h-12 a10 10 0 0 1 -10 -10z" fill="#cfe8ff"/><path d="M-8 -8 q3 -4 0 -8 M0 -8 q3 -4 0 -8 M8 -8 q3 -4 0 -8" stroke="#9fdcff" stroke-width="2" fill="none" stroke-linecap="round"/>',
        band: '<circle cx="0" cy="0" r="12" fill="none" stroke="#ffe08a" stroke-width="5"/><circle cx="0" cy="0" r="6" fill="#e0556f"/>',
        surgery: '<path d="M-14 12 L8 -10 l6 6 L-8 18 z" fill="#cfd9e8"/><path d="M6 -12 l8 -8 l6 6 l-8 8z" fill="#8fa3bd"/><path d="M-15 13 l-4 6 l6 -4z" fill="#eef3fa"/>',
      };
      const items = [["fiber", lab("fiber", l)], ["bath", lab("sitz", l)], ["band", lab("band", l)], ["surgery", ""]];
      items.forEach(([ic, t], i) => {
        const x = 30 + i * 88, y = 236 - i * 52;
        s += '<g class="hm-step" style="animation-delay:' + (i * 0.45).toFixed(2) + 's"><rect x="' + x + '" y="' + y + '" width="76" height="46" rx="9"/><g transform="translate(' + (x + 38) + ' ' + (y + 23) + ')">' + IC[ic] + '</g><text class="hm-num" x="' + (x + 9) + '" y="' + (y + 15) + '">' + (i + 1) + "</text>";
        if (t) s += '<text class="hm-lbl sm" x="' + (x + 38) + '" y="' + (y + 60) + '" text-anchor="middle">' + t + "</text>";
        s += "</g>";
      });
      break;
    }
    case "band":
      s += base(l) + cush(122, 184, 15, 23, "swell") + cush(238, 184, 15, 23, "swell");
      s += '<g class="hm-scope"><rect x="168" y="20" width="24" height="120" rx="8"/></g>';
      s += '<g class="hm-band b1"><ellipse cx="122" cy="166" rx="17" ry="5"/></g>';
      s += '<text class="hm-lbl hi" x="180" y="150" text-anchor="middle">' + lab("band", l) + "</text>";
      s += '<path class="hm-lead" d="M176 148 L140 163"/>';
      break;
    case "excision":
      s += base(l) + cush(238, 184, 15, 23, "swell");
      s += '<g class="hm-target"><ellipse cx="122" cy="188" rx="17" ry="26" fill="url(#hm-cush)"/></g>';
      s += '<ellipse class="hm-cutline" cx="122" cy="188" rx="21" ry="30"/>';
      s += '<g class="hm-tool"><path class="handle" d="M52 104 L92 150"/><path class="blade" d="M90 147 q14 8 16 26 q-12 -4 -20 -20z"/></g>';
      s += '<path class="hm-lead" d="M62 96 L92 96" style="opacity:0"/>';
      s += '<g class="hm-stitch"><path d="M108 176 l8 6 M106 188 l9 4 M106 200 l9 2"/></g>';
      s += '<text class="hm-lbl warn" x="14" y="104">' + lab("cut", l) + "</text>";
      s += '<text class="hm-lbl hi" x="14" y="236">' + lab("tied", l) + "</text>";
      break;
    case "stapled":
      s += base(l) + '<g class="hm-prol">' + cush(120, 206, 15, 24, "swell") + cush(240, 206, 15, 24, "swell") + "</g>";
      s += '<g class="hm-stapler"><rect x="150" y="10" width="60" height="110" rx="10"/><rect x="142" y="112" width="76" height="22" rx="6" class="head"/><rect x="170" y="60" width="20" height="70" rx="4" class="rod"/></g>';
      s += '<g class="hm-purse"><path d="M112 160 C140 168 220 168 248 160"/></g>';
      s += '<g class="hm-staples">' + [...Array(9)].map((_, i) => '<rect x="' + (118 + i * 15) + '" y="156" width="6" height="4" rx="1"/>').join("") + "</g>";
      s += '<g class="hm-lift"><path d="M180 214 L180 176"/><path d="M173 186 l7 -10 l7 10"/></g>';
      s += '<text class="hm-lbl hi" x="216" y="40">' + lab("stapler", l) + "</text>";
      break;
    case "doppler":
      s += base(l) + cush(122, 188, 15, 23, "swell shrink") + cush(238, 188, 15, 23, "swell shrink d2");
      s += '<path class="hm-artery" d="M118 60 C116 100 118 130 120 160"/><path class="hm-artery" d="M242 60 C244 100 242 130 240 160"/>';
      s += '<g class="hm-probe"><rect x="150" y="30" width="16" height="90" rx="6"/><path class="wave w1" d="M146 124 q-10 8 0 16"/><path class="wave w2" d="M140 118 q-18 14 0 28"/></g>';
      s += '<g class="hm-knot k1"><path d="M112 150 l16 8 M128 150 l-16 8"/></g><g class="hm-knot k2"><path d="M232 150 l16 8 M248 150 l-16 8"/></g>';
      s += '<text class="hm-lbl hi" x="172" y="60">' + lab("doppler", l) + "</text>";
      s += '<text class="hm-lbl sm" x="14" y="140">' + lab("artery", l) + "</text>";
      break;
    case "recovery": {
      const IC = {
        bath: '<path d="M-16 -2 h32 v6 a10 10 0 0 1 -10 10 h-12 a10 10 0 0 1 -10 -10z" fill="#cfe8ff"/><path d="M-8 -8 q3 -4 0 -8 M0 -8 q3 -4 0 -8 M8 -8 q3 -4 0 -8" stroke="#9fdcff" stroke-width="2" fill="none" stroke-linecap="round"/>',
        pill: '<g transform="rotate(-35)"><rect x="-17" y="-7" width="34" height="14" rx="7" fill="#ff8a6b"/><rect x="0" y="-7" width="17" height="14" rx="7" fill="#ffe7a8"/></g>',
        fiber: '<circle cx="0" cy="2" r="13" fill="#7cc35a"/><path d="M0 -10 q6 -10 14 -8 q-2 9 -14 8z" fill="#4f9a3a"/>',
        walk: '<circle cx="0" cy="-15" r="5" fill="#ffe1ea"/><path d="M0 -9 L-2 4 M-2 4 L-10 16 M-2 4 L7 15 M-1 -5 L-9 1 M-1 -5 L8 -2" stroke="#ffe1ea" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
      };
      const items = [["bath", lab("sitz", l)], ["pill", ""], ["fiber", lab("fiber", l)], ["walk", ""]];
      items.forEach(([ic, t], i) => {
        const x = 26 + i * 86;
        s += '<g class="hm-rec" style="animation-delay:' + (i * 0.35).toFixed(2) + 's"><circle cx="' + (x + 36) + '" cy="150" r="32"/><g transform="translate(' + (x + 36) + ' 150) scale(1.25)">' + IC[ic] + "</g>";
        if (t) s += '<text class="hm-lbl sm" x="' + (x + 36) + '" y="204" text-anchor="middle">' + t + "</text>";
        s += "</g>";
      });
      s += '<path class="hm-heal" d="M40 250 C120 236 240 232 340 222"/>';
      break;
    }
    case "warning": {
      const IC = ['<path d="M0 -16 q-11 15 -11 21 a11 11 0 0 0 22 0 q0 -6 -11 -21z" fill="#ff2d45"/>',
        '<rect x="-4" y="-18" width="8" height="24" rx="4" fill="#e8eef7"/><circle cx="0" cy="9" r="7" fill="#ff5a4a"/><rect x="-2" y="-10" width="4" height="18" fill="#ff5a4a"/>',
        '<path d="M-12 -8 h24 l-3 20 h-18z" fill="#cfe8ff"/><path d="M0 -3 q-5 7 0 10 q5 -3 0 -10z" fill="#f2c200"/><text x="0" y="-11" font-size="9" text-anchor="middle" fill="#dbe4f1">?</text>'];
      IC.forEach((ic, i) => { const x = 70 + i * 100; s += '<g class="hm-warn" style="animation-delay:' + (i * 0.3).toFixed(2) + 's"><path d="M' + x + ' 196 L' + (x + 36) + ' 130 L' + (x + 72) + ' 196 Z"/><g transform="translate(' + (x + 36) + ' 172) scale(1.2)">' + IC[i] + "</g></g>"; });
      s += '<text class="hm-lbl warn" x="190" y="240" text-anchor="middle">' + lab("warn", l) + "</text>";
      break;
    }
  }
  return s + "</svg>";
}
export const hemPlain = plainJa;
