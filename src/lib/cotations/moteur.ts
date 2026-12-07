/**
 * Cotations (MIGRATION.md § 9.io) : le moteur. Des réponses du médecin et d'une base déclarative
 * (questions, codes aux tarifs datés, règles datées), il déduit la ligne de facturation : les codes,
 * leur montant, la raison de chacun, ce qu'il ne faut pas ajouter, ce qu'il faut vérifier.
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 5 la base, § 6 l'assistant) ;
 * plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2 et « Review Focus » 1 à 4).
 *
 * Il ne connaît aucun code ni aucun tarif : tout vient de la base. TypeScript pur, sans DOM, sans
 * réseau, sans horloge (la date de l'acte est une réponse) ; lu par Vite et par `node --test`.
 * Mêmes réponses, même résultat, quel que soit l'ordre des règles dans la base : toute règle passe
 * par un tri total (priorité décroissante, puis identifiant) avant de compter.
 *
 * Ce que la base doit tenir (décidé le 7 décembre 2026) :
 * - l'ordre de ses questions est l'ordre d'affichage, et une question ne dépend que des réponses
 *   au-dessus d'elle (voir `analyser`) ;
 * - 'dateActe' et 'secteur' sont réservés : le moteur les lit lui-même (`Q_DATE_ACTE`, `Q_SECTEUR`) ;
 * - le moteur lève une erreur sur une base mal formée (exclusions en cycle, règle sans `code` ou sans
 *   `taux`, condition « ligne » hors d'une association ou d'une vérification) ; l'assembleur la refuse
 *   avant.
 */
import { evaluePartielle, questionsLues, vraie } from './conditions.ts';
import type { Base, Code, Datee, Iso, Ligne, Question, Regle, Reponses, Resultat, Tarif, Valeur } from './types.ts';

/** La date de l'acte : toujours utile, jamais déduite de l'horloge (l'assistant la pré-remplit). */
export const Q_DATE_ACTE = 'dateActe';
/** Le secteur ('s1', 's2') : il choisit le tarif ; utile seulement là où il change une ligne. */
export const Q_SECTEUR = 'secteur';

const estDate = (v: unknown): v is Iso => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);

/**
 * En vigueur le jour `date` : statut « en-vigueur » (une valeur « prevue » ne s'applique jamais) et
 * `depuis` ≤ date < `jusquAu`. Des dates ISO se comparent comme des chaînes.
 */
function enVigueur(d: Datee, date: Iso): boolean {
  return d.statut === 'en-vigueur' && d.depuis <= date && (d.jusquAu === undefined || date < d.jusquAu);
}

