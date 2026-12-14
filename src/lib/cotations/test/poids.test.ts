/**
 * Cotations (plaquettes de MG France, ronde 1, 14 décembre 2026) : le poids de la base du moteur. `moteur.json`
 * compressé (gzip -9) ne dépasse pas 100 000 octets (plafond de la conception, CLAUDE.md « Poids ») ; au-delà de
 * 95 000, un avertissement : compacter avant le prochain lot. Depuis le 14 décembre 2026 (MIGRATION.md § 9.iy, « le
 * calcul passe au serveur »), la base ne part plus au navigateur : elle se charge au démarrage de la fonction de
 * Vercel, et le plafond garde ce démarrage court. Ce que l'îlot reçoit est pesé dans ilot.test.ts.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const FICHIER = join(dirname(fileURLToPath(import.meta.url)), '../../../data/cotations/moteur.json');
export const PLAFOND = 100_000;
export const ALERTE = 95_000;

test(`poids : moteur.json en gzip -9 sous ${PLAFOND} octets`, (t) => {
  const octets = gzipSync(readFileSync(FICHIER), { level: 9 }).length;
  if (octets > ALERTE) t.diagnostic(`attention : moteur.json fait ${octets} octets en gzip -9 (alerte à ${ALERTE}) : compacter avant le prochain lot`);
  assert.ok(octets <= PLAFOND, `moteur.json fait ${octets} octets en gzip -9, au-delà du plafond de ${PLAFOND}`);
});
