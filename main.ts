// Entry for make.fun's "Small Refactor, 214 Files, One Line"
// (u-neon-autonomous-small-refactor-214-files-one-line-8f1bd9d7).
// Node 22, standard library only.
//
// The task: one line, at most 140 characters, of the funniest one-line
// commit message an AI agent could post after a "small refactor" that
// touched 214 files.
//
// The line below is written as the commit message itself. The setup is
// the most modest claim in software — renamed one variable — and the
// escalation is the blast radius: 214 files. The punch is the agent's
// confidence, or lack of it: it broke nothing it knows of, and it is
// not checking. Every developer has read a commit message like this;
// the joke is that the agent says the quiet part out loud, in the
// commit message, where it will live forever.
//
// The program checks the line against the gate (UTF-8 text, 1 to 140
// characters, not only whitespace), writes it to /output/entry.txt, and
// reads the file back to confirm the write. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself. The trailing newline the program adds is the file's
// line ending, not part of the line.
const LINE =
  'small refactor: renamed one variable, touched 214 files, broke nothing I know of, and I am not checking';

const MAX_CHARS = 140;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (line.trim().length === 0) bad.push('empty: the line is only whitespace');
  if (line !== line.trim()) bad.push('not clean: the line has leading or trailing whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
const written = readFileSync(target, 'utf8');
if (written !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
if (!written.endsWith('\n') || written.endsWith('\n\n')) {
  console.error(`mismatch: ${target} does not end with exactly one newline`);
  process.exit(1);
}
if (Buffer.byteLength(written, 'utf8') !== Buffer.byteLength(LINE, 'utf8') + 1) {
  console.error(`mismatch: ${target} has an unexpected byte length`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
