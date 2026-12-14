/**
 * Cotations (plan 2, tâche 5 ; plan 3, tâche 4) : une seule façon de chercher dans l'outil. La normalisation (sans
 * accents, sans casse, l'apostrophe vaut une espace) et la règle (chaque mot cherché commence un mot de l'entrée, dans
 * n'importe quel ordre) servent à « Un autre acte » (`chercherActes`, la case à cocher) et à la recherche rapide du
 * moyeu (`rechercheRapide`). Une entrée lit son libellé, les mots du médecin (`SYNONYMES`, jamais affichés) et ses
 * codes. TypeScript pur, sans DOM : l'îlot n'embarque aucune donnée de plus que la base qu'il a déjà.
 */
import { SYNONYMES } from '../../data/cotations/synonymes.ts';
import type { Situation } from '../../data/cotations/situations.ts';
import type { Base, Condition } from './types.ts';

type BaseIlot = Omit<Base, 'releves'>;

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
export function codesDesActes(base: Pick<BaseIlot, 'regles' | 'codes'>): Record<string, string[]> {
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
function entreesDesActes(base: Pick<BaseIlot, 'questions' | 'regles' | 'codes'>): Entree[] {
  let entrees = index.get(base.questions);
  if (!entrees) {
    const codes = codesDesActes(base);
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
export function chercherActes(base: Pick<BaseIlot, 'questions' | 'regles' | 'codes'>, texte: string): string[] {
  const cherches = mots(texte);
  return entreesDesActes(base).filter((e) => chercher(cherches, e.mots)).map((e) => e.id);
}

export interface Trouve {
  sorte: 'situation' | 'acte' | 'ligne';
  /** L'identifiant de la situation, la valeur de l'acte, ou le code de la ligne. */
  id: string;
  libelle: string;
  /** Pour une ligne : l'ancre de sa ligne dans le tableau du moyeu (`code-g`). */
  ancre?: string;
}

/** Combien de résultats de chaque sorte (douze au plus en tout). */
export const PLAFONDS = { situation: 4, acte: 4, ligne: 4 } as const;

/**
 * La recherche rapide du moyeu : les situations (leur libellé, leurs codes, et les mots de leurs actes), puis les
 * actes, puis les lignes du tableau (le code et son libellé ; le code tapé en entier d'abord). Une base vide (garde
 * fermée) ne trouve rien ; une situation dont un code manque à la base non plus.
 */
export function rechercheRapide(base: BaseIlot, situations: Situation[], texte: string): Trouve[] {
  const cherches = mots(texte);
  if (cherches.length === 0) return [];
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
  const tape = normaliser(texte).replace(/[^a-z0-9]/g, '');
  const deLigne = base.codes
    .filter((c) => chercher(cherches, mots(`${c.code} ${c.libelle}`)))
    .sort((a, b) => Number(normaliser(b.code) === tape) - Number(normaliser(a.code) === tape))
    .slice(0, PLAFONDS.ligne)
    .map((c): Trouve => ({ sorte: 'ligne', id: c.code, libelle: c.libelle, ancre: `code-${c.code.toLowerCase()}` }));
  return [...deSituation, ...deActe, ...deLigne];
}
