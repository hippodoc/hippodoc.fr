/**
 * Cotations (plan 2, tâche 4) : du résultat du moteur (`Resultat`) à ce que l'assistant affiche, copie et
 * annonce (`Affichage`). Plan : docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 4, « Review
 * Focus » 3) ; conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6, « Le résultat », « Ce
 * qu'on saisit », « Accessibilité ») ; décisions du plan 1 : MIGRATION.md § 9.ir, « Pour le plan 2 ».
 *
 * TypeScript pur, sans DOM ni horloge ; l'îlot ne fait que dessiner ce modèle.
 * - L'état (`etat`) : une cotation, des alternatives (jamais un total commun, jamais la mieux payée seule),
 *   une réponse qui manque, une réponse à corriger (« coche l'un des deux »), rien à facturer (tout est dans
 *   « Ne pas ajouter »), ou un cas hors champ. Seul ce dernier dit que l'outil ne couvre pas le cas, et
 *   aucun état autre que la cotation ne laisse la zone vide : une phrase dit pourquoi et quoi répondre.
 * - « À vérifier » se sépare en rappels (une formalité ou une règle de calcul, qui ne change pas la ligne :
 *   le motif de la MD et de la MDN, la distance des IK…) et en questions ouvertes (une condition, deux
 *   lectures, une précision à donner). La classe se tire de l'identifiant de la règle dont le texte est la
 *   raison (préfixes ci-dessous, un essai par préfixe), jamais des mots du texte ; deux règles au même texte
 *   ont la même classe (`conflitsDeClasse`, essayé sur la base), et un texte qu'aucune règle ne porte (les
 *   phrases du moteur lui-même) est une question. Deux éléments au même texte n'en font qu'un.
 * - Une majoration de la CCAM (le modificateur M) se range sous l'acte de la CCAM à plein tarif (code
 *   d'association « 1 ») ; les actes de la CCAM se suivent dans l'ordre de leurs codes d'association.
 * - Ce qu'on saisit : le code (× la quantité), puis ce que la base dit de sa saisie (activité, phase,
 *   modificateurs, code d'association, code de prestation, parcours, tiers payant obligatoire), et le
 *   montant ; une ligne par code. La ligne d'un acte porte en modificateur les codes rangés sous elle
 *   (M), la ligne rangée garde son montant. Montants par `nombreCotation` (`nombres.ts`, sans `Intl`).
 */
import { enVigueur } from './moteur.ts';
import type { Base, Ligne, Resultat } from './types.ts';
import { nombreCotation } from './nombres.ts';

export interface LigneAffichee {
  code: string;
  /** Le code épelé pour un lecteur d'écran : « M E G », « D E Q P zéro zéro trois ». */
  nomAccessible: string;
  raison: string;
  montant: number;
  quantite?: number;
  /** Ce qu'on saisit dans le logiciel, montant compris : « QZJA017, activité 1, phase 0 : 53,95 € ». */
  saisie: string;
  sources: string[];
  /** Le code de l'acte sous lequel la ligne se range (la ligne M sous sa suture). */
  rattacheeA?: string;
}

export type Etat = 'cotation' | 'alternatives' | 'a-completer' | 'coche-un-seul' | 'rien-de-plus' | 'hors-champ';

export interface Affichage {
  etat: Etat;
  lignes: LigneAffichee[];
  total: number;
  /** Trois au plus, dans l'ordre du moteur ; tous quand rien ne reste à facturer (c'est le résultat). */
  nePasAjouter: { code: string; raison: string; sources: string[] }[];
  /** Les rappels, regroupés : un texte une seule fois. */
  rappels: { texte: string; sources: string[] }[];
  /** Les questions ouvertes ; pour un hors champ ou une réponse à corriger, la raison à lire. */
  questions: { texte: string; sources: string[] }[];
  alternatives: Affichage[];
  /** Ce qui manque, tel que le moteur le nomme : identifiants de questions, 'dateActe', 'tarif:<code>'. */
  manque: string[];
  /** Pour la zone `role="status"` : « Cotation : G plus M E G, 35 euros ». */
  annonce: string;
  /** Ce que copie le bouton « Copier » : la saisie de chaque ligne, une par ligne ; vide sans cotation. */
  texteCopie: string;
}

