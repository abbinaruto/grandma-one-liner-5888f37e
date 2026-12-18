// Grandma's one-liner: the complaint, the proof, and the food, in
// four short beats a grandma would actually text. The turn is that
// she answered the complaint about texting by texting, from nearby.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Honey, your grandpa says I text too much. I told him by text. " +
  "He's in the next room. Come eat.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, text);
