/**
 * Les fils d'Ariane des outils gratuits (plan 3 des cotations, tâche 6 ; MIGRATION.md § 9.iy ; CLAUDE.md,
 * « Les outils gratuits »). Décidé avant la première page `/outils/…` : à la première page sous /outils (les
 * cotations, publiées le 13 décembre 2026), le fil des outils existants devient Accueil › Outils gratuits ›
 * outil (› page, pour une page plus profonde que l'outil), à l'écran et dans le `BreadcrumbList`. Le
 * propriétaire l'a fixé une semaine après ce lancement : `FIL_DES_OUTILS_LE`. Leur adresse ne change pas.
 *
 * Avant cette date, rien ne change. Les pages concernées (les outils en ligne de /outils, hors cotations, qui
 * ont déjà ce fil) : /simulateur, /guide-declarations et ses pages (calculette comprise),
 * /licence-remplacement et ses fiches, /guide. `scripts/verify-site.mjs` (« 4 unvicies ») les retrouve
 * d'après /outils et vérifie le fil de chacune, l'ancien avant la date, le nouveau à partir d'elle.
 *
 * TypeScript pur : `verify-site.mjs` l'importe tel quel.
 */
import { depuis } from './date-du-rendu.ts';

/** Le jour où le fil des outils passe par « Outils gratuits » (une semaine après les cotations). */
export const FIL_DES_OUTILS_LE = '2026-12-20';

/** Le maillon ajouté après « Accueil ». */
export const MAILLON_OUTILS = { nom: 'Outils gratuits', chemin: '/outils' } as const;

/** Le fil des outils passe-t-il par « Outils gratuits » dans cette construction ? */
export function filParLesOutils(aujourdhui?: string): boolean {
  return aujourdhui === undefined ? depuis(FIL_DES_OUTILS_LE) : depuis(FIL_DES_OUTILS_LE, aujourdhui);
}

export interface Maillon { name: string; item: string }

/**
 * Les `itemListElement` d'un `BreadcrumbList` d'outil : les maillons donnés (« Accueil » d'abord, puis
 * l'outil, puis la page), avec « Outils gratuits » inséré après « Accueil » quand `parLesOutils` ; positions
 * de 1 à n. Avant la date, la sortie est celle d'avant, clé pour clé (`@type`, `position`, `name`, `item`).
 * `siteUrl` : `SITE_URL` de `src/lib/site.ts`, sans barre finale (§ 9.in).
 */
export function elementsDuFil(maillons: Maillon[], siteUrl: string, parLesOutils: boolean = filParLesOutils()) {
  const [accueil, ...suite] = maillons;
  const tous = parLesOutils ? [accueil, { name: MAILLON_OUTILS.nom, item: `${siteUrl}${MAILLON_OUTILS.chemin}` }, ...suite] : maillons;
  return tous.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, item: m.item }));
}
