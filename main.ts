// Entry program for the make.fun bounty "Save the Oversalted Soup".
// Node 22, standard library only, no network.
//
// It writes a rescue plan of at most 120 words to entry.txt in the output
// directory: numbered steps with amounts and times, plus one line on why
// the fix works. The text is a fixed constant, so every run produces
// byte-identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = [
  '1. Ladle 3 cups of broth into a jug and set aside; add 3 cups hot water to the pot.',
  '2. Stir in 2 diced potatoes, 1 grated carrot and 1 cup frozen peas; simmer 12 minutes, until tender.',
  '3. Add 1 tablespoon lemon juice, 1 teaspoon sugar and, if handy, 1/2 cup cream; simmer 2 minutes.',
  '4. Taste. Still sharp? Stir in another cup of hot water. Gone flat? Return the saved broth a splash at a time.',
  'Why it works: dilution and unsalted vegetables lower the salt in every spoonful, while acid and sweetness rebalance the flavour.',
  '',
].join('\n');

// The brief caps the plan at 120 words and the gate at 780 characters;
// fail loudly rather than hand in an entry that would be refused if the
// plan is ever edited.
const words = ENTRY.trim().split(/\s+/).length;
if (words > 120 || ENTRY.length > 780) {
  console.error(`entry.txt must be at most 120 words and 780 characters, got ${words} words, ${ENTRY.length} characters`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
