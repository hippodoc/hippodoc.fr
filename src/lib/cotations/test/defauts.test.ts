/**
 * Cotations (MIGRATION.md § 9.ir) : « les réglages par défaut n'ajoutent jamais d'argent », contrôle permanent (relecture
 * finale de la branche). Avec seulement le lieu et les actes répondus (toutes les autres questions à leur défaut), aucune
 * ligne d'une autre nature que « acte » (la consultation ou la visite de base, les actes) ne sort : ni majoration, ni
 * forfait, ni indemnité. Le contrôle lui-même : `controlerDefauts` de `controles.ts`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE } from '../../../data/cotations/base.ts';
import type { Base, Regle } from '../types.ts';
import { controlerDefauts } from './controles.ts';

test('défauts : chaque lieu × chaque acte (et aucun) × deux secteurs, puis chaque paire d\'actes × chaque lieu : aucune majoration, aucun forfait, aucune indemnité', () => {
  const { joues, fautes } = controlerDefauts(BASE);
  assert.equal(joues.seuls, 4 * 21 * 2);
  assert.equal(joues.paires, 4 * (20 * 19) / 2);
  assert.deepEqual(fautes, []);
});

test('le contrôle des défauts voit un défaut qui ajoute une majoration', () => {
  const meg: Regle = { id: 'ajout-meg-toujours-essai', type: 'ajout', si: { toujours: true }, code: 'MEG', raison: 'Essai : majoration sans réponse', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] };
  const faussee: Base = { ...BASE, regles: [...BASE.regles, meg] };
  const { fautes } = controlerDefauts(faussee);
  assert.ok(fautes.length > 0);
  assert.ok(fautes.some((f) => f.startsWith('cabinet') && f.includes('MEG')), fautes.slice(0, 5).join('\n'));
});
