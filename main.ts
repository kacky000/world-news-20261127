// World news of Friday 27 November 2026 on one page.
// The page is drawn by art/frontpage.mjs (SVG) and photographed into entry.png by
// art/capture.sh; this program hands that image to the grader, which runs offline.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));
