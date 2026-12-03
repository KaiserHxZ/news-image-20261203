// news-image-20261203 entry: ships the poster "THE WORLD — DECEMBER 3, 2026" as /output/entry.png.
// The poster (entry.png, beside this file) is the deliverable; this program just ships it.
// Gate limits: whole PNG/JPEG, <= 1 MiB, <= 1024x1024 — entry.png is exactly 1024x1024, ~97 KB.
//
// Deterministic by construction: no clock, no randomness, no network — the program only copies
// a file, so the gate's two runs see the same output. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = new URL('./entry.png', import.meta.url);
const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png');

copyFileSync(ENTRY, OUT);

// Local sanity echo only — the sealed gate re-checks the shipped file against its own limits.
const { size } = statSync(ENTRY);
console.log(`shipped ${size} bytes to ${OUT}`);