/**
 * Les règles de vérification dont le texte est un rappel (il ne change pas la ligne). Un préfixe
 * d'identifiant de règle ; une règle qu'aucun ne vise est une question.
 */
export const PREFIXES_RAPPEL: readonly string[] = [
  'verification-md-motif', // le motif de la visite (MD, MDN…) se communique au service médical
  'verification-ik-distance', // comment se compte la distance des IK
  'verification-garde-regulee', // dispense d'avance de frais, pas de forfait de régulation
  'verification-coe-maternite', // prise en charge au titre de l'assurance maternité
  'verification-epg-assurance', // examen du futur coparent : pris en charge à 100 % sur le risque maternité
  'verification-mph-deux-medecins-traitants', // l'ancien et le nouveau médecin traitant facturent chacun
  'verification-ccp-anonymat', // NIR anonyme si le patient le demande
  'verification-arrondi-demi-tarif', // l'arrondi du demi-tarif, à recouper avec le logiciel
];

/**
 * Les règles hors champ dont le texte demande de corriger une réponse, et non de constater que l'outil ne
 * couvre pas le cas : deux actes qui ne se cumulent pas (« coche l'un des deux »), un acte à cocher, une
 * tranche horaire qui ne va pas avec le jour.
 */
export const PREFIXES_COCHE_UN_SEUL: readonly string[] = [
  'hors-champ-coe-et-', // COE et IMT, COE et MPH
  'hors-champ-gl1-et-', // GL1 et GL2, GL3, MPH
  'hors-champ-gl2-et-', // GL2 et GL3, MPH
  'hors-champ-imt-et-mph',
  'hors-champ-te2-et-rqd',
  'hors-champ-vl-et-vsp',
  'hors-champ-rdv-un-seul-', // rendez-vous prévention : un seul complément, ou l'autre acte
  'hors-champ-rdv-age-tranche', // l'âge et la tranche d'âge du rendez-vous ne vont pas ensemble
  'hors-champ-rdv-tranche-a-preciser', // rendez-vous et un autre acte : précise la tranche d'âge
  'hors-champ-sans-patient-sans-acte', // coche la téléexpertise donnée ou la demande
  'hors-champ-samedi-', // samedi matin le soir, samedi après-midi avant 8 h : choisis l'autre tranche
  // ECG et un second acte à décrire (« précise l'acte ») ; pas `hors-champ-ecg-`, qui vise aussi des cas
  // vraiment non couverts (ECG, un second acte et un autre acte coché).
  'hors-champ-ecg-articulaire-a-preciser',
  'hors-champ-ecg-diu-a-preciser',
  'hors-champ-ecg-implant-a-preciser',
  'hors-champ-ecg-suture-a-preciser',
];

/**
 * « Ne pas ajouter » : trois codes au plus (conception, § 6), ceux qu'on ajouterait de bonne foi : les actes
 * d'abord (une consultation, un acte fait), puis majorations et indemnités, chacun dans l'ordre du moteur ; parmi
 * celles-ci, un code « dû dans aucune lecture » passe après ceux qu'une lecture facture (plan 3, tâche 1 : la MHP
 * que la MN exclut ne passe plus devant la MN de nuit, « Non ajoutée : voir « À vérifier » »).
 */
export const NE_PAS_AJOUTER_MAX = 3;

type Classe = 'rappel' | 'coche-un-seul' | 'precision' | 'question';
type BaseAffichee = Omit<Base, 'releves'>;
type TypeLu = 'verification' | 'hors-champ';

const commencePar = (prefixes: readonly string[], id: string) => prefixes.some((p) => id.startsWith(p));

function classeDeRegle(type: TypeLu, id: string): Classe {
  if (type === 'verification' && commencePar(PREFIXES_RAPPEL, id)) return 'rappel';
  // Une précision qui manque (« précise l'acte », « précise la tranche d'âge »), pas une réponse à corriger (audit
  // d'usage, R9 : « Une réponse à corriger » s'affichait quand il ne manquait que la plaie).
  if (type === 'hors-champ' && commencePar(PREFIXES_COCHE_UN_SEUL, id)) return id.endsWith('-a-preciser') ? 'precision' : 'coche-un-seul';
  return 'question';
}

const cle = (type: TypeLu, texte: string) => `${type}\n${texte}`;

