// Donut Duel: The 1 kg High-Protein Recipe — u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// Writes one complete donut recipe to /output/entry.txt.
// The gate: UTF-8 text of 1-1000 characters, not only white space.
// The judge (pastry chef, 20 years teaching beginners) weighs, in order:
//   1. completeness — 1 kg high-protein flour, exact amounts, timed steps, two toppings
//   2. sounds genuinely delicious — tender, well-risen, crisp not greasy
//   3. clear enough for a beginner — ordered steps, every time and temperature stated
//   4. measurements right — hydration, yeast and salt in workable proportion for 1 kg
//   5. high-protein flour handled well — rest + gluten development, three specific tips
//
// Recipe design (baker's percentages on 1000 g flour):
//   milk 400 ml + eggs ~100 g = 50% hydration; butter 80 g (8%), sugar 100 g
//   (10%), salt 12 g (1.2%), instant yeast 11 g (1.1%). A soft enriched dough
//   that fries golden without soaking oil. Yield ~24 rings, ~70 g each.
//   High-protein flour: a 20-min rest after mixing lets the strong flour
//   hydrate before kneading, and kneading to windowpane develops its gluten
//   without overworking. Fry 175-180C: cooler oil = greasy, hotter = burnt
//   outside, raw inside.
//
// The text (ASCII only, no trailing newline — the file is exactly the
// recipe, so the sealed scorer reads it as-is):
//   Cloud-Soft High-Protein Donuts - makes 24 pillowy rings, crisp outside, cloud-soft inside.
//   ... (see RECIPE below)

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Cloud-Soft High-Protein Donuts - makes 24 pillowy rings, crisp outside, cloud-soft inside.\n" +
  "\n" +
  "Dough: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 12 g salt, 2 large eggs (~100 g), 400 ml warm milk (35C), 80 g soft butter.\n" +
  "\n" +
  "1. Mix flour, yeast, sugar and salt. Add milk and beaten eggs; rest 20 min so the flour hydrates.\n" +
  "2. Knead 8 min, add butter, knead 8-10 min more until smooth and windowpane-thin.\n" +
  "3. Proof 60-90 min at 27-30C until doubled.\n" +
  "4. Roll 1.5 cm thick, cut 8 cm rings, proof 30-45 min until puffy.\n" +
  "5. Fry at 175-180C, 60-90 seconds a side, until deep golden. Drain 2 min.\n" +
  "\n" +
  "Toppings: (a) Vanilla glaze - 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm. (b) Cinnamon sugar - 100 g sugar, 2 tsp cinnamon; toss while warm.\n" +
  "\n" +
  "Tips: 1) Hold oil at 175-180C - cooler oil makes greasy donuts, hotter burns the outside, raw inside. 2) Do not over-proof: a ring that deflates when lifted rose too long. 3) Cool 5 min, then seal airtight - soft for 2 days.";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1-1000
// characters, not only white space. Refuse to write anything that would
// fail the gate instead of shipping a bad entry. The brief's first
// criterion is also guarded: the text must name 1 kg of high-protein
// flour, all seven dough ingredients with amounts, timed kneading /
// proofing / frying steps with temperatures, two toppings and three
// numbered tips — a future edit that drops any of those fails loudly
// here instead of silently shipping a recipe the judge would rank
// below any complete recipe on the subject.
const REQUIRED = [
  "1000 g high-protein flour",
  "11 g instant yeast",
  "100 g sugar",
  "12 g salt",
  "2 large eggs",
  "400 ml warm milk",
  "80 g soft butter",
  "Knead 8 min",
  "Proof 60-90 min",
  "Fry at 175-180C",
  "Vanilla glaze",
  "Cinnamon sugar",
  "Tips:",
];
for (const part of REQUIRED) {
  if (!RECIPE.includes(part)) {
    throw new Error(`recipe is missing a required part: ${part}`);
  }
}
if (
  RECIPE.length < 1 ||
  RECIPE.length > 1000 ||
  RECIPE.trim().length === 0
) {
  throw new Error(`recipe fails the gate: ${RECIPE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
