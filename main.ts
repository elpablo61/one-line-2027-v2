import { writeFileSync, readdirSync, rmSync, mkdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 6:12 on the morning of 9 February 2027, you watch your barber Dario weigh your grandfather's gold chain at $5,200 an ounce and realise the clippings on his floor are worth more than his shop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Robustness: fail loudly if the output path is not a usable directory
// (e.g. a stray file sits at that path) instead of failing later at write time.
if (!existsSync(outDir) || !statSync(outDir).isDirectory()) {
  throw new Error(`MAKEFUN_OUTPUT_DIR is not a directory: ${outDir}`);
}
// Clear the output CONTENTS only — never remove the output directory itself.
for (const f of readdirSync(outDir)) {
  rmSync(join(outDir, f), { recursive: true, force: true });
}
// Loud-fail gate: the entry must be 1–200 chars (make.fun one-line gate).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`ENTRY must be 1–200 chars, got ${ENTRY.length}`);
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
