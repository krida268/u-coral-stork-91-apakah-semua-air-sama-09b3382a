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
// Revision 3 (after round 2, rank 1036/2628): the promotion joke also
// landed mid-pack, so the mechanism changes again — scarcity instead of
// status. The water is the same, but in the dry season the neighbour's
// well water tastes sweeter, for one reason: the dry well is yours.
// It twists the familiar "rumput tetangga lebih hijau" into water,
// stays unmistakably Indonesian (sumur kering musim kemarau), and the
// punchline lands on the final word, "sumurmu".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const answer =
  "Sama, tapi air sumur tetangga selalu terasa lebih manis di musim kemarau — karena yang kering sumurmu.";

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
