// Granite & Ice — make.fun hand-in program (Node 22, standard library only).
//
// The game itself is the static site under game/ (game/index.html, fully
// offline). This program hands the entry in: it copies game/ and
// screenshots/ from beside this file into the output directory
// ($MAKEFUN_OUTPUT_DIR, or /output in the grader) and writes dossier.json
// there with buildDossier from the vendored make.fun library, under the
// same caps the scorer applies, so a local run refuses exactly what the
// scorer would refuse.
//
// Local check:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) throw new Error(`main.ts: ${name}/ is missing beside main.ts`);
  cpSync(from, join(out, name), { recursive: true });
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

// The scorer's caps for this bounty: dossier text 160 KiB, at most 4
// screenshots of at most 256 KiB each, game/ at most 993 entries and
// 48 MiB in all, no game path over 1000 UTF-8 bytes.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`main.ts: wrote dossier.json (${dossier.length} bytes) with game/ and screenshots/ in ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: no dossier.json written: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
