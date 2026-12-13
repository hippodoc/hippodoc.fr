/**
 * Cotations (plan 3, tâche 1) : la question de la zone de montagne ne paraît que là où elle change la ligne, et le
 * « ? » de la MD des visites adressées par le SAS nomme aussi la MDM. Sur la base de l'îlot (`moteur.json`).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coter, questionsUtiles } from '../moteur.ts';
import type { Base, Reponses } from '../types.ts';

const BASE: Base = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const affichee = (r: Reponses) => questionsUtiles(BASE, r).some((q) => q.id === 'zoneMontagne');
const VISITE: Reponses = { dateActe: '2026-03-02', territoire: 'metropole', lieu: 'domicile', rangDomicile: 'premier', age: '26-79', actes: [] };
const lignes = (r: Reponses) => coter(BASE, r).lignes.map((l) => (l.quantite ? `${l.code}×${l.quantite}` : l.code)).join('+');

test('la zone de montagne se demande après les actes et la relation, avant le contexte de la visite longue', () => {
  const ids = BASE.questions.map((q) => q.id);
  for (const avant of ['relation', 'actes', 'dossier']) assert.ok(ids.indexOf(avant) < ids.indexOf('zoneMontagne'), avant);
  assert.equal(ids[ids.indexOf('zoneMontagne') + 1], 'vlContexte');
});

test('soins palliatifs à domicile sans visite longue : le contexte de la visite longue ne se demande pas', () => {
  const r: Reponses = { ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'non', justifiee: true, mu: true, relation: 'mt', actes: ['soins-palliatifs'] };
  assert.equal(questionsUtiles(BASE, r).some((q) => q.id === 'vlContexte'), false);
});

test('elle ne paraît plus où elle ne change rien : SAS après 24 heures hors patient du médecin, acte hors champ', () => {
  for (const relation of ['autre-mt', 'sans-mt', 'associe', 'choisit']) {
    assert.equal(affichee({ ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'sas', sas24h: false, justifiee: true, relation }), false, relation);
  }
  // Un acte à domicile hors du champ de l'outil (ECG et implant) : la question ne vient pas.
  assert.equal(affichee({ ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'non', justifiee: true, relation: 'mt', actes: ['implant'] }), false);
});

test('elle paraît où elle change la ligne, et la change : garde justifiée (IKM), MU (IKM), visite justifiée et SAS après 24 heures pour le patient du médecin (MDM)', () => {
  const cas: [string, Reponses, string, string][] = [
    ['garde justifiée', { ...VISITE, jour: 'ouvre', heure: '21-24', garde: true, justifiee: true, relation: 'mt', memeAgglomeration: false, distanceAller: 12 }, 'VG+VRN+IK×20', 'VG+VRN+IKM×22'],
    ['MU', { ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'non', justifiee: false, mu: true, relation: 'mt', memeAgglomeration: false, distanceAller: 12 }, 'VG+MU+IK×20', 'VG+MU+IKM×22'],
    ['visite justifiée', { ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'non', justifiee: true, mu: false, relation: 'mt' }, 'VG+MD', 'VG+MDM'],
    ['SAS après 24 h, patient du médecin', { ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'sas', sas24h: false, justifiee: true, relation: 'mt' }, 'VG+MD', 'VG+MDM'],
  ];
  for (const [nom, r, plaine, montagne] of cas) {
    assert.equal(affichee(r), true, nom);
    assert.equal(lignes({ ...r, zoneMontagne: 'aucun' }), plaine, nom);
    assert.equal(lignes({ ...r, zoneMontagne: 'les-deux' }), montagne, nom);
  }
});

test('garde sans visite justifiée : la zone se demande (elle change la lecture A), IK au-delà de 2 km en plaine, IKM au-delà de 1 km en montagne, jamais sur la ligne', () => {
  const garde: Reponses = { ...VISITE, jour: 'ouvre', heure: '21-24', garde: true, justifiee: false, relation: 'mt', memeAgglomeration: false };
  assert.equal(affichee(garde), true);
  const npa = (zoneMontagne: string, distanceAller: number) => coter(BASE, { ...garde, zoneMontagne, distanceAller }).nePasAjouter.map((n) => n.code).filter((c) => c.startsWith('IK'));
  assert.deepEqual(npa('aucun', 2), [], '2 km en plaine : aucune lecture ne facture d’IK');
  assert.deepEqual(npa('aucun', 3), ['IK']);
  assert.deepEqual(npa('les-deux', 2), ['IKM']);
  assert.deepEqual(npa('un-seul', 3), ['IK', 'IKM']);
  const r = coter(BASE, { ...garde, zoneMontagne: 'aucun', distanceAller: 12 });
  assert.deepEqual(r.lignes.map((l) => l.code), ['VG', 'VRN']);
  assert.ok(r.aVerifier.some((v) => v.question.startsWith('Garde régulée, visite non justifiée') && v.question.includes('IKM quand ton cabinet et le domicile du patient sont tous deux en zone de montagne')));
  assert.ok(!coter(BASE, { ...garde, zoneMontagne: 'aucun', distanceAller: 2 }).aVerifier.some((v) => v.question.startsWith('Garde régulée, visite non justifiée')));
  // Le « ? » de l'IKM sur un trajet mixte ne vaut que pour une visite justifiée (« la ligne porte les IK de plaine »).
  assert.ok(!coter(BASE, { ...garde, zoneMontagne: 'un-seul', distanceAller: 12 }).aVerifier.some((v) => v.question.startsWith('Un seul des deux en zone de montagne')));
});

test('le « ? » de la MD des visites adressées par le SAS nomme la MDM, en zone de montagne', () => {
  for (const [sas24h, relation] of [[true, 'mt'], [false, 'choisit']] as const) {
    const r = coter(BASE, { ...VISITE, jour: 'ouvre', heure: 'jour', garde: false, adresse: 'sas', sas24h, justifiee: true, relation });
    const q = r.aVerifier.find((v) => /adressée par le SAS, faite (sous|plus de) 24 heures/.test(v.question));
    assert.ok(q, `${sas24h} ${relation}`);
    assert.match(q.question, /la MD \(la MDM en zone de montagne\) se lit de deux façons/);
    assert.match(q.question, /L’outil n’ajoute pas la MD ou la MDM, ni les IK qu’elle ouvrirait\./);
  }
});
