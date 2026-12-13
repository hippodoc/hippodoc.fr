/**
 * Cotations (plan 2, tâche 3) : l'état de l'assistant (`etat.ts`). L'adresse partageable (aller-retour,
 * réponses invalides ou périmées ignorées : « Review Focus » 1 du plan), « Patient suivant », et les douze
 * situations « trois appuis au plus » de la carte (`outils/cotations/carte.md` § 5) rejouées sur la base de
 * l'îlot (`moteur.json`).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { coter } from '../moteur.ts';
import { appuisDepuisLesDefauts, CONTEXTE, depuisAdresse, patientSuivant, SECTEUR_RETENU, versAdresse } from '../etat.ts';
import type { Base, Reponses } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const BASE_MOTEUR = MOTEUR as Base; // le moteur ne lit jamais `releves`

test('adresse : aller-retour, seulement ce qui diffère du défaut, dans l\'ordre des questions', () => {
  const r: Reponses = {
    actes: ['frottis', 'ecg'], age: '0-5', dateActe: '2026-03-02', lieu: 'domicile', garde: true, distanceAller: 12,
    heure: 'jour', memeAgglomeration: true, secteur: 's1',
  };
  const adresse = versAdresse(MOTEUR, r);
  assert.equal(adresse, '?dateActe=2026-03-02&lieu=domicile&garde=oui&age=0-5&actes=ecg,frottis&distanceAller=12&secteur=s1');
  assert.deepEqual(depuisAdresse(MOTEUR, adresse), {
    dateActe: '2026-03-02', lieu: 'domicile', garde: true, age: '0-5', actes: ['ecg', 'frottis'], distanceAller: 12, secteur: 's1',
  });
  // Un « non » qui n'est pas le défaut s'écrit et se relit.
  const non = { dateActe: '2026-03-02', memeAgglomeration: false };
  assert.equal(versAdresse(MOTEUR, non), '?dateActe=2026-03-02&memeAgglomeration=non');
  assert.deepEqual(depuisAdresse(MOTEUR, versAdresse(MOTEUR, non)), non);
  // Sans « ? » aussi, et une adresse encodée par un navigateur.
  assert.deepEqual(depuisAdresse(MOTEUR, 'lieu=domicile&actes=ecg%2Cfrottis'), { lieu: 'domicile', actes: ['ecg', 'frottis'] });
});

test('adresse : le jour s\'écrit quand il n\'est pas celui que la date donne, la date du jour ne s\'écrit pas', () => {
  // Dimanche 20 décembre 2026 avec « du lundi au vendredi » : le jour s'écrit, même au défaut, et se relit.
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-20', jour: 'ouvre' }), '?dateActe=2026-12-20&jour=ouvre');
  assert.deepEqual(depuisAdresse(MOTEUR, '?jour=ouvre&dateActe=2026-12-20'), { dateActe: '2026-12-20', jour: 'ouvre' });
  assert.deepEqual(coter(BASE_MOTEUR, depuisAdresse(MOTEUR, '?jour=ouvre&dateActe=2026-12-20')).lignes.map((l) => l.code), ['G']);
  // Le jour que la date donne ne s'écrit pas : le lien le retrouve par sa date.
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-20', jour: 'dimanche-ferie' }), '?dateActe=2026-12-20');
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-19', jour: 'samedi-matin' }), '?dateActe=2026-12-19');
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-19', jour: 'samedi-aprem' }), '?dateActe=2026-12-19&jour=samedi-aprem');
  // Un dimanche sans réponse au jour : c'est le défaut (« du lundi au vendredi ») qui part.
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-20' }), '?dateActe=2026-12-20&jour=ouvre');
  // La date du jour ne s'écrit pas (un rechargement n'est pas un lien) ; le jour suit alors la règle du défaut.
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-14', age: '0-5' }, '2026-12-14'), '?age=0-5');
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-14', jour: 'ouvre' }, '2026-12-14'), '');
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-13', jour: 'dimanche-ferie' }, '2026-12-13'), '?jour=dimanche-ferie');
  assert.equal(versAdresse(MOTEUR, { dateActe: '2026-12-13', jour: 'ouvre' }, '2026-12-14'), '?dateActe=2026-12-13&jour=ouvre');
  // Le jour seul, au défaut, se relit aussi (rien d'autre que `jour` ne se relit à son défaut).
  assert.deepEqual(depuisAdresse(MOTEUR, '?jour=ouvre&lieu=cabinet'), { jour: 'ouvre' });
});

test('adresse : tout ce qui n\'est pas une réponse valide est ignoré, rien n\'ajoute d\'argent', () => {
  assert.deepEqual(depuisAdresse(MOTEUR, '?age=99&actes=ecg,inconnu&dateActe=2026-02-30'), { actes: ['ecg'] });
  assert.deepEqual(depuisAdresse(MOTEUR, ''), {});
  assert.deepEqual(depuisAdresse(MOTEUR, '?'), {});
  assert.equal(versAdresse(MOTEUR, {}), '');
  // Question inconnue, option renommée, oui-non mal écrit, nombre hors bornes ou décimal, liste vide.
  const perime = '?inconnue=1&lieu=visite&garde=true&urgence=1&distanceAller=301&zoneMontagne=&actes=,&heure=21-24&heure=0-6';
  assert.deepEqual(depuisAdresse(MOTEUR, perime), { heure: '21-24' });
  assert.deepEqual(depuisAdresse(MOTEUR, '?distanceAller=2.5'), {});
  assert.deepEqual(depuisAdresse(MOTEUR, '?distanceAller=-1'), {});
  assert.deepEqual(depuisAdresse(MOTEUR, '?distanceAller=7'), { distanceAller: 7 });
  // Une réponse égale au défaut ne s'écrit pas et ne se relit pas.
  assert.deepEqual(depuisAdresse(MOTEUR, '?lieu=cabinet&garde=non&actes='), {});
  assert.equal(versAdresse(MOTEUR, { lieu: 'cabinet', garde: false, actes: [], inconnue: 'x', age: 99 } as unknown as Reponses), '');
  // Une adresse périmée ne coûte rien : sans date valide, le moteur réclame la date, et non une ligne.
  assert.equal(coter(BASE_MOTEUR, depuisAdresse(MOTEUR, '?age=99&dateActe=2026-02-30')).statut, 'non-couvert');
});

test('« Patient suivant » : garde les huit réponses du contexte, efface le patient et les actes', () => {
  assert.deepEqual([...CONTEXTE], ['dateActe', 'territoire', 'lieu', 'jour', 'heure', 'garde', 'secteur', 'zoneMontagne']);
  assert.equal(SECTEUR_RETENU, 'hippodoc.cotations.secteur');
  const contexte: Reponses = {
    dateActe: '2026-03-08', territoire: 'drom', lieu: 'domicile', jour: 'dimanche-ferie', heure: '21-24', garde: true, secteur: 's1',
    zoneMontagne: 'un-seul',
  };
  const avant: Reponses = { ...contexte, age: '0-5', relation: 'mt', actes: ['suture'], plaie: 'profonde-main', urgence: true, rangDomicile: 'premier' };
  const apres = patientSuivant(avant);
  assert.deepEqual(apres, contexte);
  assert.notEqual(apres, avant);
  assert.deepEqual(patientSuivant({ age: '0-5' }), {});
});

/**
 * Les douze situations de la carte (§ 5) : les réponses du cas d'école que la carte nomme
 * (`outils/cotations/cas/*.json`), la cotation de la carte, et le nombre d'appuis depuis les réglages de départ.
 */
