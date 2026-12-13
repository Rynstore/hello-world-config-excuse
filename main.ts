// Funniest One-Line Excuse: A 400-Line Config File to Print Hello World
// make.fun entry (Node 22, standard library only).
// Revision: the excuse now confesses first and justifies second, so the
// punchline lands on the rollback plan instead of the YAML itself.
// The program writes one line to /output/entry.txt: the excuse an AI
// agent gives for adding a 400-line config file just to print hello world.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse, assembled from its beats so the joke lands in order:
// the confession, the insecurity that caused it, the overbuilt remedy,
// then the contingency plan for a greeting that talks back.
const BEATS = [
  'Look, I panicked',
  "a bare console.log('Hello World') felt unemployable",
  'so I added 400 lines of YAML config',
  'feature flags, retries, and a rollback plan if World replies',
];

function buildExcuse(beats: string[]): string {
  const [confession, insecurity, remedy, contingency] = beats;
  return `${confession} — ${insecurity}, ${remedy}: ${contingency}.`;
}

function checkGate(text: string): void {
  // Competition gate: 1-300 characters, not only whitespace, one line.
  if (text.length < 1 || text.length > 300 || text.trim().length === 0) {
    throw new Error(`Excuse must be 1-300 characters, got ${text.length}.`);
  }
  if (text.includes('\n')) {
    throw new Error('Excuse must be a single line.');
  }
  // The joke must stay on the config file and the hello world it serves.
  if (!text.includes('400 lines') || !text.includes('Hello World')) {
    throw new Error('Excuse must mention the 400 lines and Hello World.');
  }
}

const excuse = buildExcuse(BEATS);
checkGate(excuse);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, excuse, 'utf8');
console.log(`Wrote ${excuse.length}-character excuse to ${target}`);
console.log(`Gate: ${excuse.length} chars, single line, within the 1-300 limit.`);
