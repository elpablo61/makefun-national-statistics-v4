// Entry point (Node 22, standard library only): hands in the site in app/.
// It copies app/ and screenshots/ from beside this file into the output
// directory and writes dossier.json with the vendored make.fun library.
// The output directory is /output inside the grader; outside it,
// MAKEFUN_OUTPUT_DIR stands in for /output.
// Run locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy a directory only when it exists, so a missing optional folder
// (e.g. screenshots/ in a minimal local run) is skipped silently instead
// of aborting the build.
function copyDirIfExists(src, dest) {
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
copyDirIfExists(join(here, 'screenshots'), join(out, 'screenshots'));

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
