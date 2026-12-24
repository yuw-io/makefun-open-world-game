// 星野大陆 · Starwild Vale — entry program for make.fun best-open-world-game-20261224-0000.
// Node 22, standard library only. Copies game/ and screenshots/ beside this file into the
// output directory (/output in the grader, MAKEFUN_OUTPUT_DIR locally) and writes
// dossier.json there with the vendored make.fun library, under the scorer's caps:
// dossier text at most 163840 bytes, at most 4 screenshots of at most 256 KiB each,
// game/ at most 993 entries / 48 MiB, paths at most 1000 bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(outputDir, { recursive: true });
  cpSync(join(root, 'game'), join(outputDir, 'game'), { recursive: true });
  mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
  const shots = join(root, 'screenshots');
  if (existsSync(shots)) {
    cpSync(shots, join(outputDir, 'screenshots'), { recursive: true });
  }
}

function main(): number {
  copyEntry();
  try {
    const dossier = buildDossier(outputDir, caps);
    if (dossier.byteLength > 1572864) {
      console.error(`main.ts: dossier is ${dossier.byteLength} bytes, over the 1.5 MiB cap`);
      return 1;
    }
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    console.log(`dossier.json written: ${dossier.byteLength} bytes`);
    return 0;
  } catch (err) {
    if (err instanceof DossierError) {
      const limit = err.limit === null ? '' : ` [cap: ${err.limit}]`;
      console.error(`main.ts: dossier refused${limit}: ${err.message}`);
      return 1;
    }
    throw err;
  }
}

process.exitCode = main();
