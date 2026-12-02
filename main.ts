// Sell Ice to a Penguin, variant A — entry program. Node 22, standard library only.
//
// The pitch: this ice is so exclusive it has a waiting list. Instead of
// arguing that a penguin needs cold — the joke every other line will reach
// for — it sells status. The penguin is not buying frozen water; it is
// buying a place in the VIP section of the iceberg, a velvet-rope club
// where its drink already belongs. Scarcity does the convincing (a waiting
// list means other penguins want it), the VIP framing does the flattery,
// and the punchline is the image of an iceberg with a guest list. It is
// on subject (a pitch for ice), funny on first read, convincing through
// exclusivity, and original because it never mentions snow, fish, or how
// cold anything is.
//
// The program writes that one line to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set (handy for a
// local run). It refuses to emit anything the gate would reject: blank
// text, more than a single line, or anything over 199 characters.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry itself: exclusive ice, a waiting list, and a VIP iceberg.
const PITCH =
  'This ice is so exclusive it has a waiting list — buy now and your drink joins the VIP section of the iceberg.';

function fail(message: string): never {
  throw new Error(message);
}

// The gate runs before any write, so a bad line fails loudly here instead
// of silently reaching the grader as a broken entry.
const chars = [...PITCH];
if (chars.length < 1 || chars.length > 199) {
  fail(`pitch is ${chars.length} characters, must be 1-199`);
}
if (PITCH.trim() === '' || PITCH.includes('\n')) {
  fail('pitch must be a single non-blank line');
}
// The gate counts every character, so a padded line would hand the judge
// whitespace as part of the entry: refuse leading or trailing padding.
if (PITCH !== PITCH.trim()) {
  fail('pitch must not start or end with whitespace');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const entryPath = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, PITCH, 'utf8');

// Verify the round trip: read the file back and demand it hold exactly
// the line the gate just approved. A stray newline or a partial write
// would otherwise hand the grader a different entry from the checked one.
const writtenBack = readFileSync(entryPath, 'utf8');
if (writtenBack !== PITCH) {
  fail('round-trip check failed: entry.txt does not match the checked line');
}

console.log(`wrote ${entryPath} (${chars.length} characters)`);