/** Priorité décroissante, puis identifiant : un ordre total, qui ne doit rien à l'ordre de la base. */
function parPriorite(a: Regle, b: Regle): number {
  return (b.priorite ?? 0) - (a.priorite ?? 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
}

const sansDoublon = <T>(liste: T[]): T[] => [...new Set(liste)];
const copie = (v: Valeur): Valeur => (Array.isArray(v) ? [...v] : v);

function codeDe(r: Regle): string {
  if (r.code === undefined) throw new Error(`Cotations : la règle ${r.id} n'a pas de code`);
  return r.code;
}

/** La réponse si elle a la forme de sa question, sinon `undefined` (la question prendra son défaut). */
function reponseValide(q: Question, v: Valeur | undefined): Valeur | undefined {
  const valeurs = q.options?.map((o) => o.valeur);
  switch (q.type) {
    case 'oui-non':
      return typeof v === 'boolean' ? v : undefined;
    case 'date':
      return estDate(v) ? v : undefined;
    case 'choix':
      return typeof v === 'string' && (!valeurs || valeurs.includes(v)) ? v : undefined;
    case 'actes':
      // Un acte inconnu (adresse ancienne) tombe ; les autres restent, dans l'ordre des options.
      if (!Array.isArray(v)) return undefined;
      return valeurs ? valeurs.filter((x) => v.includes(x)) : sansDoublon(v);
  }
  return undefined;
}

/** Le tarif du code le jour de l'acte : celui du secteur répondu, sinon celui de « tous ». */
function tarifDe(c: Code, secteur: Valeur | undefined, date: Iso): Tarif | undefined {
  const enCours = c.tarifs.filter((t) => enVigueur(t, date));
  // Deux tarifs du même secteur le même jour : la base se contredit (l'assembleur le refuse) ; le
  // plus récent l'emporte, pour que le résultat reste déterminé.
  const du = (s: Tarif['secteur']) =>
    enCours.filter((t) => t.secteur === s).sort((a, b) => (a.depuis < b.depuis ? 1 : a.depuis > b.depuis ? -1 : 0))[0];
  return ((secteur === 's1' || secteur === 's2') && du(secteur)) || du('tous');
}

/**
 * Arrondi au centime, demi vers le haut, sans dérive des flottants : le tarif en centimes et le taux
 * en millionièmes sont des entiers, leur produit est exact (33,41 € × 0,5 = 16,705 € → 16,71 €).
 */
function centimes(euros: number, taux: number): number {
  const produit = Math.round(euros * 100) * Math.round(taux * 1_000_000);
  return Math.floor((produit + 500_000) / 1_000_000);
}

interface Analyse {
  dateActe: Iso | undefined;
  /** Les règles en vigueur le jour de l'acte. */
  regles: Regle[];
  effectives: Reponses;
  utiles: Set<string>;
}

/**
 * Questions utiles et réponses effectives. Les questions se lisent dans l'ordre de la base (l'ordre
 * d'affichage) ; pour chacune, celles du dessus sont connues (leur réponse effective), elle-même et
 * celles du dessous inconnues. Une question est utile si :
 * - c'est la date de l'acte (toujours) ; sinon, le résultat n'est pas déjà décidé (aucune règle
 *   hors-champ n'est certaine, et une règle de base peut encore être vraie, ou une règle hors-champ
 *   le devenir), et :
 * - une règle en vigueur le jour de l'acte la lit et n'est pas encore décidée (`evaluePartielle` rend
 *   `null`) : on dit cette règle « accessible ». Une règle déjà vraie ou déjà fausse par les réponses
 *   du dessus ne dépend plus de la question ;
 * - ou c'est le secteur, et un code qu'une règle de base ou d'ajout pas encore fausse mettrait sur la
 *   ligne n'a pas le même tarif en secteur 1 et en secteur 2.
 * Une question inutile vaut sa valeur par défaut, pour la suite comme pour le calcul : une réponse
 * restée dans l'adresse (« urgence : oui » après le passage au cabinet) est ignorée. Une réponse
 * n'agit jamais sur l'utilité d'une question au-dessus d'elle (rien ne bouge au-dessus d'un appui).
 * Ce critère ne cache jamais une question qui peut changer une règle : une règle décidée en logique
 * à trois valeurs l'est pour toutes les réponses possibles.
 */
function analyser(base: Base, reponses: Reponses): Analyse {
  const questionDate = base.questions.find((q) => q.id === Q_DATE_ACTE);
  const donnee = reponses[Q_DATE_ACTE];
  const dateActe = estDate(donnee) ? donnee : questionDate && estDate(questionDate.defaut) ? questionDate.defaut : undefined;
  const regles = dateActe === undefined ? [] : base.regles.filter((r) => enVigueur(r, dateActe));
  const lues = regles.map((r) => ({ regle: r, lues: questionsLues(r.si) }));

  const effectives: Reponses = {};
  if (dateActe !== undefined) effectives[Q_DATE_ACTE] = dateActe;
  else if (questionDate) effectives[Q_DATE_ACTE] = copie(questionDate.defaut);
  const connues = new Set<string>([Q_DATE_ACTE]);
  const connue = (id: string) => connues.has(id);
  const etat = (r: Regle) => evaluePartielle(r.si, effectives, connue);
  const utiles = new Set<string>();

  const estUtile = (q: Question): boolean => {
    const horsChamp = regles.filter((r) => r.type === 'hors-champ').map(etat);
    if (horsChamp.includes(true)) return false;
    const aucuneBase = regles.filter((r) => r.type === 'base').every((r) => etat(r) === false);
    if (aucuneBase && horsChamp.every((v) => v === false)) return false;
    if (lues.some((l) => l.lues.includes(q.id) && etat(l.regle) === null)) return true;
    if (q.id !== Q_SECTEUR || dateActe === undefined) return false;
    return regles.some((r) => {
      if ((r.type !== 'base' && r.type !== 'ajout') || r.code === undefined || etat(r) === false) return false;
      const code = base.codes.find((c) => c.code === r.code);
      return code !== undefined && tarifDe(code, 's1', dateActe)?.montant !== tarifDe(code, 's2', dateActe)?.montant;
    });
  };

  for (const q of base.questions) {
    if (q.id === Q_DATE_ACTE) {
      utiles.add(q.id);
      continue;
    }
    const utile = estUtile(q);
    const valeur = utile ? reponseValide(q, reponses[q.id]) : undefined;
    effectives[q.id] = valeur !== undefined ? valeur : copie(q.defaut);
    if (utile) utiles.add(q.id);
    connues.add(q.id);
  }
  return { dateActe, regles, effectives, utiles };
}

/** Les questions à afficher, dans l'ordre de la base (définition : `analyser`). */
export function questionsUtiles(base: Base, reponses: Reponses): Question[] {
  const { utiles } = analyser(base, reponses);
  return base.questions.filter((q) => utiles.has(q.id));
}

/**
 * Les réponses que le moteur lit : celles des questions utiles quand elles ont la bonne forme, la
 * valeur par défaut pour toutes les autres ; une clé qui n'est pas une question tombe (sauf la date
 * de l'acte, même sans question dans la base).
 */
export function reponsesEffectives(base: Base, reponses: Reponses): Reponses {
  return analyser(base, reponses).effectives;
}

const resultatVide = (dateValeurs: Iso): Resultat => ({
  statut: 'non-couvert',
  lignes: [],
  total: 0,
  nePasAjouter: [],
  aVerifier: [],
  alternatives: [],
  manque: [],
  dateValeurs,
});

const enQuestion = (r: Regle) => ({ question: r.raison, sources: [...r.sources] });

/** « A1 ou A2 », « A1, A2 ou A3 ». */
const ou = (liste: string[]) => (liste.length < 2 ? liste.join('') : `${liste.slice(0, -1).join(', ')} ou ${liste[liste.length - 1]}`);
const NOMBRES = ['', '', 'Deux', 'Trois', 'Quatre', 'Cinq'];

/**
 * Exclusions : un code sort si, et seulement si, une exclusion vraie le retire au profit d'un code
 * qui reste. Un code retiré ne retire donc plus rien (chaîne T1 → M1 → M2 → T2 : M1 sort, M2 reste,
 * T2 sort). On décide d'abord les codes que rien ne vise, puis, de proche en proche, ceux dont tous
 * les « gardiens » sont décidés, jusqu'à stabilité. Sans cycle (l'assembleur refuse une exclusion
 * contradictoire), la réponse est unique, donc indépendante de l'ordre des règles ; un cycle lève une
 * erreur plutôt que de choisir. Rend, pour chaque code, la règle qui le retire (la première par
 * priorité) ou `null` s'il reste.
 */
function exclure(presents: string[], exclusions: Regle[]): Map<string, Regle | null> {
  const decision = new Map<string, Regle | null>();
  while (decision.size < presents.length) {
    let avance = false;
    for (const code of presents) {
      if (decision.has(code)) continue;
      const contre = exclusions.filter((r) => r.retire === code);
      if (contre.some((r) => !decision.has(r.garde as string))) continue;
      decision.set(code, contre.find((r) => decision.get(r.garde as string) === null) ?? null);
      avance = true;
    }
    if (!avance) {
      const enCycle = presents.filter((c) => !decision.has(c));
      throw new Error(`Cotations : exclusions en cycle entre ${enCycle.join(', ')}`);
    }
  }
  return decision;
}

/** Les règles qui se lisent sur la ligne, exclusions faites (elles seules peuvent tester une ligne). */
const seLitSurLaLigne = (r: Regle) => r.type === 'association' || r.type === 'verification';

/**
 * Le résultat d'une base (étapes 4 à 8). `vraies` : les règles vraies sur les réponses ; `surLaLigne` :
 * les associations et vérifications en vigueur, lues ici une fois la ligne connue. Les deux listes
 * sont triées par `parPriorite`.
 */
function calculer(
  base: Base,
  dateActe: Iso,
  effectives: Reponses,
  regleBase: Regle,
  vraies: Regle[],
  surLaLigne: Regle[],
): Resultat {
  // 4. Ajouts : un code n'apparaît qu'une fois, avec la raison de la première règle qui le pose.
  const origine = new Map<string, Regle>([[codeDe(regleBase), regleBase]]);
  for (const r of vraies) if (r.type === 'ajout' && !origine.has(codeDe(r))) origine.set(codeDe(r), r);

  // 5. « Ne pas ajouter » : le code va dans la liste, qu'une règle l'ait ajouté ou non ; s'il était
  // sur la ligne, il en sort avant les exclusions, et ne retire donc plus rien.
  const interdits = new Map<string, Regle>();
  for (const r of vraies) if (r.type === 'ne-pas-ajouter' && !interdits.has(codeDe(r))) interdits.set(codeDe(r), r);
  // Puis les exclusions, entre les codes qui restent.
  const presents = [...origine.keys()].filter((code) => !interdits.has(code));
  const exclusions = vraies.filter(
    (r) =>
      r.type === 'exclusion' && r.garde !== undefined && r.retire !== undefined && presents.includes(r.garde) && presents.includes(r.retire),
  );
  const decision = exclure(presents, exclusions);
  const retires = [
    ...[...interdits].map(([code, regle]) => ({ code, regle })),
    ...presents
      .map((code) => ({ code, regle: decision.get(code) }))
      .filter((x): x is { code: string; regle: Regle } => !!x.regle),
  ].sort((a, b) => parPriorite(a.regle, b.regle));
  const gardes = presents.filter((code) => decision.get(code) === null);

  // 6. Associations et vérifications se lisent sur la ligne : une association dont l'autre acte est
  // sorti ne s'applique plus. Le code concerné prend le taux de la première règle vraie qui le vise.
  const lues = surLaLigne.filter((r) => vraie(r.si, effectives, gardes));
  const association = new Map<string, Regle>();
  for (const r of lues) {
    if (r.type !== 'association' || !gardes.includes(codeDe(r)) || association.has(codeDe(r))) continue;
    if (r.taux === undefined) throw new Error(`Cotations : la règle ${r.id} n'a pas de taux`);
    association.set(codeDe(r), r);
  }

  // 7. Tarifs : la base d'abord, puis l'ordre des codes dans la base.
  const rang = (code: string) => {
    const i = base.codes.findIndex((c) => c.code === code);
    return code === regleBase.code ? -1 : i === -1 ? base.codes.length : i;
  };
  const ordre = [...gardes].sort((a, b) => rang(a) - rang(b) || (a < b ? -1 : a > b ? 1 : 0));
  const lignes: Ligne[] = [];
  const manque: string[] = [];
  let total = 0;
  for (const code of ordre) {
    const c = base.codes.find((x) => x.code === code);
    const tarif = c && tarifDe(c, effectives[Q_SECTEUR], dateActe);
    if (!c || !tarif) {
      manque.push(`tarif:${code}`);
      continue;
    }
    const regle = origine.get(code) as Regle;
    const assoc = association.get(code);
    const taux = assoc?.taux ?? 1;
    const montant = centimes(tarif.montant, taux);
    total += montant;
    lignes.push({
      code,
      libelle: c.libelle,
      taux,
      montant: montant / 100,
      raison: regle.raison,
      sources: sansDoublon([...regle.sources, ...(assoc?.sources ?? []), ...tarif.sources]),
      saisie: assoc?.codeAssociation === undefined ? c.saisie : { ...c.saisie, association: assoc.codeAssociation },
    });
  }
  if (manque.length > 0) return { ...resultatVide(dateActe), manque };

  // 8. Vérifications et « Ne pas ajouter », par priorité décroissante.
  return {
    statut: 'ok',
    lignes,
    total: total / 100,
    nePasAjouter: retires.map(({ code, regle }) => ({ code, raison: regle.raison, sources: [...regle.sources] })),
    aVerifier: lues.filter((r) => r.type === 'verification').map(enQuestion),
    alternatives: [],
    manque: [],
    dateValeurs: dateActe,
  };
}

/**
 * La cotation (algorithme : plan, tâche 2).
 * 1. Réponses effectives ; règles et tarifs en vigueur le jour de l'acte.
 * 2. Une règle hors-champ vraie : `hors-champ`, sa raison dans « À vérifier », aucune ligne.
 * 3. Aucune base vraie : `non-couvert`, `manque` = les questions utiles lues par les bases (fausses) ;
 *    plusieurs codes de base : un résultat par base dans `alternatives`, le résultat principal sans
 *    ligne ni total, et une question qui demande laquelle (jamais la mieux payée seule).
 * 4 à 8 (ajouts, « ne pas ajouter » puis exclusions, associations et vérifications lues sur la
 * ligne, tarifs) : voir `calculer`.
 */
export function coter(base: Base, reponses: Reponses): Resultat {
  const { dateActe, regles, effectives, utiles } = analyser(base, reponses);
  if (dateActe === undefined) return { ...resultatVide(''), manque: [Q_DATE_ACTE] };
  const vraies = regles.filter((r) => !seLitSurLaLigne(r) && vraie(r.si, effectives)).sort(parPriorite);
  const surLaLigne = regles.filter(seLitSurLaLigne).sort(parPriorite);

  const horsChamp = vraies.filter((r) => r.type === 'hors-champ');
  if (horsChamp.length > 0) return { ...resultatVide(dateActe), statut: 'hors-champ', aVerifier: horsChamp.map(enQuestion) };

  // Une base par code : deux règles de base vraies pour le même code ne font pas deux cotations.
  const bases: Regle[] = [];
  for (const r of vraies) if (r.type === 'base' && !bases.some((b) => b.code === codeDe(r))) bases.push(r);

  if (bases.length === 0) {
    const lues = new Set(regles.filter((r) => r.type === 'base').flatMap((r) => questionsLues(r.si)));
    const manque = base.questions.map((q) => q.id).filter((id) => lues.has(id) && utiles.has(id));
    return { ...resultatVide(dateActe), manque };
  }
  if (bases.length === 1) return calculer(base, dateActe, effectives, bases[0], vraies, surLaLigne);

  const rang = (r: Regle) => base.codes.findIndex((c) => c.code === r.code);
  const ordre = [...bases].sort((a, b) => rang(a) - rang(b) || parPriorite(a, b));
  const nombre = NOMBRES[ordre.length] ?? String(ordre.length);
  return {
    ...resultatVide(dateActe),
    aVerifier: [
      {
        question: `${nombre} cotations possibles : ${ou(ordre.map(codeDe))}. Laquelle décrit l'acte ?`,
        sources: sansDoublon(ordre.flatMap((r) => r.sources)),
      },
    ],
    alternatives: ordre.map((r) => calculer(base, dateActe, effectives, r, vraies, surLaLigne)),
  };
}
