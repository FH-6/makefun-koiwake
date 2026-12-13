import { mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
mkdirSync(destination, { recursive: true });
for (const tree of ['game', 'screenshots']) {
  cpSync(resolve(import.meta.dirname, tree), resolve(destination, tree), { recursive: true });
}
const dossier = buildDossier(destination, {
  game_max_files: 993, game_path_max_bytes: 1000, game_max_bytes: 50331648,
  screenshots: { max: 4, max_bytes: 262144 }, text_max_bytes: 163840
});
writeFileSync(resolve(destination, 'dossier.json'), dossier);
