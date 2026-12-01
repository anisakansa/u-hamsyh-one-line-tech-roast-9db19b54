import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Tech Roast — a single deterministic line, no input needed,
// no wall-clock, no randomness. Writes exactly one line to entry.txt.
const LINE =
  "I asked the AI for one honest answer; it gave me three confident lies, all cited to itself.";

// Guard: the entry must stay exactly one line, 1–160 chars.
// Fails loudly instead of silently emitting an overlong or multi-line entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(
    `invalid roast line: ${LINE.length} chars, must be 1 line of 1-160 chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
