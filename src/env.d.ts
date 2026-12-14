/// <reference types="astro/client" />

/**
 * Version de l'application, injectée au build par `vite.define` (astro.config.mjs)
 * depuis `package.json`. Jointe à chaque événement `landing_*` sous la propriété
 * `app_version`, comme sur l'ancienne landing.
 */
declare const __APP_VERSION__: string;

/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : ce que l'îlot reçoit de la base, servi par le greffon
 * `gardeDeLaBase` (src/lib/cotations/publication.ts) depuis `moteur.json`, à la construction.
 */
declare module 'virtual:cotations/ilot' {
  const ILOT: import('./lib/cotations/ilot').Ilot;
  export default ILOT;
}

/** Le premier calcul de l'îlot : sur la base au rendu du build, `null` dans le navigateur (même greffon). */
declare module 'virtual:cotations/premier-calcul' {
  const premierCalcul: (reponses: import('./lib/cotations/types').Reponses) => import('./lib/cotations/calcul').Calcul | null;
  export default premierCalcul;
}

/** L'aide-mémoire de l'îlot : calculé sur la base au rendu du build, `null` dans le navigateur (même greffon). */
declare module 'virtual:cotations/aide-memoire' {
  const aideMemoire: (date: string, preRempli?: import('./lib/cotations/types').Reponses) => import('./lib/cotations/aide-memoire').AideMemoire | null;
  export default aideMemoire;
}
