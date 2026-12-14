/**
 * Cotations (plan 2, tâche 5 ; plan 3, tâche 4) : une seule façon de chercher dans l'outil. La normalisation (sans
 * accents, sans casse, l'apostrophe vaut une espace) et la règle (chaque mot cherché commence un mot de l'entrée, dans
 * n'importe quel ordre) servent à « Un autre acte » (`chercherActes`, la case à cocher) et à la recherche rapide du
 * moyeu (`rechercheRapide`). Une entrée lit son libellé, les mots du médecin (`SYNONYMES`, jamais affichés) et ses
 * codes. TypeScript pur, sans DOM : l'îlot n'embarque aucune donnée de plus que ce qu'il a déjà (src/lib/cotations/ilot.ts : questions,
 * codes et libellés, codes de chaque acte ; aucune règle).
 */
import { MOTS_DES_QUESTIONS, SYNONYMES } from '../../data/cotations/synonymes.ts';
import type { Situation } from '../../data/cotations/situations.ts';
import type { Base, Code, Condition, Question, Regle } from './types.ts';

type BaseIlot = Omit<Base, 'releves'>;

/**
 * Ce que la recherche lit : les questions, les codes et leurs libellés, et pour chaque acte ses codes. Côté
 * construction (et dans les essais), la base entière, dont les règles donnent les codes de chaque acte ; dans l'îlot
 * (src/lib/cotations/ilot.ts), ces codes déjà calculés (`codesDesActes`), sans aucune règle (§ 9.iy, « le calcul passe
 * au serveur »).
 */
export type BaseDeRecherche = { questions: Question[]; codes: Pick<Code, 'code' | 'libelle'>[] } &
  ({ regles: Regle[]; codes: Pick<Code, 'code' | 'libelle' | 'nature'>[] } | { codesDesActes: Record<string, string[]> });

const codesParActe = (base: BaseDeRecherche): Record<string, string[]> =>
  'codesDesActes' in base ? base.codesDesActes : codesDesActes(base as Pick<BaseIlot, 'regles' | 'codes'>);

/** Minuscules, sans accents ni apostrophe typographique ; « œ » et « æ » s'écrivent en deux lettres (« coeur »). */
export const normaliser = (t: string) =>
  t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae');
/** Les mots d'un texte normalisé. */
export const mots = (t: string) => normaliser(t).split(/[^a-z0-9]+/).filter((m) => m !== '');
/** Chaque mot cherché commence un des mots de l'entrée (rien n'est trouvé sans mot cherché). */
export const chercher = (cherches: string[], motsDeLEntree: string[]) =>
  cherches.length > 0 && cherches.every((c) => motsDeLEntree.some((m) => m.startsWith(c)));

/** Les actes qu'une condition demande d'avoir cochés (pas ceux qu'elle exclut). */
function actesCoches(c: Condition, nie = false, vus: string[] = []): string[] {
  if ('contient' in c && c.q === 'actes' && !nie) vus.push(c.contient);
  else if ('tous' in c) c.tous.forEach((x) => actesCoches(x, nie, vus));
  else if ('un' in c) c.un.forEach((x) => actesCoches(x, nie, vus));
  else if ('non' in c) actesCoches(c.non, !nie, vus);
  return vus;
}

/**
 * Les codes que chaque acte peut mettre sur la ligne, tirés des règles de base et d'ajout ; sans les
 * majorations ni les indemnités (MD, IK, M ne désignent pas un acte), dans l'ordre alphabétique.
 */
export function codesDesActes(base: { regles: Regle[]; codes: Pick<Code, 'code' | 'nature'>[] }): Record<string, string[]> {
  const nature = new Map(base.codes.map((c) => [c.code, c.nature]));
  const parActe: Record<string, Set<string>> = {};
  for (const r of base.regles) {
    if ((r.type !== 'base' && r.type !== 'ajout') || r.code === undefined) continue;
    const n = nature.get(r.code);
    if (n === 'majoration' || n === 'indemnite') continue;
    for (const a of actesCoches(r.si)) (parActe[a] ??= new Set()).add(r.code);
  }
  return Object.fromEntries(Object.entries(parActe).map(([a, s]) => [a, [...s].sort()]));
}

interface Entree { id: string; libelle: string; mots: string[] }
const index = new WeakMap<object, Entree[]>();

/** Les actes de la base, chacun avec son libellé, ses synonymes et ses codes (gardés par base). */
function entreesDesActes(base: BaseDeRecherche): Entree[] {
  let entrees = index.get(base.questions);
  if (!entrees) {
    const codes = codesParActe(base);
    const options = base.questions.find((q) => q.type === 'actes')?.options ?? [];
    entrees = options.map((o) => ({ id: o.valeur, libelle: o.libelle, mots: mots([o.libelle, ...(SYNONYMES[o.valeur] ?? []), ...(codes[o.valeur] ?? [])].join(' ')) }));
    index.set(base.questions, entrees);
  }
  return entrees;
}

/**
 * Les actes de la base que trouve une recherche : chaque mot cherché commence un mot du libellé, d'un
 * synonyme (`SYNONYMES`) ou d'un code de l'acte. Dans l'ordre de la base ; rien pour une recherche vide.
 */
export function chercherActes(base: BaseDeRecherche, texte: string): string[] {
  const cherches = mots(texte);
  return entreesDesActes(base).filter((e) => chercher(cherches, e.mots)).map((e) => e.id);
}

