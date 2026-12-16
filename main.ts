// SAME FACE, 3 SCENES — a reusable AI image formula with face/style/light locks.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final after mock-judge: checkable face features, hex palette, light angles,
// named slots with defaults, and a pass/fail checklist. Under 1000 chars.
const formula = [
  "FACE LOCK — Mara, 34: oval face, left brow 2mm higher, mole under right eye, straight nose, full lower lip, chin-length black bob, warm olive skin, fine lines at eye corners.",
  "STYLE+LIGHT LOCK — gouache editorial illustration, palette #F2E3C9/#B5533C/#2E4A45/#E9A13B, visible brush grain, key light 45° left, soft rim from right, 3200K warmth, gentle contrast.",
  "TEMPLATE — [FACE LOCK] + [STYLE+LIGHT LOCK] + {pose: three-quarter, seated} + {wardrobe: rust cardigan} + {scene} + {camera: 50mm, eye level}; never change face, palette or light direction.",
  "3 SCENES — 1) Mara shelving books, dawn window; 2) Mara on a rainy tram, same bob and mole; 3) Mara laughing at a market stall, same brow lift.",
  "CHECKLIST pass/fail — mole present? brow asymmetry? bob length? palette only 4 hexes? light from left? hands 5 fingers? Any fail = regenerate, change only {scene}.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), formula, "utf8");
console.log(`wrote ${formula.length} chars to entry.txt`);
