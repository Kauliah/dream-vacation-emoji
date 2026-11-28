// One Emoji, One Dream Vacation — entry program (Node 22, standard library only).
//
// The entry is a single emoji: 🎈 — a hot-air balloon drifting over
// Cappadocia at sunrise. One glance and a stranger sees the whole trip:
// dawn light, a valley of fairy chimneys below, a basket floating
// silently above it all. It is a specific dream, not any holiday —
// nobody books a balloon flight by accident — and it reads instantly
// at any size, in any culture, with no words at all.
//
// The program writes exactly that one emoji to entry.txt in the
// output directory, so the gate sees 1 to 8 characters of UTF-8 text
// and the judge sees one emoji and nothing else.
//
// Run it outside the grader with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// U+1F388 BALLOON — the dream vacation, in one emoji.
const EMOJI = '🎈';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), EMOJI, 'utf8');
