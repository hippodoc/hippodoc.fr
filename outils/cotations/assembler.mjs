#!/usr/bin/env node
/**
 * Cotations (MIGRATION.md § 9.io) : l'assembleur. Il lit le registre des documents
 * (`sources/index.json`), les relevés mot pour mot (`releves/*.json`), les fiches (`fiches/*.json`)
 * et les cas d'école (`cas/*.json`), refuse tout ce qui ne se rattache pas à un document officiel
 * lu, puis écrit `src/data/cotations/base.ts`, que lit le moteur (`src/lib/cotations/moteur.ts`).
 * Même principe que la licence (`outils/licence-conseils/assembler.mjs`) : rien de ce que l'outil
 * affiche ne doit venir d'ailleurs que d'un document officiel lu.
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 5) ; plan :
 * docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 3) ; règles d'écriture des fiches et
 * liste des refus : `consigne-fiches.md`.
 *
 *   node outils/cotations/assembler.mjs              # contrôle tout, cas compris, puis écrit la base
 *   node outils/cotations/assembler.mjs --sans-cas   # sans les cas (tant qu'ils ne sont pas écrits)
 *   node outils/cotations/assembler.mjs --sec        # contrôle seulement, n'écrit rien
 *
 * Sortie : 0 quand tout est accepté (la base est écrite, sauf avec --sec) ; 1 quand l'assembleur
 * refuse (tous les refus sont listés, rien n'est écrit), et aussi quand il n'y a aucune fiche : il
 * n'écrit jamais une base vide ; 2 pour une option inconnue.
 *
 * Il importe le moteur lui-même (`.ts` : Node 22 efface les types) pour lire les conditions comme
 * lui. La base écrite ne dépend ni de la date du jour ni de l'ordre des fichiers : relancé sans
 * changement, il réécrit le même fichier, à l'octet près. Elle porte les relevés qu'elle cite
 * (`releves` : l'extrait, l'endroit, la version et le titre du document), que l'assistant montre.
 *
 * Décidé le 7 décembre 2026 (contrôleur du plan) :
 * - un montant est écrit dans l'extrait d'AU MOINS UN des relevés de rang 1 à 3 de son tarif (les
 *   autres peuvent dater le tarif) ; un montant calculé d'un coefficient est refusé
 *   (`consigne-releve.md`, règle 2) ; un libellé de code se lit de même dans un de ses relevés ;
 * - un cas n'exerce une règle que s'il est daté dans sa période, et une règle dont la condition ne
 *   lit rien (« toujours ») ne demande pas de cas négatif ;
 * - `verifieLe` est la date de relevé la plus récente parmi les relevés que la base cite.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lignesLues, questionsLues, vraie } from '../../src/lib/cotations/conditions.ts';
import { reponsesEffectives } from '../../src/lib/cotations/moteur.ts';

/** Le lot 1 couvre les actes datés à partir de ce jour (décision du 7 décembre 2026). */
const DEBUT_DU_LOT = '2026-01-01';
const FIN_DES_TEMPS = '9999-12-31';

const TYPES_QUESTION = ['choix', 'oui-non', 'date', 'actes'];
const NOMENCLATURES = ['NGAP', 'CCAM'];
const NATURES = ['acte', 'majoration', 'forfait', 'indemnite'];
const SECTEURS = ['tous', 's1', 's2'];
const STATUTS = ['en-vigueur', 'prevue'];
const TYPES_REGLE = ['base', 'ajout', 'exclusion', 'ne-pas-ajouter', 'association', 'verification', 'hors-champ'];
const STATUTS_DOCUMENT = ['present', 'a-fournir', 'texte-en-ligne'];
const STATUTS_RESULTAT = ['ok', 'non-couvert', 'hors-champ'];

/** Les champs de chaque objet, dans l'ordre où la base les écrit ; tout autre champ est refusé. */
const CLES = {
  fiche: ['questions', 'codes', 'regles'],
  question: ['id', 'libelle', 'type', 'options', 'defaut', 'aide', 'sources'],
  option: ['valeur', 'libelle'],
  code: ['code', 'nomenclature', 'libelle', 'nature', 'saisie', 'tarifs', 'sources'],
  saisie: ['activite', 'phase', 'modificateurs', 'parcours', 'tiersPayantObligatoire'],
  tarif: ['secteur', 'montant', 'depuis', 'jusquAu', 'statut', 'sources'],
  regle: ['id', 'type', 'si', 'code', 'garde', 'retire', 'taux', 'codeAssociation', 'raison', 'priorite', 'depuis', 'jusquAu', 'statut', 'sources'],
  cas: ['id', 'titre', 'courant', 'negatif', 'reponses', 'attendu', 'sources', 'valideParMedecin'],
  attendu: ['statut', 'lignes', 'total', 'nePasAjouter', 'aVerifier'],
  ligneAttendue: ['code', 'montant'],
  base: ['verifieLe', 'questions', 'codes', 'regles', 'releves'],
  releve: ['document', 'titreDocument', 'localisation', 'adresse', 'extrait', 'version'],
};

/** Ce que dit le refus d'un montant qu'aucun extrait n'écrit (règle 2 de la consigne de relevé). */
const REGLE_2 = "un montant se relève là où il est écrit, jamais calculé d'un coefficient (consigne-releve.md, règle 2)";

/** Les champs propres à chaque type de règle, et ceux qu'il exige. */
const PROPRES = {
  base: ['code'],
  ajout: ['code'],
  exclusion: ['garde', 'retire'],
  'ne-pas-ajouter': ['code'],
  association: ['code', 'taux', 'codeAssociation'],
  verification: [],
  'hors-champ': [],
};
const EXIGES = { ...PROPRES, association: ['code', 'taux'] };
const CHAMPS_DE_TYPE = ['code', 'garde', 'retire', 'taux', 'codeAssociation'];
/** Les seules règles lues une fois la ligne connue, donc les seules qui peuvent tester une ligne. */
const SUR_LA_LIGNE = ['association', 'verification'];

/**
 * Les mots interdits dans tout texte de la base (Global Constraints du plan) : ni optimisation, ni
 * manque à gagner, ni « pense à ajouter », ni promesse de gain. La liste est mécanique ; la relecture
 * fait le reste.
 */
const MOTS_INTERDITS = [
  /optimis\p{L}*/iu,
  /maximis\p{L}*/iu,
  /rentabilis\p{L}*/iu,
  /manque à gagner/iu,
  /pensez? à ajouter/iu,
  /n['’]oubliez? pas d['’]ajouter/iu,
  /gagne[rz]? plus/iu,
  /rapporte[rz]? plus/iu,
  /augmente[rz]? (?:tes|vos) (?:revenus|honoraires|gains)/iu,
];

const ID_QUESTION = /^[a-z][a-zA-Z0-9]*$/;
const ID_TIRETS = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_NGAP = /^[A-Z][A-Z0-9]{0,6}$/;
const CODE_CCAM = /^[A-Z]{4}\d{3}$/;