/** Par type et par texte : les classes des règles qui le portent (une seule si la base est cohérente). */
function classesParTexte(base: Pick<BaseAffichee, 'regles'>): Map<string, Set<Classe>> {
  const classes = new Map<string, Set<Classe>>();
  for (const r of base.regles) {
    if (r.type !== 'verification' && r.type !== 'hors-champ') continue;
    const k = cle(r.type, r.raison);
    if (!classes.has(k)) classes.set(k, new Set());
    classes.get(k)?.add(classeDeRegle(r.type, r.id));
  }
  return classes;
}

const memoire = new WeakMap<object, Map<string, Set<Classe>>>();
function classes(base: Pick<BaseAffichee, 'regles'>): Map<string, Set<Classe>> {
  let m = memoire.get(base.regles);
  if (!m) {
    m = classesParTexte(base);
    memoire.set(base.regles, m);
  }
  return m;
}

/** Les textes que deux règles de même type portent avec deux classes différentes (vide : base cohérente). */
export function conflitsDeClasse(base: Pick<BaseAffichee, 'regles'>): string[] {
  return [...classesParTexte(base)].filter(([, c]) => c.size > 1).map(([k]) => k.slice(k.indexOf('\n') + 1));
}

/** La classe d'un texte d'« À vérifier » ; un conflit, ou un texte sans règle, est une question. */
function classeDe(base: Pick<BaseAffichee, 'regles'>, type: TypeLu, texte: string): Classe {
  const c = classes(base).get(cle(type, texte));
  return c && c.size === 1 ? [...c][0] : 'question';
}

/** Les éléments au même texte n'en font qu'un, à la place du premier, sources réunies. */
function regrouper(liste: { question: string; sources: string[] }[]): { texte: string; sources: string[] }[] {
  const parTexte = new Map<string, string[]>();
  for (const { question, sources } of liste) parTexte.set(question, [...new Set([...(parTexte.get(question) ?? []), ...sources])]);
  return [...parTexte].map(([texte, sources]) => ({ texte, sources }));
}

const CHIFFRES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];

/** Le code épelé : une lettre à la fois, les chiffres en toutes lettres (« G L un »). */
export function nomAccessible(code: string): string {
  return [...code].map((c) => (/\d/.test(c) ? CHIFFRES[Number(c)] : c)).join(' ');
}

/** « 30,00 € » : deux décimales, espace insécable. */
const euros = (montant: number) => `${nombreCotation(montant)} €`;
/** « 35 euros », « 80,83 euros » : ce que lit le lecteur d'écran. */
const enEuros = (montant: number) =>
  `${nombreCotation(montant, 'entier-sans')} euros`;

/**
 * `rattachees` : les codes des lignes rangées sous celle-ci (le M d'une suture). Dans le logiciel, ils vont
 * dans le champ des modificateurs de la ligne de l'acte : copiée seule, elle les garde.
 */
function saisieDe(l: Ligne, rattacheeA: string | undefined, rattachees: string[]): string {
  const s = l.saisie;
  const modificateurs = [...(s.modificateurs ?? []), ...rattachees];
  const parts = [l.quantite === undefined ? l.code : `${l.code} × ${l.quantite}`];
  if (rattacheeA !== undefined) parts.push(`modificateur de ${rattacheeA}`);
  if (s.activite !== undefined) parts.push(`activité ${s.activite}`);
  if (s.phase !== undefined) parts.push(`phase ${s.phase}`);
  if (modificateurs.length) parts.push(`${modificateurs.length > 1 ? 'modificateurs' : 'modificateur'} ${modificateurs.join(' ')}`);
  if (s.association !== undefined) parts.push(`code d'association ${s.association}`);
  if (s.codePrestation !== undefined) parts.push(`code prestation ${s.codePrestation}`);
  if (s.parcours !== undefined) parts.push(`parcours ${s.parcours}`);
  if (s.tiersPayantObligatoire) parts.push('tiers payant obligatoire');
  return `${parts.join(', ')} : ${euros(l.montant)}`;
}

/** Le rang d'un acte de la CCAM : son code d'association (« 1 » d'abord), sinon le plein tarif avant le reste. */
const rangCcam = (l: Ligne) => (l.saisie.association !== undefined ? Number(l.saisie.association) : l.taux === 1 ? 1 : 2);