export interface Trouve {
  sorte: 'situation' | 'acte' | 'question' | 'ligne';
  /** L'identifiant de la situation, la valeur de l'acte, la question où mener, ou le code de la ligne. */
  id: string;
  libelle: string;
  /** Pour une ligne : l'ancre de sa ligne dans le tableau du moyeu (`code-g`). */
  ancre?: string;
}

/** Combien de résultats de chaque sorte (quatorze au plus en tout). */
export const PLAFONDS = { situation: 4, acte: 4, question: 2, ligne: 4 } as const;

/**
 * Les questions du contexte que trouvent les mots (ou un code de contexte : VG, MN, SNP…), dans l'ordre de la page ;
 * chacune mène à elle-même si elle se pose (`utiles`), sinon à sa question de repli, sinon à rien. Sans `utiles`
 * (une page sans l'îlot), toutes.
 */
export function questionsTrouvees(base: Pick<BaseIlot, 'questions'>, cherches: string[], utiles?: readonly string[]): { id: string; vers: string; nom: string }[] {
  const ids = new Set(base.questions.map((q) => q.id));
  const posee = (id: string) => ids.has(id) && (utiles === undefined || utiles.includes(id));
  const trouvees: { id: string; vers: string; nom: string }[] = [];
  for (const q of base.questions) {
    const m = MOTS_DES_QUESTIONS[q.id];
    if (!m || !chercher(cherches, mots([...m.mots, ...(m.codes ?? [])].join(' ')))) continue;
    const vers = posee(q.id) ? q.id : m.repli && posee(m.repli) ? m.repli : null;
    if (vers && !trouvees.some((t) => t.vers === vers)) trouvees.push({ id: q.id, vers, nom: m.nom });
  }
  return trouvees;
}

/**
 * Les mots qui disent une question du contexte qui ne se pose pas avec ces réponses (la complémentaire santé solidaire,
 * hors d'une sortie d'hospitalisation) : la recherche le dit au lieu de « rien dans l'outil ».
 */
export function questionsEnAttente(base: Pick<BaseIlot, 'questions'>, texte: string, utiles: readonly string[]): string[] {
  const cherches = mots(texte);
  if (cherches.length === 0) return [];
  const trouvees = new Set(questionsTrouvees(base, cherches, utiles).map((t) => t.id));
  return base.questions
    .filter((q) => MOTS_DES_QUESTIONS[q.id] && !trouvees.has(q.id) && chercher(cherches, mots([...MOTS_DES_QUESTIONS[q.id].mots, ...(MOTS_DES_QUESTIONS[q.id].codes ?? [])].join(' '))))
    .map((q) => MOTS_DES_QUESTIONS[q.id].nom);
}

/**
 * La recherche rapide du moyeu : les situations (leur libellé, leurs codes, et les mots de leurs actes), puis les
 * actes, puis les questions du contexte (audit d'usage, R4 : « garde », « nuit », « VG » mènent à la question, jamais à
 * une réponse), puis, en dernier, les lignes du tableau (le code et son libellé ; le code tapé en entier d'abord) : une
 * ligne mène au tableau, plus bas dans la page, seulement si le médecin la choisit. Une base vide (garde fermée) ne
 * trouve rien ; une situation dont un code manque à la base non plus. `utiles` : les questions affichées.
 */
export function rechercheRapide(base: BaseDeRecherche, situations: Situation[], texte: string, utiles?: readonly string[]): Trouve[] {
  const cherches = mots(texte);
  if (cherches.length === 0 || base.codes.length === 0) return [];
  const actes = entreesDesActes(base);
  const motsDeLActe = new Map(actes.map((e) => [e.id, e.mots]));
  const codesDeLaBase = new Set(base.codes.map((c) => c.code));
  const deSituation = situations
    .filter((s) => s.codes.length > 0 && s.codes.every((c) => codesDeLaBase.has(c)))
    .filter((s) => {
      const actesDeS = Array.isArray(s.reponses.actes) ? s.reponses.actes : [];
      return chercher(cherches, [...mots([s.libelle, ...s.codes].join(' ')), ...actesDeS.flatMap((a) => motsDeLActe.get(a) ?? [])]);
    })
    .slice(0, PLAFONDS.situation)
    .map((s): Trouve => ({ sorte: 'situation', id: s.id, libelle: s.libelle }));
  const deActe = actes
    .filter((e) => chercher(cherches, e.mots))
    .slice(0, PLAFONDS.acte)
    .map((e): Trouve => ({ sorte: 'acte', id: e.id, libelle: e.libelle }));
  const deQuestion = questionsTrouvees(base, cherches, utiles)
    .slice(0, PLAFONDS.question)
    .map((t): Trouve => {
      const vers = base.questions.find((q) => q.id === t.vers);
      return { sorte: 'question', id: t.vers, libelle: t.vers === t.id || !vers ? t.nom : `${t.nom} : réponds d’abord à « ${vers.libelle} »` };
    });
  const tape = normaliser(texte).replace(/[^a-z0-9]/g, '');
  const deLigne = base.codes
    .filter((c) => chercher(cherches, mots(`${c.code} ${c.libelle}`)))
    .sort((a, b) => Number(normaliser(b.code) === tape) - Number(normaliser(a.code) === tape))
    .slice(0, PLAFONDS.ligne)
    .map((c): Trouve => ({ sorte: 'ligne', id: c.code, libelle: c.libelle, ancre: `code-${c.code.toLowerCase()}` }));
  return [...deSituation, ...deActe, ...deQuestion, ...deLigne];
}