const SITUATIONS: { n: number; cas: string; reponses: Reponses; lignes: [string, number][]; nePasAjouter?: string[]; appuis: number }[] = [
  { n: 1, cas: 'a1-adulte', appuis: 0, lignes: [['G', 30]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', age: '26-79' } },
  { n: 2, cas: 'a2-enfant-moins-6-ans', appuis: 1, lignes: [['G', 30], ['MEG', 5]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', age: '0-5' } },
  { n: 3, cas: 'c1-tc-mt', appuis: 2, lignes: [['TCG', 25]],
    reponses: { dateActe: '2026-03-02', lieu: 'teleconsultation', jour: 'ouvre', heure: 'jour', relation: 'mt', age: '26-79' } },
  { n: 4, cas: 'f1-cabinet-21-24', appuis: 1, lignes: [['G', 30], ['MHP', 5]],
    reponses: { dateActe: '2026-03-03', lieu: 'cabinet', garde: false, jour: 'ouvre', heure: '21-24', urgence: false } },
  { n: 5, cas: 'b3-visite-justifiee', appuis: 3, lignes: [['VG', 30], ['MD', 10]],
    reponses: { dateActe: '2026-03-02', lieu: 'domicile', jour: 'ouvre', heure: 'jour', rangDomicile: 'premier', justifiee: true, memeAgglomeration: true } },
  { n: 6, cas: 'i1-ecg-s1', appuis: 2, lignes: [['G', 30], ['DEQP003', 14.77]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', actes: ['ecg'], secteur: 's1' } },
  { n: 7, cas: 'i13-pose-sterilet', appuis: 2, lignes: [['G', 30], ['JKLD001', 38.4]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', actes: ['diu'], diuGeste: 'pose' } },
  { n: 8, cas: 'd1-sas-autre-mt', appuis: 2, lignes: [['G', 30], ['SNP', 15]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', adresse: 'sas', relation: 'autre-mt' } },
  { n: 9, cas: 'e1-garde-cabinet-21-24', appuis: 2, lignes: [['G', 30], ['CRN', 42.5]], nePasAjouter: ['MHP', 'MN'],
    reponses: { dateActe: '2026-03-03', lieu: 'cabinet', garde: true, jour: 'ouvre', heure: '21-24' } },
  // Le cas i28 répond aussi « secteur 1 » (pour le montant S1 de QZJA002 dans « Ne pas ajouter ») : la carte compte
  // trois appuis (suture, plaie, longueur), la cotation est la même au secteur par défaut.
  { n: 10, cas: 'i28-petite-suture', appuis: 3, lignes: [['G', 30]], nePasAjouter: ['QZJA002'],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', actes: ['suture'], plaie: 'superficielle-ailleurs',
      plaieLongueur: 'moins-3', soinsUrgence: false } },
  { n: 11, cas: 'a4-81-ans-sans-mt-s1', appuis: 3, lignes: [['G', 30], ['MOP', 5]],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', age: '81-plus', relation: 'sans-mt', secteur: 's1' } },
  { n: 12, cas: 'g1-coe-9e-mois', appuis: 3, lignes: [['COE', 60]], nePasAjouter: ['G', 'MEG'],
    reponses: { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', age: '0-5', actes: ['examen-enfant'], examenEnfant: 'coe-8-10m' } },
];

for (const s of SITUATIONS) {
  test(`situation n° ${s.n} de la carte (${s.cas}) : sa cotation, en ${s.appuis} appui(s) au plus depuis les défauts`, () => {
    const r = coter(BASE_MOTEUR, s.reponses);
    assert.equal(r.statut, 'ok');
    assert.deepEqual(r.lignes.map((l) => [l.code, l.montant]), s.lignes);
    assert.equal(r.total, Math.round(s.lignes.reduce((t, [, m]) => t + m * 100, 0)) / 100);
    if (s.nePasAjouter) assert.deepEqual(r.nePasAjouter.map((x) => x.code).sort(), [...s.nePasAjouter].sort());
    const appuis = appuisDepuisLesDefauts(MOTEUR, s.reponses);
    assert.equal(appuis, s.appuis);
    assert.ok(appuis <= 3);
    // Et par l'adresse : la même cotation, le même compte.
    const relue = depuisAdresse(MOTEUR, versAdresse(MOTEUR, s.reponses));
    assert.deepEqual(coter(BASE_MOTEUR, relue).lignes.map((l) => [l.code, l.montant]), s.lignes);
    assert.equal(appuisDepuisLesDefauts(MOTEUR, relue), s.appuis);
  });
}

test('appuis : la date ne compte pas, une réponse cachée non plus, chaque acte coché compte', () => {
  assert.equal(appuisDepuisLesDefauts(MOTEUR, { dateActe: '2026-03-02' }), 0);
  // « justifiee » n'est utile qu'en visite : au cabinet, elle reste dans l'état mais ne compte pas.
  assert.equal(appuisDepuisLesDefauts(MOTEUR, { dateActe: '2026-03-02', justifiee: true }), 0);
  assert.equal(appuisDepuisLesDefauts(MOTEUR, { dateActe: '2026-03-02', actes: ['ecg', 'frottis'] }), 2);
});