const estObjet = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const estTexte = (v) => typeof v === 'string' && v.trim() !== '';
const estListeDeTextes = (v) => Array.isArray(v) && v.every(estTexte);
const g = (x) => `« ${x} »`;
const nombreFr = (n) => String(n).replace('.', ',');

/** Une date ISO qui existe au calendrier (même définition que le moteur). */
function estDate(v) {
  const m = typeof v === 'string' ? /^(\d{4})-(\d{2})-(\d{2})$/.exec(v) : null;
  if (!m) return false;
  const [annee, mois, jour] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const bissextile = annee % 4 === 0 && (annee % 100 !== 0 || annee % 400 === 0);
  const jours = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return mois >= 1 && mois <= 12 && jour >= 1 && jour <= jours[mois - 1];
}

/** Le nombre de décimales d'un nombre tel que JSON l'a lu (47.735 : 3 ; 1e-7 : 7). */
function decimales(n) {
  const [mantisse, exposant] = String(n).toLowerCase().split('e');
  const apres = (mantisse.split('.')[1] ?? '').length;
  return Math.max(0, apres - Number(exposant ?? 0));
}

/** Une réponse possible (`Valeur` du moteur) : un texte, un booléen ou une liste de textes. */
const estValeur = (v) => typeof v === 'string' || typeof v === 'boolean' || (Array.isArray(v) && v.every((x) => typeof x === 'string'));

/** « 30,00 » et « 30 » s'écrivent pareil : partie entière, puis décimales sans zéro final. */
function canonique(entier, decimal = '') {
  const e = entier.replace(/ /g, '').replace(/^0+(?=\d)/, '');
  const d = decimal.replace(/0+$/, '');
  return d ? `${e}.${d}` : e;
}

/**
 * Le montant est-il écrit dans l'extrait ? Formes acceptées : « 30 », « 30,00 », « 30,0 », suivis ou
 * non de « € » ou d'« euros » ; espaces ordinaires, insécables et fines confondues ; milliers
 * séparés par une espace (« 1 250,00 »). Un nombre ne compte qu'entier : 12,73 n'est pas dans
 * 112,73, ni 30 dans 30,50.
 */
