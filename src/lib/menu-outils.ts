/**
 * « Cotations » dans le menu (plan 3 des cotations, tâche 7 ; MIGRATION.md § 9.iy ; CLAUDE.md, « Un seul
 * en-tête, un seul pied »). Conception § 8 : l'outil de cotations entre dans la liste « Outils gratuits » de
 * l'en-tête, le tiroir et la colonne « Outils gratuits » du pied le `MENU_COTATIONS_LE` (6 janvier 2027), après le
 * bilan à 30 jours du simulateur (repli de § 9.il : si ce bilan le déclenche, le propriétaire tranche avant, et
 * cette date peut changer). Construit dès maintenant derrière la date de la construction (`depuis()`,
 * src/lib/date-du-rendu.ts) ; avant elle, l'en-tête et le pied ne changent pas.
 *
 * Il faut aussi que les cotations soient publiées (`cotationsIndexees()`) : un lien du menu ne mène qu'à un outil
 * en ligne de /outils (`verify-site.mjs`, « 4 novodecies »).
 *
 * `verify-site.mjs` lit la même date (`MENU_COTATIONS_LE`, comparée à la date du BUILD lue dans `dist/`) et fige
 * les deux états de `MESURE_ENTETE_PIED`.
 */
import { DATE_DU_RENDU, depuis } from './date-du-rendu.ts';
import { cotationsIndexees } from './cotations/publication.ts';

/** Le jour où « Cotations » entre dans le menu et le pied. */
export const MENU_COTATIONS_LE = '2027-01-06';

/** « Cotations » est-il dans le menu de cette construction ? La date atteinte, et les cotations publiées. */
export function menuAvecCotations(aujourdhui: string = DATE_DU_RENDU, publiees: boolean = cotationsIndexees(process.env, undefined, { aujourdhui })): boolean {
  return depuis(MENU_COTATIONS_LE, aujourdhui) && publiees;
}

/** Lu une fois par construction (l'en-tête et le pied sont rendus sur chaque page). */
export const MENU_AVEC_COTATIONS: boolean = menuAvecCotations();
