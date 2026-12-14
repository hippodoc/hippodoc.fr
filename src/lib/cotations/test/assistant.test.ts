/**
 * Cotations (plan 2, tâche 5) : ce que l'îlot « Ma consultation » calcule sans dessiner (`assistant.ts`) :
 * les réponses au montage (adresse, réponses d'une page d'acte, secteur retenu, date du jour, jour tiré de
 * la date), la date changée, la suggestion de nuit (jamais appliquée seule), la recherche d'un acte, les
 * trois groupes de questions et ce que l'événement `cotations_contexte` emporte.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coter, questionsUtiles } from '../moteur.ts';
import {
  ACTES_FREQUENTS, chercherActes, codesDesActes, contexteMesure, groupesDeQuestions, heureEnClair, jourDeLaDate, reponsesAuMontage,
  avecDate, DUREE_HEURE_DE_NUIT, heureDeNuitEchue, horlogeRelue, lienSansDate, nouvelleJournee, NOUVELLE_JOURNEE, suggestionDeNuit, suggestionDuJour, trancheDeLHeure, valeurAffichee,
} from '../assistant.ts';
import { signalDuJourDuLien } from '../dates.ts';
import { SYNONYMES } from '../../../data/cotations/synonymes.ts';
import type { Base } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const BASE = MOTEUR as Base;

test('montage : la date du jour, et le jour laissé au défaut (jamais d\'argent tiré de l\'horloge)', () => {
  // Lundi 14 décembre 2026 : rien ne s'ajoute aux défauts.
  const lundi = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14' });
  assert.deepEqual(lundi, { reponses: { dateActe: '2026-12-14' }, jourDonne: false });
  assert.equal(coter(BASE, lundi.reponses).lignes.map((l) => l.code).join(' '), 'G');
  // Un dimanche, un jour férié, un samedi : la date du jour ne répond pas au jour (une suggestion le propose).
  for (const jour of ['2026-12-13', '2026-12-25', '2026-12-12']) {
    const m = reponsesAuMontage({ base: MOTEUR, aujourdhui: jour });
    assert.deepEqual(m.reponses, { dateActe: jour }, jour);
    assert.equal(coter(BASE, m.reponses).lignes.map((l) => l.code).join(' '), 'G', jour);
  }
});

test('montage : l\'adresse l\'emporte sur les réponses de la page ; une date donnée donne le jour, sauf jour donné', () => {
  const m = reponsesAuMontage({
    base: MOTEUR, aujourdhui: '2026-12-14', preRempli: { actes: ['ecg'], lieu: 'cabinet' },
    adresse: '?dateActe=2026-12-14&jour=pont&lieu=domicile&age=99',
  });
  // Un lundi, mais « pont » donné : il reste (la date ne dit pas le pont).
  assert.deepEqual(m, { reponses: { actes: ['ecg'], lieu: 'domicile', dateActe: '2026-12-14', jour: 'pont' }, jourDonne: true });
  // Un dimanche avec « du lundi au vendredi » dans le lien : il reste, et le moteur cote G seul.
  const o = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', adresse: '?jour=ouvre&dateActe=2026-12-20' });
  assert.deepEqual(o, { reponses: { dateActe: '2026-12-20', jour: 'ouvre' }, jourDonne: true });
  assert.deepEqual(coter(BASE, o.reponses).lignes.map((l) => l.code), ['G']);
  // La date portée par le lien, sans jour : le jour en est tiré.
  const d = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', adresse: '?dateActe=2026-12-13' });
  assert.deepEqual(d, { reponses: { dateActe: '2026-12-13', jour: 'dimanche-ferie' }, jourDonne: false });
  // Une date donnée par la page aussi ; une date invalide : la date du jour, et pas de jour.
  assert.equal(reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', preRempli: { dateActe: '2026-12-19' } }).reponses.jour, 'samedi-matin');
  const p = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', preRempli: { dateActe: '2026-02-30' } });
  assert.deepEqual(p.reponses, { dateActe: '2026-12-14' });
});

test('jour : une suggestion d\'un appui quand la date du jour n\'est pas un jour ouvré', () => {
  const r = (date: string) => ({ dateActe: date });
  assert.deepEqual(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-13'), '2026-12-13', true), {
    reponse: 'dimanche-ferie', badge: 'aujourd\'hui', texte: 'Nous sommes dimanche : un dimanche ou un jour férié ?',
  });
  assert.deepEqual(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-25'), '2026-12-25', true), {
    reponse: 'dimanche-ferie', badge: 'aujourd\'hui', texte: 'Nous sommes un jour férié : un dimanche ou un jour férié ?',
  });
  assert.deepEqual(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-12'), '2026-12-12', true), {
    reponse: 'samedi-matin', badge: 'aujourd\'hui', texte: 'Nous sommes samedi : le samedi avant midi ?',
  });
  assert.equal(suggestionDuJour(MOTEUR, { heures: 14, minutes: 0 }, r('2026-12-12'), '2026-12-12', true)?.reponse, 'samedi-aprem');
  // Un jour ouvré, un jour déjà répondu, un acte d'un autre jour, la question cachée : rien.
  assert.equal(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-14'), '2026-12-14', true), null);
  assert.equal(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, { dateActe: '2026-12-13', jour: 'ouvre' }, '2026-12-13', true), null);
  assert.equal(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-12'), '2026-12-13', true), null);
  assert.equal(suggestionDuJour(MOTEUR, { heures: 10, minutes: 0 }, r('2026-12-13'), '2026-12-13', false), null);
});

test('montage : le secteur retenu sur l\'appareil, s\'il est valide et que rien d\'autre ne le donne', () => {
  assert.equal(reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', secteurRetenu: 's1' }).reponses.secteur, 's1');
  assert.equal(reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', secteurRetenu: 's3' }).reponses.secteur, undefined);
  assert.equal(reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', secteurRetenu: null }).reponses.secteur, undefined);
  const a = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', secteurRetenu: 's1', adresse: '?secteur=s2' });
  // « s2 » est le défaut : l'adresse ne le porte pas, le secteur retenu vaut.
  assert.equal(a.reponses.secteur, 's1');
  const b = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', secteurRetenu: 's2', preRempli: { secteur: 's1' } });
  assert.equal(b.reponses.secteur, 's1');
});

test('date changée : le jour suit la date tant qu\'il n\'a pas été donné', () => {
  assert.deepEqual(avecDate({ dateActe: '2026-12-14', jour: 'ouvre', age: '0-5' }, '2026-12-13', false), { dateActe: '2026-12-13', jour: 'dimanche-ferie', age: '0-5' });
  assert.deepEqual(avecDate({ dateActe: '2026-12-14', jour: 'pont' }, '2026-12-13', true), { dateActe: '2026-12-13', jour: 'pont' });
  // Une date effacée : le jour ne bouge pas (le moteur réclame la date).
  assert.deepEqual(avecDate({ dateActe: '2026-12-13', jour: 'dimanche-ferie' }, '', false), { dateActe: '', jour: 'dimanche-ferie' });
  assert.equal(jourDeLaDate('2026-12-14'), 'ouvre');
  assert.equal(jourDeLaDate('2026-12-12'), 'samedi-matin');
  assert.equal(jourDeLaDate('pas une date'), 'ouvre');
});

test('heure : les tranches de la base', () => {
  const cas: [number, number, string][] = [[8, 0, 'jour'], [18, 59, 'jour'], [19, 0, '19-20'], [20, 30, '20-21'], [21, 0, '21-24'], [23, 59, '21-24'], [0, 0, '0-6'], [5, 59, '0-6'], [6, 0, '6-8'], [7, 59, '6-8']];
  for (const [h, m, t] of cas) assert.equal(trancheDeLHeure(h, m), t, `${h}:${m}`);
  const heure = MOTEUR.questions.find((q) => q.id === 'heure');
  for (const [, , t] of cas) assert.ok(heure?.options?.some((o) => o.valeur === t), t);
  assert.equal(heureEnClair(23, 40), '23 h 40');
  assert.equal(heureEnClair(0, 5), '0 h 05');
});

test('nuit : une suggestion d\'un appui, jamais une réponse', () => {
  const r = { dateActe: '2026-12-14' };
  const s = suggestionDeNuit({ heures: 23, minutes: 40 }, r, '2026-12-14', true);
  assert.deepEqual(s, { tranche: '21-24', badge: 'il est 23 h 40', texte: 'Il est 23 h 40 : nuit ?' });
  assert.deepEqual(suggestionDeNuit({ heures: 19, minutes: 5 }, r, '2026-12-14', true), { tranche: '19-20', badge: 'il est 19 h 05', texte: 'Il est 19 h 05 : de 19 h à 20 h ?' });
  assert.equal(suggestionDeNuit({ heures: 10, minutes: 0 }, r, '2026-12-14', true), null);
  // Acte d'un autre jour, heure déjà répondue, question cachée : rien.
  assert.equal(suggestionDeNuit({ heures: 23, minutes: 40 }, { dateActe: '2026-12-13' }, '2026-12-14', true), null);
  assert.equal(suggestionDeNuit({ heures: 23, minutes: 40 }, { ...r, heure: 'jour' }, '2026-12-14', true), null);
  assert.equal(suggestionDeNuit({ heures: 23, minutes: 40 }, r, '2026-12-14', false), null);
  // Les réponses ne changent pas : le moteur cote toujours G sans majoration.
  assert.equal(coter(BASE, r).lignes.map((l) => l.code).join(' '), 'G');
});

test('actes : les huit pastilles existent dans la base, la recherche lit libellés, synonymes et codes', () => {
  const actes = MOTEUR.questions.find((q) => q.id === 'actes');
  const valeurs = new Set(actes?.options?.map((o) => o.valeur));
  assert.equal(ACTES_FREQUENTS.length, 8);
  for (const a of ACTES_FREQUENTS) assert.ok(valeurs.has(a.valeur), a.valeur);
  for (const id of Object.keys(SYNONYMES)) assert.ok(valeurs.has(id), `synonyme d'un acte inconnu : ${id}`);
  const codes = codesDesActes(MOTEUR);
  // Le supplément de l'ECG à domicile (YYYY490) trouve l'ECG : un forfait de la CCAM, pas une majoration.
  assert.deepEqual(codes.ecg, ['DEQP003', 'YYYY490']);
  // Les actes des plaquettes de MG France (14 décembre 2026) se trouvent par les mots du médecin.
  assert.deepEqual(chercherActes(MOTEUR, 'test cognitif'), ['test-evaluation']);
  assert.deepEqual(chercherActes(MOTEUR, 'MMS'), ['test-evaluation']);
  assert.deepEqual(chercherActes(MOTEUR, 'Hamilton'), ['test-evaluation']);
  assert.deepEqual(chercherActes(MOTEUR, 'cérumen'), ['oreille']);
  assert.deepEqual(chercherActes(MOTEUR, 'surdité'), ['depistage-enfant']);
  assert.deepEqual(chercherActes(MOTEUR, 'Lang'), ['depistage-enfant']);
  assert.deepEqual(chercherActes(MOTEUR, 'attelle'), ['traumatologie']);
  assert.deepEqual(chercherActes(MOTEUR, 'contention'), ['traumatologie']);
  assert.deepEqual(chercherActes(MOTEUR, 'MADP001'), ['traumatologie']);
  assert.deepEqual(chercherActes(MOTEUR, 'panaris'), ['petit-geste']);
  // Majorations et indemnités ne désignent pas un acte (MD, IK : une visite longue, pas que).
  assert.ok(!codes['visite-longue'].includes('IK') && codes['visite-longue'].includes('VL'));
  assert.deepEqual(chercherActes(MOTEUR, 'deqp'), ['ecg']);
  assert.deepEqual(chercherActes(MOTEUR, 'Sterilet'), ['diu']);
  assert.deepEqual(chercherActes(MOTEUR, 'electrocardio'), ['ecg']);
  assert.ok(chercherActes(MOTEUR, 'MDPH').includes('dossier'));
  assert.ok(chercherActes(MOTEUR, 'téléexpertise').length === 2);
  assert.deepEqual(chercherActes(MOTEUR, ''), []);
  assert.deepEqual(chercherActes(MOTEUR, '   '), []);
  assert.deepEqual(chercherActes(MOTEUR, 'zzzz'), []);
  // Plusieurs mots : tous doivent se trouver.
  assert.deepEqual(chercherActes(MOTEUR, 'visite palliatifs'), ['soins-palliatifs']);
});

test('groupes : contexte, patient, actes, dans l\'ordre de la base, sans rien perdre', () => {
  const q = questionsUtiles(BASE, { dateActe: '2026-12-14', actes: ['suture'], lieu: 'domicile' });
  const g = groupesDeQuestions(q);
  assert.deepEqual([...g.contexte, ...g.patient, ...g.actes].map((x) => x.id), q.map((x) => x.id));
  assert.equal(g.patient[0]?.id, 'age');
  assert.equal(g.actes[0]?.id, 'actes');
  assert.ok(g.contexte.some((x) => x.id === 'lieu'));
});

test('valeur affichée et mesure du contexte : jamais l\'âge, jamais la relation', () => {
  const age = MOTEUR.questions.find((q) => q.id === 'age');
  const relation = MOTEUR.questions.find((q) => q.id === 'relation');
  assert.ok(age && relation);
  assert.equal(valeurAffichee(age, {}), '26-79');
  assert.equal(valeurAffichee(age, { age: '99' }), '26-79');
  assert.equal(valeurAffichee(relation, {}), undefined); // « à préciser » : aucun choix coché
  const m = contexteMesure(MOTEUR, { lieu: 'domicile', garde: true, age: '0-5', relation: 'mt' });
  assert.deepEqual(m, { lieu: 'domicile', jour: 'ouvre', heure: 'jour', garde: true });
});

// ——— Relecture finale (I5) : une nuit ou un dimanche qui survit au lendemain ———

test('nouvelle journée : l\'acte daté de l\'ancien aujourd\'hui passe au nouveau, jour et heure à leur défaut', () => {
  // Dimanche soir, 23 h 40 : dimanche et nuit cochés ; l'onglet revient lundi matin.
  const dimanche = { dateActe: '2026-12-13', jour: 'dimanche-ferie', heure: '21-24', lieu: 'domicile', age: '0-5', actes: ['ecg'] };
  const r = nouvelleJournee(dimanche, '2026-12-13', '2026-12-14');
  assert.equal(r.remis, true);
  assert.deepEqual(r.reponses, { dateActe: '2026-12-14', lieu: 'domicile', age: '0-5', actes: ['ecg'] });
  assert.deepEqual(dimanche.actes, ['ecg'], 'les réponses d\'avant ne bougent pas');
  // Lundi : plus aucune majoration du dimanche ni de la nuit.
  assert.deepEqual(coter(BASE, r.reponses).lignes.map((l) => l.code).filter((c) => /^(MD|MN|F|CRN|CRD|CRM)/.test(c)), []);
  assert.equal(NOUVELLE_JOURNEE, 'Nouvelle journée : jour et heure remis à zéro.');
});

test('nouvelle journée : un acte daté à la main (un autre jour) ne bouge pas ; le même jour, rien', () => {
  const autre = { dateActe: '2026-12-06', jour: 'dimanche-ferie', heure: '21-24' };
  assert.deepEqual(nouvelleJournee(autre, '2026-12-13', '2026-12-14'), { reponses: autre, remis: false });
  const meme = { dateActe: '2026-12-13', jour: 'dimanche-ferie' };
  assert.deepEqual(nouvelleJournee(meme, '2026-12-13', '2026-12-13'), { reponses: meme, remis: false });
});

test('lien sans date : il porte un jour, la date est celle du jour ; avec sa date, ou sans jour, non', () => {
  assert.equal(lienSansDate(MOTEUR, '?jour=dimanche-ferie&heure=21-24'), true);
  assert.equal(lienSansDate(MOTEUR, '?jour=dimanche-ferie&dateActe=2026-12-13'), false);
  assert.equal(lienSansDate(MOTEUR, '?heure=21-24&age=0-5'), false);
  assert.equal(lienSansDate(MOTEUR, '?jour=pas-un-jour'), false);
  assert.equal(lienSansDate(MOTEUR, ''), false);
  assert.equal(lienSansDate(MOTEUR, null), false);
});

test('lien sans date : un jour qui n\'est pas celui que donne la date du jour se signale (même le dimanche reçu un lundi)', () => {
  const texte = 'Ce lien ne dit pas la date de l\'acte : la date du jour est retenue, et le jour reçu ne lui correspond pas. Vérifie le jour.';
  // Un lien d'un dimanche soir, ouvert le lundi : « dimanche ou jour férié » se signale.
  assert.deepEqual(signalDuJourDuLien('2026-12-14', 'dimanche-ferie'), { code: 'lien-sans-date', texte });
  assert.deepEqual(signalDuJourDuLien('2026-12-14', 'samedi-aprem'), { code: 'lien-sans-date', texte });
  assert.deepEqual(signalDuJourDuLien('2026-12-13', 'ouvre'), { code: 'lien-sans-date', texte });
  // Le jour qui va avec la date : rien (le samedi, matin ou après-midi).
  assert.equal(signalDuJourDuLien('2026-12-13', 'dimanche-ferie'), null);
  assert.equal(signalDuJourDuLien('2026-12-12', 'samedi-aprem'), null);
  assert.equal(signalDuJourDuLien('2026-12-12', 'samedi-matin'), null);
  assert.equal(signalDuJourDuLien('2026-12-14', 'ouvre'), null);
  assert.equal(signalDuJourDuLien('2026-12-14', undefined), null);
  assert.equal(signalDuJourDuLien('2026-02-30', 'dimanche-ferie'), null);
});

// ——— Plan 3, tâche 1 : une heure de nuit répondue ne survit pas six heures ———

test('heure de nuit : répondue il y a plus de 6 heures, jour et heure reviennent à leur défaut (même message que la nouvelle journée)', () => {
  const h = 3_600_000;
  assert.equal(DUREE_HEURE_DE_NUIT, 6 * h);
  // Lundi, 0 h 30 : « de minuit à 6 h » ; l'onglet revient à 7 h 10, le même jour.
  const nuit = { dateActe: '2026-12-14', jour: 'ouvre', heure: '0-6', lieu: 'domicile', age: '0-5', actes: ['ecg'] };
  const t0 = Date.UTC(2026, 11, 14, 0, 30);
  const r = heureDeNuitEchue(nuit, '2026-12-14', t0, t0 + 6 * h + 60_000);
  assert.equal(r.remis, true);
  assert.deepEqual(r.reponses, { dateActe: '2026-12-14', lieu: 'domicile', age: '0-5', actes: ['ecg'] });
  assert.equal(nuit.heure, '0-6', 'les réponses d\'avant ne bougent pas');
  // Six heures pile, ou moins : rien.
  assert.equal(heureDeNuitEchue(nuit, '2026-12-14', t0, t0 + 6 * h).remis, false);
  assert.equal(heureDeNuitEchue(nuit, '2026-12-14', t0, t0 + h).remis, false);
  // « de 19 h à 20 h » aussi (toute tranche autre que « de 8 h à 19 h »).
  assert.equal(heureDeNuitEchue({ ...nuit, heure: '19-20' }, '2026-12-14', t0, t0 + 7 * h).remis, true);
});

test('heure de nuit : de jour, sans heure répondue, sans date de réponse, ou un acte daté d\'un autre jour, rien ne bouge', () => {
  const h = 3_600_000;
  const t0 = Date.UTC(2026, 11, 14, 0, 30);
  for (const [reponses, repondueA] of [
    [{ dateActe: '2026-12-14', heure: 'jour' }, t0],
    [{ dateActe: '2026-12-14', jour: 'ouvre' }, t0],
    [{ dateActe: '2026-12-14', heure: '21-24' }, null],
    [{ dateActe: '2026-12-06', jour: 'dimanche-ferie', heure: '21-24' }, t0],
  ] as const) {
    assert.deepEqual(heureDeNuitEchue(reponses, '2026-12-14', repondueA, t0 + 9 * h), { reponses, remis: false }, JSON.stringify(reponses));
  }
});

test('horlogeRelue (retour sur l’onglet et chaque réponse) : nouvelle journée d’abord, sinon heure de nuit échue, sinon rien', () => {
  const h = 3_600_000;
  const t0 = Date.UTC(2026, 11, 14, 0, 30);
  const nuit = { dateActe: '2026-12-14', jour: 'ouvre', heure: '0-6', lieu: 'domicile' };
  // Onglet resté ouvert et au premier plan : à la réponse suivante, 7 heures après, l'heure de nuit tombe.
  assert.deepEqual(horlogeRelue(nuit, '2026-12-14', '2026-12-14', t0, t0 + 7 * h), { reponses: { dateActe: '2026-12-14', lieu: 'domicile' }, remis: true });
  assert.deepEqual(horlogeRelue(nuit, '2026-12-14', '2026-12-14', t0, t0 + h), { reponses: nuit, remis: false });
  // Le lendemain : la nouvelle journée.
  const r = horlogeRelue(nuit, '2026-12-14', '2026-12-15', t0, t0 + 25 * h);
  assert.equal(r.remis, true);
  assert.equal(r.reponses.dateActe, '2026-12-15');
  // Un acte daté d'un autre jour ne bouge pas.
  const autre = { ...nuit, dateActe: '2026-12-01' };
  assert.deepEqual(horlogeRelue(autre, '2026-12-14', '2026-12-15', t0, t0 + 25 * h), { reponses: autre, remis: false });
});
