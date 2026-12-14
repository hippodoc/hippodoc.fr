/**
 * Cotations (plan 3, tâche 4) : la recherche rapide du moyeu (src/lib/cotations/recherche.ts). Une seule façon de
 * chercher : la même normalisation et la même règle que « Un autre acte » (chaque mot tapé commence un mot du libellé,
 * d'un synonyme ou d'un code ; sans accents ni casse). Résultats dans l'ordre : situations, actes, lignes du tableau.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SITUATIONS } from '../../../data/cotations/situations.ts';
import { chercher, mots, normaliser, rechercheRapide } from '../recherche.ts';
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
  assert.equal(premier('MCG'), 'ligne:MCG', 'une majoration sans acte : sa ligne');
});

test('l’ordre : situations, puis actes, puis lignes ; aucun doublon ; un plafond', () => {
  const r = rechercheRapide(MOTEUR, SITUATIONS, 'CSO');
  const sortes = r.map((x) => x.sorte);
  assert.deepEqual(sortes, [...sortes].sort((a, b) => ['situation', 'acte', 'ligne'].indexOf(a) - ['situation', 'acte', 'ligne'].indexOf(b)));
  assert.ok(sortes.includes('situation') && sortes.includes('acte') && sortes.includes('ligne'));
  assert.equal(new Set(r.map((x) => `${x.sorte}:${x.id}`)).size, r.length);
  assert.ok(rechercheRapide(MOTEUR, SITUATIONS, 'm').length <= 12);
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
