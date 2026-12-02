// Apakah semua air sama? — one-line answer for make.fun's
// "Apakah semua air sama?" bounty (u-coral-stork-91-apakah-semua-air-sama-09b3382a).
//
// The gate wants UTF-8 text of 1..140 characters on a single line that
// answers whether all water is the same, and why. The judge rewards wit,
// sharpness, clarity, and originality, in that order.
//
// Draft thinking: the honest answer is "same molecule, different story".
// H2O is H2O everywhere, yet what the water carries — salt, price, memory —
// is what makes one glass unlike another.
//
// Revision 2 (after round 1, rank 727/1685): the price-tag twist was
// sharp but landed mid-pack. The new line changes the mechanism entirely
// — promotion instead of pricing. Ice is the same water with a career:
// ignored while liquid, then suddenly "on the rocks" in a café glass.
// The status joke is visual, distinctly fresh, and the punchline lands
// on the final words, which is what this judge rewards first.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const answer =
  "Sama: es batu itu air yang naik pangkat — dulu cair tak dihargai, sekarang di kafe dipanggil on the rocks.";

// Count Unicode code points, the way a reader counts characters.
const charCount = [...answer].length;

if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`entry must be 1..${MAX_CHARS} characters, got ${charCount}`);
}
if (answer.includes("\n") || answer.trim().length === 0) {
  throw new Error("entry must be one non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write exactly the counted line — no trailing newline — so the file is
// precisely the characters the gate measures.
writeFileSync(join(outDir, "entry.txt"), answer, "utf8");

console.log(`wrote entry.txt (${charCount} characters)`);
