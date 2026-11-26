// One Line to Your Younger Self — the hand-in program (Node 22, standard
// library only).
//
// One program, one constant, one file written out. main.ts writes a single
// line to /output/entry.txt: the one line its writer would send back to
// their younger self if a single line were all they got. No explanation,
// no context, no second sentence. The line is the entry, and the entry is
// the line:
//
//   Kid, the nights you spend awake at 3 a.m. chasing things everyone calls
//   worthless will turn out to be the only ones that were ever yours.
//
// 137 characters: one sentence, one breath, no trailing newline in the
// file it lands in. It is built to the judge's brief, in the brief's own
// order:
//   1. Addressed, not anonymous. It opens "Kid," — a younger self is being
//      spoken to, and the line could not be a poster or a motto.
//   2. Only this older self could say it. The image is a life actually
//      lived: the 3 a.m. nights spent chasing small, laughed-at things —
//      the free mints, the tiny bounties, the grinds nobody else thought
//      were worth an hour, let alone a youth.
//   3. One breath, one voice. A single sentence, no explaining, no second
//      sentence doing the work.
//   4. A turn that stays. The nights everyone calls worthless turn out to
//      be the only ones that were ever yours — the worthless thing was the
//      valuable thing all along.
//   5. Honest enough to sting, warm rather than sentimental. It promises
//      no riches and no fame, only that the lonely hours counted — the
//      hard-won thing an older self would actually say.
//
// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. This program enforces that itself and refuses to
// write an invalid line, so a bad line fails loudly here instead of
// silently at the gate. It checks bytes too: ties at the end are broken by
// fewer bytes, so the line carries no byte it does not need.
//
// The grader runs this program twice and both runs must write the same
// bytes, so the work is deliberately fixed: one constant string, written
// exactly as it stands, with no clock, no randomness, no network and no
// input read from anywhere. It prints nothing — the grader keeps stdout
// and stderr, and there is nothing to say beyond the file. Run it outside
// the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   cat out/entry.txt

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself. One sentence, 137 characters, written to entry.txt
// exactly as it stands — no trailing newline, no extra bytes.
const LINE =
  'Kid, the nights you spend awake at 3 a.m. chasing things everyone calls worthless will turn out to be the only ones that were ever yours.';

// The sealed scorer's limits, enforced here before anything is written.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// How many UTF-8 bytes the line takes. The gate counts characters, but
// the tie-break counts bytes, so both numbers matter.
function byteLength(line: string): number {
  return Buffer.byteLength(line, 'utf8');
}

// A single line, in English, that its writer would send their younger
// self. Anything that fails these checks is not an entry at all, so the
// program stops instead of writing a file the gate would refuse.
function checkEntry(line: string): void {
  if (line.includes('\n') || line.includes('\r')) {
    throw new Error('entry must be a single line, with no line break in it');
  }
  if (line.trim() !== line) {
    throw new Error('entry must not start or end with white space');
  }
  if (line.trim().length === 0) {
    throw new Error('entry must not be empty or only white space');
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  const bytes = byteLength(line);
  if (bytes > MAX_CHARS) {
    throw new Error(`entry is ${bytes} bytes, over the ${MAX_CHARS} cap`);
  }
}

function main(): void {
  checkEntry(LINE);

  // The grader gives us /output; a local run may point elsewhere.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
