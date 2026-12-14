/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer » (src/data/cotations/situations.ts,
 * src/lib/cotations/situations.ts). Aucun mot interdit, aucun contexte de majoration pré-rempli, chaque situation
 * mène à une cotation ou à une réponse à compléter, jamais à un hors champ, sur le moyeu et sur les pages d'actes
 * qui la montrent.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { SITUATIONS } from '../../../data/cotations/situations.ts';
import { PAGES_ACTES } from '../../../data/cotations/pages.ts';
import { avecLaSituation, evenementsDeLaSituation, questionDeLaSituation, sautApresReponse, situationsDeLaBase, situationsPourLaPage } from '../situations.ts';
import { codesDesActes } from '../recherche.ts';
import { texteNoue } from '../coupures.ts';
import { coter, questionsUtiles } from '../moteur.ts';
import { presenter } from '../presentation.ts';
import { datesDesTirages } from './controles.ts';
import { MOTS_INTERDITS } from '../../../../outils/cotations/assembler.mjs';
import type { Base, Reponses } from '../types.ts';

const MOTEUR: Base = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const DATES = [...datesDesTirages(MOTEUR).dates, '2026-12-14', '2027-03-01'];
const CONTEXTE_DE_MAJORATION = ['age', 'relation', 'lieu', 'rangDomicile', 'jour', 'heure', 'garde', 'adresse', 'tcRegulee', 'sas24h', 'urgence', 'justifiee', 'mu', 'appel19h7h',
  'choixMajoration', 'secteur', 'territoire', 'dateActe', 'zoneMontagne', 'memeAgglomeration', 'distanceAller'];

test('les situations : de 8 à 12, identifiants uniques et neutres (valeur de l’acte ou code), libellés courts, aucun mot interdit, aucun montant', () => {
  assert.ok(SITUATIONS.length >= 8 && SITUATIONS.length <= 12, String(SITUATIONS.length));
  // Les identifiants font le data-ph et l'événement : aucun mot clinique, seulement la valeur de l'acte ou un code.
  assert.deepEqual(SITUATIONS.map((s) => s.id), ['apres-hospit', 'sas', 'age-80', 'ccp', 'rdv', 'imt', 'dossier', 'apc', 'cso', 'cte', 'cse', 'epg']);
  assert.equal(new Set(SITUATIONS.map((s) => s.id)).size, SITUATIONS.length);
  for (const s of SITUATIONS) {
    assert.match(s.id, /^[a-z0-9-]+$/);
    assert.ok(s.libelle.length <= 72, s.libelle);
    for (const re of MOTS_INTERDITS) assert.ok(!re.test(s.libelle), `${s.id} : ${re}`);
    assert.ok(!/€|\d+,\d{2}|\beuros?\b/i.test(s.libelle), `${s.id} : un montant`);
  }
});

test('tirées de la base : toutes leurs réponses et leurs codes y sont ; une situation dont un code manque ne s’affiche pas', () => {
  assert.deepEqual(situationsDeLaBase(MOTEUR, SITUATIONS).map((s) => s.id), SITUATIONS.map((s) => s.id));
  for (const s of SITUATIONS) {
    for (const [id, v] of Object.entries(s.reponses)) {
      const q = MOTEUR.questions.find((x) => x.id === id);
      assert.ok(q, `${s.id} : ${id}`);
      for (const valeur of [v].flat()) if (q.options) assert.ok(q.options.some((o) => o.valeur === valeur), `${s.id} : ${id}=${valeur}`);
    }
    if (s.question) assert.ok(MOTEUR.questions.some((q) => q.id === s.question), `${s.id} : ${s.question}`);
  }
  const sansCso: Base = { ...MOTEUR, codes: MOTEUR.codes.filter((c) => c.code !== 'CSO') };
  assert.ok(!situationsDeLaBase(sansCso, SITUATIONS).some((s) => s.id === 'cso'));
  assert.deepEqual(situationsDeLaBase({ ...MOTEUR, codes: [] }, SITUATIONS), []);
});

test('un appui ne fixe aucun contexte de majoration : ni lieu, ni jour, ni heure, ni garde, ni adresse, ni secteur', () => {
  for (const s of SITUATIONS) for (const id of Object.keys(s.reponses)) assert.ok(!CONTEXTE_DE_MAJORATION.includes(id), `${s.id} : ${id}`);
});