/**
 * Les lignes, chaque majoration de la CCAM rangée sous l'acte de la CCAM à plein tarif (code d'association
 * « 1 », ou taux 1 ; relecture finale, T4c), et les actes de la CCAM dans l'ordre de leurs codes
 * d'association (les autres lignes gardent leur place).
 */
function lignesAffichees(base: BaseAffichee, lignesDuMoteur: Ligne[]): LigneAffichee[] {
  const code = (c: string) => base.codes.find((x) => x.code === c);
  const estActeCcam = (l: Ligne) => code(l.code)?.nomenclature === 'CCAM' && code(l.code)?.nature === 'acte';
  const actes = lignesDuMoteur.filter(estActeCcam);
  const ordonnes = [...actes].sort((a, b) => rangCcam(a) - rangCcam(b));
  let i = 0;
  const lignes = lignesDuMoteur.map((l) => (estActeCcam(l) ? ordonnes[i++] : l));
  const acteCcam = ordonnes[0]?.code;
  const rattachementDe = (l: Ligne) => {
    const c = code(l.code);
    return c?.nomenclature === 'CCAM' && c.nature === 'majoration' ? acteCcam : undefined;
  };
  const affichees = lignes.map((l): LigneAffichee => {
    const rattacheeA = rattachementDe(l);
    const rattachees = lignes.filter((x) => x !== l && rattachementDe(x) === l.code).map((x) => x.code);
    return {
      code: l.code,
      nomAccessible: nomAccessible(l.code),
      raison: l.raison,
      montant: l.montant,
      ...(l.quantite === undefined ? {} : { quantite: l.quantite }),
      saisie: saisieDe(l, rattacheeA, rattachees),
      sources: [...l.sources],
      ...(rattacheeA === undefined ? {} : { rattacheeA }),
    };
  });
  const tete = affichees.filter((l) => l.rattacheeA === undefined);
  return tete.flatMap((l) => [l, ...affichees.filter((x) => x.rattacheeA === l.code)]);
}

/** Les codes de la cotation pour la barre du téléphone, avec leur quantité comme sur la ligne : « VG + MD + IK × 10 ». */
export const codesDeLaBarre = (a: Pick<Affichage, 'lignes'>): string =>
  a.lignes.map((l) => (l.quantite === undefined ? l.code : `${l.code} × ${l.quantite}`)).join(' + ');

const NOMBRES = ['', '', 'Deux', 'Trois', 'Quatre', 'Cinq'];
const noms = (a: Affichage) => a.lignes.map((l) => l.nomAccessible).join(' plus ');

const MANQUE_DATE = "Indique la date de l'acte : les tarifs et les règles en dépendent.";
const MANQUE_REPONSE = 'Il manque une réponse pour coter : réponds aux questions encore « à préciser ».';
const AUCUNE_REGLE = "Aucune règle de l'outil ne vaut à la date de l'acte : vérifie la date.";
const AUCUNE_COTATION = "Aucune cotation de l'outil ne correspond à ces réponses.";
/** La phrase du moteur quand tout est retiré (moteur.ts, `AUCUNE_LIGNE`), reprise mot pour mot. */
const AUCUNE_LIGNE = 'Aucun code ne reste sur la ligne : voir « Ne pas ajouter ».';
const sansTarif = (code: string) => `${code} n'a pas de tarif en vigueur à la date de l'acte.`;

/** Le début de la raison d'un code qu'aucune lecture ne facture (« Due dans aucune lecture : la MN l'exclut »). */
const DUE_DANS_AUCUNE = /^Due dans aucune lecture/;

/**
 * Les actes d'abord, puis le reste, les codes « dus dans aucune lecture » en dernier ; l'ordre du moteur dans
 * chaque groupe (tri stable).
 */
function actesDAbord<T extends { code: string; raison: string }>(base: BaseAffichee, liste: T[]): T[] {
  const estActe = (c: string) => base.codes.find((x) => x.code === c)?.nature === 'acte';
  const autres = liste.filter((n) => !estActe(n.code));
  return [...liste.filter((n) => estActe(n.code)), ...autres.filter((n) => !DUE_DANS_AUCUNE.test(n.raison)), ...autres.filter((n) => DUE_DANS_AUCUNE.test(n.raison))];
}

