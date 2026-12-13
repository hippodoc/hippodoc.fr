/**
 * Cotations (plan 2, tâche 6, ronde 1) : le moteur rend exactement ce que fige l'oracle
 * (`oracle.ts`, `oracle-moteur.json`). Un écart voulu se réécrit : `node src/lib/cotations/test/oracle.ts --ecrire`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { FICHIER_ORACLE, jeux, sortieDuMoteur } from './oracle.ts';

test('oracle du moteur : mêmes questions utiles, mêmes réponses effectives, même cotation', () => {
  const oracle: Record<string, { resume: string; empreinte: string }> = JSON.parse(readFileSync(FICHIER_ORACLE, 'utf8'));
  const lesJeux = jeux();
  assert.deepEqual(lesJeux.map(([cle]) => cle).sort(), Object.keys(oracle).sort(), 'les jeux ne sont plus ceux de l’oracle : le réécrire sciemment');
  const ecarts = lesJeux
    .map(([cle, r]) => ({ cle, attendu: oracle[cle], obtenu: sortieDuMoteur(r) }))
    .filter((e) => e.attendu.empreinte !== e.obtenu.empreinte)
    .map((e) => `${e.cle} : ${e.attendu.resume} → ${e.obtenu.resume}`);
  assert.deepEqual(ecarts, [], `${ecarts.length} sortie(s) du moteur changée(s) ; si c'est voulu : node src/lib/cotations/test/oracle.ts --ecrire`);
});
