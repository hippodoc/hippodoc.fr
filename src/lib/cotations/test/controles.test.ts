/**
 * Cotations (MIGRATION.md § 9.io) : les contrôles permanents du silence, de l'ordre, de M12 et de P27, sur la vraie base
 * (tâche 7). Un échantillon reproductible (graines fixes) ; le grand passage : `npm run test:cotations:lourd`. Les contrôles
 * eux-mêmes : `controles.ts`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE } from '../../../data/cotations/base.ts';
import type { Base, Regle } from '../types.ts';
import { controlerM12Domicile, controlerM12Quatrevingts, controlerOrdre, controlerP27, controlerSilence, fautes, lire } from './controles.ts';

const N = (nom: string, defaut: number) => Number(process.env[nom] ?? defaut);

test(`silence : chaque acte × chaque lieu, ${N('COTATIONS_SILENCE', 2)} jeux chacun, aucun acte coché ne disparaît sans un mot`, () => {
  const f = fautes();
  const joues = controlerSilence(BASE, N('COTATIONS_SILENCE', 2), 31, f);
  assert.equal(joues, 20 * 4 * N('COTATIONS_SILENCE', 2));
  assert.deepEqual(lire(f), []);
});

test('le contrôle du silence voit un acte qui disparaît', () => {
  // Sans ses règles, l'ECG coché au cabinet ne laisse rien : ni ligne, ni « Ne pas ajouter », ni « ? ».
  const sansEcg: Base = { ...BASE, regles: BASE.regles.filter((r) => ![r.code, r.garde, r.retire].includes('DEQP003') && !/ECG/.test(r.raison) && !JSON.stringify(r.si).includes('"ecg"')) };
  const f = fautes();
  controlerSilence(sansEcg, 1, 31, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('ecg × cabinet')), [...f.keys()].join('\n'));
});

test(`ordre : ${N('COTATIONS_ORDRE', 200)} paires de jeux, une réponse ne fait bouger aucune question au-dessus d'elle`, () => {
  // Le moteur le garantit par construction (une question ne lit que les réponses au-dessus d'elle) : ce contrôle le tient.
  const f = fautes();
  controlerOrdre(BASE, N('COTATIONS_ORDRE', 200), 32, f);
  assert.deepEqual(lire(f), []);
});

test(`M12, geste articulaire à domicile : ${N('COTATIONS_M12', 250)} jeux, la ligne est ce que les deux lectures facturent`, () => {
  const f = fautes();
  controlerM12Domicile(BASE, N('COTATIONS_M12', 250), 33, f);
  assert.deepEqual(lire(f), []);
});

test(`M12, 80 ans (P11) : ${N('COTATIONS_M12', 250)} jeux, la ligne est celle de 26 à 79 ans, jamais une GL`, () => {
  const f = fautes();
  controlerM12Quatrevingts(BASE, N('COTATIONS_M12', 250), 34, f);
  assert.deepEqual(lire(f), []);
});

test('le contrôle M12 voit de l’argent qu’une seule lecture facture', () => {
  // La GL1 posée à 80 ans : la lecture « à partir de 81 ans » ne la facture pas.
  const gl1: Regle = { id: 'base-essai-gl1-80-ans', type: 'base', code: 'GL1', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: '80' }, { q: 'actes', contient: 'apres-hospit' }] },
    raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] };
  const f = fautes();
  controlerM12Quatrevingts({ ...BASE, regles: [...BASE.regles, gl1] }, 60, 34, f);
  assert.ok(f.has('GL sur la ligne à 80 ans'), [...f.keys()].join('\n'));
});

test('P27 : 13 contextes de majoration × 14 actes de la CCAM × 2 secteurs, l’acte seul ou hors champ, le « ? » de la MHP quand G la porterait', () => {
  const f = fautes();
  assert.equal(controlerP27(BASE, f), 364);
  assert.deepEqual(lire(f), []);
});

test('le contrôle P27 voit le « ? » de la MHP qui manque quand G la porterait (acte urgent la nuit, demandé avant 19 h)', () => {
  // La base d'avant (tâche 7, 7b) : le « ? » seulement sans urgence.
  const base: Base = { ...BASE, regles: BASE.regles.filter((g) => !(g.id.startsWith('verification-p27-mhp') && g.id.endsWith('-urgence-appel-avant-19h'))) };
  const f = fautes();
  controlerP27(base, f);
  assert.ok(f.has('P27 MHP appel QZJA017 s1 : « ? » de la MHP absent'), [...f.keys()].join('\n'));
});

test('le contrôle M12 voit un geste articulaire à domicile, dans la bande, sur une ligne', () => {
  const base: Base = { ...BASE, regles: BASE.regles.filter((g) => !(g.id.startsWith('hors-champ-p27-') && g.id.includes('-domicile'))) };
  const f = fautes();
  controlerM12Domicile(base, N('COTATIONS_M12', 250), 33, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('geste dans la bande, sur une ligne')), [...f.keys()].join('\n'));
});

test('le contrôle P27 voit un acte seul qui vaut moins que G et sa majoration', () => {
  // QZJA017 à 31 € en secteur 1 : avec la MHP (35 €), l'outil doit sortir du champ, il rendrait l'acte seul.
  const base: Base = {
    ...BASE,
    codes: BASE.codes.map((c) => (c.code === 'QZJA017' ? { ...c, tarifs: c.tarifs.map((t) => (t.secteur === 's1' ? { ...t, montant: 31 } : t)) } : c)),
  };
  const f = fautes();
  controlerP27(base, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('P27 MHP QZJA017 s1 : ok QZJA017, attendu hors-champ')), [...f.keys()].join('\n'));
});
