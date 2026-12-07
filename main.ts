// A tiny program whose entire job is to deliver one merciless sentence
// about a legacy codebase. It writes the roast to entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR, falling back to /output.
// Runs on Node 22+ with nothing beyond the standard library.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The roast itself, kept in two pieces that join into the final line.
const firstHalf =
  "Our codebase is 4,000 lines of 'temporary' fixes that are now older ";
const secondHalf =
  'than the intern who manages the team that wrote them.';
const roast = firstHalf + secondHalf;

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), roast, 'utf8');
console.log(`Wrote the roast (${roast.length} characters) to entry.txt`);
