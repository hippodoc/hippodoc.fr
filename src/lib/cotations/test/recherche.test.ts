/**
 * Cotations (plan 3, tâche 4) : la recherche rapide du moyeu (src/lib/cotations/recherche.ts). Une seule façon de
 * chercher : la même normalisation et la même règle que « Un autre acte » (chaque mot tapé commence un mot du libellé,
 * d'un synonyme ou d'un code ; sans accents ni casse). Résultats dans l'ordre : situations, actes, lignes du tableau.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITUATIONS } from '../../../data/cotations/situations.ts';
import { chercher, mots, normaliser, questionsEnAttente, rechercheRapide } from '../recherche.ts';
import { MOTS_DES_QUESTIONS } from '../../../data/cotations/synonymes.ts';
import { chercherActes } from '../assistant.ts';
import type { Base } from '../types.ts';

const MOTEUR: Base = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const premier = (texte: string) => {
  const r = rechercheRapide(MOTEUR, SITUATIONS, texte);
  return r[0] && `${r[0].sorte}:${r[0].id}`;
};

test('la normalisation et la règle de correspondance sont celles de « Un autre acte »', () => {
  assert.equal(normaliser('Électro’Cœur'), 'electro coeur');
  assert.deepEqual(mots("Sortie d'hospit."), ['sortie', 'd', 'hospit']);
  assert.equal(chercher(['bilan', 'prev'], mots('Mon bilan prévention')), true);
  assert.equal(chercher(['prev', 'bilan'], mots('bilan prévention')), true, 'dans n’importe quel ordre');
  assert.equal(chercher(['ilan'], mots('bilan')), false, 'au début d’un mot seulement');
  assert.deepEqual(chercherActes(MOTEUR, 'Sterilet'), ['diu']);
});

test('chaque code de la base se trouve par son code, en ligne du tableau, en tête des lignes', () => {
  for (const c of MOTEUR.codes) {
    const lignes = rechercheRapide(MOTEUR, SITUATIONS, c.code.toLowerCase()).filter((x) => x.sorte === 'ligne');
    assert.equal(lignes[0]?.id, c.code, c.code);
    assert.equal(lignes[0]?.ancre, `code-${c.code.toLowerCase()}`);
  }
});

test('les mots du médecin mènent au bon premier résultat', () => {
  assert.equal(premier('MSH'), 'situation:apres-hospit');
  assert.equal(premier("sortie d'hospit"), 'situation:apres-hospit');
  assert.equal(premier('bilan prévention'), 'situation:rdv');
  assert.equal(premier('SAS'), 'situation:sas');
  assert.equal(premier('RDV'), 'situation:rdv');
  assert.equal(premier('TND'), 'situation:cte');
  assert.equal(premier('avis de consultant'), 'situation:apc');
  assert.equal(premier('ase'), 'acte:ase', 'un acte sans situation');
  assert.equal(premier('DEQP003'), 'acte:ecg');
  assert.equal(premier('MCG'), 'question:relation', 'une majoration du contexte : sa question, jamais une réponse');
  assert.equal(premier('ASE'), 'acte:ase');
});

test('les mots du contexte et les codes du contexte mènent à la question, jamais à une réponse ni d’abord au tableau (§ 9.iy, R4)', () => {
  const utiles = ['dateActe', 'territoire', 'lieu', 'jour', 'heure', 'adresse', 'age', 'relation', 'actes', 'secteur'];
  const r = (t: string) => rechercheRapide(MOTEUR, SITUATIONS, t, utiles);
  const tete = (t: string) => r(t)[0] && `${r(t)[0].sorte}:${r(t)[0].id}`;
  assert.equal(tete('ecg'), 'acte:ecg');
  assert.equal(tete('électrocardiogramme'), 'acte:ecg');
  assert.equal(tete('téléconsultation'), 'question:lieu');
  assert.equal(tete('TC'), 'question:lieu');
  assert.equal(tete('VG'), 'question:lieu');
  assert.equal(tete('nuit'), 'question:heure');
  assert.equal(tete('dimanche'), 'question:jour');
  assert.equal(tete('MOP'), 'situation:age-80');
  // La garde ne se pose pas en semaine, de jour : la question du jour, qui la fait paraître, et le résultat le dit.
  assert.equal(tete('garde'), 'question:jour');
  assert.match(r('garde')[0].libelle, /réponds d’abord à « Quel jour \? »/);
  assert.equal(rechercheRapide(MOTEUR, SITUATIONS, 'garde', [...utiles, 'garde'])[0].id, 'garde');
  // Pas d'acte de vaccination dans la base : rien, et le message honnête de l'îlot.
  assert.deepEqual(r('vaccin'), []);
  // La C2S ne se pose qu'après une hospitalisation, en secteur 2 : rien à choisir, et la recherche le dit.
  assert.deepEqual(r('C2S'), []);
  assert.deepEqual(questionsEnAttente(MOTEUR, 'C2S', utiles), ['La complémentaire santé solidaire']);
  // Les lignes du tableau toujours en dernier : jamais le premier choix devant une question ou un acte.
  for (const t of ['VG', 'nuit', 'dimanche', 'SNP', 'MCG', 'IK', 'bouchon', 'attelle']) {
    const sortes = r(t).map((x) => x.sorte);
    const i = sortes.indexOf('ligne');
    assert.ok(i < 0 || sortes.slice(i).every((x) => x === 'ligne'), `${t} : ${sortes.join(' ')}`);
  }
  // Chaque question et chaque code nommés sont dans la base.
  const ids = new Set(MOTEUR.questions.map((q) => q.id));
  const codes = new Set(MOTEUR.codes.map((c) => c.code));
  for (const [id, m] of Object.entries(MOTS_DES_QUESTIONS)) {
    assert.ok(ids.has(id), id);
    if (m.repli) assert.ok(ids.has(m.repli), m.repli);
    for (const c of m.codes ?? []) assert.ok(codes.has(c), c);
  }
});

test('les actes du 14 décembre 2026 se trouvent par les mots du médecin', () => {
  const premierActe = (t: string) => rechercheRapide(MOTEUR, SITUATIONS, t).find((x) => x.sorte === 'acte')?.id;
  assert.equal(premierActe('bouchon'), 'oreille');
  assert.equal(premierActe('cérumen'), 'oreille');
  assert.equal(premierActe('canal carpien'), 'articulaire');
  assert.equal(premierActe('attelle'), 'traumatologie');
  assert.equal(premierActe('panaris'), 'petit-geste');
  assert.equal(premierActe('MMS'), 'test-evaluation');
  assert.equal(premierActe('surdité'), 'depistage-enfant');
});

test('l’ordre : situations, puis actes, puis lignes ; aucun doublon ; un plafond', () => {
  const r = rechercheRapide(MOTEUR, SITUATIONS, 'CSO');
  const sortes = r.map((x) => x.sorte);
  const ordre = ['situation', 'acte', 'question', 'ligne'];
  assert.deepEqual(sortes, [...sortes].sort((a, b) => ordre.indexOf(a) - ordre.indexOf(b)));
  assert.ok(sortes.includes('situation') && sortes.includes('acte') && sortes.includes('ligne'));
  assert.equal(new Set(r.map((x) => `${x.sorte}:${x.id}`)).size, r.length);
  assert.ok(rechercheRapide(MOTEUR, SITUATIONS, 'm').length <= 14);
});

test('une recherche vide ou sans réponse ne rend rien', () => {
  assert.deepEqual(rechercheRapide(MOTEUR, SITUATIONS, ''), []);
  assert.deepEqual(rechercheRapide(MOTEUR, SITUATIONS, '  ’ '), []);
  assert.deepEqual(rechercheRapide(MOTEUR, SITUATIONS, 'zzzz'), []);
  assert.deepEqual(rechercheRapide({ ...MOTEUR, codes: [], questions: [], regles: [] }, SITUATIONS, 'MSH'), [], 'base vide (garde fermée) : rien');
});

test('chaque résultat a un libellé sans montant', () => {
  for (const t of ['m', 'c', 'g', 'v', 'prevention', 'enfant']) {
    for (const x of rechercheRapide(MOTEUR, SITUATIONS, t)) assert.ok(x.libelle && !/€|\d+,\d{2}/.test(x.libelle), `${t} : ${x.libelle}`);
  }
});
