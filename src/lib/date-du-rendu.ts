/**
 * La date de la construction, et ce qui ne paraît qu'à une date (plan 3 des cotations, MIGRATION.md § 9.iy).
 *
 * Le site ne change que quand il se construit : un changement daté s'écrit dès maintenant derrière
 * `depuis('AAAA-MM-JJ')`, vrai quand la construction a lieu ce jour-là ou après ; une construction lancée ce
 * jour-là le met en ligne. Une seule horloge pour tout le build : `DATE_DU_RENDU` (la date UTC, lue une
 * fois), que partagent la garde des cotations (`src/lib/cotations/publication.ts`, qui la réexporte), les
 * fils d'Ariane des outils (`src/lib/fil-des-outils.ts`) et `scripts/verify-site.mjs`.
 *
 * `DATE_DU_RENDU=AAAA-MM-JJ` dans l'environnement force la date (essais : `DATE_DU_RENDU=2026-12-20 npm run
 * build`, puis `DATE_DU_RENDU=2026-12-20 node scripts/verify-site.mjs`, la même variable aux deux) ; ignoré
 * quand `VERCEL_ENV` vaut « production » (une mise en ligne ne s'avance ni ne se recule). Une date mal écrite
 * arrête la construction.
 *
 * TypeScript pur, sans dépendance : `verify-site.mjs` l'importe tel quel (Node lit le TypeScript).
 */

/** Une date « AAAA-MM-JJ » qui existe au calendrier. */
export function estDateIso(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [a, m, j] = v.split('-').map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  return d.getUTCFullYear() === a && d.getUTCMonth() === m - 1 && d.getUTCDate() === j;
}

/**
 * La date de la construction : `env.DATE_DU_RENDU` s'il est posé (hors production), sinon la date UTC de
 * `maintenant`.
 */
export function dateDuRendu(env: Record<string, string | undefined> = process.env, maintenant: Date = new Date()): string {
  const forcee = env.DATE_DU_RENDU;
  if (forcee !== undefined && forcee !== '' && env.VERCEL_ENV !== 'production') {
    if (!estDateIso(forcee)) throw new Error(`DATE_DU_RENDU (${forcee}) n'est pas une date AAAA-MM-JJ (src/lib/date-du-rendu.ts)`);
    return forcee;
  }
  return maintenant.toISOString().slice(0, 10);
}

/** La date de la construction (« AAAA-MM-JJ »), lue une fois pour tout le build. */
export const DATE_DU_RENDU: string = dateDuRendu();

/** Vrai quand la construction a lieu le `date` ou après. Une date mal écrite arrête la construction. */
export function depuis(date: string, aujourdhui: string = DATE_DU_RENDU): boolean {
  if (!estDateIso(date)) throw new Error(`depuis(${date}) : pas une date AAAA-MM-JJ (src/lib/date-du-rendu.ts)`);
  if (!estDateIso(aujourdhui)) throw new Error(`depuis : le jour de la construction (${aujourdhui}) n'est pas une date AAAA-MM-JJ`);
  return aujourdhui >= date;
}
