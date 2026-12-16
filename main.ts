// Save the Oversalted Soup — a 20-minute rescue plan, 120 words max.
// Numbered steps with real amounts and times, then one line on why
// it works. Written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "1. Ladle out one-third of the broth (about 3 cups) and reserve it; do not throw it away yet.",
  "2. Replace it with 3 cups hot water and add 2 diced potatoes plus 1 cup unsalted beans or pasta; simmer 12 minutes until tender.",
  "3. Stir in 1 tablespoon lemon juice, 1 teaspoon sugar, and 1/2 cup cream or yogurt warmed with a ladle of soup so it does not split.",
  "4. Taste. Add reserved broth back a spoonful at a time only if it now tastes flat; serve with unsalted bread.",
  "Why it works: dilution and unsalted bulk cut the salt in every spoonful, while acid, sweetness, and fat soften how salty it tastes.",
].join("\n");

// Gate self-check: 1-780 chars, and the brief's own 120-word cap.
// Also refuse brands/links outright: the brief bans both.
const words = entry.split(/\s+/).filter(Boolean).length;
if (
  entry.trim().length < 1 ||
  entry.length > 780 ||
  words > 120 ||
  /https?:|www\./i.test(entry)
) {
  throw new Error(`plan is ${entry.length} chars / ${words} words; gate needs 1-780 chars, brief at most 120 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/780 chars, ${words}/120 words)`);
