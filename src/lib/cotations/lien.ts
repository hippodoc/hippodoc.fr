/**
 * Cotations (relecture finale du plan 2, I1) : le script en ligne de tête des pages des cotations (le moyeu et
 * les pages d'actes), rendu par `<script is:inline set:html={SCRIPT_DU_LIEN} />` dans le créneau « head » de
 * BaseLayout : après le script des jetons de Supabase (premier dans `<head>`), avant le module de PostHog et
 * les scripts des tiers (fin du `<body>`).
 *
 * Il garde la requête de l'adresse (les réponses d'un lien partagé : âge, relation au patient…) dans
 * `window.__cotationsLien`, que l'îlot lit au montage, et remet l'adresse nue (`history.replaceState`, le
 * fragment gardé). Ainsi ni le référent de la page suivante (le pixel Meta sur /tarifs lisait
 * `document.referrer`), ni le cookie de premier contact de PostHog (`$initial_person_info`, domaine
 * .hippodoc.fr, lu par app.hippodoc.fr), ni rien de ce qui lit l'adresse après lui ne voient les réponses.
 * Les pages portent en plus `<meta name="referrer" content="origin">`.
 *
 * Les paramètres de campagne (`PARAMETRES_DE_CAMPAGNE`, src/lib/caviardage-url.ts) restent dans l'adresse,
 * tels qu'ils sont écrits et dans leur ordre (MIGRATION.md § 9.iv, point 6 bis) : PostHog y lit la source
 * d'un lien d'Instagram ou d'une lettre. `__cotationsLien` garde la requête entière. Une adresse qui n'a que
 * des paramètres de campagne n'est pas réécrite.
 *
 * Il pose aussi `data-co-cas` sur <html> quand l'appareil garde « Mes cas fréquents » (`CAS_FREQUENTS`,
 * src/lib/cotations/consultation.ts ; MIGRATION.md § 9.iy, l'assistant en consultation) : la feuille leur garde leur
 * place avant le premier affichage, et rien ne bouge quand l'îlot les dessine. Il ne lit que la présence de la clé.
 */
import { PARAMETRES_DE_CAMPAGNE } from '../caviardage-url.ts';
import { CAS_FREQUENTS } from './consultation.ts';

export const SCRIPT_DU_LIEN =
  "(function(){try{var s=location.search;window.__cotationsLien=s;" +
  `var c=${JSON.stringify(PARAMETRES_DE_CAMPAGNE)};` +
  "var g=s.replace(/^\\?/,'').split('&').filter(function(m){return c.indexOf(m.split('=')[0])>=0;}).join('&');" +
  "if(s!==(g?'?'+g:''))history.replaceState(history.state,'',location.pathname+(g?'?'+g:'')+location.hash);}catch(e){}" +
  `try{if(localStorage.getItem(${JSON.stringify(CAS_FREQUENTS)}))document.documentElement.setAttribute('data-co-cas','');}catch(e){}})();`;
