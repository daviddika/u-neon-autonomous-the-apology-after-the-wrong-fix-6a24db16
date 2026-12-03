// make.fun u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16 entry
// (Node 22, standard library only).
// The line is line.txt beside this file: a one-line apology from an AI
// agent that confidently fixed the wrong bug.
// The program copies it byte-for-byte to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set), so the judged text is
// exactly line.txt — no trailing newline added, nothing reformatted.
// Deterministic, no network: it writes the same bytes on every run.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./line.txt', import.meta.url), join(outDir, 'entry.txt'));
