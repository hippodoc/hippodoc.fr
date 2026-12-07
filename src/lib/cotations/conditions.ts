/**
 * Cotations (MIGRATION.md § 9.io) : les conditions des règles. Sans dépendance : l'assembleur
 * (`outils/cotations/assembler.mjs`) importe aussi `vraie` et `questionsLues` (node efface les types).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6 l'assistant) ; plan :
 * docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2).
 */
import type { Condition, Reponses, Valeur } from './types.ts';

/** Même valeur ; deux listes sont égales si elles ont les mêmes éléments, dans n'importe quel ordre. */
function egales(a: Valeur | undefined, b: Valeur): boolean {
  if (Array.isArray(a) && Array.isArray(b)) {
    const sa = new Set(a);
    const sb = new Set(b);
    return sa.size === sb.size && [...sa].every((x) => sb.has(x));
  }
  return a === b;
}

/**
 * La condition en logique à trois valeurs : `true`, `false`, ou `null` (pas encore décidée) quand
 * elle lit une question que `connue` dit inconnue et que le reste ne suffit pas à trancher (« tous »
 * est fausse dès qu'une partie est fausse, « un » vraie dès qu'une partie est vraie). Une réponse
 * `true` ou `false` vaut pour toutes les réponses possibles aux questions inconnues.
 */
export function evaluePartielle(c: Condition, r: Reponses, connue: (q: string) => boolean): boolean | null {
  if ('toujours' in c) return true;
  if ('tous' in c) {
    let indecise = false;
    for (const partie of c.tous) {
      const v = evaluePartielle(partie, r, connue);
      if (v === false) return false;
      if (v === null) indecise = true;
    }
    return indecise ? null : true;
  }
  if ('un' in c) {
    let indecise = false;
    for (const partie of c.un) {
      const v = evaluePartielle(partie, r, connue);
      if (v === true) return true;
      if (v === null) indecise = true;
    }
    return indecise ? null : false;
  }
  if ('non' in c) {
    const v = evaluePartielle(c.non, r, connue);
    return v === null ? null : !v;
  }
  if (!connue(c.q)) return null;
  const reponse = r[c.q];
  if ('egal' in c) return egales(reponse, c.egal);
  if ('dans' in c) return typeof reponse === 'string' && c.dans.includes(reponse);
  if ('contient' in c) return Array.isArray(reponse) && reponse.includes(c.contient);
  throw new Error(`Cotations : condition inconnue ${JSON.stringify(c)}`);
}

/** La condition, toutes réponses connues ; une question sans réponse ne vérifie aucune forme. */
export function vraie(c: Condition, r: Reponses): boolean {
  return evaluePartielle(c, r, () => true) === true;
}

/** Les questions que la condition lit, sans doublon, dans l'ordre où elles apparaissent. */
export function questionsLues(c: Condition): string[] {
  const lues: string[] = [];
  const lire = (x: Condition): void => {
    if ('toujours' in x) return;
    if ('tous' in x) x.tous.forEach(lire);
    else if ('un' in x) x.un.forEach(lire);
    else if ('non' in x) lire(x.non);
    else if (!lues.includes(x.q)) lues.push(x.q);
  };
  lire(c);
  return lues;
}
