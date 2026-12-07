/**
 * Cotations (MIGRATION.md § 9.io) : les conditions des règles. Sans dépendance : l'assembleur
 * (`outils/cotations/assembler.mjs`) importe aussi `vraie`, `questionsLues`, `lignesLues` et `egales`
 * (node efface les types).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6 l'assistant) ; plan :
 * docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2).
 */
import type { Condition, Reponses, Valeur } from './types.ts';

/** Même valeur ; deux listes sont égales si elles ont les mêmes éléments, dans n'importe quel ordre. */
export function egales(a: Valeur | undefined, b: Valeur): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    const sa = new Set(a);
    const sb = new Set(b);
    return sa.size === sb.size && [...sa].every((x) => sb.has(x));
  }
  return a === b;
}

/**
 * La condition en logique à trois valeurs : `true`, `false`, ou `null` (pas encore décidée) quand
 * elle lit une question que `connue` dit inconnue, ou une ligne alors que `lignes` n'est pas donné,
 * et que le reste ne suffit pas à trancher (« tous » est fausse dès qu'une partie est fausse, « un »
 * vraie dès qu'une partie est vraie). Une réponse `true` ou `false` vaut pour toutes les réponses
 * possibles aux questions inconnues, et pour toutes les lignes possibles.
 */
export function evaluePartielle(
  c: Condition,
  r: Reponses,
  connue: (q: string) => boolean,
  lignes?: readonly string[],
): boolean | null {
  if ('toujours' in c) return true;
  if ('tous' in c) {
    let indecise = false;
    for (const partie of c.tous) {
      const v = evaluePartielle(partie, r, connue, lignes);
      if (v === false) return false;
      if (v === null) indecise = true;
    }
    return indecise ? null : true;
  }
  if ('un' in c) {
    let indecise = false;
    for (const partie of c.un) {
      const v = evaluePartielle(partie, r, connue, lignes);
      if (v === true) return true;
      if (v === null) indecise = true;
    }
    return indecise ? null : false;
  }
  if ('non' in c) {
    const v = evaluePartielle(c.non, r, connue, lignes);
    return v === null ? null : !v;
  }
  if ('ligne' in c) return lignes === undefined ? null : lignes.includes(c.ligne);
  if (!connue(c.q)) return null;
  const reponse = r[c.q];
  if ('egal' in c) return egales(reponse, c.egal);
  if ('dans' in c) return typeof reponse === 'string' && c.dans.includes(reponse);
  if ('contient' in c) return Array.isArray(reponse) && reponse.includes(c.contient);
  if ('plusDe' in c) return typeof reponse === 'number' && reponse > c.plusDe;
  throw new Error(`Cotations : condition inconnue ${JSON.stringify(c)}`);
}

/**
 * La condition, toutes réponses connues ; une question sans réponse ne vérifie aucune forme.
 * `lignes` : les codes de la ligne, exclusions faites, pour une règle d'association ou de
 * vérification. Une condition qui lit une ligne sans `lignes` lève une erreur : la règle qui la
 * porte se lit avant que la ligne existe.
 */
export function vraie(c: Condition, r: Reponses, lignes?: readonly string[]): boolean {
  if (lignes === undefined && lignesLues(c).length > 0) {
    throw new Error(`Cotations : la condition « ligne » ne se lit qu'après les exclusions (association, vérification) : ${JSON.stringify(c)}`);
  }
  return evaluePartielle(c, r, () => true, lignes) === true;
}

/** Parcourt la condition et rend, sans doublon et dans l'ordre, ce que `cle` en tire. */
function lire(c: Condition, cle: (x: Condition) => string | undefined): string[] {
  const lus: string[] = [];
  const visiter = (x: Condition): void => {
    if ('tous' in x) x.tous.forEach(visiter);
    else if ('un' in x) x.un.forEach(visiter);
    else if ('non' in x) visiter(x.non);
    else {
      const v = cle(x);
      if (v !== undefined && !lus.includes(v)) lus.push(v);
    }
  };
  visiter(c);
  return lus;
}

/** Les questions que la condition lit, sans doublon, dans l'ordre où elles apparaissent. */
export function questionsLues(c: Condition): string[] {
  return lire(c, (x) => ('q' in x ? x.q : undefined));
}

/** Les codes de ligne que la condition lit (condition `ligne`), sans doublon, dans l'ordre. */
export function lignesLues(c: Condition): string[] {
  return lire(c, (x) => ('ligne' in x ? x.ligne : undefined));
}
