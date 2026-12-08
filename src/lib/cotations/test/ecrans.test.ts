/**
 * Cotations (MIGRATION.md § 9.io) : les contrôles permanents des écrans et des lignes, sur la vraie base (tâche 7). Un
 * échantillon reproductible (graines fixes) ; le grand passage (120 000 jeux) : `npm run test:cotations:lourd`. Les contrôles
 * eux-mêmes : `controles.ts`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coter } from '../moteur.ts';
import { BASE } from '../../../data/cotations/base.ts';
import type { Base, Regle, Resultat } from '../types.ts';
import { controlerEcran, controlerInvariants, controlerLectures, controlerPaires, fautes, hasard, lecturesPerimees, lire, tirer } from './controles.ts';

/** Jeux tirés par profil (tous lieux, visites, actes de la CCAM) : 120 chacun, ~10 s. */
const PAR_PROFIL = Number(process.env.COTATIONS_ECRANS ?? 120);

for (const [profil, graine] of [['tout', 701], ['visite', 702], ['ccam', 703]] as const) {
  test(`écrans (${profil}, ${PAR_PROFIL} jeux, graine ${graine}) : « Apparaît quand », invariants des familles et du plan, lectures`, () => {
    const f = fautes();
    const h = hasard(graine);
    for (let k = 0; k < PAR_PROFIL; k++) {
      const r = tirer(BASE, h, profil);
      const x = controlerEcran(BASE, r, f);
      controlerInvariants(BASE, r, x, f);
      controlerLectures(BASE, r, x, f);
    }
    assert.deepEqual(lire(f), []);
  });
}

test('actes par paires : les 190 paires d’actes cochés ensemble, un jeu chacune, mêmes contrôles', () => {
  const f = fautes();
  assert.equal(controlerPaires(BASE, 1, 704, false, f), 190);
  assert.deepEqual(lire(f), []);
});

test("le contrôle des écrans voit une question affichée hors de « Apparaît quand »", () => {
  // Une vérification qui lit la garde au cabinet, de jour : la question s'afficherait où la carte ne la pose pas.
  const espion: Regle = { id: 'verification-espion-garde', type: 'verification', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'garde', egal: true }] },
    raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] };
  const base: Base = { ...BASE, regles: [...BASE.regles, espion] };
  const f = fautes();
  controlerEcran(base, { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour' }, f);
  assert.deepEqual([...f.keys()], ['garde affichée hors de « Apparaît quand »']);
});

test('les invariants du plan voient chaque faute de ligne', () => {
  const r = { dateActe: '2026-03-02', lieu: 'cabinet', age: '0-5' };
  const juste = coter(BASE, r);
  assert.deepEqual(juste.lignes.map((l) => l.code), ['G', 'MEG']);
  const voir = (change: (x: Resultat) => void) => {
    const x = structuredClone(juste);
    change(x);
    const f = fautes();
    controlerInvariants(BASE, r, x, f);
    return [...f.keys()];
  };
  assert.deepEqual(voir(() => {}), []);
  assert.deepEqual(voir((x) => (x.total = 36)), ['total 36 ≠ somme des lignes 35']);
  assert.deepEqual(voir((x) => (x.lignes[1].montant = 6)), ['total 35 ≠ somme des lignes 36', 'montant de MEG : 6 pour 5 × 1 × 1']);
  assert.deepEqual(voir((x) => (x.lignes[1].raison = 'Autre raison')), ['ligne MEG sans règle vraie qui la pose']);
  assert.deepEqual(voir((x) => x.lignes.push({ ...x.lignes[1], code: 'MOP', raison: 'Essai' })), [
    'total 35 ≠ somme des lignes 40', 'ligne MOP sans règle vraie qui la pose', 'ligne MOP sans tarif en vigueur le 2026-03-02',
  ]);
  assert.deepEqual(voir((x) => x.lignes.push({ ...x.lignes[1], code: 'JKGD004', montant: 0, raison: 'Essai' })), [
    'code sans tarif sur la ligne : JKGD004', 'ligne JKGD004 sans règle vraie qui la pose', 'ligne JKGD004 sans tarif en vigueur le 2026-03-02',
  ]);
  assert.deepEqual(voir((x) => (x.lignes[1].taux = 0.5)), ['montant de MEG : 5 pour 5 × 0.5 × 1', 'taux de MEG sans association vraie']);
  assert.deepEqual(voir((x) => x.nePasAjouter.push({ code: 'MEG', raison: 'Essai', sources: [] })), ['MEG sur la ligne et en « Ne pas ajouter »']);
  assert.deepEqual(voir((x) => x.nePasAjouter.push({ code: 'MOP', raison: 'Non ajoutée : voir « À vérifier »', sources: [] })), [
    'MOP « Non ajoutée : voir « À vérifier » » sans aucun « ? »',
  ]);
  // Une alternative vidée (« rien ne reste ») ou seule, des lignes en propre à côté d'alternatives.
  assert.deepEqual(voir((x) => x.alternatives.push({ ...structuredClone(juste), lignes: [], total: 0, statut: 'non-couvert' })), [
    'une seule alternative (c’est le résultat lui-même)', 'alternatives avec un statut ou des lignes en propre', 'alternative vide (non-couvert)',
  ]);
  // Une exclusion vraie dont les deux codes sont sur la ligne : G retire MEG.
  const exclusion: Regle = { id: 'exclusion-essai-g-meg', type: 'exclusion', si: { toujours: true }, garde: 'G', retire: 'MEG', raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] };
  const f = fautes();
  controlerInvariants({ ...BASE, regles: [...BASE.regles, exclusion] }, r, juste, f);
  assert.deepEqual([...f.keys()], ['MEG sur la ligne avec G (exclusion exclusion-essai-g-meg)']);
});

test('les lectures relues correspondent à la base, et le contrôle voit un code contesté sur la ligne', () => {
  assert.deepEqual(lecturesPerimees(BASE), []);
  // GL1 à 80 ans : le « ? » nomme la GL1 ; elle sur la ligne, c'est de l'argent d'une seule lecture.
  const r = { dateActe: '2026-03-02', lieu: 'cabinet', relation: 'mt', age: '80', actes: ['apres-hospit'], hospitMotif: 'autre', hospitDelai: '30j' };
  const x = coter(BASE, r);
  assert.ok(x.aVerifier.some((v) => v.question.startsWith('80 ans, pas encore 81 : la GL1')));
  const f = fautes();
  controlerLectures(BASE, r, x, f);
  assert.deepEqual(lire(f), []);
  const faux = structuredClone(x);
  faux.lignes.push({ ...faux.lignes[0], code: 'GL1' });
  controlerLectures(BASE, r, faux, f);
  assert.deepEqual([...f.keys()], ['« ? » à deux lectures (verification-gl1-80-ans) qui nomme GL1, sur la ligne']);
});
