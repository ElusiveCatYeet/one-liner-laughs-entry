// One-Liner Laughs — entry for make.fun.
// Writes the joke to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader sets it to /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 200;
const line =
  "I joined a gym to build confidence, and now I confidently avoid a much nicer building.";

if (line.length === 0 || line.length > LIMIT || line.includes("\n")) {
  throw new Error(`entry must be one line of 1-${LIMIT} characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
console.log(line);