export function contientMontant(extrait, montant) {
  // `\s` couvre, en JavaScript, l'espace insécable (U+00A0) et les espaces fines (U+2007, U+2009, U+202F).
  const texte = extrait.replace(/\s+/g, ' ');
  const cherche = canonique(...montant.toFixed(2).split('.'));
  const nombres = /(?<![\d,.])(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?(?![\d])(?![,.]\d)/g;
  for (const m of texte.matchAll(nombres)) if (canonique(m[1], m[2]) === cherche) return true;
  return false;
}

/**
 * Un texte ramené à ce qu'on compare pour un libellé : composition Unicode (NFC), casse, espaces
 * (insécables et fines comprises, en une seule), apostrophes et tirets typographiques.
 */
const pourComparer = (t) =>
  t
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc\u2032`]/g, "'")
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();

/**
 * Le libellé est-il écrit dans l'extrait ? À la casse, aux espaces, aux apostrophes et aux tirets
 * typographiques près, et en mots entiers (« Majoration » ne se lit pas dans « Majorations ») ; les
 * accents comptent : un libellé se recopie.
 */
export function contientLibelle(extrait, libelle) {
  const texte = pourComparer(extrait);
  const cherche = pourComparer(libelle);
  if (!cherche) return false;
  for (let i = texte.indexOf(cherche); i !== -1; i = texte.indexOf(cherche, i + 1)) {
    const avant = texte[i - 1] ?? ' ';
    const apres = texte[i + cherche.length] ?? ' ';
    if (!/[\p{L}\p{N}]/u.test(avant) && !/[\p{L}\p{N}]/u.test(apres)) return true;
  }
  return false;
}

/** Le texte en mots interdits, s'il en a : le passage trouvé, tel qu'il est écrit. */
function motInterdit(texte) {
  for (const re of MOTS_INTERDITS) {
    const m = re.exec(texte);
    if (m) return m[0];
  }
  return null;
}

/** Les feuilles d'une condition (les formes qui lisent une question ou une ligne). */
function feuilles(c) {
  if ('tous' in c) return c.tous.flatMap(feuilles);
  if ('un' in c) return c.un.flatMap(feuilles);
  if ('non' in c) return feuilles(c.non);
  return [c];
}

/** Une condition bien formée, au sens du type `Condition` du moteur. */
function conditionBienEcrite(c) {
  if (!estObjet(c)) return false;
  switch (Object.keys(c).sort().join(',')) {
    case 'egal,q':
      return estTexte(c.q) && estValeur(c.egal);
    case 'dans,q':
      return estTexte(c.q) && Array.isArray(c.dans) && c.dans.length > 0 && c.dans.every((x) => typeof x === 'string');
    case 'contient,q':
      return estTexte(c.q) && typeof c.contient === 'string';
    case 'tous':
      return Array.isArray(c.tous) && c.tous.length > 0 && c.tous.every(conditionBienEcrite);
    case 'un':
      return Array.isArray(c.un) && c.un.length > 0 && c.un.every(conditionBienEcrite);
    case 'non':
      return conditionBienEcrite(c.non);
    case 'toujours':
      return c.toujours === true;
    case 'ligne':
      return estTexte(c.ligne);
    default:
      return false;
  }
}

/** La feuille peut-elle être vraie pour une réponse que la question accepte ? */
function valeurPossible(feuille, question) {
  const valeurs = (question.options ?? []).map((o) => o.valeur);
  const parmi = (v) => valeurs.includes(v);
  if ('egal' in feuille) {
    const v = feuille.egal;
    if (question.type === 'oui-non') return typeof v === 'boolean';
    if (question.type === 'date') return estDate(v);
    if (question.type === 'choix') return typeof v === 'string' && parmi(v);
    return Array.isArray(v) && v.every(parmi) && new Set(v).size === v.length;
  }
  if ('dans' in feuille) {
    if (question.type === 'choix') return feuille.dans.every(parmi);
    if (question.type === 'date') return feuille.dans.every(estDate);
    return false;
  }
  return question.type === 'actes' && parmi(feuille.contient);
}

/** La période d'une valeur datée : [depuis, jusquAu[. */
const fin = (d) => d.jusquAu ?? FIN_DES_TEMPS;
const plage = (d) => (d.jusquAu ? `du ${d.depuis} au ${d.jusquAu} exclu` : `à partir du ${d.depuis}`);

/**
 * Des règles peuvent-elles être vraies le même jour, pour les mêmes réponses ? Leurs périodes se
 * recoupent, et une réponse à chaque question qu'elles lisent les rend toutes vraies. Les réponses
 * essayées : les options de la question (oui et non pour « oui-non ») ; pour une question « actes »,
 * toutes les listes faites des actes que les conditions citent (plus, s'il y en a, un acte qu'elles
 * ne citent pas) ; pour une date, celles que les conditions citent et une autre. Au-delà de 100 000
 * combinaisons, l'assembleur ne cherche pas et répond oui (il refusera plutôt que de laisser passer).
 */
function peuventEtreVraiesEnsemble(regles, questions) {
  const debut = regles.map((r) => r.depuis).sort().at(-1);
  const finCommune = regles.map(fin).sort()[0];
  if (!(debut < finCommune)) return false;
  const lues = [...new Set(regles.flatMap((r) => questionsLues(r.si)))];
  const citees = regles.flatMap((r) => feuilles(r.si)).filter((f) => 'q' in f);
  const domaines = [];
  for (const id of lues) {
    const q = questions.get(id);
    const ici = citees.filter((f) => f.q === id);
    let domaine;
    if (!q) return true;
    if (q.type === 'oui-non') domaine = [true, false];
    else if (q.type === 'choix') domaine = q.options.map((o) => o.valeur);
    else if (q.type === 'date') domaine = [...new Set([...ici.flatMap((f) => ('egal' in f ? [f.egal] : f.dans ?? [])), '\u0000autre'])];
    else {
      const valeurs = q.options.map((o) => o.valeur);
      const nommes = [...new Set(ici.flatMap((f) => ('contient' in f ? [f.contient] : Array.isArray(f.egal) ? f.egal : [])))].filter((v) => valeurs.includes(v));
      if (nommes.length > 12) return true;
      const autre = valeurs.find((v) => !nommes.includes(v));
      domaine = [];
      for (let masque = 0; masque < 2 ** nommes.length; masque++) {
        const liste = nommes.filter((_, i) => masque & (2 ** i));
        domaine.push(liste);
        if (autre !== undefined) domaine.push([...liste, autre]);
      }
    }
    domaines.push(domaine);
  }
  if (domaines.reduce((n, d) => n * d.length, 1) > 100_000) return true;
  const reponses = {};
  const essayer = (i) => {
    if (i === lues.length) return regles.every((r) => vraie(r.si, reponses));
    for (const v of domaines[i]) {
      reponses[lues[i]] = v;
      if (essayer(i + 1)) return true;
    }
    return false;
  };
  return essayer(0);
}

/**
 * Les cycles d'exclusions qui peuvent se produire : une suite de codes où chacun retire le suivant,
 * le dernier retirant le premier, par des règles qui peuvent être vraies ensemble. Un cycle se
 * cherche dans le graphe garde → retire, depuis son plus petit code ; on le signale une fois, avec
 * la première suite de règles (par identifiant) qui peut le produire.
 */
function cyclesDExclusion(exclusions, questions) {
  const aretes = new Map();
  for (const r of [...exclusions].sort((a, b) => (a.id < b.id ? -1 : 1))) {
    if (!aretes.has(r.garde)) aretes.set(r.garde, []);
    aretes.get(r.garde).push(r);
  }
  const noeuds = [...new Set(exclusions.flatMap((r) => [r.garde, r.retire]))].sort();
  const cycles = [];
  for (const depart of noeuds) {
    const chemin = [depart];
    const suivre = (code) => {
      const voisins = [...new Set((aretes.get(code) ?? []).map((r) => r.retire))].sort();
      for (const v of voisins) {
        if (v === depart) cycles.push([...chemin]);
        else if (v > depart && !chemin.includes(v)) {
          chemin.push(v);
          suivre(v);
          chemin.pop();
        }
      }
    };
    suivre(depart);
  }
  const trouves = [];
  for (const cycle of cycles) {
    const choix = cycle.map((code, i) => aretes.get(code).filter((r) => r.retire === cycle[(i + 1) % cycle.length]));
    const essayer = (i, pris) => {
      if (i === choix.length) return peuventEtreVraiesEnsemble(pris, questions) ? pris : null;
      for (const r of choix[i]) {
        const ok = essayer(i + 1, [...pris, r]);
        if (ok) return ok;
      }
      return null;
    };
    const regles = essayer(0, []);
    if (regles) trouves.push(regles);
  }
  return trouves;
}

/** Les fichiers `.json` d'un dossier, triés par nom (ordre des unités de code : stable partout). */
const fichiersJson = (d) => (existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')).sort() : []);

/** Copie rangée : les champs dans l'ordre de `cles`, sans ceux qui manquent. */
function ranger(objet, cles) {
  const range = {};
  for (const k of cles) if (objet[k] !== undefined) range[k] = objet[k];
  return range;
}

function rangerCondition(c) {
  if ('tous' in c) return { tous: c.tous.map(rangerCondition) };
  if ('un' in c) return { un: c.un.map(rangerCondition) };
  if ('non' in c) return { non: rangerCondition(c.non) };
  if ('toujours' in c) return { toujours: true };
  if ('ligne' in c) return { ligne: c.ligne };
  if ('egal' in c) return { q: c.q, egal: c.egal };
  if ('dans' in c) return { q: c.q, dans: c.dans };
  return { q: c.q, contient: c.contient };
}

const parOrdre = (liste, x) => liste.indexOf(x);
const comparer = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

/**
 * Assemble le dossier `dossier` (qui contient `sources/index.json`, `releves/`, `fiches/` et `cas/`).
 * `sortie` : le fichier à écrire (`null` : ne rien écrire, c'est `--sec`) ; `sansCas` : ne pas lire
 * les cas, ni contrôler que chaque règle est exercée. Rend les refus (`erreurs`, messages préfixés
 * « cotations : »), la base quand il n'y en a aucun, et un résumé (nombres de fiches, de questions,
 * de codes, de règles et de cas). Rien n'est écrit quand il y a un refus.
 */
export function assembler({ dossier, sortie = null, sansCas = false }) {
  const erreurs = [];
  /** Un refus ; rend `false`, pour écrire `bon = refus(…)`. */
  const refus = (ou, texte) => {
    erreurs.push(`cotations : ${ou} : ${texte}`);
    return false;
  };
  /** L'endroit d'un élément : « règle « x » (fiches/f.json) », « code « X », tarif 2 (fiches/f.json) ». */
  const lieu = (quoi, objet, cle, rang, fichier, detail = '') =>
    `${quoi} ${estObjet(objet) && estTexte(objet[cle]) ? g(objet[cle]) : rang}${detail} (${fichier})`;
  const resume = { fiches: 0, questions: 0, codes: 0, regles: 0, cas: 0 };

  const lire = (relatif) => {
    try {
      return { ok: true, valeur: JSON.parse(readFileSync(join(dossier, relatif), 'utf8')) };
    } catch (e) {
      erreurs.push(`cotations : ${relatif} : JSON illisible (${e.message})`);
      return { ok: false };
    }
  };

  /** Champs inconnus d'un objet : refusés (une coquille sur un champ facultatif passerait sinon). */
  const inconnus = (objet, cles, ou) => {
    for (const k of Object.keys(objet)) if (!cles.includes(k)) refus(ou, `champ inconnu ${g(k)}`);
  };
  /** Un champ texte non vide, présent sauf s'il est facultatif. Rend faux s'il est refusé. */
  const texte = (objet, k, ou, facultatif = false) => {
    if (!(k in objet)) return facultatif || refus(ou, `${k} manque`);
    return estTexte(objet[k]) || refus(ou, `${k} doit être un texte non vide`);
  };
  /** Un champ qui passe `test`, présent sauf s'il est facultatif. Rend faux s'il est refusé. */
  const champ = (objet, k, ou, test, attendu, facultatif = false) => {
    if (!(k in objet)) return facultatif || refus(ou, `${k} manque`);
    return test(objet[k]) || refus(ou, `${k} doit être ${attendu}`);
  };
  /** `depuis`, `jusquAu`, `statut` d'une valeur datée (règle ou tarif). */
  const periode = (objet, ou) => {
    let ok = champ(objet, 'depuis', ou, estDate, 'une date AAAA-MM-JJ');
    ok = champ(objet, 'jusquAu', ou, estDate, 'une date AAAA-MM-JJ', true) && ok;
    ok = champ(objet, 'statut', ou, (v) => STATUTS.includes(v), `${g('en-vigueur')} ou ${g('prevue')}`) && ok;
    if (estDate(objet.depuis) && objet.depuis < DEBUT_DU_LOT) {
      refus(ou, `depuis ${objet.depuis} avant le ${DEBUT_DU_LOT} (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire ${DEBUT_DU_LOT})`);
    }
    if (estDate(objet.depuis) && estDate(objet.jusquAu) && !(objet.depuis < objet.jusquAu)) {
      ok = refus(ou, `jusquAu (${objet.jusquAu}) doit suivre depuis (${objet.depuis})`);
    }
    return ok;
  };
  /** Les doublons d'identifiant : le premier fichier qui le porte, puis celui qui le répète. */
  const vus = (quoi) => {
    const premiers = new Map();
    return (id, fichier) => {
      if (premiers.has(id)) {
        erreurs.push(`cotations : ${quoi} en double ${g(id)} (${premiers.get(id)}, ${fichier})`);
        return false;
      }
      premiers.set(id, fichier);
      return true;
    };
  };

  // 1. Le registre des documents. Un document refusé reste inscrit (`valide: false`) : ses relevés
  // ne sont pas refusés une seconde fois pour lui.
  // Sans registre lisible, les relevés ne sont pas refusés un à un pour leur document.
  const registre = new Map();
  let registreLu = false;
  if (!existsSync(join(dossier, 'sources/index.json'))) erreurs.push('cotations : sources/index.json manque');
  else {
    const { ok, valeur } = lire('sources/index.json');
    if (ok && !Array.isArray(valeur)) erreurs.push('cotations : sources/index.json : le registre doit être une liste de documents');
    else if (ok) {
      registreLu = true;
      const nouveau = vus('document');
      valeur.forEach((doc, i) => {
        const ou = lieu('document', doc, 'id', i + 1, 'sources/index.json');
        if (!estObjet(doc)) return refus(ou, 'doit être un objet');
        let bon = texte(doc, 'id', ou);
        for (const k of ['titre', 'emetteur', 'adresse', 'version']) bon = texte(doc, k, ou) && bon;
        bon = champ(doc, 'rang', ou, (v) => [1, 2, 3, 4].includes(v), '1, 2, 3 ou 4') && bon;
        bon = champ(doc, 'statut', ou, (v) => STATUTS_DOCUMENT.includes(v), STATUTS_DOCUMENT.map(g).join(', ')) && bon;
        bon = champ(doc, 'empreinte', ou, (v) => v === null || estTexte(v), 'un texte ou null') && bon;
        bon = champ(doc, 'fichier', ou, (v) => v === null || estTexte(v), 'un texte ou null') && bon;
        if (doc.statut === 'present' && doc.fichier === null) bon = refus(ou, 'fichier doit être un chemin (document présent)');
        if (doc.version === 'a-preciser' && STATUTS_DOCUMENT.includes(doc.statut) && doc.statut !== 'a-fournir') {
          refus(ou, `version ${g('a-preciser')} réservée à un document à fournir (statut ${g(doc.statut)})`);
        }
        if (estTexte(doc.id) && nouveau(doc.id, 'sources/index.json')) registre.set(doc.id, { ...doc, valide: bon });
      });
    }
  }

  // 2. Les relevés. De même, un relevé refusé reste inscrit (`valide: false`) : ce qui le cite n'est
  // pas refusé une seconde fois.
  const releves = new Map();
  const nouveauReleve = vus('relevé');
  for (const nom of fichiersJson(join(dossier, 'releves'))) {
    const fichier = `releves/${nom}`;
    const { ok, valeur } = lire(fichier);
    if (!ok) continue;
    if (!estObjet(valeur) || !estTexte(valeur.document) || !estDate(valeur.releveLe) || !Array.isArray(valeur.releves)) {
      erreurs.push(`cotations : ${fichier} : doit être un objet { document, releveLe, releves }`);
      continue;
    }
    valeur.releves.forEach((r, i) => {
      const ou = lieu('relevé', r, 'id', i + 1, fichier);
      if (!estObjet(r)) return refus(ou, 'doit être un objet');
      let bon = texte(r, 'id', ou);
      for (const k of ['document', 'localisation', 'extrait', 'version']) bon = texte(r, k, ou) && bon;
      bon = champ(r, 'releveLe', ou, estDate, 'une date AAAA-MM-JJ') && bon;
      bon = champ(r, 'adresse', ou, (v) => v === null || estTexte(v), 'un texte ou null', true) && bon;
      if (estTexte(r.document) && r.document !== valeur.document) bon = refus(ou, `document doit être ${g(valeur.document)} (celui du fichier)`);
      const doc = registre.get(r.document);
      if (registreLu && estTexte(r.document) && r.document === valeur.document && !doc) refus(ou, `document ${g(r.document)} absent du registre`);
      if (doc?.statut === 'texte-en-ligne' && (r.adresse ?? null) === null) {
        refus(ou, `adresse manque (document en ligne ${g(doc.id)})`);
      }
      if (estTexte(r.id) && nouveauReleve(r.id, fichier)) releves.set(r.id, { ...r, fichier, valide: bon && doc?.valide === true });
    });
  }

  /**
   * Les sources d'un élément : chacune un relevé connu, d'un document qui n'est plus à fournir ; pas
   * seulement des relevés de rang 4. Rend les relevés valides qu'il cite (avec leur document), ou
   * `null` si la liste elle-même est refusée. Un relevé inconnu, ou déjà refusé, rend le verdict sur
   * le rang incertain : on ne le prononce pas.
   */
  const sourcesDe = (objet, ou, { requises, rang4 }) => {
    if (!('sources' in objet)) return refus(ou, 'sources manque') || null;
    if (!estListeDeTextes(objet.sources)) return refus(ou, "sources doit être une liste d'identifiants de relevés") || null;
    if (requises && objet.sources.length === 0) return refus(ou, 'aucune source') || null;
    const connus = [];
    let incertain = false;
    for (const s of objet.sources) {
      const r = releves.get(s);
      if (!r) refus(ou, `source inconnue ${g(s)}`);
      else if (r.valide && registre.get(r.document).statut === 'a-fournir') {
        refus(ou, `la source ${g(s)} vient d'un document à fournir (${g(r.document)})`);
      }
      if (r?.valide) connus.push({ releve: r, doc: registre.get(r.document) });
      else incertain = true;
    }
    if (rang4 && !incertain && connus.length > 0 && connus.every((x) => x.doc.rang === 4)) {
      refus(ou, `sources de rang 4 seulement (${objet.sources.map(g).join(', ')}) : le recoupement ne fonde jamais seul une valeur`);
    }
    return connus;
  };
  const sansMotInterdit = (texteLu, nomChamp, ou) => {
    const mot = typeof texteLu === 'string' ? motInterdit(texteLu) : null;
    if (mot) refus(ou, `mot interdit ${g(mot)} dans ${nomChamp}`);
  };

  // 3. Les fiches.
  const nomsFiches = fichiersJson(join(dossier, 'fiches'));
  resume.fiches = nomsFiches.length;
  if (nomsFiches.length === 0) erreurs.push('cotations : aucune fiche dans fiches/ : rien à assembler');
  // Chaque élément des fiches : { valeur, fichier, rang (dans sa liste), valide (après contrôle) }.
  const questions = [];
  const codes = [];
  const regles = [];
  const listes = { questions, codes, regles };
  for (const nom of nomsFiches) {
    const fichier = `fiches/${nom}`;
    const { ok, valeur } = lire(fichier);
    if (!ok) continue;
    if (!estObjet(valeur)) {
      erreurs.push(`cotations : ${fichier} : la fiche doit être un objet { questions, codes, regles }`);
      continue;
    }
    inconnus(valeur, CLES.fiche, fichier);
    for (const k of CLES.fiche) {
      if (!(k in valeur)) continue;
      if (!Array.isArray(valeur[k])) refus(fichier, `${k} doit être une liste`);
      else for (const [i, x] of valeur[k].entries()) listes[k].push({ valeur: x, fichier, rang: i + 1 });
    }
  }
  resume.questions = questions.length;
  resume.codes = codes.length;
  resume.regles = regles.length;

  // 3 a. Les questions. `declarees` : la première question de chaque identifiant (une condition
  // qui en cite une autre est refusée) ; `valides` : celles qui ont passé tous les contrôles (les
  // valeurs des conditions ne se lisent que sur elles, pour qu'une erreur ne s'en répète pas d'autres).
  const declarees = new Map();
  const valides = new Map();
  const nouvelleQuestion = vus('question');
  for (const item of questions) {
    const q = item.valeur;
    const ou = lieu('question', q, 'id', item.rang, item.fichier);
    if (!estObjet(q)) {
      refus(ou, 'doit être un objet');
      continue;
    }
    inconnus(q, CLES.question, ou);
    let bon = champ(q, 'id', ou, (v) => typeof v === 'string' && ID_QUESTION.test(v), 'un identifiant en lettres et chiffres, commençant par une minuscule (dateActe)');
    bon = texte(q, 'libelle', ou) && bon;
    bon = texte(q, 'aide', ou, true) && bon;
    const typeBon = champ(q, 'type', ou, (v) => TYPES_QUESTION.includes(v), TYPES_QUESTION.map(g).join(', '));
    bon = typeBon && bon;
    if (typeBon) {
      const avecOptions = q.type === 'choix' || q.type === 'actes';
      if (!avecOptions && 'options' in q) bon = refus(ou, `options ne sert pas à une question ${g(q.type)}`);
      if (avecOptions && !('options' in q)) bon = refus(ou, 'options manque');
      else if (avecOptions && (!Array.isArray(q.options) || q.options.length === 0)) bon = refus(ou, 'options doit être une liste non vide');
      else if (avecOptions) {
        const prises = new Set();
        q.options.forEach((o, i) => {
          const ouOption = lieu('question', q, 'id', item.rang, item.fichier, `, option ${i + 1}`);
          if (!estObjet(o)) {
            bon = refus(ouOption, 'doit être un objet { valeur, libelle }');
            return;
          }
          inconnus(o, CLES.option, ouOption);
          const valeurBonne = champ(o, 'valeur', ouOption, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets');
          bon = texte(o, 'libelle', ouOption) && valeurBonne && bon;
          if (valeurBonne && prises.has(o.valeur)) bon = refus(ouOption, `valeur ${g(o.valeur)} déjà prise par une autre option`);
          prises.add(o.valeur);
          sansMotInterdit(o.libelle, 'libelle', ouOption);
        });
      }
      if (q.id === 'dateActe' && q.type !== 'date') bon = refus(ou, `type doit être ${g('date')} (identifiant réservé)`);
      if (q.id === 'secteur' && (q.type !== 'choix' || !(q.options ?? []).every((o) => ['s1', 's2'].includes(o?.valeur)))) {
        bon = refus(ou, `secteur doit être une question ${g('choix')} aux options ${g('s1')} et ${g('s2')} (identifiant réservé)`);
      }
    }
    if (!('defaut' in q)) bon = refus(ou, 'defaut manque');
    else if (bon) {
      const options = (q.options ?? []).map((o) => o.valeur);
      const d = q.defaut;
      const defautBon =
        q.type === 'oui-non' ? typeof d === 'boolean'
        : q.type === 'date' ? d === '' || estDate(d)
        : q.type === 'choix' ? typeof d === 'string' && options.includes(d)
        : Array.isArray(d) && d.every((v) => options.includes(v)) && new Set(d).size === d.length;
      if (!defautBon) bon = refus(ou, 'defaut doit être une réponse que la question accepte');
    }
    sansMotInterdit(q.libelle, 'libelle', ou);
    sansMotInterdit(q.aide, 'aide', ou);
    if (sourcesDe(q, ou, { requises: false, rang4: true }) === null) bon = false;
    const unique = estTexte(q.id) ? nouvelleQuestion(q.id, item.fichier) : true;
    if (unique && estTexte(q.id)) declarees.set(q.id, q);
    if (unique && bon) valides.set(q.id, q);
    item.valide = unique && bon;
  }

  // 3 b. Les codes et leurs tarifs. `codesDeclares` : tous les codes écrits (une règle qui en cite un
  // autre est refusée).
  const codesDeclares = new Set();
  const nouveauCode = vus('code');
  for (const item of codes) {
    const c = item.valeur;
    const ou = lieu('code', c, 'code', item.rang, item.fichier);
    if (!estObjet(c)) {
      refus(ou, 'doit être un objet');
      continue;
    }
    inconnus(c, CLES.code, ou);
    let bon = texte(c, 'code', ou);
    const nomenclatureBonne = champ(c, 'nomenclature', ou, (v) => NOMENCLATURES.includes(v), NOMENCLATURES.map(g).join(' ou '));
    bon = nomenclatureBonne && bon;
    if (nomenclatureBonne && estTexte(c.code)) {
      if (c.nomenclature === 'CCAM' && !CODE_CCAM.test(c.code)) bon = refus(ou, 'code mal écrit (CCAM : quatre majuscules et trois chiffres)');
      if (c.nomenclature === 'NGAP' && !CODE_NGAP.test(c.code)) bon = refus(ou, "code mal écrit (NGAP : une majuscule, puis jusqu'à six majuscules ou chiffres)");
    }
    const libelleBon = texte(c, 'libelle', ou);
    bon = libelleBon && bon;
    bon = champ(c, 'nature', ou, (v) => NATURES.includes(v), NATURES.map(g).join(', ')) && bon;
    sansMotInterdit(c.libelle, 'libelle', ou);
    // Le libellé se lit dans un relevé de rang 1 à 3 parmi les sources du code.
    const sourcesDuCode = sourcesDe(c, ou, { requises: true, rang4: true });
    if (sourcesDuCode === null) bon = false;
    const fondentLeLibelle = (sourcesDuCode ?? []).filter((x) => x.doc.rang !== 4);
    if (libelleBon && fondentLeLibelle.length > 0 && !fondentLeLibelle.some((x) => contientLibelle(x.releve.extrait, c.libelle))) {
      bon = refus(ou, `libellé ${g(c.libelle)} absent des extraits de ses relevés de rang 1 à 3 (${fondentLeLibelle.map((x) => g(x.releve.id)).join(', ')})`);
    }
    if (!('saisie' in c)) bon = refus(ou, 'saisie manque');
    else if (!estObjet(c.saisie)) bon = refus(ou, 'saisie doit être un objet');
    else {
      const s = c.saisie;
      const ouSaisie = lieu('code', c, 'code', item.rang, item.fichier, ', saisie');
      inconnus(s, CLES.saisie, ouSaisie);
      for (const k of ['activite', 'phase', 'parcours']) bon = texte(s, k, ouSaisie, true) && bon;
      bon = champ(s, 'modificateurs', ouSaisie, estListeDeTextes, 'une liste de textes', true) && bon;
      bon = champ(s, 'tiersPayantObligatoire', ouSaisie, (v) => typeof v === 'boolean', 'oui ou non (true, false)', true) && bon;
    }
    const tarifsValides = [];
    if (!('tarifs' in c)) bon = refus(ou, 'tarifs manque');
    else if (!Array.isArray(c.tarifs) || c.tarifs.length === 0) bon = refus(ou, 'tarifs doit être une liste non vide');
    else {
      c.tarifs.forEach((t, i) => {
        const ouTarif = lieu('code', c, 'code', item.rang, item.fichier, `, tarif ${i + 1}`);
        if (!estObjet(t)) {
          bon = refus(ouTarif, 'doit être un objet');
          return;
        }
        inconnus(t, CLES.tarif, ouTarif);
        let tarifBon = champ(t, 'secteur', ouTarif, (v) => SECTEURS.includes(v), SECTEURS.map(g).join(', '));
        const montantBon = champ(t, 'montant', ouTarif, (v) => typeof v === 'number' && Number.isFinite(v) && v > 0, 'un nombre positif');
        tarifBon = periode(t, ouTarif) && montantBon && tarifBon;
        const decimalesBonnes = montantBon && decimales(t.montant) <= 2;
        if (montantBon && !decimalesBonnes) refus(ouTarif, `montant ${nombreFr(t.montant)} : plus de deux décimales`);
        const connus = sourcesDe(t, ouTarif, { requises: true, rang4: true });
        // Le montant doit être écrit dans l'extrait d'au moins un relevé de rang 1 à 3 parmi ses
        // sources ; les autres peuvent dater le tarif (une entrée en vigueur, un report).
        const fondateurs = (connus ?? []).filter((x) => x.doc.rang !== 4);
        if (decimalesBonnes && fondateurs.length > 0 && !fondateurs.some((x) => contientMontant(x.releve.extrait, t.montant))) {
          tarifBon = refus(ouTarif, `montant ${nombreFr(t.montant)} absent des extraits de ses relevés de rang 1 à 3 (${fondateurs.map((x) => g(x.releve.id)).join(', ')}) : ${REGLE_2}`);
        }
        if (tarifBon && decimalesBonnes && connus !== null) tarifsValides.push(t);
        else bon = false;
      });
    }
    // Deux tarifs d'un même secteur et d'un même statut ne se recouvrent pas dans le temps ; un tarif
    // « prévu » peut recouvrir celui en vigueur (il ne s'applique jamais, et le remplacera).
    const vusTarifs = [];
    for (const t of tarifsValides) {
      for (const autre of vusTarifs) {
        if (autre.secteur === t.secteur && autre.statut === t.statut && t.depuis < fin(autre) && autre.depuis < fin(t)) {
          const [a, b] = [autre, t].sort((x, y) => comparer(x.depuis, y.depuis));
          bon = refus(ou, `deux tarifs ${g(t.secteur)} ${t.statut === 'prevue' ? 'prévus' : 'en vigueur'} se chevauchent (${plage(a)} ; ${plage(b)})`);
        }
      }
      vusTarifs.push(t);
    }
    const unique = estTexte(c.code) ? nouveauCode(c.code, item.fichier) : true;
    if (estTexte(c.code)) codesDeclares.add(c.code);
    item.valide = unique && bon;
  }

  // 3 c. Les règles.
  const nouvelleRegle = vus('identifiant de règle');
  const reglesValides = [];
  for (const item of regles) {
    const r = item.valeur;
    const ou = lieu('règle', r, 'id', item.rang, item.fichier);
    if (!estObjet(r)) {
      refus(ou, 'doit être un objet');
      continue;
    }
    inconnus(r, CLES.regle, ou);
    let bon = champ(r, 'id', ou, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets');
    const typeBon = champ(r, 'type', ou, (v) => TYPES_REGLE.includes(v), TYPES_REGLE.map(g).join(', '));
    bon = typeBon && bon;
    bon = texte(r, 'raison', ou) && bon;
    bon = champ(r, 'priorite', ou, Number.isInteger, 'un nombre entier', true) && bon;
    bon = periode(r, ou) && bon;
    sansMotInterdit(r.raison, 'raison', ou);
    if (sourcesDe(r, ou, { requises: true, rang4: true }) === null) bon = false;

    // Les champs de son type : ceux qu'il exige, et rien de ceux des autres types ; les codes qu'elle
    // cite existent.
    if (typeBon) {
      for (const k of CHAMPS_DE_TYPE) {
        if (k in r && !PROPRES[r.type].includes(k)) bon = refus(ou, `${g(k)} ne sert pas à une règle ${g(r.type)}`);
      }
      for (const k of EXIGES[r.type]) if (!(k in r)) bon = refus(ou, `une règle ${g(r.type)} demande ${g(k)}`);
      for (const k of ['code', 'garde', 'retire', 'codeAssociation']) {
        if (k in r && PROPRES[r.type].includes(k) && !estTexte(r[k])) bon = refus(ou, `${k} doit être un texte non vide`);
      }
      if ('taux' in r && r.type === 'association') {
        if (typeof r.taux !== 'number' || !(r.taux > 0 && r.taux <= 1)) bon = refus(ou, 'taux doit être un nombre de 0 (exclu) à 1');
        else if (decimales(r.taux) > 6) bon = refus(ou, `taux ${nombreFr(r.taux)} : plus de six décimales`);
      }
      for (const k of ['code', 'garde', 'retire']) {
        if (PROPRES[r.type].includes(k) && estTexte(r[k]) && !codesDeclares.has(r[k])) bon = refus(ou, `code inconnu ${g(r[k])} (${k})`);
      }
    }

    // La condition : bien écrite, sur des questions déclarées, avec des valeurs qu'elles acceptent ;
    // une condition « ligne » seulement là où la ligne existe déjà.
    if (!('si' in r)) bon = refus(ou, 'si manque');
    else if (!conditionBienEcrite(r.si)) bon = refus(ou, `condition mal écrite : ${JSON.stringify(r.si)}`);
    else {
      if (typeBon && !SUR_LA_LIGNE.includes(r.type) && lignesLues(r.si).length > 0) {
        bon = refus(ou, "condition « ligne » hors d'une association ou d'une vérification");
      }
      for (const code of lignesLues(r.si)) if (!codesDeclares.has(code)) bon = refus(ou, `code inconnu ${g(code)} (condition « ligne »)`);
      for (const id of questionsLues(r.si)) if (!declarees.has(id)) bon = refus(ou, `question non déclarée ${g(id)}`);
      for (const f of feuilles(r.si)) {
        if (!('q' in f) || !declarees.has(f.q)) continue;
        if (!valides.has(f.q)) bon = false; // la question est refusée : ses valeurs ne se lisent pas
        else if (!valeurPossible(f, valides.get(f.q))) bon = refus(ou, `valeur impossible pour la question ${g(f.q)} : ${JSON.stringify(f)}`);
      }
    }
    if (estTexte(r.id) && !nouvelleRegle(r.id, item.fichier)) bon = false;
    item.valide = bon;
    if (bon) reglesValides.push(item);
  }

  // 3 d. Entre les règles : « ne pas ajouter » un code de base ; exclusions en cycle.
  const bases = reglesValides.filter((x) => x.valeur.type === 'base').map((x) => x.valeur).sort((a, b) => comparer(a.id, b.id));
  for (const { valeur: r, fichier } of reglesValides) {
    if (r.type !== 'ne-pas-ajouter') continue;
    const b = bases.find((x) => x.code === r.code);
    if (b) refus(`règle ${g(r.id)} (${fichier})`, `${g('ne pas ajouter')} le code ${r.code}, que la règle de base ${g(b.id)} met sur la ligne`);
  }
  const exclusions = reglesValides.filter((x) => x.valeur.type === 'exclusion').map((x) => x.valeur);
  for (const cycle of cyclesDExclusion(exclusions, valides)) {
    erreurs.push(`cotations : exclusions en cycle (contradictoires) : ${cycle.map((r) => `${r.garde} retire ${r.retire} (règle ${g(r.id)})`).join(', ')}`);
  }

  // 4. La base, rangée : questions dans l'ordre des fiches (l'ordre d'affichage), codes par
  // nomenclature, nature puis code (l'ordre des lignes), tarifs par secteur, date et statut, règles
  // par identifiant (le moteur ne dépend pas de leur ordre), relevés cités par identifiant.
  const cites = new Set();
  const citer = (x) => x.sources.forEach((s) => cites.add(s));
  const brute = {
    questions: questions
      .filter((x) => x.valide)
      .map(({ valeur: q }) => {
        citer(q);
        return ranger({ ...q, options: q.options?.map((o) => ranger(o, CLES.option)) }, CLES.question);
      }),
    codes: codes
      .filter((x) => x.valide)
      .map(({ valeur: c }) => c)
      .sort((a, b) => parOrdre(NOMENCLATURES, a.nomenclature) - parOrdre(NOMENCLATURES, b.nomenclature) || parOrdre(NATURES, a.nature) - parOrdre(NATURES, b.nature) || comparer(a.code, b.code))
      .map((c) => {
        citer(c);
        const tarifs = [...c.tarifs].sort(
          (a, b) => parOrdre(SECTEURS, a.secteur) - parOrdre(SECTEURS, b.secteur) || comparer(a.depuis, b.depuis) || parOrdre(STATUTS, a.statut) - parOrdre(STATUTS, b.statut),
        );
        tarifs.forEach(citer);
        return ranger({ ...c, saisie: ranger(c.saisie, CLES.saisie), tarifs: tarifs.map((t) => ranger(t, CLES.tarif)) }, CLES.code);
      }),
    regles: reglesValides
      .map(({ valeur: r }) => r)
      .sort((a, b) => comparer(a.id, b.id))
      .map((r) => {
        citer(r);
        return ranger({ ...r, si: rangerCondition(r.si) }, CLES.regle);
      }),
  };
  // Les relevés que la base cite (questions, codes, tarifs, règles ; pas les cas), par identifiant, et
  // la date de vérification : celle du plus récent d'entre eux.
  const citesRanges = [...cites].sort(comparer);
  brute.releves = Object.fromEntries(
    citesRanges
      .filter((id) => releves.has(id))
      .map((id) => {
        const r = releves.get(id);
        const releve = { ...r, titreDocument: registre.get(r.document)?.titre, adresse: r.adresse ?? null };
        return [id, ranger(releve, CLES.releve)];
      }),
  );
  brute.verifieLe = citesRanges.map((s) => releves.get(s)?.releveLe ?? '').sort().at(-1) ?? '';
  const base = ranger(brute, CLES.base);
  const fichierDeRegle = new Map(reglesValides.map((x) => [x.valeur.id, x.fichier]));

  // 5. Les cas : leur forme et leurs sources, puis chaque règle en vigueur exercée par un cas positif
  // (sa condition vraie) et un cas négatif (qui répond à toutes les questions qu'elle lit, et la rend
  // fausse), le cas daté dans sa période.
  if (!sansCas) {
    const nomsCas = fichiersJson(join(dossier, 'cas'));
    const cas = [];
    const nouveauCas = vus('cas');
    for (const nom of nomsCas) {
      const fichier = `cas/${nom}`;
      const { ok, valeur } = lire(fichier);
      if (!ok) continue;
      if (!Array.isArray(valeur)) {
        erreurs.push(`cotations : ${fichier} : doit être une liste de cas`);
        continue;
      }
      valeur.forEach((c, i) => {
        const ou = lieu('cas', c, 'id', i + 1, fichier);
        if (!estObjet(c)) return refus(ou, 'doit être un objet');
        inconnus(c, CLES.cas, ou);
        let bon = champ(c, 'id', ou, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets');
        bon = texte(c, 'titre', ou) && bon;
        for (const k of ['courant', 'negatif']) bon = champ(c, k, ou, (v) => typeof v === 'boolean', 'oui ou non (true, false)') && bon;
        bon = champ(c, 'reponses', ou, (v) => estObjet(v) && Object.values(v).every(estValeur), 'un objet de réponses (texte, oui/non ou liste)') && bon;
        bon = champ(c, 'valideParMedecin', ou, (v) => v === null || (estObjet(v) && Object.keys(v).join() === 'le' && estDate(v.le)), 'null ou { le: AAAA-MM-JJ }') && bon;
        if (!('attendu' in c)) bon = refus(ou, 'attendu manque');
        else if (!estObjet(c.attendu)) bon = refus(ou, 'attendu doit être un objet');
        else {
          const a = c.attendu;
          const ouAttendu = lieu('cas', c, 'id', i + 1, fichier, ', attendu');
          inconnus(a, CLES.attendu, ouAttendu);
          bon = champ(a, 'statut', ouAttendu, (v) => STATUTS_RESULTAT.includes(v), STATUTS_RESULTAT.map(g).join(', ')) && bon;
          const ligneBonne = (l) => estObjet(l) && Object.keys(l).every((k) => CLES.ligneAttendue.includes(k)) && estTexte(l.code) && typeof l.montant === 'number';
          bon = champ(a, 'lignes', ouAttendu, (v) => Array.isArray(v) && v.every(ligneBonne), 'une liste de { code, montant }', true) && bon;
          bon = champ(a, 'total', ouAttendu, (v) => typeof v === 'number' && Number.isFinite(v), 'un nombre', true) && bon;
          bon = champ(a, 'nePasAjouter', ouAttendu, (v) => Array.isArray(v) && v.every(estTexte), 'une liste de codes', true) && bon;
          bon = champ(a, 'aVerifier', ouAttendu, (v) => Number.isInteger(v) && v >= 0, 'un nombre entier', true) && bon;
        }
        if (sourcesDe(c, ou, { requises: true, rang4: false }) === null) bon = false;
        if (estTexte(c.id) && !nouveauCas(c.id, fichier)) bon = false;
        if (bon) cas.push({ ...c, fichier });
      });
    }
    resume.cas = cas.length;
    if (nomsCas.length === 0) erreurs.push("cotations : aucun cas dans cas/ : rien n'exerce les règles (lancer avec --sans-cas tant que les cas ne sont pas écrits)");
    else if (erreurs.length === 0) {
      const joues = cas.map((c) => {
        const effectives = reponsesEffectives(base, c.reponses);
        return { c, effectives, date: effectives.dateActe, lignes: (c.attendu.lignes ?? []).map((l) => l.code) };
      });
      for (const r of base.regles) {
        if (r.statut !== 'en-vigueur') continue; // une règle prévue ne s'applique jamais : rien à exercer
        const lues = questionsLues(r.si);
        const surLaLigne = SUR_LA_LIGNE.includes(r.type);
        // Une condition qui ne lit rien (« toujours ») ne peut être fausse : pas de cas négatif.
        const peutEtreFausse = lues.length > 0 || lignesLues(r.si).length > 0;
        let positif = false;
        let negatif = !peutEtreFausse;
        for (const { c, effectives, date, lignes } of joues) {
          if (!(estDate(date) && r.depuis <= date && date < fin(r))) continue;
          const v = vraie(r.si, effectives, surLaLigne ? lignes : undefined);
          if (v) positif = true;
          else if (lues.every((q) => q in c.reponses)) negatif = true;
        }
        const ou = `règle ${g(r.id)} (${fichierDeRegle.get(r.id)})`;
        if (!positif && !negatif) refus(ou, "aucun cas ne l'exerce (ni positif ni négatif)");
        else if (!positif) refus(ou, 'aucun cas ne la rend vraie (cas positif)');
        else if (!negatif) refus(ou, `aucun cas ne la rend fausse en répondant à ${lues.map(g).join(', ')} (cas négatif)`);
      }
    }
  }

  if (erreurs.length > 0) return { erreurs, resume };
  if (sortie) {
    mkdirSync(dirname(sortie), { recursive: true });
    writeFileSync(sortie, ecrireBase(base));
  }
  return { erreurs, base, resume };
}

/** Le fichier TypeScript de la base : un en-tête, le type, les données. Sans date d'assemblage. */
function ecrireBase(base) {
  return `/**
 * Cotations (MIGRATION.md § 9.io) : la base que lit le moteur (src/lib/cotations/moteur.ts).
 * fichier généré par outils/cotations/assembler.mjs — ne pas modifier à la main.
 * Ses questions, codes, tarifs et règles viennent des fiches (outils/cotations/fiches/), dont chaque
 * valeur cite un relevé mot pour mot (outils/cotations/releves/) d'un document du registre
 * (outils/cotations/sources/index.json) ; « releves » porte les extraits qu'elle cite. Pour la changer :
 * les fiches (outils/cotations/consigne-fiches.md), puis node outils/cotations/assembler.mjs.
 */
import type { Base } from '../../lib/cotations/types.ts';

export const BASE: Base = ${JSON.stringify(base, null, 2)};
`;
}

// La commande.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = process.argv.slice(2);
  const inconnues = options.filter((o) => !['--sec', '--sans-cas'].includes(o));
  if (inconnues.length > 0) {
    console.error(`option inconnue : ${inconnues.join(' ')}\nusage : node outils/cotations/assembler.mjs [--sec] [--sans-cas]`);
    process.exit(2);
  }
  const ici = dirname(fileURLToPath(import.meta.url));
  const sec = options.includes('--sec');
  const sansCas = options.includes('--sans-cas');
  const cible = join(resolve(ici, '../..'), 'src/data/cotations/base.ts');
  const { erreurs, base, resume } = assembler({ dossier: ici, sortie: sec ? null : cible, sansCas });
  console.log(
    `cotations : ${resume.fiches} fiche(s) : ${resume.questions} question(s), ${resume.codes} code(s), ${resume.regles} règle(s)` +
      (sansCas ? ' ; cas non contrôlés (--sans-cas)' : ` ; ${resume.cas} cas`),
  );
  if (erreurs.length > 0) {
    console.error(`✗ ${erreurs.length} refus :\n- ${erreurs.join('\n- ')}`);
    process.exit(1);
  }
  console.log(`✓ base valide (vérifiée le ${base.verifieLe})${sansCas ? '' : ', chaque règle exercée par les cas'}`);
  if (!sec) console.log(`✓ écrit : src/data/cotations/base.ts`);
}
