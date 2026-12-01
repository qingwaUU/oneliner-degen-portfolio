// One-line roast: a portfolio of leverage plus one screenshot of a green day.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `Your portfolio is 90% leverage and 10% a screenshot of the one green day you still show people at parties.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
