/**
 * Cotations (MIGRATION.md § 9.iy, « l'aide-mémoire », 14 décembre 2026) : l'aide-mémoire de l'îlot. Ses données
 * (src/data/cotations/aide-memoire.ts) et leur garde (`refusDeLAideMemoire`), ce que l'îlot en reçoit
 * (`aideMemoireDeLaBase` : les conditions sont celles du tableau du moyeu, jamais réécrites), la logique d'une ligne
 * (src/lib/cotations/aide-memoire.ts : ajouter, annuler, répondre, mesurer), le pli « À vérifier » qui s'ouvre quand il
 * tient à une question encore sans réponse, et le dessin du panneau (rendu par React).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import { AIDE_MEMOIRE, MAX_CODES_DETAILLES, TEXTES_AIDE_MEMOIRE, type GroupeDeLAideMemoire } from '../../../data/cotations/aide-memoire.ts';
import { TABLEAU, UNITES } from '../../../data/cotations/moyeu.ts';
import { SITUATIONS } from '../../../data/cotations/situations.ts';
import { PAGES_ACTES } from '../../../data/cotations/pages.ts';
import { aideMemoireDeLaBase, refusDeLAideMemoire } from '../aide-memoire-construction.ts';
import {
  actesDeLaLigne, ajoutable, avecLaLigne, compteDesLignes, estAjoutee, evenementsDeLaLigne, montantDuSecteur, phDeLaLigne, questionDeLaLigne, sansLaLigne, type LigneIlot,
} from '../aide-memoire.ts';
import { calculer } from '../calcul.ts';
import { coter, questionsUtiles, tarifDe } from '../moteur.ts';
import { presenter } from '../presentation.ts';
import { MOTS_INTERDITS } from '../../../../outils/cotations/assembler.mjs';
import type { Base, Reponses } from '../types.ts';

const MOTEUR: Base = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const RELEVES: Record<string, unknown> = JSON.parse(readFileSync('src/data/cotations/releves.json', 'utf8'));
const DATE = '2026-12-14';
const DONNEES = aideMemoireDeLaBase(MOTEUR, { tableau: TABLEAU, situations: SITUATIONS, groupes: AIDE_MEMOIRE, unites: UNITES, date: DATE });
const LIGNES = DONNEES.flatMap((g) => g.lignes);
const ligne = (id: string) => LIGNES.find((l) => l.id === id) as LigneIlot;
const refus = (groupes: GroupeDeLAideMemoire[], base: Pick<Base, 'codes' | 'questions'> = MOTEUR, releves = RELEVES, tableau = TABLEAU) =>
  refusDeLAideMemoire(base, releves, tableau, SITUATIONS, groupes);
const copie = (): GroupeDeLAideMemoire[] => JSON.parse(JSON.stringify(AIDE_MEMOIRE));

test('aide-mémoire : la garde ne refuse rien sur la base du dépôt', () => {
  assert.deepEqual(refus(AIDE_MEMOIRE), []);
});

test('aide-mémoire : la garde refuse un code hors de la base ou du tableau, un relevé absent, une action inconnue, un oubli', () => {
  const avec = (f: (g: GroupeDeLAideMemoire[]) => void) => {
    const g = copie();
    f(g);
    return refus(g).join('\n');
  };
  assert.match(avec((g) => g[3].lignes[0].codes.push('XXXX999')), /XXXX999 n'est pas dans la base/);
  assert.match(refus(AIDE_MEMOIRE, MOTEUR, RELEVES, TABLEAU.map((t) => ({ ...t, lignes: t.lignes.filter((l) => l.code !== 'DEQP003') }))).join('\n'), /DEQP003 n'a pas de ligne au tableau/);
  const sansReleve = { ...RELEVES };
  delete sansReleve['ameli-ccam-livres-1-3-p-20-art-iii-3-a-3'];
  assert.match(refus(AIDE_MEMOIRE, MOTEUR, sansReleve).join('\n'), /cite le relevé ameli-ccam-livres-1-3-p-20-art-iii-3-a-3, qui n'existe pas/);
  assert.match(avec((g) => (g[3].lignes[0].action = { acte: 'inconnu' })), /l'acte inconnu n'est pas dans la base/);
  assert.match(avec((g) => g[0].lignes.push({ id: 'zz', codes: ['G'], action: { situation: 'zz' } })), /la situation zz n'existe pas/);
  assert.match(avec((g) => g[0].lignes.push({ id: 'zz', libelle: 'x', codes: ['G'], action: { question: 'inconnue' } })), /la question inconnue n'est pas dans la base/);
  // Tout ce qui vaut d'y penser : un acte de la base, une situation sans ligne arrêtent la construction.
  assert.match(avec((g) => (g[3].lignes = g[3].lignes.filter((l) => l.id !== 'biopsie'))), /l'acte biopsie est dans la base et n'a aucune ligne/);
  assert.match(avec((g) => (g[0].lignes = g[0].lignes.filter((l) => l.id !== 'epg'))), /la situation epg n'a aucune ligne/);
  assert.match(avec((g) => g[1].lignes.push({ ...g[1].lignes[0] })), /meg : identifiant en double/);
  assert.match(avec((g) => (g[0].lignes[0].id = 'autre')), /une ligne de situation porte l'identifiant de sa situation/);
  assert.match(avec((g) => (g[3].lignes[0].id = 'Électro')), /identifiant qui n'est pas neutre/);
});

test('aide-mémoire : identifiants neutres, libellés sans mot interdit ni montant, une ligne par situation (même identifiant)', () => {
  const ids = AIDE_MEMOIRE.flatMap((g) => g.lignes.map((l) => l.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/);
  for (const s of SITUATIONS) assert.ok(ids.includes(s.id), s.id);
  const textes = [
    ...AIDE_MEMOIRE.map((g) => g.titre),
    ...AIDE_MEMOIRE.flatMap((g) => g.lignes.map((l) => l.libelle ?? '')),
    ...Object.values(TEXTES_AIDE_MEMOIRE).filter((t): t is string => typeof t === 'string'),
    TEXTES_AIDE_MEMOIRE.bouton(47),
  ];
  for (const t of textes) {
    for (const re of MOTS_INTERDITS) assert.ok(!re.test(t), `${t} : ${re}`);
    assert.ok(!/€|\d+,\d{2}|\beuros?\b/i.test(t), `${t} : un montant`);
    assert.ok(t.length <= 110, t);
  }
});

test('aide-mémoire : ce que l’îlot reçoit, les conditions du tableau du moyeu telles quelles, les montants du moteur', () => {
  assert.equal(compteDesLignes(DONNEES), AIDE_MEMOIRE.reduce((n, g) => n + g.lignes.length, 0));
  assert.deepEqual(DONNEES.map((g) => g.id), AIDE_MEMOIRE.map((g) => g.id));
  const duTableau = new Map(TABLEAU.flatMap((g) => g.lignes).map((l) => [l.code, l]));
  const codes = new Map(MOTEUR.codes.map((c) => [c.code, c]));
  for (const l of LIGNES) {
    const source = AIDE_MEMOIRE.flatMap((g) => g.lignes).find((x) => x.id === l.id)!;
    // Les relevés : exactement ceux des conditions de ses codes.
    assert.deepEqual(new Set(l.releves), new Set(source.codes.flatMap((c) => duTableau.get(c)!.releves)), l.id);
    for (const r of l.releves) assert.ok(r in RELEVES, r);
    if (source.codes.length > MAX_CODES_DETAILLES) {
      assert.ok(l.resume && l.codes.length === 0, l.id);
      const conditions = new Set(source.codes.map((c) => duTableau.get(c)!.condition));
      assert.equal(l.resume!.condition, conditions.size === 1 ? [...conditions][0] : null, l.id);
      assert.deepEqual(l.resume!.codes, source.codes);
    } else {
      assert.deepEqual(l.codes.map((c) => c.code), source.codes, l.id);
      for (const c of l.codes) {
        assert.equal(c.condition, duTableau.get(c.code)!.condition, `${l.id} ${c.code} : la condition du tableau, mot pour mot`);
        assert.equal(c.s1, tarifDe(codes.get(c.code)!, 's1', DATE)?.montant ?? null);
        assert.equal(c.s2, tarifDe(codes.get(c.code)!, 's2', DATE)?.montant ?? null);
      }
    }
  }
  // Une condition commune (la suture), aucune quand elles diffèrent (les contentions : « voir les sources »).
  assert.match(ligne('suture').resume!.condition ?? '', /seul le plus élevé est noté/);
  assert.equal(ligne('traumatologie').resume!.condition, null);
  // MOP : secteur 1 ou OPTAM seulement ; JKGD004 : aucun tarif.
  assert.equal(ligne('age-80').codes[0].s2, null);
  assert.equal(ligne('diu').codes.find((c) => c.code === 'JKGD004')!.s1, null);
  assert.equal(ligne('ik').codes[0].unite, 'le km');
  // Garde fermée : la base vide n'en donne aucune ligne.
  assert.deepEqual(aideMemoireDeLaBase({ ...MOTEUR, codes: [] }, { tableau: TABLEAU, situations: SITUATIONS, groupes: AIDE_MEMOIRE, date: DATE }), []);
});

test('aide-mémoire : « Ajouter » sur les réponses par défaut ne mène jamais à un hors champ, et ne pose aucun contexte de majoration', () => {
  const defaut: Reponses = { dateActe: DATE };
  const CONTEXTE = ['lieu', 'rangDomicile', 'jour', 'heure', 'garde', 'adresse', 'tcRegulee', 'sas24h', 'urgence', 'justifiee', 'mu', 'appel19h7h', 'secteur', 'territoire', 'dateActe'];
  for (const l of LIGNES.filter(ajoutable)) {
    for (const id of Object.keys(l.reponses)) assert.ok(!CONTEXTE.includes(id), `${l.id} : ${id}`);
    const etat = presenter(MOTEUR, coter(MOTEUR, avecLaLigne(defaut, l))).etat;
    assert.notEqual(etat, 'hors-champ', l.id);
  }
});

test('aide-mémoire : sur une page d’acte, seules les lignes qui donnent une cotation ou une réponse à compléter ; les questions restent', () => {
  for (const p of PAGES_ACTES) {
    const d = aideMemoireDeLaBase(MOTEUR, { tableau: TABLEAU, situations: SITUATIONS, groupes: AIDE_MEMOIRE, unites: UNITES, date: DATE, preRempli: p.preRempli });
    const lignes = d.flatMap((g) => g.lignes);
    assert.ok(lignes.length > 0, p.slug);
    for (const l of lignes.filter(ajoutable)) {
      const etat = presenter(MOTEUR, coter(MOTEUR, avecLaLigne({ ...p.preRempli, dateActe: DATE }, l))).etat;
      assert.ok(etat === 'cotation' || etat === 'a-completer', `${p.slug} ${l.id} : ${etat}`);
      assert.ok(!estAjoutee(p.preRempli ?? {}, l), `${p.slug} ${l.id} : déjà sur la page`);
    }
    assert.equal(lignes.filter((l) => !ajoutable(l)).length, LIGNES.filter((l) => !ajoutable(l)).length, p.slug);
  }
});

test('aide-mémoire : ajouter, annuler (rien d’autre ne bouge), l’état « Ajouté »', () => {
  const avant: Reponses = { dateActe: DATE, age: '0-5', actes: ['ecg'], lieu: 'cabinet' };
  const cso = ligne('cso');
  const apres = avecLaLigne(avant, cso);
  assert.deepEqual(apres.actes, ['ecg', 'cso']);
  assert.equal(apres.enfant3a12, 'oui');
  assert.ok(estAjoutee(apres, cso));
  assert.deepEqual(avant.actes, ['ecg'], 'les réponses d’avant ne sont pas modifiées');
  assert.deepEqual(sansLaLigne(apres, cso), avant);
  // Une réponse que le médecin a changée depuis reste.
  assert.equal(sansLaLigne({ ...apres, enfant3a12: 'non' }, cso).enfant3a12, 'non');
  // Rien ne se décoche à l'ajout ; un acte déjà coché ne se double pas.
  assert.deepEqual(avecLaLigne({ actes: ['cso'] }, cso).actes, ['cso']);
  assert.deepEqual(actesDeLaLigne(ligne('suture')), ['suture']);
  assert.ok(!ajoutable(ligne('sas')) && !ajoutable(ligne('age-80')) && !ajoutable(ligne('garde')));
});

test('aide-mémoire : « Répondre » mène à la question, ou à sa question de repli, jamais à une réponse', () => {
  assert.equal(questionDeLaLigne(ligne('garde'), ['lieu', 'jour', 'garde']), 'garde');
  assert.equal(questionDeLaLigne(ligne('garde'), ['lieu', 'jour']), 'jour');
  assert.equal(questionDeLaLigne(ligne('garde'), ['lieu']), null);
  assert.equal(questionDeLaLigne(ligne('sas'), ['adresse']), 'adresse');
  assert.equal(questionDeLaLigne(ligne('age-80'), ['age']), 'age');
  // Sur les réponses par défaut, chaque ligne sans acte mène quelque part, ou le dit.
  const utiles = questionsUtiles(MOTEUR, { dateActe: DATE }).map((q) => q.id);
  for (const l of LIGNES.filter((x) => !ajoutable(x))) assert.ok(l.question, l.id);
  assert.ok(questionDeLaLigne(ligne('visite'), utiles) === 'lieu');
});

test('aide-mémoire : mesure, une ligne qui dit l’âge n’émet rien ; une situation garde sa série ; une autre ligne, cotations_memo', () => {
  const vide: Reponses = { dateActe: DATE };
  assert.deepEqual(evenementsDeLaLigne(vide, vide, ligne('age-80')), []);
  assert.deepEqual(evenementsDeLaLigne(vide, vide, ligne('meg')), []);
  assert.deepEqual(evenementsDeLaLigne(vide, avecLaLigne(vide, ligne('rdv')), ligne('rdv')), [['cotations_situation', { situation: 'rdv' }], ['cotations_acte', { acte: 'rdv' }]]);
  assert.deepEqual(evenementsDeLaLigne(vide, avecLaLigne(vide, ligne('ecg')), ligne('ecg')), [['cotations_memo', { ligne: 'ecg' }], ['cotations_acte', { acte: 'ecg' }]]);
  assert.deepEqual(evenementsDeLaLigne(vide, vide, ligne('garde')), [['cotations_memo', { ligne: 'garde' }]]);
  // Un acte déjà coché ne se compte pas deux fois.
  const ecg = { ...vide, actes: ['ecg'] };
  assert.deepEqual(evenementsDeLaLigne(ecg, avecLaLigne(ecg, ligne('ecg')), ligne('ecg')), [['cotations_memo', { ligne: 'ecg' }]]);
  assert.equal(phDeLaLigne(ligne('rdv')), 'cotations_situation_rdv');
  assert.equal(phDeLaLigne(ligne('ecg')), 'cotations_memo_ecg');
  for (const l of LIGNES) assert.ok(l.sansMesure === undefined || !ajoutable(l), `${l.id} : une ligne sans mesure n’ajoute rien`);
});

test('aide-mémoire : le montant du secteur du médecin (secteur 2 par défaut)', () => {
  const frottis = ligne('frottis').codes[0];
  assert.equal(montantDuSecteur(frottis, 's1'), 13);
  assert.equal(montantDuSecteur(frottis, 's2'), 9.96);
  assert.equal(montantDuSecteur(frottis, undefined), 9.96);
});

test('« À vérifier » s’ouvre quand un point tient à une question affichée et sans réponse (la tranche du RDV) ; fermé sinon', () => {
  assert.equal(calculer(MOTEUR, { reponses: { dateActe: DATE, actes: ['rdv'] } }).aVerifierOuvert, true);
  assert.equal(calculer(MOTEUR, { reponses: { dateActe: DATE, actes: ['rdv'], rdvTranche: '45-50' } }).aVerifierOuvert, undefined);
  assert.equal(calculer(MOTEUR, { reponses: { dateActe: DATE } }).aVerifierOuvert, undefined);
  assert.equal(calculer(MOTEUR, { reponses: { dateActe: DATE, actes: ['ecg'] } }).aVerifierOuvert, undefined);
});

/** Un composant de l'îlot et React, en un module CommonJS pour Node (comme resultat.test.ts). */
async function rendu(code: string): Promise<Record<string, (...a: unknown[]) => string>> {
  const sortie = await build({
    stdin: { contents: code, resolveDir: process.cwd(), loader: 'js' },
    bundle: true, write: false, format: 'cjs', platform: 'node', jsx: 'automatic', alias: { '@': resolve('src') }, logLevel: 'silent',
  });
  const fichier = join(mkdtempSync(join(tmpdir(), 'cotations-memo-')), 'rendu.cjs');
  writeFileSync(fichier, sortie.outputFiles[0].text);
  return createRequire(import.meta.url)(fichier);
}

