/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur », 14 décembre 2026) : un calcul, de la demande que
 * l'îlot envoie à ce qu'il affiche. Partagé par la fonction de Vercel (`/api/cotations/coter`,
 * src/lib/cotations/serveur.ts) et par la construction (le rendu du build de l'îlot, sur le moyeu et les pages d'actes) :
 * le premier affichage et chaque réponse du serveur sortent du même code, sur la même base.
 *
 * - `lireLaDemande` : ce que l'îlot envoie (`{ reponses, situation? }`), relu comme `etat.ts` relit une adresse. Une
 *   réponse qui n'est pas une réponse valide d'une question de la base (question inconnue, option renommée, acte
 *   retiré, date qui n'existe pas, nombre hors bornes) est ignorée : la question garde son défaut, qui n'ajoute jamais
 *   d'argent. Seule une demande qui n'a pas cette forme est refusée.
 * - `calculer` : les questions à afficher (`utiles`, dans l'ordre de la base), le résultat prêt à afficher
 *   (`presenter`), et, après un appui sur une situation, la question où amener le médecin (`questionDeLaSituation`).
 *   Rien d'autre : ni règle, ni condition, ni identifiant de règle ; les relevés seulement par leur identifiant (sous
 *   chaque ligne, « Source »), chargés à la demande.
 *
 * Le moteur reste ce qu'il était : pur, sans horloge (il cote à `dateActe`), sans réseau. TypeScript pur.
 */
import { coter, questionsUtiles, reponseValide, Q_DATE_ACTE } from './moteur.ts';
import { presenter, type Affichage } from './presentation.ts';
import { questionDeLaSituation } from './situations.ts';
import type { Base, Condition, Reponses, Resultat } from './types.ts';

type BaseMoteur = Omit<Base, 'releves'>;

/** La situation qu'un appui vient de choisir (situation, acte cherché, cas fréquent) : où amener le médecin ensuite. */
export interface SituationDemandee {
  /** La question de la situation (l'adresse, l'âge), si elle en a une. */
  question?: string;
  /** Les codes qu'elle peut faire paraître. */
  codes: string[];
  /** Les actes qu'elle coche. */
  actes?: string[];
}

export interface DemandeDeCalcul { reponses: Reponses; situation?: SituationDemandee }

/** Ce que le serveur rend, et ce que le build met dans les propriétés de l'îlot pour le premier affichage. */
export interface Calcul {
  /** Les questions à afficher, par identifiant, dans l'ordre de la base. */
  utiles: string[];
  affichage: Affichage;
  /** Après une situation : la question où amener le médecin (`null` : le résultat). Absent sans situation. */
  questionVisee?: string | null;
  /**
   * Un point de « À vérifier » tient à une question affichée et encore sans réponse (« à préciser » : la tranche d'âge du
   * rendez-vous prévention, qui décide de G ou du RDV) : le pli « À vérifier » s'ouvre de lui-même (Resultat.tsx ;
   * décision du 14 décembre 2026, MIGRATION.md § 9.iy, « l'aide-mémoire »). Absent : le pli reste fermé.
   */
  aVerifierOuvert?: true;
}

/** Le corps d'une demande ne dépasse pas 8 Kio (une demande réelle en fait moins de 1). */
export const CORPS_MAX = 8 * 1024;

const CODE = /^[A-Za-z0-9]{1,16}$/;
const CODES_MAX = 24;

const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Les réponses valides d'une demande, comme `etat.ts` relit une adresse : le reste tombe. */
export function reponsesValides(base: Pick<BaseMoteur, 'questions'>, brutes: Record<string, unknown>): Reponses {
  const reponses: Reponses = {};
  for (const q of base.questions) {
    if (!Object.hasOwn(brutes, q.id)) continue;
    const v = reponseValide(q, brutes[q.id] as never);
    if (v !== undefined) reponses[q.id] = v;
  }
  // La date de l'acte, même sans question dans la base (le moteur la lit lui-même).
  if (!(Q_DATE_ACTE in reponses) && typeof brutes[Q_DATE_ACTE] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(brutes[Q_DATE_ACTE] as string)) {
    reponses[Q_DATE_ACTE] = brutes[Q_DATE_ACTE] as string;
  }
  return reponses;
}

/**
 * La demande relue, ou la raison de son refus : un objet `{ reponses: {…}, situation?: {…} }`, et rien d'autre. Une
 * situation mal formée est refusée (elle ne vient que de l'îlot).
 */
export function lireLaDemande(base: Pick<BaseMoteur, 'questions'>, corps: unknown): { demande: DemandeDeCalcul } | { erreur: string } {
  if (!estObjet(corps)) return { erreur: 'la demande doit être un objet' };
  if (Object.keys(corps).some((k) => k !== 'reponses' && k !== 'situation')) return { erreur: 'la demande ne porte que « reponses » et « situation »' };
  if (!estObjet(corps.reponses)) return { erreur: '« reponses » doit être un objet' };
  const demande: DemandeDeCalcul = { reponses: reponsesValides(base, corps.reponses) };
  if (corps.situation !== undefined) {
    const s = corps.situation;
    if (!estObjet(s)) return { erreur: '« situation » doit être un objet' };
    const ids = new Set(base.questions.map((q) => q.id));
    if (!Array.isArray(s.codes) || s.codes.length > CODES_MAX || !s.codes.every((c) => typeof c === 'string' && CODE.test(c))) return { erreur: 'codes de la situation illisibles' };
    if (s.question !== undefined && (typeof s.question !== 'string' || !ids.has(s.question))) return { erreur: 'question de la situation inconnue' };
    const qActes = base.questions.find((q) => q.type === 'actes');
    const actes = s.actes === undefined ? undefined : qActes ? reponseValide(qActes, s.actes as never) : [];
    if (s.actes !== undefined && !Array.isArray(actes)) return { erreur: 'actes de la situation illisibles' };
    demande.situation = { codes: [...s.codes] as string[], ...(s.question === undefined ? {} : { question: s.question }), ...(actes === undefined ? {} : { actes: actes as string[] }) };
  }
  return { demande };
}

/** Les questions qu'une condition lit, niées ou non. */
function questionsLues(c: Condition, vues: Set<string> = new Set()): Set<string> {
  if ('q' in c) vues.add(c.q);
  if ('tous' in c) c.tous.forEach((x) => questionsLues(x, vues));
  if ('un' in c) c.un.forEach((x) => questionsLues(x, vues));
  if ('non' in c) questionsLues(c.non, vues);
  return vues;
}

/** Les textes de « À vérifier » d'un résultat et de ses cotations possibles. */
const textesAVerifier = (r: Resultat): string[] => [...r.aVerifier.map((x) => x.question), ...r.alternatives.flatMap(textesAVerifier)];

/**
 * Un point de « À vérifier » vient-il d'une règle de vérification qui lit une question affichée (`utiles`), « à préciser »
 * par défaut et sans réponse du médecin ? C'est une question qui change le code : le pli ne la cache pas.
 */
export function aVerifierQuiDecide(base: Pick<BaseMoteur, 'questions' | 'regles'>, reponses: Reponses, resultat: Resultat, utiles: readonly string[]): boolean {
  const parId = new Map(base.questions.map((q) => [q.id, q]));
  const ouvertes = new Set(utiles.filter((id) => parId.get(id)?.defaut === 'a-preciser' && reponses[id] === undefined));
  if (ouvertes.size === 0) return false;
  const textes = new Set(textesAVerifier(resultat));
  if (textes.size === 0) return false;
  return base.regles.some((r) => r.type === 'verification' && textes.has(r.raison) && [...questionsLues(r.si)].some((q) => ouvertes.has(q)));
}

/** Le calcul : voir l'en-tête. `base` : la base du moteur (questions, codes, règles, `verifieLe`), sans les relevés. */
export function calculer(base: BaseMoteur, { reponses, situation }: DemandeDeCalcul): Calcul {
  const complete = base as Base; // le moteur ne lit jamais `releves`
  const utiles = questionsUtiles(complete, reponses).map((q) => q.id);
  const resultat = coter(complete, reponses);
  const affichage = presenter(base, resultat);
  const ouvert = (affichage.etat === 'cotation' || affichage.etat === 'alternatives') && aVerifierQuiDecide(base, reponses, resultat, utiles) ? { aVerifierOuvert: true as const } : {};
  if (!situation) return { utiles, affichage, ...ouvert };
  const s = { codes: situation.codes, ...(situation.question ? { question: situation.question } : {}), reponses: { actes: situation.actes ?? [] } };
  return { utiles, affichage, ...ouvert, questionVisee: questionDeLaSituation(base, reponses, s) };
}
