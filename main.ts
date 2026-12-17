// The Perfect Iced Matcha Latte in Grams — make.fun program/v1 entry.
// Writes the recipe to entry.txt inside MAKEFUN_OUTPUT_DIR (default /output).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Recipe quantities in grams, in order of use. Keeping them as named
// constants makes the balance (4g matcha : 60g water, a 1:15 whisking
// ratio) auditable at a glance and impossible to typo inside the prose.
const RECIPE_GRAMS = {
  matcha: 4,
  water: 60,
  ice: 100,
  milk: 150,
  simpleSyrup: 10,
} as const;

// 75°C is the one tip: hotter water, especially boiling, turns matcha bitter.
const WATER_TEMP_C = 75;

// Competition limit for entry.txt, in characters (not bytes — the ° and
// em dashes make the UTF-8 file a few bytes longer than its char count).
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 500;

function buildRecipe(): string {
  const { matcha, water, ice, milk, simpleSyrup } = RECIPE_GRAMS;
  return (
    `Whisk ${matcha}g ceremonial matcha with ${water}g water at ` +
    `${WATER_TEMP_C}°C—never boiling, which turns it bitter—in a fast ` +
    `W motion until glossy and smooth. Put ${ice}g ice in a glass, ` +
    `add ${milk}g cold milk and ${simpleSyrup}g simple syrup, then ` +
    `pour the matcha slowly over the back of a spoon so it layers ` +
    `on top. Stir once and sip.`
  );
}

// Fail before writing anything if a future edit pushes the entry outside
// the 1–500 character window, instead of silently submitting an invalid file.
function validateRecipe(recipe: string): void {
  const charCount = [...recipe].length;
  if (charCount < MIN_ENTRY_CHARS || charCount > MAX_ENTRY_CHARS) {
    throw new RangeError(
      `entry must be ${MIN_ENTRY_CHARS}-${MAX_ENTRY_CHARS} characters, got ${charCount}`,
    );
  }
}

const recipe = buildRecipe();
validateRecipe(recipe);

// An unset or blank MAKEFUN_OUTPUT_DIR falls back to /output; a bare
// `?? "/output"` would let an empty string through and crash in mkdir.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : "/output";
}

function writeEntry(recipe: string, outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, recipe, "utf8");
  // Pin the mode explicitly so the result does not depend on the umask
  // of whatever environment runs the entry.
  chmodSync(outFile, 0o644);
  return outFile;
}

writeEntry(recipe, resolveOutputDir());
