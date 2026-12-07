/**
 * Cotations (MIGRATION.md § 9.io) : les tests du moteur, sur la base d'exemple fictive
 * (`base-exemple.ts`), indépendants de tout contenu médical. `npm run test:cotations`.
 * Plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2 et « Review Focus » 1 à 4).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { coter, questionsUtiles, reponsesEffectives } from '../moteur.ts';
import { questionsLues, vraie } from '../conditions.ts';
import type { Base, Regle, Reponses } from '../types.ts';
import { BASE_EXEMPLE as B } from './base-exemple.ts';

const cab: Reponses = { dateActe: '2026-03-01', lieu: 'cabinet', actes: [] };
const dom: Reponses = { dateActe: '2026-03-01', lieu: 'domicile', actes: [] };
const ANCIEN = 25;
const NOUVEAU = 30;

const codes = (r: { lignes: { code: string }[] }) => r.lignes.map((l) => l.code);
const ids = (base: Base, r: Reponses) => questionsUtiles(base, r).map((q) => q.id);
const avecRegle = (id: string, change: Partial<Regle>): Base => ({
  ...B,
  regles: B.regles.map((r) => (r.id === id ? { ...r, ...change } : r)),
});

/** Des ordres variés et reproductibles (graine fixe) : l'identité, l'inverse, puis des mélanges. */
function permutations<T>(liste: T[]): T[][] {
  let graine = 20261207;
  const hasard = () => {
    graine = (graine + 0x6d2b79f5) | 0;
    let t = Math.imul(graine ^ (graine >>> 15), 1 | graine);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const ordres: T[][] = [[...liste], [...liste].reverse()];
  while (ordres.length < 60) {
    const p = [...liste];
    for (let i = p.length - 1; i > 0; i--) {
      const j = Math.floor(hasard() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    ordres.push(p);
  }
  return ordres;
}

test('base cabinet seule', () => {
  const r = coter(B, { dateActe: '2026-03-01', lieu: 'cabinet', actes: [] });
  assert.equal(r.statut, 'ok');
  assert.deepEqual(r.lignes.map((l) => l.code), ['A1']);
  assert.deepEqual(r, {
    statut: 'ok',
    lignes: [
      {
        code: 'A1',
        libelle: 'Consultation au cabinet (fictive)',
        taux: 1,
        montant: 30,
        raison: 'Consultation au cabinet',
        sources: ['exemple-a1', 'exemple-tarif-a1-2026'],
        saisie: {},
      },
    ],
    total: 30,
    nePasAjouter: [],
    aVerifier: [],
    alternatives: [],
    manque: [],
    dateValeurs: '2026-03-01',
  });
});

test('date limite', () => {
  // Review Focus 1 : l'ancien tarif jusqu'à la veille de `jusquAu`, le nouveau dès `depuis`.
  assert.equal(coter(B, { ...cab, dateActe: '2025-12-31' }).total, ANCIEN);
  assert.equal(coter(B, { ...cab, dateActe: '2026-01-01' }).total, NOUVEAU);
  assert.deepEqual(coter(B, { ...cab, dateActe: '2025-12-31' }).lignes[0].sources, ['exemple-a1', 'exemple-tarif-a1-2024']);
  // Une règle datée suit la même borne : M1 jusqu'au 31 décembre 2025 seulement.
  const m1Fini = avecRegle('ajout-m1-enfant', { jusquAu: '2026-01-01' });
  assert.deepEqual(codes(coter(m1Fini, { ...cab, age: 'enfant', dateActe: '2025-12-31' })), ['A1', 'M1']);
  assert.deepEqual(codes(coter(m1Fini, { ...cab, age: 'enfant', dateActe: '2026-01-01' })), ['A1']);
  // Une question que seules des règles finies lisent n'est plus utile.
  const ageFini: Base = {
    ...B,
    regles: B.regles.map((r) => (questionsLues(r.si).includes('age') ? { ...r, jusquAu: '2026-01-01' } : r)),
  };
  assert.ok(ids(ageFini, { ...cab, dateActe: '2025-12-31' }).includes('age'));
  assert.ok(!ids(ageFini, { ...cab, dateActe: '2026-01-01' }).includes('age'));
});

test('prévue jamais appliquée', () => {
  const r: Reponses = { ...cab, dateActe: '2026-09-01', urgence: true };
  const res = coter(B, r);
  assert.deepEqual(codes(res), ['A1']);
  assert.equal(res.total, NOUVEAU); // pas les 32,50 € prévus au 1er juillet 2026
  assert.ok(!ids(B, r).includes('urgence')); // la règle prévue ne rend pas la question utile
  // Témoins : la même base, ces deux valeurs passées « en vigueur », changerait le résultat.
  assert.deepEqual(codes(coter(avecRegle('ajout-m2-urgence-partout', { statut: 'en-vigueur' }), r)), ['A1', 'M2']);
  const tarifEnVigueur: Base = {
    ...B,
    codes: B.codes.map((c) =>
      c.code === 'A1' ? { ...c, tarifs: c.tarifs.map((t) => ({ ...t, statut: 'en-vigueur' as const })) } : c,
    ),
  };
  assert.equal(coter(tarifEnVigueur, r).total, 32.5);
});

test('hors champ', () => {
  const r: Reponses = { ...cab, region: 'drom' };
  assert.deepEqual(coter(B, r), {
    statut: 'hors-champ',
    lignes: [],
    total: 0,
    nePasAjouter: [],
    aVerifier: [{ question: 'Les DROM sont hors du champ de cet exemple.', sources: ['exemple-perimetre'] }],
    alternatives: [],
    manque: [],
    dateValeurs: '2026-03-01',
  });
  // Le résultat est décidé : plus aucune question en dessous.
  assert.deepEqual(ids(B, r), ['dateActe', 'region']);
});

test('deux bases → alternatives, sans total principal', () => {
  // Review Focus 2 : les deux, jamais le mieux payé seul.
  const r = coter(B, { ...cab, lieu: 'double' });
  assert.equal(r.statut, 'non-couvert');
  assert.deepEqual(r.lignes, []);
  assert.equal(r.total, 0);
  assert.deepEqual(
    r.alternatives.map((a) => [a.statut, codes(a), a.total, a.alternatives.length]),
    [
      ['ok', ['A1'], 30, 0],
      ['ok', ['A2'], 40, 0],
    ],
  );
  assert.deepEqual(r.aVerifier, [
    { question: "Deux cotations possibles : A1 ou A2. Laquelle décrit l'acte ?", sources: ['exemple-a1', 'exemple-a2'] },
  ]);
  assert.deepEqual(r.manque, []);
});

test('exclusion M1 garde, M2 retiré, dans nePasAjouter', () => {
  const r = coter(B, { ...dom, urgence: true, age: 'enfant' });
  assert.equal(r.statut, 'ok');
  assert.deepEqual(codes(r), ['A2', 'M1']);
  assert.equal(r.total, 45);
  assert.deepEqual(r.nePasAjouter, [
    { code: 'M2', raison: 'M2 ne se cumule pas avec M1', sources: ['exemple-exclusion-m1-m2'] },
  ]);
});

test('exclusions en chaîne : un code retiré ne retire plus rien', () => {
  // M1 retire M2, donc M2 ne retire pas T2.
  const a = coter(B, { ...dom, urgence: true, age: 'enfant', actes: ['t2'] });
  assert.deepEqual(codes(a), ['A2', 'M1', 'T2']);
  assert.equal(a.total, 78.41);
  assert.deepEqual(a.nePasAjouter.map((n) => n.code), ['M2']);
  // Sans M1, M2 reste et retire T2.
  const b = coter(B, { ...dom, urgence: true, actes: ['t2'] });
  assert.deepEqual(codes(b), ['A2', 'M2']);
  assert.deepEqual(b.nePasAjouter.map((n) => n.code), ['T2']);
  // T1 retire M1, donc M2 reste et retire T2 ; « Ne pas ajouter » par priorité décroissante.
  const c = coter(B, { ...dom, urgence: true, age: 'enfant', actes: ['t1', 't2'] });
  assert.deepEqual(codes(c), ['A2', 'M2', 'T1']);
  assert.equal(c.total, 97.73);
  // Deux exclusions retirent M1 à domicile : la plus prioritaire donne la raison. T2 (priorité 5)
  // passe avant M1 (priorité 4), bien que M1 vienne avant T2 sur la ligne.
  assert.deepEqual(c.nePasAjouter, [
    { code: 'T2', raison: 'T2 ne se cumule pas avec M2', sources: ['exemple-exclusion-m2-t2'] },
    { code: 'M1', raison: 'À domicile, M1 ne se cumule jamais avec T1', sources: ['exemple-exclusion-t1-m1-domicile'] },
  ]);
  // La vérification de T2 lit la ligne : T2 retiré, elle ne se pose plus.
  assert.deepEqual(c.aVerifier, [
    { question: "L'enfant a-t-il moins de six ans ?", sources: ['exemple-verification-enfant'] },
  ]);
  assert.deepEqual(a.aVerifier.map((v) => v.question).slice(-1), ["L'acte technique 2 a-t-il été fait dans la même séance ?"]);
  // Au cabinet, la seule exclusion de M1 par T1.
  const d = coter(B, { ...cab, age: 'enfant', actes: ['t1'] });
  assert.deepEqual(codes(d), ['A1', 'T1']);
  assert.deepEqual(d.nePasAjouter.map((n) => n.raison), ['M1 ne se cumule pas avec T1']);
});

test('deux règles pour le même code : une ligne, la raison de la plus prioritaire', () => {
  // Deux bases vraies pour A1 : une seule cotation, pas deux alternatives.
  const a = coter(B, { ...cab, age: 'enfant' });
  assert.equal(a.statut, 'ok');
  assert.deepEqual(codes(a), ['A1', 'M1']);
  assert.deepEqual(
    a.lignes.map((l) => [l.code, l.raison, l.sources]),
    [
      ['A1', "Consultation de l'enfant au cabinet", ['exemple-a1-enfant', 'exemple-tarif-a1-2026']],
      ['M1', 'Patient enfant', ['exemple-m1', 'exemple-tarif-m1']],
    ],
  );
  // Deux ajouts vrais pour M1.
  const b = coter(B, { ...dom, urgence: true, age: 'enfant', actes: ['t2'] });
  assert.deepEqual(
    b.lignes.map((l) => [l.code, l.raison]),
    [
      ['A2', 'Visite à domicile'],
      ['M1', "Acte technique 2 chez l'enfant"],
      ['T2', 'Acte technique 2'],
    ],
  );
});

test('réglages par défaut : sans autre réponse que la date, la base du cabinet', () => {
  // Spec § 6 : cabinet, adulte, pas d'urgence ; le résultat se montre avant toute réponse.
  const r = coter(B, { dateActe: '2026-03-01' });
  assert.equal(r.statut, 'ok');
  assert.deepEqual(codes(r), ['A1']);
  assert.equal(r.total, NOUVEAU);
  assert.deepEqual(reponsesEffectives(B, { dateActe: '2026-03-01' }), {
    dateActe: '2026-03-01',
    region: 'metropole',
    lieu: 'cabinet',
    urgence: false,
    age: 'adulte',
    patient: 'passage',
    actes: [],
    secteur: 's1',
  });
});

test('une règle déjà décidée par les réponses du dessus ne rend pas la question utile', () => {
  const mini: Base = {
    verifieLe: '2026-12-07',
    questions: [
      { id: 'lieu', libelle: 'Où', type: 'choix', options: [{ valeur: 'cabinet', libelle: 'Cabinet' }, { valeur: 'domicile', libelle: 'Domicile' }], defaut: 'cabinet', sources: [] },
      { id: 'ald', libelle: 'ALD ?', type: 'oui-non', defaut: false, sources: [] },
    ],
    codes: [{ code: 'X', nomenclature: 'NGAP', libelle: 'X', nature: 'acte', saisie: {}, tarifs: [{ secteur: 'tous', montant: 1, depuis: '2020-01-01', statut: 'en-vigueur', sources: [] }] }],
    regles: [
      { id: 'base-x', type: 'base', si: { toujours: true }, code: 'X', raison: 'X', depuis: '2020-01-01', statut: 'en-vigueur', sources: [] },
      {
        id: 'verification',
        type: 'verification',
        si: { un: [{ q: 'lieu', egal: 'domicile' }, { q: 'ald', egal: true }] },
        raison: 'Exemple',
        depuis: '2020-01-01',
        statut: 'en-vigueur',
        sources: [],
      },
    ],
  };
  // À domicile, la vérification est déjà vraie : la réponse « ALD » n'y change rien.
  assert.deepEqual(ids(mini, { dateActe: '2026-03-01', lieu: 'domicile', ald: true }), ['lieu']);
  assert.deepEqual(ids(mini, { dateActe: '2026-03-01', lieu: 'cabinet' }), ['lieu', 'ald']);
  // Sans question « dateActe » dans la base, la date de l'acte passe telle quelle.
  assert.equal(reponsesEffectives(mini, { dateActe: '2026-03-01' }).dateActe, '2026-03-01');
  assert.equal(coter(mini, { dateActe: '2026-03-01', lieu: 'domicile' }).aVerifier.length, 1);
});

test('ordre des règles sans effet', () => {
  // Review Focus 4 : mêmes réponses, même résultat, exclusions en chaîne comprises.
  const scenarios: Reponses[] = [
    cab,
    { ...cab, age: 'enfant', actes: ['t1'] },
    { ...cab, actes: ['t1', 't2'] },
    { ...cab, lieu: 'double', age: 'enfant', actes: ['t2'] },
    { ...cab, region: 'drom' },
    { ...cab, lieu: 'teleconsultation' },
    { ...cab, dateActe: '2023-06-01' },
    { ...dom, urgence: true, age: 'enfant' },
    { ...dom, urgence: true, actes: ['t2'] },
    { ...dom, urgence: true, age: 'enfant', actes: ['t2'] },
    { ...dom, urgence: true, age: 'enfant', actes: ['t1', 't2'], secteur: 's2' },
    { ...cab, patient: 'traitant', actes: ['t1', 't2'] },
    { ...cab, patient: 'remplace', age: 'enfant', actes: ['t1', 't2'] },
    { ...dom, patient: 'remplace', urgence: true, age: 'enfant', actes: ['t1', 't2'] },
    { ...cab, lieu: 'double', patient: 'remplace', actes: ['t1', 't2'] },
  ];
  for (const r of scenarios) {
    const attendu = coter(B, r);
    const utiles = ids(B, r);
    for (const p of permutations(B.regles).slice(0, 50)) {
      assert.deepEqual(coter({ ...B, regles: p }, r), attendu);
      assert.deepEqual(ids({ ...B, regles: p }, r), utiles);
    }
  }
});

test('réponse à une question inutile ignorée', () => {
  // Review Focus 3 : « urgence : oui » gardée dans l'adresse après le passage au cabinet.
  const r: Reponses = { ...cab, urgence: true, secteur: 's2', inconnue: 'x' };
  assert.ok(!ids(B, r).includes('urgence'));
  assert.ok(!ids(B, r).includes('secteur'));
  const eff = reponsesEffectives(B, r);
  assert.equal(eff.urgence, false); // la question cachée vaut sa valeur par défaut
  assert.equal(eff.secteur, 's1');
  assert.ok(!('inconnue' in eff));
  assert.deepEqual(coter(B, r), coter(B, cab));
  // À domicile, la même réponse compte (secteur 2 : 35 € + 10 €).
  const d = coter(B, { ...r, lieu: 'domicile' });
  assert.deepEqual(codes(d), ['A2', 'M2']);
  assert.equal(d.total, 45);
  // Une réponse qui n'a pas la forme de sa question vaut aussi le défaut.
  const bancale = reponsesEffectives(B, { ...dom, urgence: 'oui', age: 'bebe', actes: ['t2', 'x', 't1', 't2'] });
  assert.equal(bancale.urgence, false);
  assert.equal(bancale.age, 'adulte');
  assert.deepEqual(bancale.actes, ['t1', 't2']);
});

test('association : second acte à 0,5, arrondi au centime', () => {
  const r = coter(B, { ...cab, actes: ['t1', 't2'] });
  assert.equal(r.statut, 'ok');
  assert.deepEqual(
    r.lignes.map((l) => [l.code, l.taux, l.montant]),
    [
      ['A1', 1, 30],
      ['T1', 1, 47.73],
      ['T2', 0.5, 16.71], // 33,41 × 0,5 = 16,705 → 16,71 (demi vers le haut)
    ],
  );
  assert.equal(r.total, 94.44);
  assert.deepEqual(r.lignes[2].sources, ['exemple-t2', 'exemple-association', 'exemple-tarif-t2']);
  // Le code d'association de la règle passe dans ce qu'on saisit, sur la ligne à 50 % seulement.
  assert.deepEqual(r.lignes[2].saisie, { activite: '1', phase: '0', association: '2' });
  assert.deepEqual(r.lignes[1].saisie, { activite: '1', phase: '0' });
  assert.deepEqual(B.codes.find((c) => c.code === 'T2')?.saisie, { activite: '1', phase: '0' }); // la base n'est pas touchée
  // L'ordre des actes cochés ne compte pas.
  assert.deepEqual(coter(B, { ...cab, actes: ['t2', 't1'] }), r);
  // Le total est la somme des lignes arrondies : avec T1 aussi à 50 % (23,865 → 23,87 €), 70,58 €,
  // et non l'arrondi de la somme (70,57 €).
  const associationT2 = B.regles.find((x) => x.id === 'association-t2') as Regle;
  const deuxMoities: Base = { ...B, regles: [...B.regles, { ...associationT2, id: 'association-t1', code: 'T1' }] };
  const m = coter(deuxMoities, { ...cab, actes: ['t1', 't2'] });
  assert.deepEqual(
    m.lignes.map((l) => [l.code, l.montant]),
    [
      ['A1', 30],
      ['T1', 23.87],
      ['T2', 16.71],
    ],
  );
  assert.equal(m.total, 70.58);
  // Un seul acte : plein tarif.
  assert.deepEqual(
    coter(B, { ...cab, actes: ['t2'] }).lignes.map((l) => [l.code, l.taux, l.montant]),
    [
      ['A1', 1, 30],
      ['T2', 1, 33.41],
    ],
  );
});

test('questionsUtiles : seules les questions lues par une règle accessible', () => {
  assert.deepEqual(ids(B, cab), ['dateActe', 'region', 'lieu', 'age', 'patient', 'actes']);
  assert.deepEqual(ids(B, dom), ['dateActe', 'region', 'lieu', 'urgence', 'age', 'patient', 'actes', 'secteur']);
  assert.deepEqual(ids(B, { ...cab, lieu: 'double' }), ['dateActe', 'region', 'lieu', 'age', 'patient', 'actes', 'secteur']);
  // Aucune base possible : le résultat est décidé, rien en dessous.
  assert.deepEqual(ids(B, { ...cab, lieu: 'teleconsultation' }), ['dateActe', 'region', 'lieu']);
  // Les questions sont rendues dans l'ordre de la base.
  assert.deepEqual(
    questionsUtiles(B, dom).map((q) => q.id),
    B.questions.map((q) => q.id).filter((id) => ids(B, dom).includes(id)),
  );
});

test('tarif du secteur, et secteur utile seulement là où il change une ligne', () => {
  assert.equal(coter(B, { ...dom, secteur: 's1' }).total, 40);
  assert.equal(coter(B, { ...dom, secteur: 's2' }).total, 35);
  assert.deepEqual(coter(B, { ...dom, secteur: 's2' }).lignes[0].sources, ['exemple-a2', 'exemple-tarif-a2-s2']);
  assert.equal(coter(B, dom).total, 40); // défaut : secteur 1
  assert.ok(!ids(B, cab).includes('secteur'));
});

test('sans tarif à la date de l’acte → non couvert', () => {
  const r = coter(B, { ...cab, dateActe: '2023-06-01' });
  assert.equal(r.statut, 'non-couvert');
  assert.deepEqual(r.manque, ['tarif:A1']);
  assert.deepEqual(r.lignes, []);
  assert.equal(r.total, 0);
});

test('aucune base vraie → non couvert, avec les questions qui manquent', () => {
  const r = coter(B, { ...cab, lieu: 'teleconsultation' });
  assert.equal(r.statut, 'non-couvert');
  assert.deepEqual(r.manque, ['lieu']);
  assert.deepEqual(r.lignes, []);
  assert.deepEqual(r.alternatives, []);
});

test('date de l’acte absente ou mal formée → non couvert, jamais l’horloge', () => {
  for (const dateActe of [undefined, '', '01/03/2026']) {
    const r: Reponses = { lieu: 'cabinet', actes: [] };
    if (dateActe !== undefined) r.dateActe = dateActe;
    const res = coter(B, r);
    assert.equal(res.statut, 'non-couvert');
    assert.deepEqual(res.manque, ['dateActe']);
    assert.deepEqual(ids(B, r), ['dateActe']);
  }
});

test('exclusions en cycle : erreur (l’assembleur les refuse)', () => {
  const cycle: Regle = {
    id: 'exclusion-t2-t1',
    type: 'exclusion',
    si: { toujours: true },
    garde: 'T2',
    retire: 'T1',
    raison: 'Cycle fictif',
    depuis: '2020-01-01',
    statut: 'en-vigueur',
    sources: [],
  };
  const base: Base = { ...B, regles: [...B.regles, cycle] };
  assert.throws(() => coter(base, { ...dom, urgence: true, age: 'enfant', actes: ['t1', 't2'] }), /cycle/);
});

test('association : suit les lignes, pas les réponses', () => {
  // T1 et T2 cochés, mais MT retire T1 : T2 reste seul, à plein tarif, sans code d'association.
  const r = coter(B, { ...cab, patient: 'traitant', actes: ['t1', 't2'] });
  assert.equal(r.statut, 'ok');
  assert.deepEqual(
    r.lignes.map((l) => [l.code, l.taux, l.montant, l.saisie]),
    [
      ['A1', 1, 30, {}],
      ['MT', 1, 3, {}],
      ['T2', 1, 33.41, { activite: '1', phase: '0' }],
    ],
  );
  assert.equal(r.total, 66.41);
  assert.deepEqual(r.nePasAjouter, [{ code: 'T1', raison: 'T1 ne se cumule pas avec MT', sources: ['exemple-exclusion-mt-t1'] }]);
});

test('ne pas ajouter : listé, qu’une règle ajoute le code ou non', () => {
  const mt = {
    code: 'MT',
    raison: 'Patient du médecin remplacé : pas de majoration du médecin traitant',
    sources: ['exemple-ne-pas-ajouter-mt'],
  };
  // Au cabinet, une règle ajoute MT : il sort de la ligne.
  const cabinet = coter(B, { ...cab, patient: 'remplace' });
  assert.deepEqual(codes(cabinet), ['A1']);
  assert.equal(cabinet.total, 30);
  assert.deepEqual(cabinet.nePasAjouter, [mt]);
  // À domicile, aucune règle ne l'ajoute : il est listé quand même.
  const domicile = coter(B, { ...dom, patient: 'remplace' });
  assert.deepEqual(codes(domicile), ['A2']);
  assert.deepEqual(domicile.nePasAjouter, [mt]);
  // Pour un patient qui me choisit comme médecin traitant, MT reste.
  const traitant = coter(B, { ...cab, patient: 'traitant' });
  assert.deepEqual(codes(traitant), ['A1', 'MT']);
  assert.deepEqual(traitant.nePasAjouter, []);
  // MT sorti ne retire plus T1 : T2 redevient le second acte, à 50 %.
  const actes = coter(B, { ...cab, patient: 'remplace', actes: ['t1', 't2'] });
  assert.deepEqual(
    actes.lignes.map((l) => [l.code, l.taux, l.montant]),
    [
      ['A1', 1, 30],
      ['T1', 1, 47.73],
      ['T2', 0.5, 16.71],
    ],
  );
  // Avec les exclusions, « Ne pas ajouter » reste trié par priorité (MT : 0, en dernier).
  const tout = coter(B, { ...dom, patient: 'remplace', urgence: true, age: 'enfant', actes: ['t1', 't2'] });
  assert.deepEqual(tout.nePasAjouter.map((n) => n.code), ['T2', 'M1', 'MT']);
  // Chaque alternative a sa liste.
  const double = coter(B, { ...cab, lieu: 'double', patient: 'remplace' });
  assert.deepEqual(double.alternatives.map((a) => a.nePasAjouter.map((n) => n.code)), [['MT'], ['MT']]);
});

test('condition « ligne » : seulement après les exclusions', () => {
  const r: Reponses = { lieu: 'cabinet' };
  assert.equal(vraie({ ligne: 'T1' }, r, ['A1', 'T1']), true);
  assert.equal(vraie({ ligne: 'T2' }, r, ['A1', 'T1']), false);
  assert.equal(vraie({ tous: [{ q: 'lieu', egal: 'cabinet' }, { non: { ligne: 'T2' } }] }, r, ['A1']), true);
  // Sans les lignes (une règle de base, d'ajout, d'exclusion…), elle n'a pas de sens : erreur.
  assert.throws(() => vraie({ ligne: 'T1' }, r), /ligne/);
  // Elle ne lit aucune question.
  assert.deepEqual(questionsLues({ tous: [{ ligne: 'T1' }, { q: 'lieu', egal: 'x' }] }), ['lieu']);
  // Une règle de base qui lirait une ligne est une base mal formée.
  const mal: Base = { ...B, regles: B.regles.map((x) => (x.id === 'base-cabinet' ? { ...x, si: { ligne: 'T1' } } : x)) };
  assert.throws(() => coter(mal, cab), /ligne/);
});

test('conditions : vraie et questionsLues', () => {
  const r: Reponses = { lieu: 'cabinet', urgence: false, actes: ['t2', 't1'] };
  assert.equal(vraie({ toujours: true }, r), true);
  assert.equal(vraie({ q: 'lieu', egal: 'cabinet' }, r), true);
  assert.equal(vraie({ q: 'urgence', egal: false }, r), true);
  assert.equal(vraie({ q: 'actes', egal: ['t1', 't2'] }, r), true); // ensemble, sans ordre
  assert.equal(vraie({ q: 'actes', egal: ['t1'] }, r), false);
  assert.equal(vraie({ q: 'lieu', dans: ['domicile', 'cabinet'] }, r), true);
  assert.equal(vraie({ q: 'actes', contient: 't1' }, r), true);
  assert.equal(vraie({ q: 'lieu', contient: 'cabinet' }, r), false); // « contient » lit une liste
  assert.equal(vraie({ q: 'absente', egal: 'x' }, r), false);
  assert.equal(vraie({ non: { q: 'absente', egal: 'x' } }, r), true);
  assert.equal(vraie({ tous: [] }, r), true);
  assert.equal(vraie({ un: [] }, r), false);
  assert.equal(vraie({ un: [{ q: 'lieu', egal: 'domicile' }, { q: 'urgence', egal: false }] }, r), true);
  assert.equal(vraie({ tous: [{ q: 'lieu', egal: 'cabinet' }, { non: { q: 'actes', contient: 't2' } }] }, r), false);
  assert.deepEqual(
    questionsLues({ tous: [{ q: 'lieu', egal: 'x' }, { un: [{ q: 'age', dans: [] }, { non: { q: 'lieu', egal: 'y' } }] }, { toujours: true }] }),
    ['lieu', 'age'],
  );
});
