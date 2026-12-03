// Fridge Raid Breakfast: The $5 Student Recipe
// make.fun bounty: u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6
// The program writes one complete 10-minute, high-protein breakfast recipe
// (at most 1000 characters) to /output/entry.txt: a catchy name, an
// ingredient list with amounts, numbered steps in order, and a rough
// protein figure per serving.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The recipe. Built from a basic student fridge — eggs, bread, frozen
// veg, cheese — one pan, ten minutes, and enough protein to survive a
// morning lecture. The last step is a joke with a real point: it is
// meant to be eaten immediately, standing up, before the day starts.
const RECIPE = [
  "Fridge-Raid Power Scramble — 10 minutes, ~26g protein, about $1.80.",
  "",
  "You need: 2 eggs, 1 slice of bread, a handful of frozen spinach (or peas), " +
    "30g grated cheese, 1 tsp butter or oil, salt, pepper, chilli flakes.",
  "",
  "1. Toast the bread. Put the spinach in a mug with a splash of water, " +
    "microwave 60 seconds, squeeze dry.",
  "2. Beat the eggs with a pinch of salt. Melt the butter in a pan on medium heat.",
  "3. Pour in the eggs and stir slowly for 2 minutes, until just set and glossy.",
  "4. Fold in the spinach and cheese, take the pan off the heat, season with " +
    "pepper and chilli.",
  "5. Pile it on the toast and eat it standing up, like a student with a deadline.",
  "",
  "No pan? Do the eggs in the mug instead: 90 seconds in the microwave, " +
    "stir halfway, same result.",
].join("\n");

const MAX_CHARS = 1000;

function main(): void {
  const text = RECIPE.trim();

  if (text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }

  // A complete recipe needs its parts: a name, amounts, numbered steps,
  // and the protein figure the brief asks for.
  const mustMention = ["2 eggs", "1.", "2.", "3.", "4.", "5.", "protein"];
  for (const phrase of mustMention) {
    if (!text.includes(phrase)) {
      throw new Error(`entry is missing required part: ${phrase}`);
    }
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR && process.env.MAKEFUN_OUTPUT_DIR !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";

  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  chmodSync(outPath, 0o644);

  console.log(`Wrote ${text.length} characters to ${outPath}`);
  console.log(text);
}

main();
