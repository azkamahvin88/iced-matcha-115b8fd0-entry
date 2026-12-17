// The Perfect Iced Matcha Latte in Grams — make.fun program/v1 entry.
// Writes the recipe to entry.txt inside MAKEFUN_OUTPUT_DIR (default /output).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Whisk 4g ceremonial matcha with 60g water at 75°C—never boiling, which " +
  "turns it bitter—in a fast W motion until glossy and smooth. Put 100g " +
  "ice in a glass, add 150g cold milk and 10g simple syrup, then pour " +
  "the matcha slowly over the back of a spoon so it layers on top. " +
  "Stir once and sip.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, recipe, "utf8");
chmodSync(outFile, 0o644);
