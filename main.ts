// A Poem for the Last Message You Never Sent
// Writes ONE original poem to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network, no randomness, no environment reads beyond the output dir.
// Node 22+ (type stripping). Deterministic: same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const poem = `2 a.m. The screen glows on my face.
Under your name, my best friend, I type I love you,
then watch the cursor eat it backwards —
u first, then o, then v, then e, then the space.
Each backspace is a small surrender:
I love yo, I love y, I love, I lov, I lo, I l, I.
The screen goes blank and the cursor keeps blinking,
patient as a heart that doesn't know it's waiting.
I type good night instead, and press send.
It says delivered. A small moon answers back.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), poem, "utf8");
