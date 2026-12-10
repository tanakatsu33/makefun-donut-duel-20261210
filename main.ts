import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = `Brown-Butter Brioche Donuts with Maple Glaze (makes 8)
Dough: 300g bread flour, 40g sugar, 5g fine salt, 7g instant yeast, 3 eggs (150g) at room temp, 60ml whole milk, 1 tsp vanilla, 90g unsalted butter, browned and cooled.
1. Whisk flour, sugar, salt, yeast. Add eggs, milk, vanilla; knead 8 min until smooth.
2. Knead in brown butter a spoonful at a time; knead 6 min more until glossy and elastic.
3. Cover; rise at 24C for 1 hour, until doubled. Chill 30 min for easy rolling.
4. Roll to 1.5cm thick; cut 8cm rounds with 3cm holes. Place on floured parchment squares.
5. Proof 45 min at 24C, until puffy and a fingertip dent springs back slowly.
6. Heat neutral oil to 175C. Fry 2 at a time, 90 seconds per side, to deep gold. Drain on a rack; keep oil at 170-180C.
Glaze: whisk 120g icing sugar, 3 tbsp maple syrup, 1-2 tbsp milk, pinch of salt. Dip warm tops twice; rest 10 min to set.`;

// Count Unicode characters rather than UTF-16 code units.
const characterCount = Array.from(entry).length;
if (characterCount === 0 || characterCount > 1000) {
  throw new Error(`Entry must contain 1–1000 characters; got ${characterCount}.`);
}

// Include the required trailing newline in the final output limit.
const output = `${entry}\n`;
if (Array.from(output).length > 1000) {
  throw new Error("Entry including its trailing newline must not exceed 1000 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), output, "utf8");