test('un appui garde les réponses du médecin et ajoute l’acte sans retirer les autres', () => {
  const avant: Reponses = { dateActe: '2026-12-14', lieu: 'cabinet', age: '0-5', actes: ['ecg'] };
  const apres = avecLaSituation(avant, SITUATIONS.find((s) => s.id === 'cso')!);
  assert.deepEqual(apres, { dateActe: '2026-12-14', lieu: 'cabinet', age: '0-5', actes: ['ecg', 'cso'], enfant3a12: 'oui' });
  assert.deepEqual(avant.actes, ['ecg']);
  assert.deepEqual(avecLaSituation({ actes: ['cso'] }, SITUATIONS.find((s) => s.id === 'cso')!).actes, ['cso']);
});

test('chaque situation, sur le moyeu, à chaque date des périodes de la base : une cotation ou une réponse à compléter, jamais un hors champ', () => {
  for (const date of DATES) {
    for (const s of SITUATIONS) {
      const a = presenter(MOTEUR, coter(MOTEUR, avecLaSituation({ dateActe: date }, s)));
      assert.ok(['cotation', 'a-completer'].includes(a.etat), `${date} ${s.id} : ${a.etat}`);
    }
  }
});

test('les pages d’actes ne montrent que les situations qui vont avec leur acte, et jamais un hors champ', () => {
  for (const p of PAGES_ACTES) {
    const montrees = situationsPourLaPage(MOTEUR, SITUATIONS, p.preRempli, '2026-12-14');
    for (const date of DATES) {
      for (const s of montrees) {
        const a = presenter(MOTEUR, coter(MOTEUR, avecLaSituation({ ...p.preRempli, dateActe: date }, s)));
        assert.ok(['cotation', 'a-completer'].includes(a.etat), `${p.slug} ${date} ${s.id} : ${a.etat}`);
      }
    }
    // Une situation déjà dite par la page (le dossier MDPH sur sa page) n'y revient pas.
    for (const s of montrees) assert.ok(Object.keys(s.reponses).length === 0 || !Object.entries(s.reponses).every(([k, v]) => JSON.stringify([v].flat().filter((x) => ![p.preRempli[k]].flat().includes(x))) === '[]'), `${p.slug} ${s.id}`);
  }
  const domicile = situationsPourLaPage(MOTEUR, SITUATIONS, { lieu: 'domicile' }, '2026-12-14').map((s) => s.id);
  for (const id of ['rdv', 'epg', 'cso', 'apc']) assert.ok(!domicile.includes(id), id);
  assert.ok(domicile.includes('apres-hospit'));
  assert.deepEqual(situationsPourLaPage(MOTEUR, SITUATIONS, undefined, '2026-12-14').map((s) => s.id), SITUATIONS.map((s) => s.id));
});

test('après un appui, la question où amener le médecin : celle de la situation, sinon la première à répondre dans l’ordre de la page, sinon le résultat (§ 9.iy, R8)', () => {
  const q = (id: string) => questionDeLaSituation(MOTEUR, avecLaSituation({ dateActe: '2026-12-14' }, SITUATIONS.find((s) => s.id === id)!), SITUATIONS.find((s) => s.id === id)!);
  assert.equal(q('sas'), 'adresse');
  assert.equal(q('age-80'), 'age');
  // L'âge d'abord (GL1), plus haut que le délai : jamais la plus basse des questions.
  assert.equal(q('apres-hospit'), 'age');
  const s = SITUATIONS.find((x) => x.id === 'apres-hospit')!;
  assert.equal(questionDeLaSituation(MOTEUR, avecLaSituation({ dateActe: '2026-12-14', age: '81-plus' }, s), s), 'relation');
  assert.equal(questionDeLaSituation(MOTEUR, avecLaSituation({ dateActe: '2026-12-14', age: '81-plus', relation: 'mt' }, s), s), 'hospitMotif');
  // Le rendez-vous prévention : la tranche, qui donne l'âge (l'âge n'est pas demandé deux fois).
  assert.equal(q('rdv'), 'rdvTranche');
  assert.equal(q('dossier'), 'age');
  // Un acte cherché : sa sous-question encore « à préciser » ; rien quand il n'en a pas (le résultat).
  const codes = codesDesActes(MOTEUR);
  const a = (acte: string) => {
    const x = { id: acte, libelle: acte, reponses: { actes: [acte] }, codes: codes[acte] ?? [] };
    return questionDeLaSituation(MOTEUR, avecLaSituation({ dateActe: '2026-12-14' }, x), x);
  };
  assert.equal(a('ecg'), null);
  assert.equal(a('frottis'), 'frottisDepistage', 'pas la tranche du rendez-vous prévention, qui ne va qu’avec lui');
  assert.equal(a('suture'), 'plaie');
  assert.equal(a('oreille'), 'oreilleGeste');
  assert.equal(q('apc'), 'relation');
  for (const s of SITUATIONS) {
    const r = avecLaSituation({ dateActe: '2026-12-14' }, s);
    const cible = questionDeLaSituation(MOTEUR, r, s);
    if (cible !== null) assert.ok(questionsUtiles(MOTEUR, r).some((x) => x.id === cible), `${s.id} : ${cible} n'est pas affichée`);
  }
});

