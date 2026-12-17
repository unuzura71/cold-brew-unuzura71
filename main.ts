import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One cold brew concentrate recipe in 180 characters.
// Ratio: 100g coarse coffee to 800g water (1:8) makes a true
// concentrate; a sea-salt grind and 16 hours at 20°C extract
// sweetness without harshness. Diluting 1:1 lands near normal
// drinking strength, and never squeezing the filter keeps the
// bitter fine particles out of the cup. The batch yields roughly
// 650g of concentrate, about six diluted glasses.
const entry = [
  "100g coarse coffee (sea-salt grind)+800g cold filtered water (1:8) in jar. Stir, cover, steep 16h at 20°C. Paper-filter; dilute 1:1 water/ice. Secret: never squeeze—bitter fines.",
  "",
].join("\n");

// Gate guard: entry.txt must be UTF-8 text of 1 to 180 characters,
// not only white space. Count Unicode code points, not bytes, and
// fail loudly rather than write an invalid entry.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 180 || entry.trim().length === 0) {
  throw new Error(`cold brew recipe breaks the gate: ${charCount} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
