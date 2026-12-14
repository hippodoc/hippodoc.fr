/**
 * Cotations : l'assistant au cabinet, devant le patient (src/lib/cotations/consultation.ts ; MIGRATION.md § 9.iy,
 * « l'assistant en consultation », 14 décembre 2026). La ligne du contexte, le secteur en clair, la tranche du
 * rendez-vous prévention qui donne l'âge, « Mes cas fréquents » (jamais l'âge, la relation, la garde, l'adresse, le
 * secteur, un montant ni une date).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coter, questionsUtiles } from '../moteur.ts';
import {
  AGE_DE_LA_TRANCHE, premiereEffaceeDuContexte, avecLeCas, avecLesReponsesDonnees, CAS_MAX, casDe, libelleDuCas, lireLesCas, QUESTIONS_REPLIEES, reponsesDuCas, resumeDuContexte, secteurEnClair,
} from '../consultation.ts';
import { avecLaSituation } from '../situations.ts';
import type { Base } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const BASE = MOTEUR as Base;
const utiles = (r: Record<string, unknown>) => questionsUtiles(BASE, r as never).map((q) => q.id);

test('la ligne du contexte : la date, le jour, l’heure et le territoire, les réponses qui ne sont pas le défaut marquées', () => {
  const r = { dateActe: '2026-12-14' };
  assert.deepEqual(resumeDuContexte(MOTEUR, r, '2026-12-14', utiles(r)), [
    { id: 'dateActe', texte: 'Aujourd’hui', change: false },
    { id: 'jour', texte: 'en semaine', change: false },
    { id: 'heure', texte: '8 h-19 h', change: false },
    { id: 'territoire', texte: 'métropole', change: false },
  ]);
  const nuit = { dateActe: '2026-12-13', jour: 'dimanche-ferie', heure: '21-24' };
  assert.deepEqual(resumeDuContexte(MOTEUR, nuit, '2026-12-14', utiles(nuit)).map((p) => [p.texte, p.change]), [
    ['Le 13 décembre 2026', true], ['dimanche ou férié', true], ['21 h-minuit', true], ['métropole', false],
  ]);
  // Outre-mer, l'outil ne cote pas : le jour et l'heure ne se posent plus, la ligne ne les dit plus.
  const drom = { dateActe: '2026-12-14', territoire: 'drom' };
  assert.deepEqual(resumeDuContexte(MOTEUR, drom, '2026-12-14', utiles(drom)).map((p) => p.texte), ['Aujourd’hui', 'outre-mer']);
  assert.deepEqual(resumeDuContexte(MOTEUR, {}, '2026-12-14', []), [{ id: 'dateActe', texte: 'Date à préciser', change: true }]);
  // Les quatre questions repliées sont bien celles de la base, en tête de la consultation.
  for (const id of QUESTIONS_REPLIEES) assert.ok(MOTEUR.questions.some((q) => q.id === id), id);
});

test('le secteur dit en clair : le défaut, le secteur 2 sans OPTAM', () => {
  assert.equal(secteurEnClair(undefined), 'Secteur 2 sans OPTAM · tarif opposable');
  assert.equal(secteurEnClair('s2'), 'Secteur 2 sans OPTAM · tarif opposable');
  assert.equal(secteurEnClair('s1'), 'Secteur 1, ou secteur 2 avec OPTAM');
});

test('la tranche du rendez-vous prévention donne l’âge (une seule fois), et rien d’autre ne se répond seul', () => {
  const age = MOTEUR.questions.find((q) => q.id === 'age')!;
  const tranche = MOTEUR.questions.find((q) => q.id === 'rdvTranche')!;
  for (const [t, a] of Object.entries(AGE_DE_LA_TRANCHE)) {
    assert.ok(tranche.options?.some((o) => o.valeur === t), t);
    assert.ok(age.options?.some((o) => o.valeur === a), a);
    const r = avecLesReponsesDonnees({ dateActe: '2026-12-14', actes: ['rdv'], rdvTranche: t }, 'rdvTranche', t);
    assert.equal(r.age, a, t);
    // L'âge donné va avec la tranche : jamais « l'âge et la tranche ne vont pas ensemble ».
    assert.equal(coter(BASE, r).lignes.map((l) => l.code).join(' '), 'RDV', t);
  }
  const autre = { dateActe: '2026-12-14', rdvTranche: 'autre' };
  assert.equal(avecLesReponsesDonnees(autre, 'rdvTranche', 'autre'), autre);
  const lieu = { dateActe: '2026-12-14', lieu: 'domicile' };
  assert.equal(avecLesReponsesDonnees(lieu, 'lieu', 'domicile'), lieu);
});

test('« Mes cas fréquents » : les actes et le lieu seulement, cinq au plus, distincts, le plus récent en tête', () => {
  const tout = { dateActe: '2026-12-14', lieu: 'domicile', age: '81-plus', relation: 'mt', garde: true, adresse: 'sas', secteur: 's1', actes: ['ecg', 'suture'], plaie: 'profonde-main' };
  const c = casDe(MOTEUR, tout);
  assert.deepEqual(c, { actes: ['ecg', 'suture'], lieu: 'domicile' });
  assert.deepEqual(Object.keys(c!).sort(), ['actes', 'lieu']);
  // Au cabinet sans acte : rien à rappeler.
  assert.equal(casDe(MOTEUR, { dateActe: '2026-12-14' }), null);
  assert.deepEqual(casDe(MOTEUR, { lieu: 'teleconsultation' }), { actes: [], lieu: 'teleconsultation' });
  let liste: ReturnType<typeof avecLeCas> = [];
  for (const actes of [['ecg'], ['suture'], ['frottis'], ['diu'], ['implant'], ['biopsie']]) liste = avecLeCas(liste, { actes, lieu: 'cabinet' });
  assert.equal(liste.length, CAS_MAX);
  assert.deepEqual(liste[0].actes, ['biopsie']);
  liste = avecLeCas(liste, { actes: ['frottis'], lieu: 'cabinet' });
  assert.deepEqual(liste.map((x) => x.actes[0]), ['frottis', 'biopsie', 'implant', 'diu', 'suture']);
  assert.equal(avecLeCas([{ actes: ['ecg', 'suture'], lieu: 'cabinet' }], { actes: ['suture', 'ecg'], lieu: 'cabinet' }).length, 1, 'même cas, autre ordre');
});

test('« Mes cas fréquents » lus sur l’appareil : un texte illisible, un acte retiré, un champ de plus s’ignorent', () => {
  assert.deepEqual(lireLesCas(MOTEUR, null), []);
  assert.deepEqual(lireLesCas(MOTEUR, '{'), []);
  assert.deepEqual(lireLesCas(MOTEUR, '{"actes":[]}'), []);
  const lus = lireLesCas(MOTEUR, JSON.stringify([
    { actes: ['ecg'], lieu: 'domicile', age: '81-plus' },
    { actes: ['acte-retire'], lieu: 'cabinet' },
    { actes: ['ecg'], lieu: 'lune' },
    { actes: [], lieu: 'cabinet' },
    { actes: ['ecg'], lieu: 'domicile' },
    { actes: ['frottis'], lieu: 'cabinet' },
  ]));
  assert.deepEqual(lus, [{ actes: ['ecg'], lieu: 'domicile' }, { actes: ['frottis'], lieu: 'cabinet' }]);
  assert.equal(JSON.stringify(lus).includes('age'), false);
});

test('un cas fréquent pré-remplit ses actes et son lieu comme une situation, jamais plus', () => {
  const avant = { dateActe: '2026-12-14', age: '0-5', actes: ['frottis'] };
  const apres = avecLaSituation(avant, { reponses: reponsesDuCas({ actes: ['ecg'], lieu: 'domicile' }) });
  assert.deepEqual(apres, { dateActe: '2026-12-14', age: '0-5', actes: ['frottis', 'ecg'], lieu: 'domicile' });
  assert.equal(libelleDuCas(MOTEUR, { actes: ['ecg', 'suture'], lieu: 'domicile' }, { ecg: 'ECG', suture: 'Suture' }), 'Domicile · ECG + Suture');
  assert.equal(libelleDuCas(MOTEUR, { actes: ['ecg'], lieu: 'cabinet' }, { ecg: 'ECG' }), 'ECG');
  assert.equal(libelleDuCas(MOTEUR, { actes: [], lieu: 'teleconsultation' }, {}), 'Téléconsultation');
  assert.equal(libelleDuCas(MOTEUR, { actes: ['oreille'], lieu: 'cabinet' }, {}), 'Bouchon de l\'oreille');
});

test('« Patient suivant » : la première question effacée de la consultation (l’adresse), sinon le haut de « Le patient »', async () => {
  const { patientSuivant } = await import('../etat.ts');
  const avant = { dateActe: '2026-12-14', heure: '19-20', adresse: 'sas', relation: 'autre-mt', age: '81-plus', actes: ['ecg'] };
  assert.equal(premiereEffaceeDuContexte(MOTEUR, avant, patientSuivant(avant)), 'adresse');
  const sansContexte = { dateActe: '2026-12-14', lieu: 'domicile', relation: 'mt', actes: ['ecg'] };
  assert.equal(premiereEffaceeDuContexte(MOTEUR, sansContexte, patientSuivant(sansContexte)), null);
});
