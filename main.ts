import { writeFileSync, readdirSync, rmSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 6:12 on the morning of 9 February 2027, you watch your barber Dario weigh your grandfather's gold chain at $5,200 an ounce and realise the clippings on his floor are worth more than his shop.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear the output CONTENTS only — never remove the output directory itself.
for (const f of readdirSync(outDir)) {
  rmSync(join(outDir, f), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
