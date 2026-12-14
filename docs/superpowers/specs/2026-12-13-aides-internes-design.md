# Aides et primes de l'interne : conception

13 décembre 2026. Accord du propriétaire : « ok go » (conversation du 13 décembre 2026).

## Intention

Un syndicat d'internes partage un tableur « Aides, primes et salaires de l'interne » : 12 aides,
20 questions oui/non, comment demander chacune. Le propriétaire veut en tirer un outil gratuit de
`/outils`, utile aux internes, qui travaille le référencement (« prime interne médecine »,
« indemnité hébergement interne », « APL interne »…) et amène des internes vers Hippodoc (offre
internes de `/tarifs`).

Le tableur est une **liste de départ, jamais une source de texte** : écrit à la première personne
par d'autres, il n'est pas recopié. Chaque règle et chaque montant sont revérifiés sur un texte
officiel (Légifrance, service-public, CAF), cités dans `outils/aides-internes/sources.md`.
Crédit au syndicat : à décider par le propriétaire (son nom n'est pas dans le fichier).

## Objectifs

- Une page `/outils/aides-internes` : « Tes aides d'interne : à quoi as-tu droit ? ».
- En haut, un questionnaire court (oui/non, groupé : logement et repas, stage, trajets, gardes).
  À chaque réponse, la liste « Tu y as droit » se met à jour : par aide, le montant, à qui la
  demander, la pièce à fournir, le piège. En tête, le total des montants fixes, **par mois**.
- Dessous, toujours dans le HTML : une fiche dépliable (`<details class="qa">`) par aide, le texte
  qui porte le SEO, en `FAQPage` ; puis « Ce à quoi tu n'as pas droit » (bourse, chômage…).
- « Montants vérifiés le … » (`AIDES_INTERNES_LAST_UPDATED_ISO`), un lien vers le texte par aide.
- Le registre `/outils` gagne l'entrée `aides-internes` (groupe « Revenus et carrière »).

## Non-objectifs (étape 2, à décider ensuite)

- Une page par grosse aide (prime d'hébergement, indemnité de transport).
- La grille de salaire de l'interne par année, gardes comprises.
- L'entrée dans la liste « Outils gratuits » de l'en-tête (cinq liens mesurés à sept largeurs) :
  la page est dans `/outils` et le pied n'est pas touché.

## Anti-objectifs

- Un montant sans source, ou une aide présentée comme acquise quand elle dépend de l'hôpital.
- Le conseil du tableur sur le nombre de jours « déclaratif » du forfait mobilités durables :
  il invite à une fausse déclaration, il n'apparaît pas.
- Promettre un total annuel « tu perds X € » : le total dit ce que les réponses ouvrent, rien de plus.

## Approches considérées

1. **Questionnaire en CSS seul** (cases à cocher, `:has()`), comme les onglets et plis du site.
   Rien à hydrater : il répond dès l'affichage (le défaut connu des îlots, § 9.er). Le total est
   la somme, en `calc()`, des parts mensuelles que posent les mêmes règles, lue par un compteur
   CSS : un nombre entier sans séparateur de milliers, d'où le total **par mois** (moins de
   1 000 €). (`counter-increment` sur les aides affichées : « 0 € » dans WebKit.) **Retenue.**
2. Îlot React (comme le simulateur) : total formaté librement, mais un îlot de plus, son temps
   d'hydratation, le bloc d'attente, Tailwind. Trop lourd pour des conditions oui/non.
3. Page statique sans questionnaire : simple, mais perd « à quoi ai-je droit », le cœur du tableur.

Sans `:has()` (Firefox avant 121), toutes les aides s'affichent, sans total.

## Comment

- Page `src/pages/outils/aides-internes.astro`, feuille `src/styles/aides-internes.css`
  (classes `ai-*`), zéro JS, DA des pages intérieures (ciel, `.band`, `.qa`).
- Données `src/data/aidesInternes.ts` : questions, aides (id, titre, montant et unité, montant
  mensuel pour le total ou rien, conditions, démarche, pièce, piège, source avec citation et
  lien), aides refusées. Garde de construction : une aide sans source ni date arrête le build.
- Conditions : chaque aide déclare les cases qui doivent être cochées (ET) ; le CSS est généré
  depuis les données (une règle par aide), pour que données et affichage ne divergent pas.
- Fil d'Ariane : Accueil › Outils gratuits › Aides de l'interne (règle de la conception de
  `/outils`, § 7). Les fils des outils existants ne changent pas ici : décision du propriétaire
  (liée au plan 3 des cotations).
- SEO : `title` « Aides et primes de l'interne en médecine 2026 » (< 60 car.), `WebApplication`
  ou `WebPage` + `FAQPage` + `BreadcrumbList`, image de partage (`PARTAGE_PAGES`), sitemap
  (`STATIC_LASTMOD`), ligne dans `llms.txt`, liens depuis les articles voisins à décider.
- Mesure : `data-ph="aides_internes_*"` sur chaque contrôle et lien ; les cases sont
  `ph-no-capture` (rien de la situation de l'interne ne part).
- Fin de page : renvoi à l'article des frais réels des internes, au simulateur, et l'offre
  internes (`btn-line`, un seul `btn-brand` dans un `<main>` de `/outils` n'est exigé que sur
  `/outils` lui-même).

## Laissé au constructeur

Ordre exact des questions, textes (tutoiement, règles typographiques du site), icône du registre,
pose de la mascotte de l'image de partage.

## Au propriétaire

- Le nom du syndicat, et s'il faut le citer.
- Le fil d'Ariane des outils existants (« Outils gratuits » au milieu) : maintenant ou au plan 3.
