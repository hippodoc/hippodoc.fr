/**
 * Cotations (plan 2, tâche 3) : les jours fériés et les signaux de date (`dates.ts`). « Review Focus » 2 du
 * plan : un acte daté d'un dimanche ou d'un jour férié pré-remplit `jour`, qui reste modifiable (pont,
 * Alsace-Moselle), et « du lundi au vendredi » pour un dimanche est signalé.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { joursFeries, jourSuggere, signalDuJour, signauxDeDate } from '../dates.ts';
import type { Base } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));

test('joursFeries : les onze jours fériés nationaux, Pâques par le calcul', () => {
  assert.deepEqual(joursFeries(2026), [
    '2026-01-01', '2026-04-06', '2026-05-01', '2026-05-08', '2026-05-14', '2026-05-25', '2026-07-14', '2026-08-15', '2026-11-01',
    '2026-11-11', '2026-12-25',
  ]);
  const f2027 = joursFeries(2027);
  assert.equal(f2027.length, 11);
  for (const d of ['2027-03-29', '2027-05-06', '2027-05-17']) assert.ok(f2027.includes(d), d);
  // Pâques tôt (2008 : 23 mars) et tard (2038 : 25 avril).
  assert.ok(joursFeries(2008).includes('2008-03-24'));
  assert.ok(joursFeries(2038).includes('2038-04-26'));
  assert.ok(joursFeries(2038).includes('2038-06-03')); // Ascension, 39 jours après Pâques
  assert.ok(joursFeries(2038).includes('2038-06-14')); // lundi de Pentecôte, 50 jours après
});

test('jourSuggere : dimanche ou férié, samedi, sinon jour ouvré', () => {
  assert.equal(jourSuggere('2026-03-08'), 'dimanche-ferie');
  assert.equal(jourSuggere('2026-07-14'), 'dimanche-ferie');
  assert.equal(jourSuggere('2026-03-07'), 'samedi');
  assert.equal(jourSuggere('2026-03-09'), 'ouvre');
  assert.equal(jourSuggere('2026-08-15'), 'dimanche-ferie', 'un samedi férié est férié');
  assert.equal(jourSuggere('2026-05-25'), 'dimanche-ferie');
  // Le pont et l'Alsace-Moselle ne se devinent pas : le 26 décembre 2025 (vendredi) reste un jour ouvré.
  assert.equal(jourSuggere('2025-12-26'), 'ouvre');
  assert.equal(jourSuggere('2026-02-30'), 'ouvre', 'une date qui n\'existe pas : le défaut');
});

test('signalDuJour : « du lundi au vendredi » un dimanche, un samedi ou un jour férié est signalé ; le reste se laisse', () => {
  assert.match(signalDuJour('2026-03-08', 'ouvre')?.texte ?? '', /dimanche/);
  assert.match(signalDuJour('2026-07-14', 'ouvre')?.texte ?? '', /jour férié/);
  assert.match(signalDuJour('2026-03-07', 'ouvre')?.texte ?? '', /samedi/);
  assert.equal(signalDuJour('2026-03-08', 'ouvre')?.code, 'jour-ouvre');
  assert.equal(signalDuJour('2026-03-04', 'samedi-aprem')?.code, 'pas-un-samedi');
  // Plan 3, tâche 1 : un jour férié en semaine n'est pas un samedi (le 14 juillet 2026, un mardi ; le 25 décembre 2026, un vendredi).
  assert.equal(signalDuJour('2026-07-14', 'samedi-matin')?.code, 'pas-un-samedi');
  assert.equal(signalDuJour('2026-12-25', 'samedi-aprem')?.code, 'pas-un-samedi');
  assert.equal(signalDuJour('2026-03-09', 'ouvre'), null);
  assert.equal(signalDuJour('2026-03-08', 'dimanche-ferie'), null);
  assert.equal(signalDuJour('2026-03-07', 'samedi-matin'), null);
  assert.equal(signalDuJour('2026-08-15', 'samedi-matin'), null, 'un samedi férié reste un samedi');
  assert.equal(signalDuJour('2026-08-15', 'ouvre')?.code, 'jour-ouvre');
  // Alsace-Moselle (vendredi saint, 26 décembre) et ponts : choisis à la main, jamais signalés.
  assert.equal(signalDuJour('2026-12-26', 'dimanche-ferie'), null);
  assert.equal(signalDuJour('2026-04-03', 'dimanche-ferie'), null);
  assert.equal(signalDuJour('2026-05-15', 'pont'), null);
  assert.equal(signalDuJour('2026-02-30', 'ouvre'), null);
  assert.equal(signalDuJour('2026-03-08', undefined), null);
});

test('signauxDeDate : aucun pour un acte ordinaire', () => {
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2026-03-02', '2026-12-13'), []);
});

test('signauxDeDate : plus de 35 jours après la dernière vérification', () => {
  // Dans le mois du contrôle (35 jours) : rien, l'acte d'aujourd'hui ne porte pas de signal.
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2026-12-14', '2026-12-14'), []);
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2027-01-17', '2027-01-17'), [], '35 jours après : encore couvert');
  // Une base sans date de vérification (base vide de la garde) : rien, et rien ne casse.
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '' }, '2027-01-17', '2027-01-17'), []);
  const s = signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2027-01-18', '2027-01-18');
  assert.deepEqual(s, [{
    code: 'apres-verification',
    texte: 'Cette date est après la dernière vérification des textes (le 13 décembre 2026) : un tarif ou une règle a pu changer depuis.',
  }]);
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2026-12-13', '2026-12-20'), [], 'le jour même : vérifié');
});

test('signauxDeDate : une valeur prévue dont la date est passée, pour un acte daté de ce jour ou après', () => {
  const g = MOTEUR.codes.find((c) => c.code === 'G');
  assert.ok(g);
  const prevue = { secteur: 'tous' as const, montant: 31, depuis: '2026-07-01', statut: 'prevue' as const, sources: [] };
  const base = { verifieLe: '2026-12-13', regles: MOTEUR.regles, codes: [...MOTEUR.codes.filter((c) => c !== g), { ...g, tarifs: [...g.tarifs, prevue] }] };
  assert.deepEqual(signauxDeDate(base, '2026-07-01', '2026-07-01'), [{
    code: 'prevue-echue',
    texte: "Une valeur annoncée est entrée en vigueur le 1er juillet 2026 et n'est pas encore confirmée ici : vérifie le montant.",
  }]);
  assert.equal(signauxDeDate(base, '2026-09-10', '2026-09-10').length, 1, 'acte après la date annoncée');
  assert.deepEqual(signauxDeDate(base, '2026-03-02', '2026-08-01'), [], 'acte daté d\'avant la valeur annoncée : pas concerné');
  assert.deepEqual(signauxDeDate(base, '2026-06-30', '2026-08-01'), [], 'la veille de la valeur annoncée');
  assert.deepEqual(signauxDeDate(base, '2026-07-02', '2026-06-30'), [], 'pas encore échue');
  // Une règle prévue compte aussi ; deux valeurs à la même date ne font qu'un signal.
  const regle = { ...MOTEUR.regles[0], id: 'essai-prevue', depuis: '2026-07-01', statut: 'prevue' as const };
  assert.equal(signauxDeDate({ ...base, regles: [...base.regles, regle] }, '2026-08-01', '2026-08-01').length, 1);
  const avril = { ...base, regles: [...base.regles, { ...regle, depuis: '2026-04-01' }] };
  assert.equal(signauxDeDate(avril, '2026-08-01', '2026-08-01').length, 2);
  assert.equal(signauxDeDate(avril, '2026-05-01', '2026-08-01').length, 1, 'seule la valeur d\'avril concerne un acte de mai');
});

test('signauxDeDate : avant 2026 (J2)', () => {
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, '2025-12-31', '2026-12-13'), [
    { code: 'avant-2026', texte: "L'outil couvre les actes depuis le 1er janvier 2026." },
  ]);
  assert.deepEqual(signauxDeDate({ ...MOTEUR, verifieLe: '2026-12-13' }, 'hier', '2026-12-13'), [], 'une date illisible : rien');
});
