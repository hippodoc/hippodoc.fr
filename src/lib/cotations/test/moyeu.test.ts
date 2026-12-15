/**
 * Cotations (plan 2, tâche 6) : le moyeu `/outils/cotations`. Le tableau des codes se construit depuis la
 * base ; ses conditions (src/data/cotations/moyeu.ts) citent des relevés qui existent ; « Ce qui a
 * changé » prend les contrôles à `baseAJour: true` ; « Relu par » ne paraît qu'après la validation.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  anneeDesDonnees, dateCommune, journalDesChangements, lignesDuTableau, refusDuMoyeu, relecture, tarifsAffiches, tarifsPlusRecentsQueLaPage,
} from '../moyeu.ts';
import { CHANGEMENTS, FAQ_MOYEU, TABLEAU, TEXTES, typographier } from '../../../data/cotations/moyeu.ts';
import type { Code } from '../types.ts';
import { COURANTS_MINIMUM } from '../publication.ts';
import { MOTS_INTERDITS } from '../../../../outils/cotations/assembler.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const MOTEUR = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/moteur.json'), 'utf8'));
const RELEVES = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/releves.json'), 'utf8'));
const CONTROLES = JSON.parse(readFileSync(join(RACINE, 'outils/cotations/sources/controles.json'), 'utf8'));

const code = (c: Partial<Code> & { code: string }): Code => ({ nomenclature: 'CCAM', libelle: c.code, nature: 'acte', tarifs: [], saisie: {}, sources: [], ...c });
const tarif = (secteur: 's1' | 's2' | 'tous', montant: number, depuis = '2026-01-01', autres: object = {}) =>
  ({ secteur, montant, depuis, statut: 'en-vigueur' as const, sources: [], ...autres });

test('la base réelle : chaque code a sa ligne, chaque ligne son code, chaque relevé cité existe', () => {
  assert.deepEqual(refusDuMoyeu(MOTEUR, RELEVES, TABLEAU), []);
  const codes = TABLEAU.flatMap((g) => g.lignes.map((l) => l.code));
  assert.equal(codes.length, MOTEUR.codes.length);
  assert.equal(new Set(codes).size, codes.length, 'un code deux fois');
});

test('refusDuMoyeu : code absent, code inconnu, relevé inconnu, ligne sans relevé, code en double', () => {
  const base = { codes: [code({ code: 'G' }), code({ code: 'VG' })] };
  const releves = { r1: {} };
  const refus = refusDuMoyeu(base, releves, [
    { id: 'a', titre: 'A', lignes: [
      { code: 'G', condition: 'x', releves: ['r1'] },
      { code: 'XX', condition: 'x', releves: ['r1'] },
      { code: 'G', condition: 'x', releves: ['r2'] },
    ] },
    { id: 'b', titre: 'B', lignes: [{ code: 'XX', condition: 'x', releves: [] }] },
  ]);
  assert.ok(refus.some((r) => r.includes('VG') && r.includes('aucune ligne')), refus.join('\n'));
  assert.ok(refus.some((r) => r.includes('XX') && r.includes('pas dans la base')), refus.join('\n'));
  assert.ok(refus.some((r) => r.includes('r2')), refus.join('\n'));
  assert.ok(refus.some((r) => r.includes('XX') && r.includes('aucun relevé')), refus.join('\n'));
  assert.ok(refus.some((r) => r.includes('G') && r.includes('deux fois')), refus.join('\n'));
});

test('les textes : une ligne courte, aucun mot interdit, aucune espace avant une ponctuation haute', () => {
  const textes = [
    ...TABLEAU.flatMap((g) => [g.titre, ...g.lignes.map((l) => l.condition)]),
    ...FAQ_MOYEU.flatMap((q) => [q.question, q.reponse]),
    ...CHANGEMENTS.map((c) => c.texte),
    ...TEXTES.rangs, ...TEXTES.nonCouvert,
    TEXTES.tableauChapo(81, '1er janvier 2026'), TEXTES.verificationChapo(402), TEXTES.dates('13 décembre 2026', '13 décembre 2026'),
  ];
  for (const t of textes) {
    for (const re of MOTS_INTERDITS as RegExp[]) assert.ok(!re.test(t.replace(/\u00a0/g, ' ')), `« ${t} » (${re})`);
    assert.ok(!/ [:;?!]/.test(t), `espace ordinaire avant une ponctuation haute : « ${t} »`);
    assert.ok(!/'/.test(t), `apostrophe droite : « ${t} »`);
    assert.ok(!/ {2}/.test(t), `deux espaces : « ${t} »`);
  }
  for (const l of TABLEAU.flatMap((g) => g.lignes)) assert.ok(l.condition.length <= 220, `${l.code} : condition trop longue (${l.condition.length})`);
  assert.ok(FAQ_MOYEU.length >= 3 && FAQ_MOYEU.length <= 5, 'trois à cinq questions');
});

test('typographier : insécables avant « : ; ? ! », après « « », entre un nombre et son unité', () => {
  assert.equal(typographier('De 20 h à 6 h : oui ? « non »'), 'De 20\u00a0h à 6\u00a0h\u00a0: oui\u00a0? «\u00a0non\u00a0»');
  assert.equal(typographier('les 45 jours, 10 lignes, 2 km, 100 %'), 'les 45\u00a0jours, 10\u00a0lignes, 2\u00a0km, 100\u00a0%');
  assert.equal(typographier('2 hommes'), '2 hommes', 'un mot qui commence par une unité');
});

test('tarifsAffiches : un tarif commun, deux tarifs, le secteur 1 seul, aucun, un tarif prévu', () => {
  const d = '2026-06-01';
  assert.deepEqual(tarifsAffiches(code({ code: 'G', tarifs: [tarif('tous', 30)] }), d), { lignes: [{ montant: 30, depuis: '2026-01-01' }], suivants: [] });
  assert.deepEqual(tarifsAffiches(code({ code: 'A', tarifs: [tarif('s1', 62.7), tarif('s2', 62.7)] }), d).lignes, [{ montant: 62.7, depuis: '2026-01-01' }], 'mêmes montants : une ligne');
  assert.deepEqual(tarifsAffiches(code({ code: 'E', tarifs: [tarif('s1', 14.77), tarif('s2', 13.81)] }), d).lignes, [
    { secteur: 'S1', montant: 14.77, depuis: '2026-01-01' },
    { secteur: 'S2', montant: 13.81, depuis: '2026-01-01' },
  ]);
  assert.deepEqual(tarifsAffiches(code({ code: 'MIS', tarifs: [tarif('s1', 30)] }), d).lignes, [{ secteur: 'S1', montant: 30, depuis: '2026-01-01' }]);
  assert.deepEqual(tarifsAffiches(code({ code: 'JKGD004' }), d), { lignes: [], suivants: [] });
  const prevu = tarifsAffiches(code({ code: 'G', tarifs: [tarif('tous', 30), tarif('tous', 32, '2026-09-01', { statut: 'prevue' })] }), d);
  assert.deepEqual(prevu.suivants, [{ montant: 32, depuis: '2026-09-01', prevu: true }]);
  const passe = tarifsAffiches(code({ code: 'G', tarifs: [tarif('tous', 26.5, '2025-01-01', { jusquAu: '2026-01-01' }), tarif('tous', 30)] }), d);
  assert.deepEqual(passe, { lignes: [{ montant: 30, depuis: '2026-01-01' }], suivants: [] }, 'un tarif échu ne s’affiche pas');
});

test('lignesDuTableau et dateCommune : la base réelle, la date d’effet commune', () => {
  const groupes = lignesDuTableau(MOTEUR, TABLEAU, '2026-12-13');
  const lignes = groupes.flatMap((g) => g.lignes);
  assert.equal(lignes.length, 110);
  const g = lignes.find((l) => l.code === 'G')!;
  assert.equal(g.libelle, 'consultation au cabinet du médecin généraliste');
  assert.equal(g.ancre, 'code-g');
  assert.deepEqual(g.tarifs.lignes, [{ montant: 30, depuis: '2026-01-01' }]);
  assert.equal(new Set(lignes.map((l) => l.ancre)).size, 110, 'une ancre par ligne');
  assert.equal(dateCommune(lignes), '2026-01-01');
  assert.equal(lignes.find((l) => l.code === 'IK')!.unite, 'le km');
});

test('journalDesChangements : les seuls changements qui touchent la facturation, le plus récent d’abord', () => {
  const j = journalDesChangements([
    { le: '2026-01-01', texte: 'Point de départ.' },
    { le: '2027-02-01', texte: 'Un tarif.' },
    { le: '2027-02-01', texte: 'Une règle.' },
  ]);
  assert.deepEqual(j.map((e) => e.texte), ['Un tarif.', 'Une règle.', 'Point de départ.'], 'à date égale, l’ordre écrit');
  const reel = journalDesChangements(CHANGEMENTS);
  assert.equal(reel.at(-1)!.le, '2026-01-01', 'le point de départ, en dernier');
  assert.ok(reel.every((e, i) => i === 0 || reel[i - 1].le >= e.le), 'du plus récent au plus ancien');
  // Aucun contrôle sans nouvelle dans l'historique : ils n'avancent que `verifieLe`.
  assert.ok(CONTROLES.length > 0);
  assert.ok(reel.every((e) => !/relu jusqu|rien de nouveau/i.test(e.texte)));
  // Aucun mot de développeur : ni « version », ni « ajout(é) de code » sans dire lequel.
  assert.ok(reel.every((e) => !/version/i.test(e.texte)));
});

test('relecture : seulement avec un nom et tous les cas courants validés', () => {
  const nom = { nom: 'Dr Exemple', le: '2027-01-10' };
  const M = COURANTS_MINIMUM;
  assert.equal(relecture(null, { courants: M, valides: M }), null);
  assert.equal(relecture(nom, { courants: M, valides: M - 1 }), null);
  assert.equal(relecture(nom, { courants: 40, valides: 40 }), null, 'moins de cas courants que le minimum');
  assert.equal(relecture(nom, { courants: 56, valides: 56 }), null, 'les 56 du 13 décembre ne suffisent plus (§ 9.jn)');
  assert.deepEqual(relecture(nom, { courants: M, valides: M }), nom);
});

test('anneeDesDonnees : l’année de la vérification', () => {
  assert.equal(anneeDesDonnees('2026-12-13'), '2026');
  assert.equal(anneeDesDonnees(MOTEUR.verifieLe), MOTEUR.verifieLe.slice(0, 4));
});

test('plan 3 : les tarifs affichés plus récents que COTATIONS_LAST_UPDATED_ISO, une entrée par date (l’avertissement de verify-site)', () => {
  const base = { codes: [
    code({ code: 'G', tarifs: [tarif('tous', 30, '2026-01-01', { jusquAu: '2027-01-01' }), tarif('tous', 31, '2027-01-01')] }),
    code({ code: 'VG', tarifs: [tarif('tous', 30, '2026-01-01', { jusquAu: '2027-01-01' }), tarif('tous', 31, '2027-01-01')] }),
    code({ code: 'MOP', tarifs: [tarif('s1', 5, '2026-01-01'), tarif('s1', 6, '2027-03-01', { statut: 'prevue' })] }),
  ] };
  // Le jour de la construction, avant le changement : rien (le tarif de 2027 est « suivant », pas affiché comme en vigueur).
  assert.deepEqual(tarifsPlusRecentsQueLaPage(base, '2026-12-13', '2026-12-20'), []);
  // Après : G et VG à 31 € depuis le 1er janvier 2027, la page datée d'avant ; la valeur prévue ne s'affiche jamais en vigueur.
  assert.deepEqual(tarifsPlusRecentsQueLaPage(base, '2026-12-13', '2027-04-01'), [{ depuis: '2027-01-01', codes: ['G', 'VG'] }]);
  // La page relevée au 1er janvier 2027 : rien.
  assert.deepEqual(tarifsPlusRecentsQueLaPage(base, '2027-01-01', '2027-04-01'), []);
  // La vraie base, au jour de COTATIONS_LAST_UPDATED_ISO : rien.
  assert.deepEqual(tarifsPlusRecentsQueLaPage(MOTEUR, '2026-12-13', '2026-12-13'), []);
});
