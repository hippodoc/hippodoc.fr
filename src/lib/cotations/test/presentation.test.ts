/**
 * Cotations (plan 2, tâche 4) : du résultat du moteur à ce qu'affiche, copie et annonce l'assistant
 * (`presentation.ts`). Sur des résultats réels du moteur, réponses écrites dans l'essai, et sur la base de
 * l'îlot (`moteur.json`). « Review Focus » 3 du plan : un résultat non couvert ou hors champ dit toujours
 * pourquoi et quoi répondre ; « coche l'un des deux » et « rien à facturer » ne se disent pas « l'outil ne
 * couvre pas ».
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coter } from '../moteur.ts';
import {
  codesDeLaBarre,
  conflitsDeClasse,
  NE_PAS_AJOUTER_MAX,
  nomAccessible,
  PREFIXES_COCHE_UN_SEUL,
  PREFIXES_RAPPEL,
  presenter,
  type Affichage,
} from '../presentation.ts';
import type { Base, Reponses, Resultat } from '../types.ts';
import { DEUX_LECTURES, LECTURES_RELUES } from './controles.ts';
import { MOTS_INTERDITS } from '../../../../outils/cotations/assembler.mjs';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/moteur.json'), 'utf8'));
const BASE = MOTEUR as Base; // le moteur ne lit jamais `releves`
const afficher = (r: Reponses): Affichage => presenter(MOTEUR, coter(BASE, r));
const raisonDe = (id: string): string => {
  const regle = MOTEUR.regles.find((r) => r.id === id);
  assert.ok(regle, `règle ${id} absente de la base`);
  return regle.raison;
};
const textes = (l: { texte: string }[]) => l.map((x) => x.texte);
const JOUR = { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour' };

test('nom accessible : le code épelé, chiffres en toutes lettres', () => {
  assert.equal(nomAccessible('G'), 'G');
  assert.equal(nomAccessible('MEG'), 'M E G');
  assert.equal(nomAccessible('DEQP003'), 'D E Q P zéro zéro trois');
  assert.equal(nomAccessible('GL1'), 'G L un');
});

test('n° 2 de la carte : G + MEG, 35 €, annonce exacte, ce qu\'on saisit', () => {
  const a = afficher({ ...JOUR, age: '0-5' });
  assert.equal(a.etat, 'cotation');
  assert.deepEqual(a.lignes.map((l) => [l.code, l.nomAccessible, l.montant]), [['G', 'G', 30], ['MEG', 'M E G', 5]]);
  assert.equal(a.total, 35);
  assert.equal(a.annonce, 'Cotation : G plus M E G, 35 euros');
  assert.equal(a.texteCopie, 'G : 30,00 €\nMEG : 5,00 €');
  assert.deepEqual(a.lignes.map((l) => l.saisie), ['G : 30,00 €', 'MEG : 5,00 €']);
  assert.ok(a.lignes.every((l) => l.raison.length > 0 && l.sources.length > 0 && l.rattacheeA === undefined));
  assert.deepEqual([a.nePasAjouter, a.rappels, a.questions, a.alternatives, a.manque], [[], [], [], [], []]);
});

test('suture avec M : la ligne M sous son acte, activité et phase saisies, montant à deux décimales', () => {
  const a = afficher({ ...JOUR, actes: ['suture'], plaie: 'superficielle-ailleurs', plaieLongueur: '3-10', soinsUrgence: true, secteur: 's1' });
  assert.equal(a.etat, 'cotation');
  assert.deepEqual(a.lignes.map((l) => [l.code, l.rattacheeA]), [['QZJA017', undefined], ['M', 'QZJA017']]);
  // Dans le logiciel, M va dans le champ des modificateurs de la ligne de l'acte : la ligne de l'acte le porte
  // (copiée seule, elle ne le perd pas), la ligne M garde son montant.
  assert.equal(a.lignes[0].saisie, 'QZJA017, activité 1, phase 0, modificateur M : 53,95 €');
  assert.equal(a.texteCopie, 'QZJA017, activité 1, phase 0, modificateur M : 53,95 €\nM, modificateur de QZJA017 : 26,88 €');
  assert.equal(a.annonce, 'Cotation : Q Z J A zéro un sept plus M, 80,83 euros');
  assert.deepEqual(a.nePasAjouter.map((n) => n.code), ['G']);
});

test('MPH : le code de prestation CCE dans ce qu\'on saisit ; MIS : MTX ; code d\'association et tiers payant', () => {
  const mph = afficher({ ...JOUR, actes: ['dossier'], dossier: 'mdph' });
  assert.equal(mph.texteCopie, 'MPH, code prestation CCE : 60,00 €');
  const mis = afficher({ ...JOUR, actes: ['annonce'], annonceMotif: 'mis', secteur: 's1' });
  assert.equal(mis.texteCopie, 'G : 30,00 €\nMIS, code prestation MTX : 30,00 €');
  const ecgFrottis = afficher({ ...JOUR, actes: ['ecg', 'frottis'], frottisDepistage: 'oui', secteur: 's1' });
  assert.equal(
    ecgFrottis.texteCopie,
    'DEQP003, activité 1, phase 0, code d\'association 1 : 14,77 €\nJKHD001, activité 1, phase 0, code d\'association 2 : 6,50 €',
  );
  const garde = afficher({ dateActe: '2026-03-03', lieu: 'cabinet', garde: true, jour: 'ouvre', heure: '21-24' });
  assert.equal(garde.texteCopie, 'G : 30,00 €\nCRN, tiers payant obligatoire : 42,50 €');
  assert.equal(garde.annonce, 'Cotation : G plus C R N, 72,50 euros');
});

test('deux actes incompatibles : « coche-un-seul », la raison à lire, sans ligne ni annonce de non-couverture', () => {
  const a = afficher({
    dateActe: '2026-03-02', age: '80', relation: 'mt', actes: ['apres-hospit', 'deprescription'], hospitMotif: 'insuffisance-cardiaque',
    hospitDelai: '30j',
  });
  assert.equal(a.etat, 'coche-un-seul');
  assert.deepEqual(textes(a.questions), [raisonDe('hors-champ-gl1-et-gl2')]);
  assert.deepEqual([a.lignes, a.total, a.texteCopie], [[], 0, '']);
  assert.equal(a.annonce, 'Une réponse est à corriger : voir le résultat.');
  // Deux paires à la fois (GL1 et GL3, GL1 et MPH) : un seul état, les deux raisons.
  const deux = afficher({ dateActe: '2026-03-02', age: '80', relation: 'mt', actes: ['apres-hospit', 'dossier'], hospitMotif: 'insuffisance-cardiaque', hospitDelai: '30j', dossier: 'apa' });
  assert.equal(deux.etat, 'coche-un-seul');
  assert.deepEqual(textes(deux.questions), [raisonDe('hors-champ-gl1-et-gl3'), raisonDe('hors-champ-gl1-et-mph')]);
});

test('G + MSH ou GL1 : deux alternatives, chacune sa cotation, aucun total commun', () => {
  const a = afficher({ ...JOUR, relation: 'mt', age: '81-plus', actes: ['apres-hospit'], hospitMotif: 'severe', hospitDelai: '30j', secteur: 's1' });
  assert.equal(a.etat, 'alternatives');
  assert.deepEqual([a.lignes, a.total, a.texteCopie], [[], 0, '']);
  assert.equal(a.alternatives.length, 2);
  assert.deepEqual(a.alternatives.map((x) => [x.etat, x.lignes.map((l) => l.code), x.total]), [
    ['cotation', ['G', 'MSH'], 53],
    ['cotation', ['GL1'], 60],
  ]);
  assert.equal(a.alternatives[1].texteCopie, 'GL1 : 60,00 €');
  assert.equal(a.annonce, 'Deux cotations possibles : G plus M S H, 53 euros ; ou G L un, 60 euros');
  assert.equal(a.questions.length, 1); // « Laquelle décrit l'acte ? », du moteur
});

test('hors champ DROM : « hors-champ », sa raison', () => {
  const a = afficher({ ...JOUR, territoire: 'drom' });
  assert.equal(a.etat, 'hors-champ');
  assert.deepEqual(textes(a.questions), [raisonDe('hors-champ-drom')]);
  assert.ok(a.questions[0].sources.length > 0);
  assert.equal(a.annonce, 'Cas non couvert : la raison est dans le résultat.');
  assert.deepEqual([a.lignes, a.total, a.texteCopie, a.rappels], [[], 0, '', []]);
});

test('« Ne pas ajouter » : cinq codes → trois, dans l\'ordre du moteur', () => {
  const r = coter(BASE, { ...JOUR, heure: '19-20', garde: false, adresse: 'sas', age: '16-25', relation: 'sans-mt', actes: ['ccp'] });
  assert.equal(r.nePasAjouter.length, 5);
  const a = presenter(MOTEUR, r);
  assert.equal(NE_PAS_AJOUTER_MAX, 3);
  assert.deepEqual(a.nePasAjouter, r.nePasAjouter.slice(0, 3));
});

test('visite justifiée de nuit : le motif de la MDN est un rappel, pas une question', () => {
  const a = afficher({
    dateActe: '2026-03-03', lieu: 'domicile', rangDomicile: 'premier', garde: false, jour: 'ouvre', heure: '21-24', justifiee: true,
    urgence: false, appel19h7h: true, memeAgglomeration: false, zoneMontagne: 'aucun', distanceAller: 8,
  });
  assert.deepEqual(a.lignes.map((l) => l.code), ['VG', 'MDN', 'IK']);
  const motif = raisonDe('verification-md-motif');
  assert.ok(textes(a.rappels).includes(motif));
  assert.ok(!textes(a.questions).includes(motif));
  assert.equal(a.lignes[2].quantite, 12);
  assert.match(a.lignes[2].saisie, /^IK × 12 : /);
});

test('les IK : un seul rappel ; deux rappels du même texte se regroupent, sources réunies', () => {
  const reponses = {
    ...JOUR, lieu: 'domicile', rangDomicile: 'premier', justifiee: true, zoneMontagne: 'un-seul', memeAgglomeration: false, distanceAller: 7,
  };
  const r = coter(BASE, reponses);
  const a = presenter(MOTEUR, r);
  const ik = raisonDe('verification-ik-distance');
  assert.equal(textes(a.rappels).filter((t) => t === ik).length, 1);
  // Le choix de l'IKM en montagne a deux lectures : c'est une question.
  assert.ok(textes(a.questions).includes(raisonDe('verification-ik-zone-montagne-choix')));
  // Deux règles au même texte (les IK) : un seul rappel.
  const item = r.aVerifier.find((v) => v.question === ik);
  assert.ok(item);
  const double: Resultat = { ...r, aVerifier: [...r.aVerifier, { question: ik, sources: ['autre-releve'] }] };
  const b = presenter(MOTEUR, double);
  assert.deepEqual(b.rappels.filter((x) => x.texte === ik), [{ texte: ik, sources: [...new Set([...item.sources, 'autre-releve'])] }]);
});

test('« a-completer » : `manque` non vide, et une phrase qui dit quoi répondre', () => {
  const a = afficher({ ...JOUR, lieu: 'teleconsultation', relation: 'sans-mt', tcParcours: 'a-preciser' });
  assert.equal(a.etat, 'a-completer');
  assert.ok(a.manque.includes('tcParcours'));
  assert.deepEqual(textes(a.questions), ['Il manque une réponse pour coter : réponds aux questions encore « à préciser ».']);
  assert.equal(a.annonce, 'Cotation à compléter : une réponse manque.');
  // Sans date : la date est demandée.
  const sansDate = presenter(MOTEUR, coter(BASE, { lieu: 'cabinet', dateActe: '2026-02-30' }));
  assert.equal(sansDate.etat, 'a-completer');
  assert.deepEqual(textes(sansDate.questions), ["Indique la date de l'acte : les tarifs et les règles en dépendent."]);
});

test('« rien-de-plus » : tout est retiré, rien à facturer ; « Ne pas ajouter » entier (c\'est le résultat)', () => {
  const a = afficher({ ...JOUR, lieu: 'domicile', rangDomicile: 'famille-au-dela' });
  assert.equal(a.etat, 'rien-de-plus');
  assert.deepEqual(a.nePasAjouter.map((n) => n.code), ['G']);
  assert.equal(a.annonce, 'Aucun code ne reste sur la ligne : voir « Ne pas ajouter ».');
  const quatre = afficher({ dateActe: '2026-03-02', lieu: 'domicile', rangDomicile: 'famille-au-dela', actes: ['apres-hospit'] });
  assert.equal(quatre.etat, 'rien-de-plus');
  assert.deepEqual(quatre.nePasAjouter.map((n) => n.code), ['GL1', 'MIC', 'MSH', 'G']);
});

test('avant 2026 : aucune règle à la date, la phrase le dit (jamais une zone vide)', () => {
  const a = afficher({ ...JOUR, dateActe: '2025-12-31' });
  assert.equal(a.etat, 'hors-champ');
  assert.deepEqual(textes(a.questions), ["Aucune règle de l'outil ne vaut à la date de l'acte : vérifie la date."]);
  // Un non couvert sans rien d'autre, à une date couverte : une phrase quand même.
  const vide: Resultat = { ...coter(BASE, JOUR), statut: 'non-couvert', lignes: [], total: 0, aVerifier: [], nePasAjouter: [] };
  assert.deepEqual(textes(presenter(MOTEUR, vide).questions), ["Aucune cotation de l'outil ne correspond à ces réponses."]);
  // Un code sans tarif à la date : ce n'est pas une réponse à compléter.
  const sansTarif: Resultat = { ...vide, manque: ['tarif:JKGD004'] };
  const t = presenter(MOTEUR, sansTarif);
  assert.equal(t.etat, 'hors-champ');
  assert.deepEqual(textes(t.questions), ["JKGD004 n'a pas de tarif en vigueur à la date de l'acte."]);
});

test('classes tirées des identifiants : chaque préfixe vise des règles, et deux règles au même texte ont la même classe', () => {
  for (const p of PREFIXES_RAPPEL) assert.ok(MOTEUR.regles.some((r) => r.type === 'verification' && r.id.startsWith(p)), `rappel : ${p} ne vise aucune règle`);
  for (const p of PREFIXES_COCHE_UN_SEUL) assert.ok(MOTEUR.regles.some((r) => r.type === 'hors-champ' && r.id.startsWith(p)), `coche : ${p} ne vise aucune règle`);
  assert.deepEqual(conflitsDeClasse(MOTEUR), []);
  // Un conflit se voit, et `presenter` le lit comme une question (jamais caché en rappel).
  const motif = MOTEUR.regles.find((r) => r.id === 'verification-md-motif');
  assert.ok(motif);
  const fausse = { ...MOTEUR, regles: [...MOTEUR.regles, { ...motif, id: 'verification-autre' }] };
  assert.deepEqual(conflitsDeClasse(fausse), [motif.raison]);
});

// Les 861 cas : chaque préfixe est exercé par un cas réel, et `presenter` ne jette jamais.
const CAS = ['outils/cotations/cas', 'outils/cotations/cas-chemin'].flatMap((d) =>
  readdirSync(join(RACINE, d))
    .filter((f) => f.endsWith('.json'))
    .flatMap((f) => JSON.parse(readFileSync(join(RACINE, d, f), 'utf8')) as { id: string; reponses: Reponses }[]),
);

test('un essai par préfixe, sur les cas : un rappel va dans `rappels`, un « coche » fait `coche-un-seul`', () => {
  const regles = (p: string, type: string) => MOTEUR.regles.filter((r) => r.type === type && r.id.startsWith(p)).map((r) => r.raison);
  const resultats = CAS.map((c) => ({ id: c.id, r: coter(BASE, c.reponses) }));
  for (const p of PREFIXES_RAPPEL) {
    const raisons = regles(p, 'verification');
    const cas = resultats.find(({ r }) => r.aVerifier.some((v) => raisons.includes(v.question)));
    assert.ok(cas, `rappel ${p} : aucun cas ne l'exerce`);
    const a = presenter(MOTEUR, cas.r);
    assert.ok(textes(a.rappels).some((t) => raisons.includes(t)), `rappel ${p} (${cas.id})`);
    assert.ok(!textes(a.questions).some((t) => raisons.includes(t)), `rappel ${p} (${cas.id}) aussi en question`);
  }
  for (const p of PREFIXES_COCHE_UN_SEUL) {
    const raisons = regles(p, 'hors-champ');
    const cas = resultats.find(({ r }) => r.statut === 'hors-champ' && r.aVerifier.some((v) => raisons.includes(v.question)));
    assert.ok(cas, `coche ${p} : aucun cas ne l'exerce`);
    const a = presenter(MOTEUR, cas.r);
    // Une précision qui manque (« -a-preciser ») : « À compléter », pas « Une réponse à corriger » (§ 9.iy, R9).
    // Seule, elle fait « À compléter » ; avec une réponse à corriger, « Une réponse à corriger ».
    if (p.endsWith('-a-preciser')) assert.ok(['a-completer', 'coche-un-seul'].includes(a.etat), `coche ${p} (${cas.id}) : ${a.etat}`);
    else assert.equal(a.etat, 'coche-un-seul', `coche ${p} (${cas.id})`);
    assert.ok(textes(a.questions).some((t) => raisons.includes(t)));
  }
});

function tousLesTextes(a: Affichage): string[] {
  return [
    a.annonce, a.texteCopie, ...a.lignes.flatMap((l) => [l.raison, l.saisie, l.nomAccessible]), ...a.nePasAjouter.map((n) => n.raison),
    ...textes(a.rappels), ...textes(a.questions), ...a.alternatives.flatMap(tousLesTextes),
  ];
}

test('parcours des cas : jamais d\'erreur, jamais d\'état vide ni de zone vide, aucun mot interdit', () => {
  assert.ok(CAS.length >= 861, `${CAS.length} cas`);
  const etats = new Set<string>();
  for (const c of CAS) {
    const r = coter(BASE, c.reponses);
    const a = presenter(MOTEUR, r);
    etats.add(a.etat);
    assert.ok(a.etat, c.id);
    assert.ok(a.annonce.length > 0, c.id);
    if (a.etat === 'cotation') {
      assert.ok(a.lignes.length > 0 && a.texteCopie.split('\n').length === a.lignes.length, c.id);
      assert.equal(Math.round(a.lignes.reduce((s, l) => s + l.montant, 0) * 100), Math.round(a.total * 100), c.id);
    } else if (a.etat === 'alternatives') {
      assert.ok(a.alternatives.length >= 2 && a.alternatives.every((x) => x.etat === 'cotation'), c.id);
    } else if (a.etat === 'rien-de-plus') {
      assert.deepEqual(a.nePasAjouter, r.nePasAjouter, c.id);
    } else {
      assert.ok(a.questions.length > 0, `${c.id} : ${a.etat} sans phrase`);
    }
    assert.ok(a.nePasAjouter.length <= NE_PAS_AJOUTER_MAX || a.etat === 'rien-de-plus', c.id);
    for (const t of tousLesTextes(a)) {
      for (const re of MOTS_INTERDITS as RegExp[]) assert.ok(!re.test(t), `${c.id} : « ${t} » (${re})`);
    }
  }
  assert.deepEqual([...etats].sort(), ['a-completer', 'alternatives', 'coche-un-seul', 'cotation', 'hors-champ', 'rien-de-plus']);
});

// ——— Ronde 1 (relecture de facturation) ———

const CAS_PAR_ID = new Map(CAS.map((c) => [c.id, c.reponses]));
const NATURE = new Map(MOTEUR.codes.map((c) => [c.code, c.nature]));

test('« Ne pas ajouter » : un acte n\'est jamais coupé quand une majoration ou une indemnité est montrée', () => {
  const fautes: string[] = [];
  const voir = (id: string, r: Resultat) => {
    const a = presenter(MOTEUR, r);
    const montres = new Set(a.nePasAjouter.map((n) => n.code));
    const coupes = r.nePasAjouter.filter((n) => !montres.has(n.code));
    const autreMontre = a.nePasAjouter.some((n) => NATURE.get(n.code) !== 'acte');
    for (const c of coupes) if (NATURE.get(c.code) === 'acte' && autreMontre) fautes.push(`${id} : ${c.code} coupé`);
    r.alternatives.forEach((x) => voir(`${id} (alternative)`, x));
  };
  for (const c of CAS) voir(c.id, coter(BASE, c.reponses));
  assert.deepEqual(fautes, []);
  // L'acte fait (JKGD004) se montre.
  const r = CAS_PAR_ID.get('p-exclusion-deqp003-mhp-jkgd004-aucune-mn');
  assert.ok(r);
  const a = presenter(MOTEUR, coter(BASE, r));
  assert.ok(a.nePasAjouter.some((n) => n.code === 'JKGD004'), a.nePasAjouter.map((n) => n.code).join(','));
});

test('« précise l\'acte » avec l\'ECG : à compléter (une précision manque), ni une réponse à corriger ni un cas non couvert', () => {
  const reponses: Record<string, Reponses> = {
    'hors-champ-ecg-articulaire-a-preciser': { ...JOUR, actes: ['ecg', 'articulaire'] },
    'hors-champ-ecg-diu-a-preciser': { ...JOUR, actes: ['ecg', 'diu'] },
    'hors-champ-ecg-implant-a-preciser': { ...JOUR, actes: ['ecg', 'implant'] },
    'hors-champ-ecg-suture-a-preciser': { ...JOUR, actes: ['ecg', 'suture'] },
  };
  for (const [id, r] of Object.entries(reponses)) {
    assert.ok(PREFIXES_COCHE_UN_SEUL.includes(id), id);
    const a = afficher(r);
    assert.equal(a.etat, 'a-completer', id);
    assert.ok(textes(a.questions).includes(raisonDe(id)), id);
    assert.equal(a.questions.length, 1, `${id} : la précision seule, sans la phrase générique`);
  }
  // Pas le préfixe commun : il viserait des règles vraiment non couvertes (ECG, un acte et un autre acte coché).
  assert.ok(!PREFIXES_COCHE_UN_SEUL.some((p) => 'hors-champ-ecg-second-acte-autre-acte'.startsWith(p)));
});

test('un point contesté n\'est jamais un rappel', () => {
  // Aucune lecture relue (une condition contestée qui change la ligne) n'est visée par un préfixe de rappel.
  for (const id of Object.keys(LECTURES_RELUES)) assert.ok(!PREFIXES_RAPPEL.some((p) => id.startsWith(p)), `${id} est un rappel`);
  // Aucun rappel ne dit deux lectures. Exception : la distance des IK. Ses deux lectures (cabinet du remplacé
  // ou domicile professionnel du remplaçant) ne changent pas la ligne : l'outil compte la distance saisie, la
  // plus courte des deux, que les deux lectures remboursent. Le texte reste une consigne de saisie.
  const EXCEPTIONS = ['verification-ik-distance'];
  const fautes = MOTEUR.regles
    .filter((r) => r.type === 'verification' && PREFIXES_RAPPEL.some((p) => r.id.startsWith(p)) && !EXCEPTIONS.includes(r.id))
    .filter((r) => DEUX_LECTURES.test(r.raison))
    .map((r) => r.id);
  assert.deepEqual(fautes, []);
  // L'ID avec la visite (P18) est une question.
  const a = afficher({ ...JOUR, lieu: 'domicile', rangDomicile: 'premier', justifiee: false });
  const id = raisonDe('verification-id-visite');
  assert.ok(textes(a.questions).includes(id) && !textes(a.rappels).includes(id));
});

// Plan 2, tâche 6 : les montants sans `Intl` rendent ce que rendait `nombreFr`.
test('nombreCotation : comme nombreFr, sur tous les centimes de 0 à 100 000 €', async () => {
  const { nombreCotation } = await import('../nombres.ts');
  const { nombreFr } = await import('../../simulateur/nombres.ts');
  for (let c = 0; c <= 10_000_000; c += c < 200_000 ? 1 : 97) {
    const v = c / 100;
    assert.equal(nombreCotation(v), nombreFr(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), String(v));
    if (c % 7 === 0) assert.equal(nombreCotation(v, 'entier-sans'), nombreFr(v, { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 }), String(v));
  }
});

// ——— Relecture finale (T4a, T4b, T4c) ———

test('T4a : « rien-de-plus » s\'annonce par la phrase du moteur (téléconsultation hors parcours)', () => {
  const a = afficher({ ...JOUR, lieu: 'teleconsultation', relation: 'sans-mt', tcParcours: 'non' });
  assert.equal(a.etat, 'rien-de-plus');
  assert.deepEqual(a.nePasAjouter.map((n) => n.code), ['TCG']);
  assert.equal(a.annonce, 'Aucun code ne reste sur la ligne : voir « Ne pas ajouter ».');
  assert.ok(!/Rien à facturer/.test(JSON.stringify(a)), 'jamais « Rien à facturer »');
});

test('T4b : « coche-un-seul » seulement si toutes les raisons sont à corriger ; un vrai non couvert reste « hors-champ »', () => {
  // ECG, implant et CCP : une raison « précise l'acte », deux « Cas non couvert ».
  const a = afficher({ dateActe: '2026-03-02', actes: ['ecg', 'implant', 'ccp'] });
  assert.equal(a.etat, 'hors-champ');
  assert.equal(a.annonce, 'Cas non couvert : la raison est dans le résultat.');
  assert.equal(a.questions.length, 3);
  // Deux paires à corriger à la fois : toujours « coche-un-seul ».
  const deux = afficher({ dateActe: '2026-03-02', age: '80', relation: 'mt', actes: ['apres-hospit', 'dossier'], hospitMotif: 'insuffisance-cardiaque', hospitDelai: '30j', dossier: 'apa' });
  assert.equal(deux.etat, 'coche-un-seul');
});

test('T4c : la ligne M se range sous l\'acte au code d\'association 1, les actes CCAM dans l\'ordre de leurs codes d\'association', () => {
  const r = coter(BASE, { ...JOUR, actes: ['ecg', 'suture'], plaie: 'superficielle-ailleurs', plaieLongueur: '3-10', soinsUrgence: false, secteur: 's1' });
  assert.deepEqual(r.lignes.map((l) => [l.code, l.saisie.association]), [['DEQP003', '2'], ['QZJA017', '1']]);
  // Ordre des codes d'association : l'acte à plein tarif d'abord.
  assert.deepEqual(presenter(MOTEUR, r).lignes.map((l) => l.code), ['QZJA017', 'DEQP003']);
  // Deux actes de la CCAM et le M (la base ne le produit pas : un résultat fait à la main, montants du moteur).
  const suture = coter(BASE, { ...JOUR, actes: ['suture'], plaie: 'superficielle-ailleurs', plaieLongueur: '3-10', soinsUrgence: true, secteur: 's1' });
  const m = suture.lignes.find((l) => l.code === 'M');
  assert.ok(m, 'la suture d\'urgence porte un M');
  const fait: Resultat = { ...r, lignes: [...r.lignes, m], total: r.total + m.montant };
  const a = presenter(MOTEUR, fait);
  assert.deepEqual(a.lignes.map((l) => [l.code, l.rattacheeA]), [['QZJA017', undefined], ['M', 'QZJA017'], ['DEQP003', undefined]]);
  assert.match(a.lignes[0].saisie, /^QZJA017, activité 1, phase 0, modificateur M, code d'association 1 :/);
  assert.match(a.lignes[1].saisie, /^M, modificateur de QZJA017 :/);
  assert.ok(!/modificateur/.test(a.lignes[2].saisie), a.lignes[2].saisie);
  // Sans code d'association : l'acte à plein tarif (taux 1), pas le premier.
  const sansAssoc: Resultat = { ...fait, lignes: fait.lignes.map((l) => ({ ...l, saisie: { ...l.saisie, association: undefined } })) };
  assert.equal(presenter(MOTEUR, sansAssoc).lignes.find((l) => l.code === 'M')?.rattacheeA, 'QZJA017');
});

// ——— Plan 3, tâche 1 ———

test('ce que chaque préfixe attrape, règle par règle : une règle nouvelle sous un préfixe large se relit avant de passer', () => {
  // Un rappel ne s'affiche pas comme une question, un « coche » ne dit pas « Cas non couvert » : un préfixe large
  // (`hors-champ-gl1-et-`, `hors-champ-samedi-`…) range d'office toute règle nouvelle qui commence comme lui.
  const attrapees = (prefixes: readonly string[], type: string) =>
    Object.fromEntries(prefixes.map((p) => [p, MOTEUR.regles.filter((r) => r.type === type && r.id.startsWith(p)).map((r) => r.id).sort()]));
  assert.deepEqual(attrapees(PREFIXES_RAPPEL, 'verification'), {
    'verification-md-motif': ['verification-md-motif', 'verification-md-motif-heures'],
    'verification-ik-distance': ['verification-ik-distance'],
    'verification-garde-regulee': ['verification-garde-regulee'],
    'verification-coe-maternite': ['verification-coe-maternite'],
    'verification-epg-assurance': ['verification-epg-assurance'],
    'verification-mph-deux-medecins-traitants': ['verification-mph-deux-medecins-traitants'],
    'verification-ccp-anonymat': ['verification-ccp-anonymat'],
    'verification-arrondi-demi-tarif': ['verification-arrondi-demi-tarif'],
  });
  assert.deepEqual(attrapees(PREFIXES_COCHE_UN_SEUL, 'hors-champ'), {
    'hors-champ-coe-et-': ['hors-champ-coe-et-imt', 'hors-champ-coe-et-mph'],
    'hors-champ-gl1-et-': ['hors-champ-gl1-et-gl2', 'hors-champ-gl1-et-gl3', 'hors-champ-gl1-et-mph'],
    'hors-champ-gl2-et-': ['hors-champ-gl2-et-gl3', 'hors-champ-gl2-et-mph'],
    'hors-champ-imt-et-mph': ['hors-champ-imt-et-mph'],
    'hors-champ-te2-et-rqd': ['hors-champ-te2-et-rqd'],
    'hors-champ-vl-et-vsp': ['hors-champ-vl-et-vsp'],
    'hors-champ-rdv-un-seul-': ['hors-champ-rdv-un-seul-autre-acte', 'hors-champ-rdv-un-seul-complement'],
    'hors-champ-rdv-age-tranche': ['hors-champ-rdv-age-tranche'],
    'hors-champ-rdv-tranche-a-preciser': ['hors-champ-rdv-tranche-a-preciser-autre-acte'],
    'hors-champ-sans-patient-sans-acte': ['hors-champ-sans-patient-sans-acte'],
    'hors-champ-samedi-': ['hors-champ-samedi-apres-midi-matin', 'hors-champ-samedi-matin-soir'],
    'hors-champ-ecg-articulaire-a-preciser': ['hors-champ-ecg-articulaire-a-preciser'],
    'hors-champ-ecg-diu-a-preciser': ['hors-champ-ecg-diu-a-preciser'],
    'hors-champ-ecg-implant-a-preciser': ['hors-champ-ecg-implant-a-preciser'],
    'hors-champ-ecg-suture-a-preciser': ['hors-champ-ecg-suture-a-preciser'],
  });
  // Un préfixe ne vise que son type : aucune règle d'un autre type ne commence comme lui.
  for (const p of PREFIXES_RAPPEL) assert.deepEqual(MOTEUR.regles.filter((r) => r.type !== 'verification' && r.id.startsWith(p)).map((r) => r.id), []);
  for (const p of PREFIXES_COCHE_UN_SEUL) assert.deepEqual(MOTEUR.regles.filter((r) => r.type !== 'hors-champ' && r.id.startsWith(p)).map((r) => r.id), []);
});

test('« Ne pas ajouter » : après les actes, une majoration « due dans aucune lecture » passe après celles qu’une lecture facture (la MHP après la MN de nuit)', () => {
  // Ponction du genou à domicile, premier patient, appelé en urgence la nuit (de 20 h à 21 h, un jour de pont) : l'acte
  // seul ; la visite, la MN et l'ID « Non ajoutées » (une lecture les facture), la MHP « due dans aucune lecture » (la MN l'exclut).
  const r: Reponses = {
    dateActe: '2026-07-01', territoire: 'metropole', lieu: 'domicile', rangDomicile: 'premier', jour: 'pont', heure: '20-21', garde: false, adresse: 'sas',
    sas24h: true, urgence: true, justifiee: false, mu: true, zoneMontagne: 'les-deux', appel19h7h: true, age: '16-25', relation: 'autre-mt',
    actes: ['articulaire'], articulaireGeste: 'ponction', articulaireSiege: 'membre-inferieur', memeAgglomeration: false, distanceAller: 0, secteur: 's1',
  };
  const x = coter(BASE, r);
  assert.deepEqual(x.lignes.map((l) => l.code), ['NZHB002']);
  assert.deepEqual(x.nePasAjouter.map((n) => n.code), ['MHP', 'ID', 'MN', 'VG'], 'l’ordre du moteur (priorité des règles qui retirent)');
  const a = presenter(MOTEUR, x);
  assert.deepEqual(a.nePasAjouter.map((n) => n.code), ['VG', 'ID', 'MN']);
  // Sur tous les cas : jamais un « dû dans aucune lecture » montré devant une majoration ou une indemnité qu'une lecture facture.
  const fautes: string[] = [];
  const voir = (id: string, res: Resultat) => {
    const montres = presenter(MOTEUR, res).nePasAjouter;
    const i = montres.findIndex((n) => /^Due dans aucune lecture/.test(n.raison));
    if (i >= 0 && montres.slice(i).some((n) => !/^Due dans aucune lecture/.test(n.raison) && NATURE.get(n.code) !== 'acte')) fautes.push(id);
    res.alternatives.forEach((y) => voir(`${id} (alternative)`, y));
  };
  for (const c of CAS) voir(c.id, coter(BASE, c.reponses));
  assert.deepEqual(fautes, []);
});

test('la barre du téléphone : les codes et leur quantité (« VG + MD + IK × 10 »)', () => {
  const r: Reponses = { dateActe: '2026-03-02', lieu: 'domicile', jour: 'ouvre', heure: 'jour', rangDomicile: 'premier', justifiee: true, memeAgglomeration: false,
    zoneMontagne: 'aucun', distanceAller: 7 };
  assert.equal(codesDeLaBarre(afficher(r)), 'VG + MD + IK × 10');
  assert.equal(codesDeLaBarre(afficher({ ...JOUR, age: '0-5' })), 'G + MEG');
});
