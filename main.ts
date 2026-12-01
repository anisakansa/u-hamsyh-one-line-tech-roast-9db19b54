import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Tech Roast — a single deterministic line, no input needed,
// no wall-clock, no randomness. Writes exactly one line to entry.txt.
const LINE =
  "I asked the AI for one honest answer; it gave me three confident lies, all cited to itself.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