test('le dessin : « À vérifier » ouvert dans le HTML quand le calcul le demande ; le panneau, ses lignes, « Ajouté » et le secteur', async () => {
  const m = await rendu(`import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Resultat } from ${JSON.stringify(resolve('src/components/cotations/Resultat.tsx'))};
import { AideMemoire } from ${JSON.stringify(resolve('src/components/cotations/AideMemoire.tsx'))};
export const resultat = (affichage, aVerifierOuvert) => renderToStaticMarkup(createElement(Resultat, {
  affichage, titreNiveau: 2, dateActe: '2026-12-14', verifieLe: '2026-12-13', signaux: [], copiee: null,
  copier: () => {}, patientSuivant: () => {}, idTitre: 'r', aVerifierOuvert,
}));
export const panneau = (donnees, reponses, secteur, restes, affichage) => renderToStaticMarkup(createElement(AideMemoire, {
  donnees, nom: 'n', Titre: 'h2', reponses, secteur, secteurEnClair: 'Montants', utiles: ['age', 'lieu', 'rdvTranche'], questions: new Map([['rdvTranche', { id: 'rdvTranche', libelle: 'Âge du patient pour le rendez-vous prévention' }]]),
  restes, affichage, enCours: false, panne: null, ajouter: () => {}, annuler: () => {}, repondre: () => {}, voir: () => {}, ouvert: () => {},
}));`);
  const rdv = calculer(MOTEUR, { reponses: { dateActe: DATE, actes: ['rdv'] } });
  assert.match(m.resultat(rdv.affichage, true), /<details class="co-bloc co-pli-res co-questions-ouvertes" open="">/);
  assert.match(m.resultat(rdv.affichage, false), /<details class="co-bloc co-pli-res co-questions-ouvertes">/);

  const reponses = { dateActe: DATE, actes: ['rdv'] };
  const html = m.panneau(DONNEES, reponses, 's1', { rdv: 'rdvTranche' }, rdv.affichage);
  // Le bouton dit le compte ; le panneau est un popover natif, un dialogue nommé.
  assert.match(html, new RegExp(`Aide-mémoire</span> <span class="co-memo-ouvrir-compte">· ${LIGNES.length} cotations à penser`));
  assert.match(html, /popovertarget="n-memo"/);
  assert.match(html, /id="n-memo" class="co-memo" popover="auto" role="dialog" aria-labelledby="n-memo-titre"/);
  for (const l of LIGNES) assert.ok(html.includes(`data-ph="${phDeLaLigne(l)}"`) || estAjoutee(reponses, l), l.id);
  // « Ajouté », « Annuler », et la question qui reste à la ligne.
  assert.match(html, /data-ajoutee=""/);
  assert.match(html, /Ajouté.*Annuler/s);
  assert.match(html, /Il reste à répondre :/);
  // Le secteur 1 : 13,00 € pour le frottis ; le secteur 2 : 9,96 €.
  assert.match(html, /JKHD001<\/span><span class="co-memo-montant">13,00\s€/);
  assert.match(m.panneau(DONNEES, reponses, 's2', {}, rdv.affichage), /JKHD001<\/span><span class="co-memo-montant">9,96\s€/);
  assert.match(m.panneau(DONNEES, reponses, 's2', {}, rdv.affichage), /Aucun tarif en secteur 2/);
  // Les lignes qui disent l'âge : hors de l'autocapture.
  assert.match(html, /class="co-memo-bouton co-memo-repondre ph-no-capture"[^>]*data-ph="cotations_situation_age-80"/);
  assert.match(html, /class="co-memo-bouton co-memo-repondre ph-no-capture"[^>]*data-ph="cotations_memo_meg"/);
  // Aucun montant dans un attribut.
  for (const t of html.matchAll(/\s([a-z][\w:-]*)="([^"]*)"/gi)) assert.ok(!/\d+,\d{2}\s*€/.test(t[2]), `${t[1]}="${t[2]}"`);
});

test('le HTML du build porte l’aide-mémoire : ses données en JSON (jamais dans un attribut), chaque ligne et son data-ph', { skip: !existsSync('dist/outils/cotations/index.html') && 'pas de build' }, () => {
  const html = readFileSync('dist/outils/cotations/index.html', 'utf8');
  const json = /<script type="application\/json" id="[^"]*-memo-donnees">([\s\S]*?)<\/script>/.exec(html);
  assert.ok(json, 'le JSON de l’aide-mémoire');
  assert.equal(compteDesLignes(JSON.parse(json[1])), LIGNES.length);
  for (const l of LIGNES) assert.ok(html.includes(`data-ph="${phDeLaLigne(l)}"`), l.id);
  assert.match(html, /popover="auto" role="dialog"/);
});
