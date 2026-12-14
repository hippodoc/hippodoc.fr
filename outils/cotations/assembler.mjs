#!/usr/bin/env node
/**
 * Cotations (MIGRATION.md § 9.ir) : l'assembleur. Il lit le registre des documents
 * (`sources/index.json`), les relevés mot pour mot (`releves/*.json`), les fiches (`fiches/*.json`),
 * les cas d'école (`cas/*.json`) et les cas de chemin (`cas-chemin/*.json`, écrits par `cas-chemin.mjs`),
 * lit le journal des contrôles mensuels (`sources/controles.json`),
 * refuse tout ce qui ne se rattache pas à un document officiel
 * lu, puis écrit `src/data/cotations/base.ts`, que lit le moteur (`src/lib/cotations/moteur.ts`), et
 * la même base coupée en deux pour l'îlot (plan 2, tâche 2) : `moteur.json` (questions, codes, règles,
 * `verifieLe`) et `releves.json` (les relevés, par identifiant), minifiés, dans le même dossier.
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
 * refuse (tous les refus sont listés, rien n'est écrit), et aussi quand il n'y a aucune fiche, ou
 * que les fiches n'ont pas de question, de code ou de règle : il n'écrit jamais une base vide ; 2
 * pour une option inconnue.
 *
 * Il importe le moteur lui-même (`.ts` : Node 22 efface les types) pour lire conditions, dates et
 * réponses comme lui. La base écrite ne dépend ni de la date du jour ni de l'ordre des fichiers :
 * relancé sans changement, il réécrit le même fichier, à l'octet près. Elle porte les relevés
 * qu'elle cite (`releves` : l'extrait, l'endroit, la version et le titre du document), que
 * l'assistant montre.
 *
 * Décidé le 7 décembre 2026 (contrôleur du plan) :
 * - un montant est écrit dans l'extrait d'AU MOINS UN des relevés de rang 1 à 3 de son tarif (les
 *   autres peuvent dater le tarif) ; un montant calculé d'un coefficient est refusé
 *   (`consigne-releve.md`, règle 2) ; un libellé de code, le taux d'une association se lisent de même
 *   dans un de leurs relevés ;
 * - un cas n'exerce une règle que s'il est daté dans sa période, et une règle dont la condition ne
 *   lit rien (« toujours ») ne demande pas de cas négatif ;
 * - `verifieLe` est la date de relevé la plus récente parmi les relevés que la base cite.
 * Tâche 8 : `verifieLe` est la plus récente des dates des relevés cités et des contrôles du journal
 * (`sources/controles.json`) marqués `baseAJour` : un contrôle mensuel qui ne trouve rien la relève sans
 * écrire de relevé ; un contrôle qui trouve du nouveau ne la relève pas.
 * La base ne dépend toujours pas de la date du jour : seul le refus d'un contrôle daté d'avance la lit.
 * Tâche 4b (question « nombre », condition « plusDe », règle à quantité, « seul l'acte le plus élevé ») :
 * - l'abattement d'une quantité (`moins`) s'écrit en nombre entier dans un relevé de rang 1 à 3 de la
 *   règle, et un aller et retour y écrit « aller » et « retour » ;
 * - une règle à quantité est exercée par un cas où sa ligne sort (quantité positive) et un cas où elle
 *   ne sort pas ;
 * - `plusEleve` : le tarif du code gardé n'est jamais plus bas que celui du code retiré (carte, M6).
 * Tâche 5, famille 1 :
 * - un montant rond se lit aussi quand il forme à lui seul une cellule d'un extrait de ligne de tableau
 *   (cellules séparées par « | ») et que la localisation du relevé dit « en euros » (le titre du
 *   tableau ou l'intitulé de la colonne) : RQD, « 10 » au Journal officiel ;
 * - le défaut d'une question « nombre » ne dépasse ni l'abattement d'une règle à quantité qui la lit,
 *   ni un seuil `plusDe` posé sur elle (un défaut n'ajoute jamais d'argent) ;
 * - deux ajouts d'un même code à des quantités différentes ne peuvent pas être vrais ensemble ;
 * - l'abattement ne se lit pas dans un numéro d'article ou de page (« Article 41 », « p. 19 »).
 * Ronde 1 de la famille 1 : un « ne pas ajouter » sur un code qu'une règle de base pose est permis (il
 * l'emporte : le code ne se facture pas dans cette situation, et le moteur le gère) ; le code
 * prestation (`saisie.codePrestation`, CCE de la MPH) s'écrit dans un relevé de rang 1 à 3 du code ;
 * le défaut d'une question « nombre » se compare au plus grand du minimum et du seuil, et seulement
 * aux seuils qui mettent de l'argent sur la ligne (feuilles positives des règles « ajout » et « base »).
 * Ronde 1 de la famille 2 : un extrait ne contient aucun caractère de contrôle C0 (U+0000 à U+001F), que
 * la couche de texte d'un PDF met parfois à la place d'une espace (`consigne-releve.md`, règle 1).
 * Tâche 7 : deux cotations possibles s'écrivent dans `attendu.alternatives` (au moins deux, au statut
 * « non-couvert », sans ligne en propre, codes connus) ; une règle qui lit la ligne est exercée par les
 * lignes de chacune (vraie sur l'une, fausse sur toutes) ; `casJoue` et `exercice` disent ce qu'un cas
 * exerce, pour l'assembleur comme pour le générateur des cas de chemin ; un cas de chemin (`cas-chemin/`)
 * dit la règle et le sens pour lesquels il a été écrit, son attendu est la sortie du moteur
 * (`attenduDe` : « moteur ») : il est refusé s'il ne les exerce plus.
 *
 * L'ordre du travail (une fonction par étape) : registre, relevés, fiches (questions, codes,
 * règles), contrôles entre les règles (ajouts à quantités différentes, cycles, « seul l'acte le plus
 * élevé »), base rangée, cas et règles exercées, écriture.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { egales, evaluePartielle, lignesLues, questionsLues, vraie } from '../../src/lib/cotations/conditions.ts';
import { enVigueur, estDate, Q_SECTEUR, quantiteDe, reponsesEffectives, reponseValide, tarifDe } from '../../src/lib/cotations/moteur.ts';

// ——— Constantes ———

/** Le lot 1 couvre les actes datés à partir de ce jour (décision du 7 décembre 2026). */
const DEBUT_DU_LOT = '2026-01-01';
const FIN_DES_TEMPS = '9999-12-31';

const TYPES_QUESTION = ['choix', 'oui-non', 'date', 'actes', 'nombre'];
const NOMENCLATURES = ['NGAP', 'CCAM'];
const NATURES = ['acte', 'majoration', 'forfait', 'indemnite'];
const SECTEURS = ['tous', 's1', 's2'];
const STATUTS = ['en-vigueur', 'prevue'];
const TYPES_REGLE = ['base', 'ajout', 'exclusion', 'ne-pas-ajouter', 'association', 'verification', 'hors-champ'];
const STATUTS_DOCUMENT = ['present', 'a-fournir', 'texte-en-ligne'];
const STATUTS_RESULTAT = ['ok', 'non-couvert', 'hors-champ'];

/** Les champs de chaque objet, dans l'ordre où la base les écrit ; tout autre champ est refusé. */
const CLES = {
  document: ['id', 'titre', 'emetteur', 'rang', 'adresse', 'version', 'empreinte', 'fichier', 'statut'],
  fichierReleves: ['document', 'releveLe', 'releves'],
  releveLu: ['id', 'document', 'localisation', 'adresse', 'extrait', 'version', 'releveLe'],
  fiche: ['questions', 'codes', 'regles'],
  question: ['id', 'libelle', 'type', 'options', 'min', 'max', 'defaut', 'aide', 'sources'],
  option: ['valeur', 'libelle', 'precision'],
  code: ['code', 'nomenclature', 'libelle', 'nature', 'saisie', 'tarifs', 'sources'],
  saisie: ['activite', 'phase', 'modificateurs', 'parcours', 'tiersPayantObligatoire', 'codePrestation'],
  tarif: ['secteur', 'montant', 'depuis', 'jusquAu', 'statut', 'sources'],
  regle: ['id', 'type', 'si', 'code', 'quantite', 'garde', 'retire', 'plusEleve', 'taux', 'codeAssociation', 'raison', 'priorite', 'depuis', 'jusquAu', 'statut', 'sources'],
  quantite: ['q', 'moins', 'allerRetour'],
  cas: ['id', 'titre', 'courant', 'negatif', 'reponses', 'attendu', 'sources', 'valideParMedecin'],
  casChemin: ['id', 'regle', 'sens', 'attenduDe', 'reponses', 'attendu'],
  attendu: ['statut', 'lignes', 'total', 'nePasAjouter', 'aVerifier', 'alternatives'],
  alternative: ['lignes', 'total', 'nePasAjouter', 'aVerifier'],
  ligneAttendue: ['code', 'montant'],
  controle: ['le', 'journalOfficielJusquAu', 'resultat', 'baseAJour'],
  base: ['verifieLe', 'questions', 'codes', 'regles', 'releves'],
  releve: ['document', 'titreDocument', 'localisation', 'adresse', 'extrait', 'version'],
};

/** Les champs propres à chaque type de règle, et ceux qu'il exige. */
const PROPRES = {
  base: ['code'],
  ajout: ['code', 'quantite'],
  exclusion: ['garde', 'retire', 'plusEleve'],
  'ne-pas-ajouter': ['code'],
  association: ['code', 'taux', 'codeAssociation'],
  verification: [],
  'hors-champ': [],
};
const EXIGES = { ...PROPRES, ajout: ['code'], exclusion: ['garde', 'retire'], association: ['code', 'taux'] };
const CHAMPS_DE_TYPE = ['code', 'quantite', 'garde', 'retire', 'plusEleve', 'taux', 'codeAssociation'];
/** Les seules règles lues une fois la ligne connue, donc les seules qui peuvent tester une ligne. */
const SUR_LA_LIGNE = ['association', 'verification'];

/**
 * Les mots interdits dans tout texte de la base (Global Constraints du plan) : ni optimisation, ni
 * manque à gagner, ni « pense à ajouter », ni promesse de gain. Lus sur le texte aux espaces
 * normalisées (une insécable compte pour une espace). La liste est mécanique ; la relecture fait le
 * reste.
 */
