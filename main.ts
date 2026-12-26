// One-Line Recipe for the Perfect Bowl of Ramen — make.fun entry.
// Node 22, standard library only. Writes the one-line recipe to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe =
  'Simmer tonkotsu broth, season with tare and aromatic oil, add springy ' +
  'noodles cooked 45 seconds shy of done, top with chashu, ajitama, ' +
  'scallions, nori and chili oil, then serve steaming hot.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// Gate: one line, 1–200 characters. Fail loudly rather than hand in invalid.
if (recipe.includes('\n') || recipe.length < 1 || recipe.length > 200) {
  console.error(`recipe must be one line of 1-200 chars, got ${recipe.length}`);
  process.exit(1);
}
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), recipe + '\n');
console.log(recipe);