test('le HTML du build porte chaque situation, dans l’aide-mémoire (texte lu des robots, panneau fermé compris), et un data-ph par situation', { skip: !existsSync('dist/outils/cotations/index.html') && 'pas de build' }, () => {
  const html = readFileSync('dist/outils/cotations/index.html', 'utf8');
  const texte = html.replace(/<\/?span[^>]*>/g, '').replace(/&#x27;/g, "'");
  for (const s of SITUATIONS) {
    assert.ok(texte.includes(s.libelle), s.libelle);
    assert.ok(html.includes(`data-ph="cotations_situation_${s.id}"`), s.id);
  }
  // L'âge ne part pas : la situation qui le dit est hors de l'autocapture (MIGRATION.md § 9.iy, « l'aide-mémoire »).
  assert.match(html, /class="co-memo-bouton co-memo-repondre ph-no-capture"[^>]*data-ph="cotations_situation_age-80"/);
});

test('les libellés noués au rendu : une tranche (« 18-25 », « 70-75 ans ») et un nombre et son unité ne se coupent pas, sans un caractère changé', () => {
  for (const t of SITUATIONS.map((x) => x.libelle)) {
    const html = texteNoue(t);
    assert.equal(html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), t);
    const hors = html.replace(/<span class="(?:nb|num)">[^<]*<\/span>/g, '§');
    assert.ok(!/\d+-\d+|\d+ ans/.test(hors), `${t}\n${hors}`);
  }
  assert.match(texteNoue(SITUATIONS.find((x) => x.id === 'rdv')!.libelle), /<span class="nb">18-25,?<\/span>.*<span class="nb">70-75 ans<\/span>/);
});

test('l’horloge de l’îlot et la situation choisie : toute réponse annule le saut en attente', () => {
  assert.equal(sautApresReponse({ id: 'rdv' }, 'reponse'), null);
  assert.deepEqual(sautApresReponse({ id: 'rdv' }, 'situation'), { id: 'rdv' });
  assert.equal(sautApresReponse(null, 'situation'), null);
});

test('mesure : une situation qui dit l’âge (sansMesure) n’émet aucun événement ; les autres, leur identifiant et leurs actes', () => {
  const muettes = SITUATIONS.filter((s) => s.sansMesure);
  assert.ok(muettes.some((s) => s.id === 'age-80'), 'age-80 porte sansMesure');
  for (const s of muettes) {
    for (const avant of [{}, { actes: ['cso'] }] as Reponses[]) {
      const apres = avecLaSituation(avant, s);
      assert.deepEqual(evenementsDeLaSituation(avant, apres, s), [], `${s.id} : rien depuis la liste`);
      assert.deepEqual(evenementsDeLaSituation(avant, apres, s, false), [], `${s.id} : rien depuis la recherche`);
    }
  }
  // age-80 ne coche aucun acte : aucun cotations_acte ne pourrait en partir.
  assert.equal((SITUATIONS.find((s) => s.id === 'age-80')!.reponses as Reponses).actes, undefined);
  for (const s of SITUATIONS.filter((x) => !x.sansMesure)) {
    const ev = evenementsDeLaSituation({}, avecLaSituation({}, s), s);
    assert.deepEqual(ev[0], ['cotations_situation', { situation: s.id }]);
    const actes = Array.isArray(s.reponses.actes) ? s.reponses.actes : [];
    assert.deepEqual(ev.slice(1), actes.map((acte) => ['cotations_acte', { acte }]), s.id);
    assert.ok(ev.every(([, p]) => Object.keys(p).length === 1 && !('age' in p)), `${s.id} : une seule propriété, jamais l’âge`);
  }
  // Un acte déjà coché ne repart pas ; depuis la recherche, pas d'identifiant de situation.
  const dossier = SITUATIONS.find((s) => s.id === 'dossier')!;
  assert.deepEqual(evenementsDeLaSituation({ actes: ['dossier'] }, avecLaSituation({ actes: ['dossier'] }, dossier), dossier, false), []);
});
