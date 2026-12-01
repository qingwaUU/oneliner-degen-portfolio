// Entry for "Roast a Degen Portfolio": leverage and one green day.
// Writes the one-liner to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Your portfolio is 90% leverage and 10% a screenshot ' +
  'of the one green day you still show people at parties.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
// Local check: node main.ts writes exactly the submitted one-line entry.
