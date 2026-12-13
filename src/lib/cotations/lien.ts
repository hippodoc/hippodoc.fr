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
 */
export const SCRIPT_DU_LIEN =
  "(function(){try{var s=location.search;window.__cotationsLien=s;if(s)history.replaceState(history.state,'',location.pathname+location.hash);}catch(e){}})();";