/** Le résultat du moteur, prêt à afficher. Ne jette pas : tout résultat du moteur a un état et une phrase. */
export function presenter(base: BaseAffichee, resultat: Resultat): Affichage {
  const type: TypeLu = resultat.statut === 'hors-champ' ? 'hors-champ' : 'verification';
  const items = regrouper(resultat.aVerifier).map((x) => ({ ...x, classe: classeDe(base, type, x.texte) }));
  const rappels = items.filter((x) => x.classe === 'rappel').map(({ texte, sources }) => ({ texte, sources }));
  const questions = items.filter((x) => x.classe !== 'rappel').map(({ texte, sources }) => ({ texte, sources }));
  const alternatives = resultat.alternatives.map((a) => presenter(base, a));
  const tarifs = resultat.manque.filter((m) => m.startsWith('tarif:'));
  const reponses = resultat.manque.filter((m) => !m.startsWith('tarif:'));

  let etat: Etat;
  if (resultat.statut === 'ok') etat = 'cotation';
  // « Une réponse à corriger » seulement quand TOUTES les raisons le sont : une seule raison « Cas non
  // couvert » fait un hors champ (relecture finale, T4b).
  // Quand il ne manque que des précisions : « À compléter » (R9).
  else if (resultat.statut === 'hors-champ') {
    const aCorriger = items.length > 0 && items.every((x) => x.classe === 'coche-un-seul' || x.classe === 'precision');
    etat = !aCorriger ? 'hors-champ' : items.every((x) => x.classe === 'precision') ? 'a-completer' : 'coche-un-seul';
  }
  else if (alternatives.length > 0) etat = 'alternatives';
  else if (reponses.length > 0) etat = 'a-completer';
  else if (tarifs.length === 0 && resultat.nePasAjouter.length > 0) etat = 'rien-de-plus';
  else etat = 'hors-champ';

  // Jamais une zone vide : ce qui manque, ou pourquoi rien ne se cote, en une phrase.
  if (etat === 'a-completer' && (resultat.statut !== 'hors-champ' || questions.length === 0)) questions.push({ texte: reponses.includes('dateActe') ? MANQUE_DATE : MANQUE_REPONSE, sources: [] });
  if (etat === 'hors-champ' && questions.length === 0) {
    if (tarifs.length > 0) questions.push(...tarifs.map((t) => ({ texte: sansTarif(t.slice('tarif:'.length)), sources: [] })));
    else if (!base.regles.some((r) => enVigueur(r, resultat.dateValeurs))) questions.push({ texte: AUCUNE_REGLE, sources: [] });
    else questions.push({ texte: AUCUNE_COTATION, sources: [] });
  }

  const lignes = lignesAffichees(base, resultat.lignes);
  const affichage: Affichage = {
    etat,
    lignes,
    total: resultat.total,
    nePasAjouter: (etat === 'rien-de-plus' ? resultat.nePasAjouter : actesDAbord(base, resultat.nePasAjouter).slice(0, NE_PAS_AJOUTER_MAX)).map((n) => ({
      code: n.code,
      raison: n.raison,
      sources: [...n.sources],
    })),
    rappels,
    questions,
    alternatives,
    manque: [...resultat.manque],
    annonce: '',
    texteCopie: etat === 'cotation' ? lignes.map((l) => l.saisie).join('\n') : '',
  };
  affichage.annonce = annonceDe(affichage);
  return affichage;
}

function annonceDe(a: Affichage): string {
  switch (a.etat) {
    case 'cotation':
      return `Cotation : ${noms(a)}, ${enEuros(a.total)}`;
    case 'alternatives': {
      const nombre = NOMBRES[a.alternatives.length] ?? String(a.alternatives.length);
      return `${nombre} cotations possibles : ${a.alternatives.map((x) => `${noms(x)}, ${enEuros(x.total)}`).join(' ; ou ')}`;
    }
    case 'a-completer':
      return 'Cotation à compléter : une réponse manque.';
    case 'coche-un-seul':
      return 'Une réponse est à corriger : voir le résultat.';
    case 'rien-de-plus':
      // La phrase du moteur (relecture finale, T4a) : « rien à facturer » se lisait comme une consultation
      // gratuite, alors que seuls les codes de l'outil sont retirés.
      return AUCUNE_LIGNE;
    case 'hors-champ':
      return 'Cas non couvert : la raison est dans le résultat.';
  }
}
