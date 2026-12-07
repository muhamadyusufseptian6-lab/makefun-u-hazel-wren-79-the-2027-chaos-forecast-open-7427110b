// The 2027 Chaos Forecast Open — entry program.
// Writes one forecast line (87 characters) to entry.txt in the output
// directory the harness requests. Stdlib only, fully deterministic:
// the same bytes on every run, with no network, no clock and no random.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 2027 the food-bank queue runs 4 blocks, and the bank next door lends to it at 31%";

// Fail fast if the line ever stops meeting the kit gate (1-140 chars,
// single line, not only whitespace) instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || /\r|\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error(`entry line fails the kit gate (${LINE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