export const MOTS_INTERDITS = [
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

/**
 * Un caractère de contrôle C0 (U+0000 à U+001F), sans exception : un extrait est normalisé (une seule
 * espace, ni tabulation ni retour à la ligne), et la couche de texte d'un PDF code parfois ainsi une
 * espace ou un signe que la page montre (U+0003 au Journal officiel, U+0007 dans le mémo des visites
 * longues). Décidé en ronde 1 de la famille 2 (tâche 5).
 */
const CONTROLE_C0 = /[\u0000-\u001F]/u;
const refusControle = (signe, index) =>
  `caractère de contrôle U+${signe.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} dans l'extrait (signe ${index + 1}) : ` +
  "la couche de texte du PDF code ainsi une espace ou un signe de la page ; écrire ce que montre la page (consigne-releve.md, règle 1)";

/** Ce que dit le refus d'un défaut de question « nombre » qui ouvrirait une ligne sans réponse. */
const UN_DEFAUT = "un défaut n'ajoute jamais d'argent";

/** Un code sans tarif (liste de tarifs vide) : ce que dit le refus quand une règle le cite ailleurs qu'en « Ne pas ajouter ». */
const SANS_TARIF = (code) => `code sans tarif « ${code} »`;

/** Ce que dit le refus d'un montant qu'aucun extrait n'écrit (règle 2 de la consigne de relevé). */
const REGLE_2 = "un montant se relève là où il est écrit, jamais calculé d'un coefficient (consigne-releve.md, règle 2)";

/** Au-delà, la recherche des exclusions vraies ensemble ne cherche pas, et refuse par prudence. */
const COMBINAISONS_AU_PLUS = 100_000;
const ACTES_CITES_AU_PLUS = 12;

const ID_QUESTION = /^[a-z][a-zA-Z0-9]*$/;
const ID_TIRETS = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const CODE_NGAP = /^[A-Z][A-Z0-9]{0,6}$/;
const CODE_CCAM = /^[A-Z]{4}\d{3}$/;
/**
 * Un modificateur de la CCAM (rubrique 19.03 : M, F, P, S, U, R, 7…) : un seul caractère, majuscule ou
 * chiffre. Il n'est admis que pour un code de nature « majoration » (décidé le 7 décembre 2026, tâche 5,
 * famille 5 : le modificateur M est une ligne ordinaire, carte M10) ; un acte garde son format.
 */
const CODE_MODIFICATEUR = /^[A-Z0-9]$/;

// ——— Outils ———

const estObjet = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const estTexte = (v) => typeof v === 'string' && v.trim() !== '';
const estListeDeTextes = (v) => Array.isArray(v) && v.every(estTexte);
/** Une réponse possible (`Valeur` du moteur) : un texte, un booléen, un nombre ou une liste de textes. */
const estValeur = (v) =>
  typeof v === 'string' || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v)) || (Array.isArray(v) && v.every((x) => typeof x === 'string'));
const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`;
const NOMS_SECTEUR = { s1: 'secteur 1', s2: 'secteur 2' };
const g = (x) => `« ${x} »`;
const nombreFr = (n) => String(n).replace('.', ',');
const comparer = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const parOrdre = (liste, x) => liste.indexOf(x);
/** `\s` couvre, en JavaScript, l'espace insécable (U+00A0) et les espaces fines (U+2007, U+2009, U+202F). */
const espacesNormalisees = (t) => t.replace(/\s+/g, ' ');

/** La période d'une valeur datée : [depuis, jusquAu[. */
const fin = (d) => d.jusquAu ?? FIN_DES_TEMPS;
const plage = (d) => (d.jusquAu ? `du ${d.depuis} au ${d.jusquAu} exclu` : `à partir du ${d.depuis}`);

/** Le nombre de décimales d'un nombre tel que JSON l'a lu (47.735 : 3 ; 1e-7 : 7). */
function decimales(n) {
  const [mantisse, exposant] = String(n).toLowerCase().split('e');
  const apres = (mantisse.split('.')[1] ?? '').length;
  return Math.max(0, apres - Number(exposant ?? 0));
}

/** « 30,00 » et « 30 » s'écrivent pareil : partie entière, puis décimales sans zéro final. */
function canonique(entier, decimal = '') {
  const e = entier.replace(/ /g, '').replace(/^0+(?=\d)/, '');
  const d = decimal.replace(/0+$/, '');
  return d ? `${e}.${d}` : e;
}

/**
 * Les nombres d'un extrait, en entier seulement : ni collés à une lettre (« DEQP003 », « C30 », « 1er »),
 * ni à un autre chiffre, ni coupés d'une virgule (« 12,73 » n'est pas dans « 112,73 »). Milliers
 * séparés par une espace (« 1 250,00 »). Chacun avec sa valeur, s'il a des décimales, ce qui le
 * précède et ce qui le suit.
 */
function nombresDe(extrait) {
  const texte = espacesNormalisees(extrait);
  const motif = /(?<![\p{L}\d,.])(\d{1,3}(?: \d{3})+|\d+)(?:,(\d+))?(?![\p{L}\d])(?![,.]\d)/gu;
  return [...texte.matchAll(motif)].map((m) => ({
    valeur: canonique(m[1], m[2]),
    avecDecimales: m[2] !== undefined,
    avant: texte.slice(0, m.index),
    suite: texte.slice(m.index + m[0].length),
  }));
}

/** Un nombre entier seul (« 10 », « 1 250 »), milliers séparés par une espace. */
const NOMBRE_SEUL = /^(\d{1,3}(?: \d{3})+|\d+)$/;

/**
 * Le montant est-il écrit dans l'extrait ? Un montant à centimes (14,26) s'y lit comme nombre entier ;
 * un montant rond (30) seulement avec ses décimales (« 30,00 », « 30,0 ») ou suivi de « € » ou
 * d'« euros » : « 30 jours » ou « article 30 » ne le fondent pas. Ou encore quand il forme à lui seul
 * une cellule d'un extrait de ligne de tableau (cellules séparées par « | », consigne-releve.md,
 * règle 4) et que la `localisation` du relevé dit « en euros » (titre du tableau ou intitulé de
 * colonne) : « RQD … | 10 | 12 » sous « Tarifs en vigueur en euros ».
 */
export function contientMontant(extrait, montant, localisation = '') {
  const cherche = canonique(...montant.toFixed(2).split('.'));
  const rond = Number.isInteger(montant);
  if (nombresDe(extrait).some((n) => n.valeur === cherche && (!rond || n.avecDecimales || /^ ?(?:€|euros?(?!\p{L}))/iu.test(n.suite)))) return true;
  return rond && celluleEnEuros(extrait, localisation, cherche);
}

/** Une cellule de l'extrait (tableau « en euros » d'après la localisation) n'est-elle que ce nombre ? */
function celluleEnEuros(extrait, localisation, cherche) {
  if (!extrait.includes('|') || typeof localisation !== 'string' || !contientLibelle(localisation, 'en euros')) return false;
  return extrait.split('|').some((cellule) => {
    const m = NOMBRE_SEUL.exec(espacesNormalisees(cellule).trim());
    return m !== null && canonique(m[1]) === cherche;
  });
}

/** Ce qui précède un numéro d'article ou de page, pas un abattement (« Article 41 », « art. 2 », « p. 19 »). */
const APRES_UN_RENVOI = /(?<!\p{L})(?:articles?|art\.|p\.) ?$/iu;

/**
 * Le nombre entier est-il écrit dans l'extrait, sans décimales (l'abattement d'une quantité : « sous
 * déduction de 2 kilomètres ») ? Les nombres se lisent comme les montants (`nombresDe`) ; un nombre
 * qui suit « Article », « article », « art. » ou « p. » est un renvoi, pas un abattement.
 */
export function contientEntier(extrait, n) {
  const cherche = canonique(String(n));
  return nombresDe(extrait).some((x) => !x.avecDecimales && x.valeur === cherche && !APRES_UN_RENVOI.test(x.avant));
}

/** Le taux est-il écrit dans l'extrait, en pourcentage (0,5 : « 50 % », « 50% », « 50 pour cent ») ? */
export function contientTaux(extrait, taux) {
  const cherche = canonique(...pourcentage(taux).toFixed(4).split('.'));
  return nombresDe(extrait).some((n) => n.valeur === cherche && /^ ?(?:%|pour cent(?!\p{L}))/iu.test(n.suite));
}
const pourcentage = (taux) => Math.round(taux * 1_000_000) / 10_000;

/**
 * Un texte ramené à ce qu'on compare pour un libellé : composition Unicode (NFC), casse, espaces
 * (insécables et fines comprises, en une seule), apostrophes et tirets typographiques.
 */
const pourComparer = (t) =>
  espacesNormalisees(
    t
      .normalize('NFC')
      .toLowerCase()
      .replace(/[‘’ʼ′`]/g, "'")
      .replace(/[‐-―−]/g, '-'),
  ).trim();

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

