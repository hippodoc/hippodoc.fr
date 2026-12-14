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
 * build` ; `verify-site.mjs` lit ensuite la date du build, avec ou sans la variable, et refuse une variable
 * qui en dit une autre) ; ignoré
 * quand `VERCEL_ENV` vaut « production » (une mise en ligne ne s'avance ni ne se recule). Une date mal écrite
 * arrête la construction. Cette garde ne tient que si `VERCEL_ENV` est exposé au build (ce que Vercel fait par
 * défaut) : ailleurs, une variable `DATE_DU_RENDU` posée par erreur avancerait ou reculerait la mise en ligne.
 * Une seule horloge : hors production, la variable déplace aussi la garde de publication des cotations
 * (`PUBLICATION_COTATIONS` se compare à cette date) et les dates qu'affichent leurs pages.
 *
 * La date est celle d'UTC : un changement daté du 20 ne paraît que dans un build lancé après 01:00, heure de
 * Paris, le 20 (02:00 pour être sûr). Ne jamais promouvoir ni revenir à un déploiement construit avant cette
 * date : il porte l'état d'avant.
 *
 * `verify-site.mjs` lit la date du BUILD, pas l'horloge du contrôle : `dateDuBuildDansLeHtml()` la retrouve
 * dans les propriétés de l'îlot du moyeu des cotations (`"dateDuRendu":[0,"AAAA-MM-JJ"]`), et
 * `dateDuBuild()` la compare à la variable quand elle est posée.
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

/**
 * La date de construction écrite dans une page construite : la propriété `dateDuRendu` de l'îlot du moyeu des
 * cotations (`dist/outils/cotations/index.html`), sérialisée par Astro en `"dateDuRendu":[0,"AAAA-MM-JJ"]`,
 * guillemets échappés (`&quot;`) dans l'attribut `props`. `null` si la page n'en porte pas ; une date
 * illisible, ou deux dates différentes dans la page, arrêtent le contrôle.
 */
export function dateDuBuildDansLeHtml(html: string): string | null {
  const Q = '(?:"|&quot;|&#34;)';
  const motif = new RegExp(`${Q}dateDuRendu${Q}\\s*:\\s*\\[\\s*0\\s*,\\s*${Q}([^"&]*)${Q}\\s*\\]`, 'g');
  const dates = [...new Set([...html.matchAll(motif)].map((m) => m[1]))];
  if (dates.length === 0) return null;
  if (dates.length > 1) throw new Error(`dateDuRendu : plusieurs dates dans la page (${dates.join(', ')})`);
  if (!estDateIso(dates[0])) throw new Error(`dateDuRendu : « ${dates[0]} » n'est pas une date AAAA-MM-JJ`);
  return dates[0];
}

/**
 * La date de construction pour `verify-site.mjs` : celle de la page construite (`html` du moyeu, `null` s'il
 * n'est pas construit), sinon `horloge` (`DATE_DU_RENDU`). Un moyeu construit qui ne porte pas de date arrête
 * le contrôle (jamais l'horloge à sa place). `refus` : la variable `DATE_DU_RENDU` est posée (hors
 * production) et ne dit pas la date du build (le contrôle vérifierait un autre jour que celui construit).
 */
export function dateDuBuild(html: string | null, env: Record<string, string | undefined> = process.env, horloge: string = DATE_DU_RENDU): { date: string; source: 'build' | 'horloge'; refus: string[] } {
  const lue = html === null ? null : dateDuBuildDansLeHtml(html);
  // Le moyeu est construit mais ne dit pas sa date (`[0,null]`, propriété absente ou renommée) : jamais
  // l'horloge du contrôle à sa place, qui vérifierait peut-être un autre jour que celui construit.
  if (html !== null && lue === null) {
    throw new Error("dateDuRendu : dist/outils/cotations/index.html est construit mais ne porte pas sa date de construction (propriété dateDuRendu de l'îlot, \"AAAA-MM-JJ\") : verify-site ne peut pas savoir de quel jour est le build");
  }
  const date = lue ?? horloge;
  const forcee = env.DATE_DU_RENDU;
  const refus = lue !== null && forcee !== undefined && forcee !== '' && env.VERCEL_ENV !== 'production' && forcee !== lue
    ? [`DATE_DU_RENDU=${forcee} dans l'environnement, mais le build est du ${lue} (dist/outils/cotations/index.html) : reconstruire, ou vérifier avec la même date`]
    : [];
  return { date, source: lue === null ? 'horloge' : 'build', refus };
}