/** Le texte en mots interdits, s'il en a : le passage trouvé, espaces normalisées. */
function motInterdit(texte) {
  const normalise = espacesNormalisees(texte);
  for (const re of MOTS_INTERDITS) {
    const m = re.exec(normalise);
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

/** Les règles qui mettent un code sur la ligne : un défaut ne doit jamais rendre vraie leur condition. */
const QUI_AJOUTENT = ['ajout', 'base'];

/**
 * Les feuilles d'une condition lues « positivement » (sous un nombre pair de « non ») : celles qui,
 * vraies, peuvent rendre vraie la condition entière.
 */
function feuillesPositives(c, positif = true, ici = new Set()) {
  if ('tous' in c) c.tous.forEach((x) => feuillesPositives(x, positif, ici));
  else if ('un' in c) c.un.forEach((x) => feuillesPositives(x, positif, ici));
  else if ('non' in c) feuillesPositives(c.non, !positif, ici);
  else if (positif) ici.add(c);
  return ici;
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
    case 'plusDe,q':
      return estTexte(c.q) && typeof c.plusDe === 'number' && Number.isFinite(c.plusDe);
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

/**
 * Une réponse que la question accepte telle quelle : le moteur la garderait (`reponseValide`), sans
 * rien en retirer (un acte inconnu, un doublon).
 */
function reponsePossible(question, v) {
  if (!estValeur(v)) return false;
  const lue = reponseValide(question, v);
  return lue !== undefined && egales(lue, v) && (!Array.isArray(v) || new Set(v).size === v.length);
}

/** La feuille d'une condition peut-elle être vraie pour une réponse que la question accepte ? */
function valeurPossible(feuille, question) {
  if ('egal' in feuille) return reponsePossible(question, feuille.egal);
  if ('dans' in feuille) return ['choix', 'date'].includes(question.type) && feuille.dans.every((x) => reponsePossible(question, x));
  if ('plusDe' in feuille) return question.type === 'nombre' && feuille.plusDe < question.max;
  return question.type === 'actes' && reponsePossible(question, [feuille.contient]);
}

/**
 * Des règles peuvent-elles être vraies le même jour, pour les mêmes réponses ? Leurs périodes se
 * recoupent, et une réponse à chaque question qu'elles lisent les rend toutes vraies. Les réponses
 * essayées : les options de la question (oui et non pour « oui-non ») ; pour une question « actes »,
 * toutes les listes faites des actes que les conditions citent (plus, s'il y en a, un acte qu'elles
 * ne citent pas) ; pour une date, celles que les conditions citent et une autre ; pour un nombre, le
 * minimum, chaque valeur citée et la suivante, et le premier entier au-delà de chaque seuil `plusDe`
 * (chaque plage où les conditions ne changent pas a son représentant). Au-delà de
 * `COMBINAISONS_AU_PLUS` combinaisons ou de `ACTES_CITES_AU_PLUS` actes cités pour une question,
 * l'assembleur ne cherche pas et répond oui (il refusera plutôt que de laisser passer).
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
    if (!q) return true;
    const ici = citees.filter((f) => f.q === id);
    if (q.type === 'oui-non') domaines.push([true, false]);
    else if (q.type === 'choix') domaines.push(q.options.map((o) => o.valeur));
    else if (q.type === 'date') domaines.push([...new Set([...ici.flatMap((f) => ('egal' in f ? [f.egal] : (f.dans ?? []))), '\u0000autre'])]);
    else if (q.type === 'nombre') {
      const bornes = ici.flatMap((f) => ('plusDe' in f ? [Math.floor(f.plusDe) + 1] : 'egal' in f ? [f.egal, f.egal + 1] : []));
      domaines.push([...new Set([q.min, ...bornes])].filter((n) => n >= q.min && n <= q.max));
    }
    else {
      const valeurs = q.options.map((o) => o.valeur);
      const nommes = [...new Set(ici.flatMap((f) => ('contient' in f ? [f.contient] : Array.isArray(f.egal) ? f.egal : [])))].filter((v) => valeurs.includes(v));
      if (nommes.length > ACTES_CITES_AU_PLUS) return true;
      const autre = valeurs.find((v) => !nommes.includes(v));
      const domaine = [];
      for (let masque = 0; masque < 2 ** nommes.length; masque++) {
        const liste = nommes.filter((_, i) => masque & (2 ** i));
        domaine.push(liste);
        if (autre !== undefined) domaine.push([...liste, autre]);
      }
      domaines.push(domaine);
    }
  }
  if (domaines.reduce((n, d) => n * d.length, 1) > COMBINAISONS_AU_PLUS) return true;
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
  for (const r of [...exclusions].sort((a, b) => comparer(a.id, b.id))) {
    if (!aretes.has(r.garde)) aretes.set(r.garde, []);
    aretes.get(r.garde).push(r);
  }
  const noeuds = [...new Set(exclusions.flatMap((r) => [r.garde, r.retire]))].sort();
  const cycles = [];
  for (const depart of noeuds) {
    const chemin = [depart];
    const suivre = (code) => {
      for (const v of [...new Set((aretes.get(code) ?? []).map((r) => r.retire))].sort()) {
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
  if ('plusDe' in c) return { q: c.q, plusDe: c.plusDe };
  return { q: c.q, contient: c.contient };
}

// ——— Le contexte d'un assemblage : les refus, les contrôles de champ communs, ce qui est lu ———

function nouveauContexte(dossier) {
  const erreurs = [];
  /** Un refus situé ; rend `false`, pour écrire `bon = refus(…)`. */
  const refus = (ou, texte) => {
    erreurs.push(`cotations : ${ou} : ${texte}`);
    return false;
  };
  /** Un refus qui ne tient à aucun élément (dossier vide, cycle d'exclusions). */
  const signaler = (texte) => {
    erreurs.push(`cotations : ${texte}`);
    return false;
  };
  /** L'endroit d'un élément : « règle « x » (fiches/f.json) », « code « X », tarif 2 (fiches/f.json) ». */
  const lieu = (quoi, objet, cle, rang, fichier, detail = '') =>
    `${quoi} ${estObjet(objet) && estTexte(objet[cle]) ? g(objet[cle]) : rang}${detail} (${fichier})`;
  const lire = (relatif) => {
    try {
      return { ok: true, valeur: JSON.parse(readFileSync(join(dossier, relatif), 'utf8')) };
    } catch (e) {
      signaler(`${relatif} : JSON illisible (${e.message})`);
      return { ok: false };
    }
  };
  /** Champs inconnus d'un objet : refusés (une coquille sur un champ facultatif passerait sinon). */
  const inconnus = (objet, cles, ou) => {
    let bon = true;
    for (const k of Object.keys(objet)) if (!cles.includes(k)) bon = refus(ou, `champ inconnu ${g(k)}`);
    return bon;
  };
  /** Un champ qui passe `test`, présent sauf s'il est facultatif. Rend faux s'il est refusé. */
  const champ = (objet, k, ou, test, attendu, facultatif = false) => {
    if (!Object.hasOwn(objet, k)) return facultatif || refus(ou, `${k} manque`);
    return test(objet[k]) || refus(ou, `${k} doit être ${attendu}`);
  };
  /** Un champ texte non vide. */
  const texte = (objet, k, ou, facultatif = false) => champ(objet, k, ou, estTexte, 'un texte non vide', facultatif);
  /** `depuis`, `jusquAu`, `statut` d'une valeur datée (règle ou tarif) ; faux dès qu'un refus tombe. */
  const periode = (objet, ou) => {
    let ok = champ(objet, 'depuis', ou, estDate, 'une date AAAA-MM-JJ');
    ok = champ(objet, 'jusquAu', ou, estDate, 'une date AAAA-MM-JJ', true) && ok;
    ok = champ(objet, 'statut', ou, (v) => STATUTS.includes(v), `${g('en-vigueur')} ou ${g('prevue')}`) && ok;
    if (estDate(objet.depuis) && objet.depuis < DEBUT_DU_LOT) {
      ok = refus(ou, `depuis ${objet.depuis} avant le ${DEBUT_DU_LOT} (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire ${DEBUT_DU_LOT})`);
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
      if (premiers.has(id)) return signaler(`${quoi} en double ${g(id)} (${premiers.get(id)}, ${fichier})`);
      premiers.set(id, fichier);
      return true;
    };
  };
  return { dossier, erreurs, refus, signaler, lieu, lire, inconnus, champ, texte, periode, vus, registre: new Map(), registreLu: false, releves: new Map() };
}

/**
 * Les sources d'un élément : chacune un relevé connu, d'un document qui n'est plus à fournir ; pas
 * seulement des relevés de rang 4 (quand `rang4`). Rend les relevés valides qu'il cite (avec leur
 * document), ou `null` si la liste elle-même est refusée. Un relevé inconnu, ou déjà refusé, rend le
 * verdict sur le rang incertain : on ne le prononce pas.
 */
function sourcesDe(ctx, objet, ou, { requises, rang4 }) {
  if (!Object.hasOwn(objet, 'sources')) return ctx.refus(ou, 'sources manque') || null;
  if (!estListeDeTextes(objet.sources)) return ctx.refus(ou, "sources doit être une liste d'identifiants de relevés") || null;
  if (requises && objet.sources.length === 0) return ctx.refus(ou, 'aucune source') || null;
  const connus = [];
  let incertain = false;
  for (const s of objet.sources) {
    const r = ctx.releves.get(s);
    if (!r) ctx.refus(ou, `source inconnue ${g(s)}`);
    else if (r.valide && ctx.registre.get(r.document).statut === 'a-fournir') {
      ctx.refus(ou, `la source ${g(s)} vient d'un document à fournir (${g(r.document)})`);
    }
    if (r?.valide) connus.push({ releve: r, doc: ctx.registre.get(r.document) });
    else incertain = true;
  }
  if (rang4 && !incertain && connus.length > 0 && connus.every((x) => x.doc.rang === 4)) {
    ctx.refus(ou, `sources de rang 4 seulement (${objet.sources.map(g).join(', ')}) : le recoupement ne fonde jamais seul une valeur`);
  }
  return connus;
}

/** Les relevés de rang 1 à 3 parmi des sources lues : ceux qui peuvent fonder une valeur. */
const fondateurs = (connus) => (connus ?? []).filter((x) => x.doc.rang !== 4);
const nommes = (liste) => liste.map((x) => g(x.releve.id)).join(', ');

function sansMotInterdit(ctx, texteLu, nomChamp, ou) {
  const mot = typeof texteLu === 'string' ? motInterdit(texteLu) : null;
  return mot ? ctx.refus(ou, `mot interdit ${g(mot)} dans ${nomChamp}`) : true;
}

// ——— 1. Le registre des documents ———

/**
 * Un document refusé reste inscrit (`valide: false`) : ses relevés ne sont pas refusés une seconde
 * fois pour lui. Sans registre lisible, les relevés ne sont pas refusés un à un pour leur document.
 */
function lireRegistre(ctx) {
  const chemin = 'sources/index.json';
  if (!existsSync(join(ctx.dossier, chemin))) return ctx.signaler(`${chemin} manque`);
  const { ok, valeur } = ctx.lire(chemin);
  if (!ok) return false;
  if (!Array.isArray(valeur)) return ctx.signaler(`${chemin} : le registre doit être une liste de documents`);
  ctx.registreLu = true;
  const nouveau = ctx.vus('document');
  valeur.forEach((doc, i) => {
    const ou = ctx.lieu('document', doc, 'id', i + 1, chemin);
    if (!estObjet(doc)) return ctx.refus(ou, 'doit être un objet');
    let bon = ctx.inconnus(doc, CLES.document, ou);
    bon = ctx.texte(doc, 'id', ou) && bon;
    for (const k of ['titre', 'emetteur', 'adresse', 'version']) bon = ctx.texte(doc, k, ou) && bon;
    bon = ctx.champ(doc, 'rang', ou, (v) => [1, 2, 3, 4].includes(v), '1, 2, 3 ou 4') && bon;
    bon = ctx.champ(doc, 'statut', ou, (v) => STATUTS_DOCUMENT.includes(v), STATUTS_DOCUMENT.map(g).join(', ')) && bon;
    bon = ctx.champ(doc, 'empreinte', ou, (v) => v === null || estTexte(v), 'un texte ou null') && bon;
    bon = ctx.champ(doc, 'fichier', ou, (v) => v === null || estTexte(v), 'un texte ou null') && bon;
    if (doc.statut === 'present' && doc.fichier === null) bon = ctx.refus(ou, 'fichier doit être un chemin (document présent)');
    if (doc.version === 'a-preciser' && STATUTS_DOCUMENT.includes(doc.statut) && doc.statut !== 'a-fournir') {
      bon = ctx.refus(ou, `version ${g('a-preciser')} réservée à un document à fournir (statut ${g(doc.statut)})`);
    }
    if (estTexte(doc.id) && nouveau(doc.id, chemin)) ctx.registre.set(doc.id, { ...doc, valide: bon });
  });
  return true;
}

// ——— 2. Les relevés ———

/**
 * Un relevé refusé reste inscrit (`valide: false`) : ce qui le cite n'est pas refusé une seconde
 * fois. La version d'un relevé est celle de son document au registre (un document à fournir n'en a
 * pas encore).
 */
function lireReleves(ctx) {
  const nouveau = ctx.vus('relevé');
  for (const nom of fichiersJson(join(ctx.dossier, 'releves'))) {
    const fichier = `releves/${nom}`;
    const { ok, valeur } = ctx.lire(fichier);
    if (!ok) continue;
    if (estObjet(valeur)) ctx.inconnus(valeur, CLES.fichierReleves, fichier);
    if (!estObjet(valeur) || !estTexte(valeur.document) || !estDate(valeur.releveLe) || !Array.isArray(valeur.releves)) {
      ctx.signaler(`${fichier} : doit être un objet { document, releveLe, releves }`);
      continue;
    }
    valeur.releves.forEach((r, i) => {
      const ou = ctx.lieu('relevé', r, 'id', i + 1, fichier);
      if (!estObjet(r)) return ctx.refus(ou, 'doit être un objet');
      let bon = ctx.inconnus(r, CLES.releveLu, ou);
      bon = ctx.texte(r, 'id', ou) && bon;
      for (const k of ['document', 'localisation', 'extrait', 'version']) bon = ctx.texte(r, k, ou) && bon;
      const controle = estTexte(r.extrait) ? CONTROLE_C0.exec(r.extrait) : null;
      if (controle) bon = ctx.refus(ou, refusControle(controle[0], controle.index));
      bon = ctx.champ(r, 'releveLe', ou, estDate, 'une date AAAA-MM-JJ') && bon;
      bon = ctx.champ(r, 'adresse', ou, (v) => v === null || estTexte(v), 'un texte ou null', true) && bon;
      if (estTexte(r.document) && r.document !== valeur.document) bon = ctx.refus(ou, `document doit être ${g(valeur.document)} (celui du fichier)`);
      // Son document au registre (celui de son fichier ; un relevé qui en nomme un autre est déjà refusé).
      const doc = r.document === valeur.document ? ctx.registre.get(r.document) : undefined;
      if (ctx.registreLu && r.document === valeur.document && !doc) ctx.refus(ou, `document ${g(r.document)} absent du registre`);
      if (doc?.statut === 'texte-en-ligne' && (r.adresse ?? null) === null) bon = ctx.refus(ou, `adresse manque (document en ligne ${g(doc.id)})`);
      if (doc?.valide && doc.statut !== 'a-fournir' && estTexte(r.version) && r.version !== doc.version) {
        bon = ctx.refus(ou, `version ${g(r.version)} différente de celle du document au registre (${g(doc.version)})`);
      }
      if (estTexte(r.id) && nouveau(r.id, fichier)) ctx.releves.set(r.id, { ...r, fichier, valide: bon && doc?.valide === true });
    });
  }
}

// ——— 2 bis. Le journal des contrôles ———

/** Aujourd'hui à Paris, AAAA-MM-JJ (l'assembleur n'est pas le moteur : il peut lire l'horloge). */
export function aujourdhuiAParis(maintenant = new Date()) {
  return new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(maintenant);
}

/**
 * Le journal des contrôles mensuels (`sources/controles.json`, tâche 8 ; facultatif : un dossier
 * d'essai peut ne pas en avoir) : une entrée par session, { le, journalOfficielJusquAu, resultat,
 * baseAJour }. `baseAJour` (exigé, oui ou non) : vrai quand le contrôle n'a rien trouvé et que la base a
 * été réassemblée ; faux quand il a trouvé du nouveau ou un écart (la base ne reflète pas encore ce qu'il
 * a vu).
 * Refusés : une entrée mal formée, un contrôle daté après `aujourdhui`, un Journal officiel lu
 * au-delà du jour du contrôle, des entrées hors de l'ordre chronologique (deux le même jour passent).
 * Rend les dates `le` des contrôles acceptés dont `baseAJour` est vrai : seuls eux relèvent `verifieLe`.
 */
function lireControles(ctx, aujourdhui) {
  const chemin = 'sources/controles.json';
  if (!existsSync(join(ctx.dossier, chemin))) return [];
  const { ok, valeur } = ctx.lire(chemin);
  if (!ok) return [];
  if (!Array.isArray(valeur)) {
    ctx.signaler(`${chemin} : le journal des contrôles doit être une liste de { le, journalOfficielJusquAu, resultat, baseAJour }`);
    return [];
  }
  const dates = [];
  let precedent = null;
  valeur.forEach((c, i) => {
    const ou = ctx.lieu('contrôle', c, 'le', i + 1, chemin);
    if (!estObjet(c)) return ctx.refus(ou, 'doit être un objet');
    let bon = ctx.inconnus(c, CLES.controle, ou);
    bon = ctx.champ(c, 'le', ou, estDate, 'une date AAAA-MM-JJ') && bon;
    bon = ctx.champ(c, 'journalOfficielJusquAu', ou, estDate, 'une date AAAA-MM-JJ') && bon;
    bon = ctx.texte(c, 'resultat', ou) && bon;
    bon = ctx.champ(c, 'baseAJour', ou, (v) => typeof v === 'boolean', 'true ou false') && bon;
    if (estDate(c.le) && c.le > aujourdhui) bon = ctx.refus(ou, `le ${c.le} est après aujourd'hui (${aujourdhui}) : un contrôle ne se date pas d'avance`);
    if (estDate(c.le) && estDate(c.journalOfficielJusquAu) && c.journalOfficielJusquAu > c.le) {
      bon = ctx.refus(ou, `journalOfficielJusquAu (${c.journalOfficielJusquAu}) après le jour du contrôle (${c.le}) : le Journal officiel ne se lit pas d'avance`);
    }
    if (estDate(c.le) && precedent !== null && c.le < precedent) bon = ctx.refus(ou, `hors de l'ordre chronologique (il suit le contrôle du ${precedent})`);
    if (estDate(c.le)) precedent = precedent === null || c.le > precedent ? c.le : precedent;
    if (bon && c.baseAJour === true) dates.push(c.le);
  });
  return dates;
}

// ——— 3. Les fiches ———

/** Chaque élément des fiches : { valeur, fichier, rang (dans sa liste), valide (après contrôle) }. */
function lireFiches(ctx) {
  const noms = fichiersJson(join(ctx.dossier, 'fiches'));
  const listes = { questions: [], codes: [], regles: [] };
  for (const nom of noms) {
    const fichier = `fiches/${nom}`;
    const { ok, valeur } = ctx.lire(fichier);
    if (!ok) continue;
    if (!estObjet(valeur)) {
      ctx.signaler(`${fichier} : la fiche doit être un objet { questions, codes, regles }`);
      continue;
    }
    ctx.inconnus(valeur, CLES.fiche, fichier);
    for (const k of CLES.fiche) {
      if (!Object.hasOwn(valeur, k)) continue;
      if (!Array.isArray(valeur[k])) ctx.refus(fichier, `${k} doit être une liste`);
      else for (const [i, x] of valeur[k].entries()) listes[k].push({ valeur: x, fichier, rang: i + 1 });
    }
  }
  return { noms, ...listes };
}

/**
 * Les questions. `declarees` : la première question de chaque identifiant (une condition ou un cas
 * qui en cite une autre est refusé) ; `valides` : celles qui ont passé tous les contrôles (les
 * valeurs ne se lisent que sur elles, pour qu'une erreur ne s'en répète pas d'autres).
 */
function verifierQuestions(ctx, questions) {
  const declarees = new Map();
  const valides = new Map();
  const nouvelle = ctx.vus('question');
  for (const item of questions) {
    const q = item.valeur;
    const ou = ctx.lieu('question', q, 'id', item.rang, item.fichier);
    if (!estObjet(q)) {
      ctx.refus(ou, 'doit être un objet');
      continue;
    }
    let bon = ctx.inconnus(q, CLES.question, ou);
    bon = ctx.champ(q, 'id', ou, (v) => typeof v === 'string' && ID_QUESTION.test(v), 'un identifiant en lettres et chiffres, commençant par une minuscule (dateActe)') && bon;
    bon = ctx.texte(q, 'libelle', ou) && bon;
    bon = ctx.texte(q, 'aide', ou, true) && bon;
    const typeBon = ctx.champ(q, 'type', ou, (v) => TYPES_QUESTION.includes(v), TYPES_QUESTION.map(g).join(', '));
    bon = typeBon && bon;
    if (typeBon) bon = optionsBonnes(ctx, q, item) && bon;
    if (!Object.hasOwn(q, 'defaut')) bon = ctx.refus(ou, 'defaut manque');
    else if (bon && !((q.type === 'date' && q.defaut === '') || reponsePossible(q, q.defaut))) {
      bon = ctx.refus(ou, `defaut doit être ${q.type === 'nombre' ? `un nombre entier de ${q.min} à ${q.max}` : 'une réponse que la question accepte'}`);
    }
    bon = sansMotInterdit(ctx, q.libelle, 'libelle', ou) && bon;
    bon = sansMotInterdit(ctx, q.aide, 'aide', ou) && bon;
    if (sourcesDe(ctx, q, ou, { requises: false, rang4: true }) === null) bon = false;
    const unique = estTexte(q.id) ? nouvelle(q.id, item.fichier) : true;
    if (unique && estTexte(q.id)) declarees.set(q.id, q);
    if (unique && bon) valides.set(q.id, q);
    item.valide = unique && bon;
  }
  return { declarees, valides };
}

/**
 * Les options d'une question (pour `choix` et `actes` seulement), les bornes `min` et `max` (pour
 * `nombre` seulement, entières), et les identifiants réservés.
 */
function optionsBonnes(ctx, q, item) {
  const ou = ctx.lieu('question', q, 'id', item.rang, item.fichier);
  let bon = true;
  for (const k of ['min', 'max']) {
    if (q.type === 'nombre') bon = ctx.champ(q, k, ou, Number.isInteger, 'un nombre entier') && bon;
    else if (Object.hasOwn(q, k)) bon = ctx.refus(ou, `${k} ne sert pas à une question ${g(q.type)}`);
  }
  const avecOptions = q.type === 'choix' || q.type === 'actes';
  if (!avecOptions && Object.hasOwn(q, 'options')) bon = ctx.refus(ou, `options ne sert pas à une question ${g(q.type)}`);
  if (avecOptions && !Object.hasOwn(q, 'options')) bon = ctx.refus(ou, 'options manque');
  else if (avecOptions && (!Array.isArray(q.options) || q.options.length === 0)) bon = ctx.refus(ou, 'options doit être une liste non vide');
  else if (avecOptions) {
    const prises = new Set();
    q.options.forEach((o, i) => {
      const ouOption = ctx.lieu('question', q, 'id', item.rang, item.fichier, `, option ${i + 1}`);
      if (!estObjet(o)) {
        bon = ctx.refus(ouOption, 'doit être un objet { valeur, libelle }');
        return;
      }
      bon = ctx.inconnus(o, CLES.option, ouOption) && bon;
      const valeurBonne = ctx.champ(o, 'valeur', ouOption, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets');
      bon = ctx.texte(o, 'libelle', ouOption) && valeurBonne && bon;
      // `precision` (facultative) : le libellé entier d'une option au libellé court, affiché sous les choix quand elle
      // est cochée (MIGRATION.md § 9.iy, l'assistant en consultation).
      bon = ctx.texte(o, 'precision', ouOption, true) && bon;
      bon = sansMotInterdit(ctx, o.precision, 'precision', ouOption) && bon;
      if (valeurBonne && prises.has(o.valeur)) bon = ctx.refus(ouOption, `valeur ${g(o.valeur)} déjà prise par une autre option`);
      prises.add(o.valeur);
      bon = sansMotInterdit(ctx, o.libelle, 'libelle', ouOption) && bon;
    });
  }
  if (q.id === 'dateActe' && q.type !== 'date') bon = ctx.refus(ou, `type doit être ${g('date')} (identifiant réservé)`);
  if (q.id === 'secteur' && (q.type !== 'choix' || !(q.options ?? []).every((o) => ['s1', 's2'].includes(o?.valeur)))) {
    bon = ctx.refus(ou, `secteur doit être une question ${g('choix')} aux options ${g('s1')} et ${g('s2')} (identifiant réservé)`);
  }
  return bon;
}

/** Les codes et leurs tarifs. Rend tous les codes écrits (une règle qui en cite un autre est refusée). */
function verifierCodes(ctx, codes) {
  const codesDeclares = new Set();
  const nouveau = ctx.vus('code');
  for (const item of codes) {
    const c = item.valeur;
    const ou = ctx.lieu('code', c, 'code', item.rang, item.fichier);
    if (!estObjet(c)) {
      ctx.refus(ou, 'doit être un objet');
      continue;
    }
    let bon = ctx.inconnus(c, CLES.code, ou);
    bon = ctx.texte(c, 'code', ou) && bon;
    const nomenclatureBonne = ctx.champ(c, 'nomenclature', ou, (v) => NOMENCLATURES.includes(v), NOMENCLATURES.map(g).join(' ou '));
    bon = nomenclatureBonne && bon;
    if (nomenclatureBonne && estTexte(c.code)) {
      if (c.nomenclature === 'CCAM' && !CODE_CCAM.test(c.code)) {
        if (c.nature === 'majoration') {
          if (!CODE_MODIFICATEUR.test(c.code)) bon = ctx.refus(ou, 'code mal écrit (CCAM : quatre majuscules et trois chiffres, ou, pour un modificateur, une majuscule ou un chiffre)');
        } else if (CODE_MODIFICATEUR.test(c.code)) {
          bon = ctx.refus(ou, "code mal écrit (CCAM : un code d'un seul caractère est un modificateur, de nature « majoration » ; un acte : quatre majuscules et trois chiffres)");
        } else bon = ctx.refus(ou, 'code mal écrit (CCAM : quatre majuscules et trois chiffres)');
      }
      if (c.nomenclature === 'NGAP' && !CODE_NGAP.test(c.code)) bon = ctx.refus(ou, "code mal écrit (NGAP : une majuscule, puis jusqu'à six majuscules ou chiffres)");
    }
    const libelleBon = ctx.texte(c, 'libelle', ou);
    bon = libelleBon && bon;
    bon = ctx.champ(c, 'nature', ou, (v) => NATURES.includes(v), NATURES.map(g).join(', ')) && bon;
    bon = sansMotInterdit(ctx, c.libelle, 'libelle', ou) && bon;
    // Le libellé se lit dans un relevé de rang 1 à 3 parmi les sources du code.
    const sources = sourcesDe(ctx, c, ou, { requises: true, rang4: true });
    if (sources === null) bon = false;
    const fondent = fondateurs(sources);
    if (libelleBon && fondent.length > 0 && !fondent.some((x) => contientLibelle(x.releve.extrait, c.libelle))) {
      bon = ctx.refus(ou, `libellé ${g(c.libelle)} absent des extraits de ses relevés de rang 1 à 3 (${nommes(fondent)})`);
    }
    const saisieBonneIci = saisieBonne(ctx, c, item);
    bon = saisieBonneIci && bon;
    const prestation = saisieBonneIci ? c.saisie.codePrestation : undefined;
    if (estTexte(prestation) && fondent.length > 0 && !fondent.some((x) => contientLibelle(x.releve.extrait, prestation))) {
      bon = ctx.refus(ou, `codePrestation ${g(prestation)} absent des extraits de ses relevés de rang 1 à 3 (${nommes(fondent)})`);
    }
    bon = tarifsBons(ctx, c, item) && bon;
    const unique = estTexte(c.code) ? nouveau(c.code, item.fichier) : true;
    if (estTexte(c.code)) codesDeclares.add(c.code);
    item.valide = unique && bon;
  }
  return codesDeclares;
}

function saisieBonne(ctx, c, item) {
  const ou = ctx.lieu('code', c, 'code', item.rang, item.fichier);
  if (!Object.hasOwn(c, 'saisie')) return ctx.refus(ou, 'saisie manque');
  if (!estObjet(c.saisie)) return ctx.refus(ou, 'saisie doit être un objet');
  const s = c.saisie;
  const ouSaisie = ctx.lieu('code', c, 'code', item.rang, item.fichier, ', saisie');
  let bon = ctx.inconnus(s, CLES.saisie, ouSaisie);
  for (const k of ['activite', 'phase', 'parcours', 'codePrestation']) bon = ctx.texte(s, k, ouSaisie, true) && bon;
  bon = ctx.champ(s, 'modificateurs', ouSaisie, estListeDeTextes, 'une liste de textes', true) && bon;
  return ctx.champ(s, 'tiersPayantObligatoire', ouSaisie, (v) => typeof v === 'boolean', 'oui ou non (true, false)', true) && bon;
}

/**
 * Les tarifs d'un code (aucun pour un code sans tarif, cité en « Ne pas ajouter » seulement) : chacun
 * daté, sourcé, son montant écrit dans un de ses relevés de rang 1 à 3 ;
 * deux tarifs d'un même secteur et d'un même statut ne se recouvrent pas (un tarif « prévu » peut
 * recouvrir celui en vigueur : il ne s'applique jamais, et le remplacera).
 */
function tarifsBons(ctx, c, item) {
  const ou = ctx.lieu('code', c, 'code', item.rang, item.fichier);
  if (!Object.hasOwn(c, 'tarifs')) return ctx.refus(ou, 'tarifs manque');
  // Une liste vide : un code que la nomenclature écrit sans tarif (JKGD004, cellules vides de la CCAM ;
  // carte, M9). Il ne se cite qu'en « Ne pas ajouter » (`champsDuTypeBons`, `conditionBonne`).
  if (!Array.isArray(c.tarifs)) return ctx.refus(ou, 'tarifs doit être une liste');
  let bon = true;
  const valides = [];
  c.tarifs.forEach((t, i) => {
    const ouTarif = ctx.lieu('code', c, 'code', item.rang, item.fichier, `, tarif ${i + 1}`);
    if (!estObjet(t)) {
      bon = ctx.refus(ouTarif, 'doit être un objet');
      return;
    }
    let tarifBon = ctx.inconnus(t, CLES.tarif, ouTarif);
    tarifBon = ctx.champ(t, 'secteur', ouTarif, (v) => SECTEURS.includes(v), SECTEURS.map(g).join(', ')) && tarifBon;
    const montantBon = ctx.champ(t, 'montant', ouTarif, (v) => typeof v === 'number' && Number.isFinite(v) && v > 0, 'un nombre positif');
    tarifBon = ctx.periode(t, ouTarif) && montantBon && tarifBon;
    const decimalesBonnes = montantBon && decimales(t.montant) <= 2;
    if (montantBon && !decimalesBonnes) tarifBon = ctx.refus(ouTarif, `montant ${nombreFr(t.montant)} : plus de deux décimales`);
    const sources = sourcesDe(ctx, t, ouTarif, { requises: true, rang4: true });
    if (sources === null) tarifBon = false;
    // Au moins un relevé de rang 1 à 3 écrit le montant ; les autres peuvent dater le tarif (une
    // entrée en vigueur, un report).
    const fondent = fondateurs(sources);
    if (decimalesBonnes && fondent.length > 0 && !fondent.some((x) => contientMontant(x.releve.extrait, t.montant, x.releve.localisation))) {
      tarifBon = ctx.refus(ouTarif, `montant ${nombreFr(t.montant)} absent des extraits de ses relevés de rang 1 à 3 (${nommes(fondent)}) : ${REGLE_2}`);
    }
    if (tarifBon) valides.push(t);
    else bon = false;
  });
  for (const [i, t] of valides.entries()) {
    for (const autre of valides.slice(0, i)) {
      if (autre.secteur === t.secteur && autre.statut === t.statut && t.depuis < fin(autre) && autre.depuis < fin(t)) {
        const [a, b] = [autre, t].sort((x, y) => comparer(x.depuis, y.depuis));
        bon = ctx.refus(ou, `deux tarifs ${g(t.secteur)} ${t.statut === 'prevue' ? 'prévus' : 'en vigueur'} se chevauchent (${plage(a)} ; ${plage(b)})`);
      }
    }
  }
  return bon;
}

/** Les règles. Rend celles qui ont passé tous les contrôles (les seules lues entre règles). */
function verifierRegles(ctx, regles, { declarees, valides }, codesDeclares, sansTarif = new Set()) {
  const nouvelle = ctx.vus('identifiant de règle');
  const reglesValides = [];
  for (const item of regles) {
    const r = item.valeur;
    const ou = ctx.lieu('règle', r, 'id', item.rang, item.fichier);
    if (!estObjet(r)) {
      ctx.refus(ou, 'doit être un objet');
      continue;
    }
    let bon = ctx.inconnus(r, CLES.regle, ou);
    bon = ctx.champ(r, 'id', ou, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets') && bon;
    const typeBon = ctx.champ(r, 'type', ou, (v) => TYPES_REGLE.includes(v), TYPES_REGLE.map(g).join(', '));
    bon = typeBon && bon;
    bon = ctx.texte(r, 'raison', ou) && bon;
    bon = ctx.champ(r, 'priorite', ou, Number.isInteger, 'un nombre entier', true) && bon;
    bon = ctx.periode(r, ou) && bon;
    bon = sansMotInterdit(ctx, r.raison, 'raison', ou) && bon;
    const sources = sourcesDe(ctx, r, ou, { requises: true, rang4: true });
    if (sources === null) bon = false;
    if (typeBon) bon = champsDuTypeBons(ctx, r, ou, codesDeclares, sources, sansTarif) && bon;
    if (typeBon && r.type === 'ajout' && Object.hasOwn(r, 'quantite')) bon = quantiteBonne(ctx, r, ou, declarees, valides, sources) && bon;
    bon = conditionBonne(ctx, r, ou, typeBon, declarees, valides, codesDeclares, sansTarif) && bon;
    if (estTexte(r.id) && !nouvelle(r.id, item.fichier)) bon = false;
    item.valide = bon;
    if (bon) reglesValides.push(item);
  }
  return reglesValides;
}

/**
 * Les champs du type d'une règle : ceux qu'il exige, et rien de ceux des autres types ; les codes
 * qu'elle cite existent ; le taux d'une association est écrit, en pourcentage, dans un de ses
 * relevés de rang 1 à 3 (il fait le montant de la ligne).
 */
function champsDuTypeBons(ctx, r, ou, codesDeclares, sources, sansTarif) {
  let bon = true;
  for (const k of CHAMPS_DE_TYPE) {
    if (Object.hasOwn(r, k) && !PROPRES[r.type].includes(k)) bon = ctx.refus(ou, `${g(k)} ne sert pas à une règle ${g(r.type)}`);
  }
  for (const k of EXIGES[r.type]) if (!Object.hasOwn(r, k)) bon = ctx.refus(ou, `une règle ${g(r.type)} demande ${g(k)}`);
  for (const k of ['code', 'garde', 'retire', 'codeAssociation']) {
    if (Object.hasOwn(r, k) && PROPRES[r.type].includes(k) && !estTexte(r[k])) bon = ctx.refus(ou, `${k} doit être un texte non vide`);
  }
  if (Object.hasOwn(r, 'taux') && r.type === 'association') {
    if (typeof r.taux !== 'number' || !(r.taux > 0 && r.taux <= 1)) bon = ctx.refus(ou, 'taux doit être un nombre de 0 (exclu) à 1');
    else if (decimales(r.taux) > 6) bon = ctx.refus(ou, `taux ${nombreFr(r.taux)} : plus de six décimales`);
    else {
      const fondent = fondateurs(sources);
      if (fondent.length > 0 && !fondent.some((x) => contientTaux(x.releve.extrait, r.taux))) {
        bon = ctx.refus(ou, `taux ${nombreFr(r.taux)} (${nombreFr(pourcentage(r.taux))} %) absent des extraits de ses relevés de rang 1 à 3 (${nommes(fondent)})`);
      }
    }
  }
  for (const k of ['code', 'garde', 'retire']) {
    if (PROPRES[r.type].includes(k) && estTexte(r[k]) && !codesDeclares.has(r[k])) bon = ctx.refus(ou, `code inconnu ${g(r[k])} (${k})`);
    else if (PROPRES[r.type].includes(k) && sansTarif.has(r[k]) && r.type !== 'ne-pas-ajouter') bon = ctx.refus(ou, `${SANS_TARIF(r[k])} (${k}) : il ne se cite que dans une règle « ne-pas-ajouter »`);
  }
  if (r.type === 'exclusion' && Object.hasOwn(r, 'plusEleve') && r.plusEleve !== true) bon = ctx.refus(ou, "plusEleve doit être true (sinon, ne pas l'écrire)");
  return bon;
}

/**
 * La quantité d'une règle d'ajout (une ligne à quantité : les IK de la carte) : `{ q, moins,
 * allerRetour }`, `q` une question « nombre » déclarée ; l'abattement `moins` est écrit en nombre
 * entier dans un relevé de rang 1 à 3 de la règle, et, pour un aller et retour, un tel relevé écrit
 * « aller » et « retour ».
 */
function quantiteBonne(ctx, r, ou, declarees, valides, sources) {
  const x = r.quantite;
  const forme =
    estObjet(x) &&
    Object.keys(x).every((k) => CLES.quantite.includes(k)) &&
    estTexte(x.q) &&
    Number.isInteger(x.moins) &&
    x.moins >= 0 &&
    typeof x.allerRetour === 'boolean';
  if (!forme) return ctx.refus(ou, 'quantite doit être { q, moins, allerRetour } : q une question, moins un nombre entier positif ou nul, allerRetour oui ou non (true, false)');
  let bon = true;
  const question = valides.get(x.q);
  if (!declarees.has(x.q)) bon = ctx.refus(ou, `question non déclarée ${g(x.q)} (quantite)`);
  else if (!question) bon = false; // la question est refusée : son type ne se lit pas
  else if (question.type !== 'nombre') bon = ctx.refus(ou, `quantite lit ${g(x.q)}, une question ${g(question.type)} : il faut une question ${g('nombre')}`);
  else if (question.defaut > Math.max(question.min, x.moins)) bon = ctx.refus(ou, `le défaut de ${g(x.q)} (${question.defaut}) dépasse l'abattement (moins ${x.moins}) : ${UN_DEFAUT}`);
  const fondent = fondateurs(sources);
  if (fondent.length > 0 && !fondent.some((s) => contientEntier(s.releve.extrait, x.moins))) {
    bon = ctx.refus(ou, `moins ${x.moins} (quantite) absent des extraits de ses relevés de rang 1 à 3 (${nommes(fondent)}) : l'abattement s'y lit en nombre entier`);
  }
  const allerEtRetour = (extrait) => contientLibelle(extrait, 'aller') && contientLibelle(extrait, 'retour');
  if (x.allerRetour && fondent.length > 0 && !fondent.some((s) => allerEtRetour(s.releve.extrait))) {
    bon = ctx.refus(ou, `allerRetour (quantite) : aucun extrait de ses relevés de rang 1 à 3 (${nommes(fondent)}) n'écrit « aller » et « retour »`);
  }
  return bon;
}

/**
 * La condition d'une règle : bien écrite, sur des questions déclarées, avec des valeurs qu'elles
 * acceptent ; une condition « ligne » seulement là où la ligne existe déjà, sur un code écrit.
 */
function conditionBonne(ctx, r, ou, typeBon, declarees, valides, codesDeclares, sansTarif = new Set()) {
  if (!Object.hasOwn(r, 'si')) return ctx.refus(ou, 'si manque');
  if (!conditionBienEcrite(r.si)) return ctx.refus(ou, `condition mal écrite : ${JSON.stringify(r.si)}`);
  let bon = true;
  if (typeBon && !SUR_LA_LIGNE.includes(r.type) && lignesLues(r.si).length > 0) {
    bon = ctx.refus(ou, "condition « ligne » hors d'une association ou d'une vérification");
  }
  for (const code of lignesLues(r.si)) {
    if (!codesDeclares.has(code)) bon = ctx.refus(ou, `code inconnu ${g(code)} (condition « ligne »)`);
    else if (sansTarif.has(code)) bon = ctx.refus(ou, `${SANS_TARIF(code)} (condition « ligne ») : il ne se cite que dans une règle « ne-pas-ajouter »`);
  }
  for (const id of questionsLues(r.si)) if (!declarees.has(id)) bon = ctx.refus(ou, `question non déclarée ${g(id)}`);
  const ajoutent = typeBon && QUI_AJOUTENT.includes(r.type) ? feuillesPositives(r.si) : new Set();
  for (const f of feuilles(r.si)) {
    if (!('q' in f) || !declarees.has(f.q)) continue;
    const question = valides.get(f.q);
    if (!question) bon = false; // la question est refusée : ses valeurs ne se lisent pas
    else if ('plusDe' in f && question.type !== 'nombre') bon = ctx.refus(ou, `plusDe sur ${g(f.q)}, une question ${g(question.type)} : il faut une question ${g('nombre')}`);
    else if (!valeurPossible(f, question)) bon = ctx.refus(ou, `valeur impossible pour la question ${g(f.q)} : ${JSON.stringify(f)}`);
    else if ('plusDe' in f && ajoutent.has(f) && question.defaut > Math.max(question.min, f.plusDe)) bon = ctx.refus(ou, `le défaut de ${g(f.q)} (${question.defaut}) dépasse le seuil (plusDe ${f.plusDe}) : ${UN_DEFAUT}`);
  }
  return bon;
}

// ——— 4. Entre les règles ———

/**
 * Exclusions en cycle ; deux ajouts d'un même code à des quantités différentes qui peuvent être vrais
 * ensemble (le moteur ne garde qu'une ligne par code, celle de la première règle : la quantité
 * dépendrait de l'ordre des règles). Un « ne pas ajouter » sur un code qu'une règle de base pose est
 * permis (décidé en ronde 1 de la famille 1) : il l'emporte, le code ne se facture pas dans cette
 * situation ; sans autre ligne, le moteur rend « non couvert » avec « Ne pas ajouter ».
 */
function verifierEntreRegles(ctx, reglesValides, questionsValides) {
  const fichierDe = new Map(reglesValides.map((x) => [x.valeur.id, x.fichier]));
  const ajouts = reglesValides.map((x) => x.valeur).filter((r) => r.type === 'ajout').sort((a, b) => comparer(a.id, b.id));
  const quantiteLue = (r) => (r.quantite ? JSON.stringify([r.quantite.q, r.quantite.moins, r.quantite.allerRetour]) : '');
  for (const [i, a] of ajouts.entries()) {
    for (const b of ajouts.slice(i + 1)) {
      if (a.code !== b.code || quantiteLue(a) === quantiteLue(b) || !peuventEtreVraiesEnsemble([a, b], questionsValides)) continue;
      ctx.signaler(`ajouts du code ${a.code} à des quantités différentes, qui peuvent être vrais ensemble (une seule ligne : laquelle ?) : ${[a, b].map((r) => `règle ${g(r.id)} (${fichierDe.get(r.id)})`).join(', ')}`);
    }
  }
  const exclusions = reglesValides.map((x) => x.valeur).filter((r) => r.type === 'exclusion');
  for (const cycle of cyclesDExclusion(exclusions, questionsValides)) {
    ctx.signaler(`exclusions en cycle (contradictoires) : ${cycle.map((r) => `${r.garde} retire ${r.retire} (règle ${g(r.id)}, ${fichierDe.get(r.id)})`).join(', ')}`);
  }
}

/**
 * « Seul l'acte le plus élevé » (`plusEleve`, carte M6) : le code gardé ne vaut jamais moins que le
 * code retiré. La comparaison se fait à chaque date où la règle, ou un tarif de l'un des deux codes,
 * commence ou finit, dans la période de la règle (une règle prévue comprise, comme pour les cycles),
 * et pour chaque secteur que sa condition n'écarte pas (lue en ne connaissant que le secteur) ; les
 * tarifs se lisent comme le moteur les lit (`tarifDe` : celui du secteur, sinon « tous »). Un code
 * retiré sans tarif ce jour-là ne vaut rien de plus : la date passe ; un code gardé sans tarif, face à
 * un retiré qui en a un, est refusé. Un refus par règle : la première date, puis le premier secteur,
 * en défaut. Les règles et les codes refusés ailleurs ne sont pas relus.
 */
function verifierPlusEleve(ctx, reglesValides, codesValides) {
  for (const { valeur: r, fichier } of reglesValides) {
    if (r.type !== 'exclusion' || r.plusEleve !== true) continue;
    const garde = codesValides.get(r.garde);
    const retire = codesValides.get(r.retire);
    if (!garde || !retire) continue;
    const changements = [r.depuis, ...[...garde.tarifs, ...retire.tarifs].flatMap((t) => [t.depuis, t.jusquAu])];
    const dates = [...new Set(changements)].filter((d) => d !== undefined && r.depuis <= d && d < fin(r)).sort();
    const secteurs = Object.keys(NOMS_SECTEUR).filter((s) => evaluePartielle(r.si, { [Q_SECTEUR]: s }, (id) => id === Q_SECTEUR) !== false);
    const defaut = () => {
      for (const date of dates) {
        for (const s of secteurs) {
          const ici = `le ${date} en ${NOMS_SECTEUR[s]}`;
          const tr = tarifDe(retire, s, date);
          if (!tr) continue;
          const tg = tarifDe(garde, s, date);
          if (!tg) return `${g(r.garde)} (gardé) n'a pas de tarif ${ici}, et ${g(r.retire)} (retiré) en a un (${euros(tr.montant)})`;
          if (tg.montant < tr.montant) return `${g(r.garde)} (gardé, ${euros(tg.montant)}) vaut moins que ${g(r.retire)} (retiré, ${euros(tr.montant)}) ${ici}`;
        }
      }
      return null;
    };
    const message = defaut();
    if (message) ctx.refus(`règle ${g(r.id)} (${fichier})`, `plusEleve : ${message}`);
  }
}

// ——— 5. La base, rangée ———

/**
 * Questions dans l'ordre des fiches (l'ordre d'affichage), codes par nomenclature, nature puis code
 * (l'ordre des lignes), tarifs par secteur, date et statut, règles par identifiant (le moteur ne
 * dépend pas de leur ordre) ; puis les relevés que la base cite (questions, codes, tarifs, règles ;
 * pas les cas), par identifiant, et la date de vérification : la plus récente de leurs dates de relevé
 * et des dates des contrôles du journal (`controles`).
 */
function construireBase(ctx, { questions, codes }, reglesValides, controles = []) {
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
        return ranger({ ...r, si: rangerCondition(r.si), quantite: r.quantite && ranger(r.quantite, CLES.quantite) }, CLES.regle);
      }),
  };
  const ids = [...cites].sort(comparer).filter((id) => ctx.releves.has(id));
  brute.releves = Object.fromEntries(
    ids.map((id) => {
      const r = ctx.releves.get(id);
      return [id, ranger({ ...r, titreDocument: ctx.registre.get(r.document)?.titre, adresse: r.adresse ?? null }, CLES.releve)];
    }),
  );
  brute.verifieLe = [...ids.map((id) => ctx.releves.get(id).releveLe), ...controles].sort().at(-1) ?? '';
  return ranger(brute, CLES.base);
}

// ——— 6. Les cas, et les règles qu'ils exercent ———

/**
 * Les cas : leur forme ; leurs réponses, à des questions déclarées et que ces questions acceptent
 * (la date de l'acte se lit même sans question) ; les codes attendus, écrits dans une fiche ; leurs
 * sources (rang 4 jamais seul). Puis les cas de chemin (`cas-chemin/`, tâche 7) : mêmes réponses et
 * même attendu (la sortie du moteur : `attenduDe` vaut « moteur »), la règle qu'ils exercent et dans
 * quel sens, sans titre ni source ; un identifiant unique parmi tous les cas.
 */
function lireCas(ctx, questions, codesDeclares) {
  const nouveau = ctx.vus('cas');
  const ecole = lireCasDEcole(ctx, questions, codesDeclares, nouveau);
  const chemin = lireDossierDeCas(ctx, 'cas-chemin', questions, codesDeclares, nouveau, (c, ou) => {
    let bon = ctx.inconnus(c, CLES.casChemin, ou);
    bon = ctx.texte(c, 'regle', ou) && bon;
    bon = ctx.champ(c, 'sens', ou, (v) => v === 'positif' || v === 'negatif', `${g('positif')} ou ${g('negatif')}`) && bon;
    bon = ctx.champ(c, 'attenduDe', ou, (v) => v === 'moteur', `${g('moteur')} (l'attendu d'un cas de chemin est la sortie du moteur)`) && bon;
    return bon;
  });
  return { noms: ecole.noms, cas: ecole.cas, chemin: chemin.cas };
}

/** Les cas d'école (`cas/`) : leur forme, leurs réponses, leur attendu, leurs sources (voir `lireCas`). */
function lireCasDEcole(ctx, questions, codesDeclares, nouveau = ctx.vus('cas')) {
  return lireDossierDeCas(ctx, 'cas', questions, codesDeclares, nouveau, (c, ou) => {
    let bon = ctx.inconnus(c, CLES.cas, ou);
    bon = ctx.texte(c, 'titre', ou) && bon;
    for (const k of ['courant', 'negatif']) bon = ctx.champ(c, k, ou, (v) => typeof v === 'boolean', 'oui ou non (true, false)') && bon;
    bon = ctx.champ(c, 'valideParMedecin', ou, (v) => v === null || (estObjet(v) && Object.keys(v).join() === 'le' && estDate(v.le)), 'null ou { le: AAAA-MM-JJ }') && bon;
    if (sourcesDe(ctx, c, ou, { requises: true, rang4: true }) === null) bon = false;
    return bon;
  });
}

/** Les cas d'un dossier (`cas/` ou `cas-chemin/`) : `propres` contrôle les champs qui leur sont propres. */
function lireDossierDeCas(ctx, dossier, { declarees, valides }, codesDeclares, nouveau, propres) {
  const quoi = dossier === 'cas' ? 'cas' : 'cas de chemin';
  const noms = fichiersJson(join(ctx.dossier, dossier));
  const cas = [];
  for (const nom of noms) {
    const fichier = `${dossier}/${nom}`;
    const { ok, valeur } = ctx.lire(fichier);
    if (!ok) continue;
    if (!Array.isArray(valeur)) {
      ctx.signaler(`${fichier} : doit être une liste de cas`);
      continue;
    }
    valeur.forEach((c, i) => {
      const ou = ctx.lieu(quoi, c, 'id', i + 1, fichier);
      if (!estObjet(c)) return ctx.refus(ou, 'doit être un objet');
      let bon = propres(c, ou);
      bon = ctx.champ(c, 'id', ou, (v) => typeof v === 'string' && ID_TIRETS.test(v), 'un identifiant en minuscules, chiffres et tirets') && bon;
      if (ctx.champ(c, 'reponses', ou, estObjet, 'un objet de réponses')) {
        const ouReponses = ctx.lieu(quoi, c, 'id', i + 1, fichier, ', reponses');
        if (!Object.hasOwn(c.reponses, 'dateActe')) bon = ctx.refus(ouReponses, "dateActe manque (sans date de l'acte, un cas n'exerce aucune règle)");
        for (const [k, v] of Object.entries(c.reponses)) {
          const question = valides.get(k);
          if (k === 'dateActe' && !declarees.has(k)) {
            if (!estDate(v)) bon = ctx.refus(ouReponses, `valeur impossible pour la question ${g(k)} : ${JSON.stringify(v)}`);
          } else if (!declarees.has(k)) bon = ctx.refus(ouReponses, `champ inconnu ${g(k)}`);
          else if (question && !reponsePossible(question, v)) bon = ctx.refus(ouReponses, `valeur impossible pour la question ${g(k)} : ${JSON.stringify(v)}`);
        }
      } else bon = false;
      bon = attenduBon(ctx, c, ctx.lieu(quoi, c, 'id', i + 1, fichier, ', attendu'), ou, codesDeclares) && bon;
      if (estTexte(c.id) && !nouveau(c.id, fichier)) bon = false;
      if (bon) cas.push({ ...c, fichier });
    });
  }
  return { noms, cas };
}

/**
 * Chaque cas de chemin exerce encore la règle pour laquelle le générateur l'a écrit, dans son sens :
 * sinon (règle retirée ou changée), il se régénère (`node outils/cotations/cas-chemin.mjs`).
 */
function verifierCasDeChemin(ctx, base, chemin) {
  const regles = new Map(base.regles.map((r) => [r.id, r]));
  const relancer = '(relancer node outils/cotations/cas-chemin.mjs)';
  for (const c of chemin) {
    const ou = `cas de chemin ${g(c.id)} (${c.fichier})`;
    const r = regles.get(c.regle);
    if (!r) ctx.refus(ou, `règle inconnue ${g(c.regle)} ${relancer}`);
    else if (exercice(r, casJoue(base, c)) !== c.sens) ctx.refus(ou, `n'exerce pas sa règle ${g(c.regle)} en ${c.sens} ${relancer}`);
  }
}

function attenduBon(ctx, c, ouAttendu, ou, codesDeclares) {
  if (!Object.hasOwn(c, 'attendu')) return ctx.refus(ou, 'attendu manque');
  if (!estObjet(c.attendu)) return ctx.refus(ou, 'attendu doit être un objet');
  const a = c.attendu;
  let bon = ctx.inconnus(a, CLES.attendu, ouAttendu);
  bon = ctx.champ(a, 'statut', ouAttendu, (v) => STATUTS_RESULTAT.includes(v), STATUTS_RESULTAT.map(g).join(', ')) && bon;
  const lignesBonnes = ctx.champ(a, 'lignes', ouAttendu, lignesAttendues, 'une liste de { code, montant }', true);
  bon = lignesBonnes && bon;
  bon = ctx.champ(a, 'total', ouAttendu, (v) => typeof v === 'number' && Number.isFinite(v), 'un nombre', true) && bon;
  const nePasAjouterBon = ctx.champ(a, 'nePasAjouter', ouAttendu, (v) => Array.isArray(v) && v.every(estTexte), 'une liste de codes', true);
  bon = nePasAjouterBon && bon;
  bon = ctx.champ(a, 'aVerifier', ouAttendu, (v) => Number.isInteger(v) && v >= 0, 'un nombre entier', true) && bon;
  // Deux cotations possibles (tâche 7) : chacune ses lignes et son total, et, si on les écrit, ses « Ne pas ajouter » et son
  // nombre d'« À vérifier ». Le moteur ne les rend qu'au statut « non-couvert », sans ligne en propre, et jamais une seule.
  const alternativesBonnes = ctx.champ(a, 'alternatives', ouAttendu, (v) => Array.isArray(v) && v.every(alternativeBienEcrite),
    'une liste de { lignes, total, nePasAjouter, aVerifier } (lignes et total exigés)', true);
  bon = alternativesBonnes && bon;
  if (alternativesBonnes && Object.hasOwn(a, 'alternatives')) {
    if (a.alternatives.length < 2) bon = ctx.refus(ouAttendu, "alternatives : au moins deux cotations (une seule, c'est le résultat lui-même)");
    // Plan 2, tâche 1 (consigne-cas.md, « Un cas ») : le moteur écarte une alternative où tout a été retiré.
    a.alternatives.forEach((x, i) => {
      if (x.lignes.length === 0) bon = ctx.refus(ouAttendu, `alternatives : la cotation ${i + 1} n'a aucune ligne (une alternative vidée n'est pas une cotation possible)`);
    });
    if (a.statut !== 'non-couvert' || (a.lignes ?? []).length > 0) {
      bon = ctx.refus(ouAttendu, `alternatives : le statut est ${g('non-couvert')} (deux cotations possibles, aucune ligne en propre)`);
    }
  }
  const codes = [
    ...(lignesBonnes ? (a.lignes ?? []).map((l) => [l.code, 'lignes']) : []),
    ...(nePasAjouterBon ? (a.nePasAjouter ?? []).map((code) => [code, 'nePasAjouter']) : []),
    ...(alternativesBonnes ? (a.alternatives ?? []).flatMap((x) => [...x.lignes.map((l) => l.code), ...(x.nePasAjouter ?? [])]).map((code) => [code, 'alternatives']) : []),
  ];
  for (const [code, ouCode] of codes) if (!codesDeclares.has(code)) bon = ctx.refus(ouAttendu, `code inconnu ${g(code)} (${ouCode})`);
  return bon;
}

/** Les lignes d'un attendu : une liste de { code, montant }. */
const lignesAttendues = (v) =>
  Array.isArray(v) && v.every((l) => estObjet(l) && Object.keys(l).every((k) => CLES.ligneAttendue.includes(k)) && estTexte(l.code) && typeof l.montant === 'number');

/** Une cotation possible parmi les alternatives : ses lignes et son total, et, facultatifs, ses « Ne pas ajouter » et ses « ? ». */
const alternativeBienEcrite = (x) =>
  estObjet(x) &&
  Object.keys(x).every((k) => CLES.alternative.includes(k)) &&
  lignesAttendues(x.lignes) &&
  typeof x.total === 'number' &&
  Number.isFinite(x.total) &&
  (!Object.hasOwn(x, 'nePasAjouter') || (Array.isArray(x.nePasAjouter) && x.nePasAjouter.every(estTexte))) &&
  (!Object.hasOwn(x, 'aVerifier') || (Number.isInteger(x.aVerifier) && x.aVerifier >= 0));

/**
 * Chaque règle en vigueur est exercée par un cas positif (daté dans sa période, sa condition vraie
 * sur les réponses effectives) et un cas négatif (daté dans sa période, qui répond lui-même à chaque
 * question qu'elle lit, réponse gardée telle quelle par le moteur, et qui la rend fausse). Une
 * condition qui ne lit rien ne demande pas de cas négatif ; une règle prévue n'est pas contrôlée.
 * Pour une association ou une vérification, les lignes lues sont celles que le cas attend ; quand il
 * attend deux cotations (`alternatives`, tâche 7), celles de chacune : la règle est vraie si elle l'est
 * sur l'une, fausse si elle l'est sur toutes.
 * Une règle à quantité : le cas positif fait sortir sa ligne (condition vraie, quantité positive) ; le
 * cas négatif ne la fait pas sortir, condition fausse, ou vraie avec une quantité nulle ou négative,
 * et il répond alors aussi à la question de la quantité (sans quoi c'est le défaut qui la décide). Elle
 * demande un cas négatif même si sa condition ne lit rien.
 */
function verifierCouverture(ctx, base, cas, fichierDeRegle) {
  const joues = cas.map((c) => casJoue(base, c));
  for (const r of base.regles) {
    if (r.statut !== 'en-vigueur') continue;
    const lues = questionsLues(r.si);
    const quantite = r.type === 'ajout' ? r.quantite : undefined;
    let positif = false;
    let negatif = sansNegatifRequis(r);
    for (const joue of joues) {
      const sens = exercice(r, joue);
      if (sens === 'positif') positif = true;
      else if (sens === 'negatif') negatif = true;
      if (positif && negatif) break;
    }
    const ou = `règle ${g(r.id)} (${fichierDeRegle.get(r.id)})`;
    if (!positif && !negatif) ctx.refus(ou, "aucun cas ne l'exerce (ni positif ni négatif)");
    else if (!positif) ctx.refus(ou, quantite ? 'aucun cas ne fait sortir sa ligne, avec une quantité positive (cas positif)' : 'aucun cas ne la rend vraie (cas positif)');
    else if (!negatif && !quantite) ctx.refus(ou, `aucun cas ne la rend fausse en répondant à ${lues.map(g).join(', ')} (cas négatif)`);
    else if (!negatif) {
      const fausse = lues.length > 0 ? `condition fausse en répondant à ${lues.map(g).join(', ')}, ou ` : '';
      const nulle = `quantité nulle ou négative en répondant à ${[...new Set([...lues, quantite.q])].map(g).join(', ')}`;
      ctx.refus(ou, `aucun cas ne la laisse sans ligne (cas négatif) : ${fausse}${nulle}`);
    }
  }
}

/**
 * Une règle qui ne demande pas de cas négatif : sa condition ne lit ni question ni ligne (« toujours »), et elle ne compte pas de
 * quantité (une règle à quantité demande toujours un cas où sa ligne ne sort pas). Le générateur des cas de chemin l'importe.
 */
export function sansNegatifRequis(r) {
  return !(r.type === 'ajout' && r.quantite) && questionsLues(r.si).length === 0 && lignesLues(r.si).length === 0;
}

/**
 * Un cas tel que la couverture le lit : ses réponses effectives, et les lignes attendues (une liste de
 * codes par cotation : celle du résultat, ou celle de chaque alternative). Le générateur des cas de
 * chemin (`cas-chemin.mjs`) lit ses candidats de la même façon.
 */
export function casJoue(base, c) {
  const effectives = reponsesEffectives(base, c.reponses);
  const lignes = c.attendu.alternatives ? c.attendu.alternatives.map((x) => x.lignes.map((l) => l.code)) : [(c.attendu.lignes ?? []).map((l) => l.code)];
  return { c, effectives, lignes };
}

/**
 * Ce qu'un cas joué fait d'une règle : `'positif'`, `'negatif'` ou `null` (il ne l'exerce pas),
 * selon la définition de `verifierCouverture`. La réponse écrite doit être celle que le moteur lit :
 * ni cachée (question inutile), ni écartée.
 */
const LUES = new WeakMap();
const luesDe = (r) => {
  if (!LUES.has(r)) LUES.set(r, questionsLues(r.si));
  return LUES.get(r);
};
export function exercice(r, { c, effectives, lignes }) {
  if (r.statut !== 'en-vigueur' || !enVigueur(r, effectives.dateActe)) return null;
  const surLaLigne = SUR_LA_LIGNE.includes(r.type);
  const quantite = r.type === 'ajout' ? r.quantite : undefined;
  const vraieIci = surLaLigne ? lignes.some((l) => vraie(r.si, effectives, l)) : vraie(r.si, effectives);
  if (vraieIci && (!quantite || quantiteDe(r, effectives) > 0)) return 'positif';
  const repond = (q) => Object.hasOwn(c.reponses, q) && egales(c.reponses[q], effectives[q]);
  if (luesDe(r).every(repond) && (!vraieIci || repond(quantite.q))) return 'negatif';
  return null;
}

// ——— L'assemblage ———

/**
 * Assemble le dossier `dossier` (qui contient `sources/index.json`, `releves/`, `fiches/` et `cas/`).
 * `sortie` : le fichier à écrire (`null` : ne rien écrire, c'est `--sec`), `moteur.json` et `releves.json` à
 * côté de lui ; `sansCas` : ne pas lire
 * les cas, ni contrôler que chaque règle est exercée ; `casDEcole` (avec `sansCas`) : lire et contrôler quand même les cas
 * d'école seuls, rendus dans `ecole` (le générateur des cas de chemin part d'eux, contrôlés) ; `aujourdhui` (AAAA-MM-JJ, défaut : la date du
 * jour à Paris) : un contrôle du journal daté après lui est refusé. Rend les refus (`erreurs`, messages préfixés
 * « cotations : »), la base quand il n'y en a aucun, et un résumé (nombres de fiches, de questions,
 * de codes, de règles et de cas). Rien n'est écrit quand il y a un refus.
 */
export function assembler({ dossier, sortie = null, sansCas = false, casDEcole = false, aujourdhui = aujourdhuiAParis() }) {
  const ctx = nouveauContexte(dossier);
  lireRegistre(ctx);
  lireReleves(ctx);
  const controles = lireControles(ctx, aujourdhui);
  const fiches = lireFiches(ctx);
  const resume = { fiches: fiches.noms.length, questions: fiches.questions.length, codes: fiches.codes.length, regles: fiches.regles.length, cas: 0, casChemin: 0 };
  if (fiches.noms.length === 0) ctx.signaler('aucune fiche dans fiches/ : rien à assembler');
  else {
    const manque = [
      ...(fiches.questions.length === 0 ? ['aucune question'] : []),
      ...(fiches.codes.length === 0 ? ['aucun code'] : []),
      ...(fiches.regles.length === 0 ? ['aucune règle'] : []),
    ];
    if (manque.length > 0) ctx.signaler(`base incomplète : ${manque.join(', ')} dans les fiches (l'assembleur n'écrit jamais une base vide)`);
  }
  const questions = verifierQuestions(ctx, fiches.questions);
  const codesDeclares = verifierCodes(ctx, fiches.codes);
  // Les codes sans tarif (liste vide) : cités en « Ne pas ajouter » seulement.
  const sansTarif = new Set(fiches.codes.map((x) => x.valeur).filter((c) => estObjet(c) && Array.isArray(c.tarifs) && c.tarifs.length === 0).map((c) => c.code));
  const reglesValides = verifierRegles(ctx, fiches.regles, questions, codesDeclares, sansTarif);
  verifierEntreRegles(ctx, reglesValides, questions.valides);
  verifierPlusEleve(ctx, reglesValides, new Map(fiches.codes.filter((x) => x.valide).map((x) => [x.valeur.code, x.valeur])));
  const base = construireBase(ctx, fiches, reglesValides, controles);

  let ecole;
  if (sansCas && casDEcole) {
    ecole = lireCasDEcole(ctx, questions, codesDeclares).cas;
    resume.cas = ecole.length;
  }
  if (!sansCas) {
    const { noms, cas, chemin } = lireCas(ctx, questions, codesDeclares);
    resume.cas = cas.length;
    resume.casChemin = chemin.length;
    if (noms.length === 0) ctx.signaler("aucun cas dans cas/ : rien n'exerce les règles (lancer avec --sans-cas tant que les cas ne sont pas écrits)");
    // Une base mal formée ne se rejoue pas : la couverture ne se lit que si tout le reste est accepté.
    else if (ctx.erreurs.length === 0) {
      verifierCasDeChemin(ctx, base, chemin);
      verifierCouverture(ctx, base, [...cas, ...chemin], new Map(reglesValides.map((x) => [x.valeur.id, x.fichier])));
    }
  }

  if (ctx.erreurs.length > 0) return { erreurs: ctx.erreurs, resume };
  if (sortie) {
    mkdirSync(dirname(sortie), { recursive: true });
    writeFileSync(sortie, ecrireBase(base));
    // Plan 2, tâche 2 : la même base coupée en deux pour l'îlot, à côté de base.ts (qui reste pour les
    // tests et les pages) : le moteur sans les relevés, et les relevés par identifiant, chargés à la
    // demande. JSON minifié, une fin de ligne ; `{ ...moteur, releves }` redonne la base.
    const { releves, ...moteur } = base;
    writeFileSync(join(dirname(sortie), 'moteur.json'), `${JSON.stringify(moteur)}\n`);
    writeFileSync(join(dirname(sortie), 'releves.json'), `${JSON.stringify(releves)}\n`);
  }
  return { erreurs: ctx.erreurs, base, resume, ...(ecole ? { ecole } : {}) };
}

/** Le fichier TypeScript de la base : un en-tête, le type, les données. Sans date d'assemblage. */
function ecrireBase(base) {
  return `/**
 * Cotations (MIGRATION.md § 9.ir) : la base que lit le moteur (src/lib/cotations/moteur.ts).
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

// ——— La commande ———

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
      (sansCas ? ' ; cas non contrôlés (--sans-cas)' : ` ; ${resume.cas} cas d'école, ${resume.casChemin} cas de chemin`),
  );
  if (erreurs.length > 0) {
    console.error(`✗ ${erreurs.length} refus :\n- ${erreurs.join('\n- ')}`);
    process.exit(1);
  }
  console.log(`✓ base valide (vérifiée le ${base.verifieLe})${sansCas ? '' : ', chaque règle exercée par les cas (d\'école et de chemin)'}`);
  if (!sec) console.log('✓ écrit : src/data/cotations/base.ts, moteur.json et releves.json');
}
