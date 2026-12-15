# « Mon premier rempla » : conception (15 décembre 2026)

Approuvée par le propriétaire le 15 décembre 2026 (« Go, construis-la dans notre style […] SEO senior friendly »).

## Intention

Un outil de `/outils` pour l'interne, le docteur junior ou le jeune thésé qui va faire son premier remplacement :
ses démarches dans l'ordre, adaptées à sa situation, qu'il coche au fur et à mesure. C'est la porte d'entrée du
moment où un interne devient remplaçant (donc client possible d'Hippodoc) ; il relie la licence fac par fac, le
simulateur, les aides de l'interne et, plus tard, le contrat.

- **Buts** : complet (aucune démarche oubliée), juste (chaque phrase vient d'une formulation vérifiée du guide du
  remplaçant, `outils/guide-remplacant/verification/`), rapide (une page, rien à saisir sauf la fac), lisible par
  Google (toutes les étapes dans le HTML).
- **Non-buts** : pas de compte, pas d'envoi, pas de rappel par e-mail ; pas de contrat généré (outil à part, en
  préparation) ; pas de calcul de cotisations (le simulateur).
- **Anti-buts** : une étape fausse ou datée ; un texte qui double l'article « Premier remplacement : les démarches de
  l'interne remplaçant » (même requête : l'outil vise « checklist premier remplacement », l'article garde
  l'explication et renvoie vers l'outil) ; une donnée de l'utilisateur qui part (PostHog compris).

## Approches

1. **Page statique, cases et profil en CSS (`:has()`), deux petits îlots** (la progression gardée sur l'appareil, la
   fac). Comme les aides de l'interne. Retenue : HTML complet pour Google, marche sans script, déjà éprouvée.
2. Un seul îlot React qui rend toute la liste : plus simple à coder, mais le texte dépend de l'hydratation et le
   profil ne marche pas sans script.
3. Une page par profil (interne, docteur junior, thésé) : trois adresses sur la même requête, cannibalisation.

## Ce qui est décidé

- Adresse `/outils/premier-remplacement` (figée), groupe « Contrats et démarches », titre « Mon premier rempla »,
  `id` `premier-remplacement`. Fil : Accueil › Outils gratuits › Mon premier rempla.
- **Profil** (radios, sans script) : tu es interne, docteur junior ou thésé ; ton régime : RSPM, PAMC, ou « je ne
  sais pas » (les deux s'affichent, avec le simulateur pour choisir). Il change les étapes affichées.
- **Ta fac** (îlot) : une liste des conseils de `CONSEILS_LICENCE` ; la carte de la licence dit alors comment
  envoyer, la date de fin et mène à la fiche du conseil. Sans choix ni script : le lien vers la licence fac par fac.
- **Les étapes** (une carte chacune : case, quoi, quand, le lien de la démarche, le piège) :
  licence (ou inscription au tableau pour le thésé ; tableau spécial pour le docteur junior), RCP, CPAM, carte
  CPS/CPF et e-CPS, contrat et autorisation, URSSAF (RSPM ou PAMC), CARMF, compte et espace professionnel des impôts ;
  puis « à chaque rempla » (CPAM, facture de rétrocession) et « chaque année » (licence).
- **Progression** : « n sur N », les cases gardées dans `localStorage` (clé `hippodoc-premier-rempla`), `ph-no-capture`.
- **FAQPage** : une question par étape porteuse, réponses égales au texte des plis.
- Fin : simulateur, aides de l'interne, licence, guide PDF, santé mentale ; l'offre internes en `btn-line`, un seul
  `btn-brand` interdit (règle de /outils : celui du simulateur seulement sur /outils ; ici aucun jaune).
- Registre de /outils, image de partage, sitemap, `llms.txt`, en-tête non touché (la liste du menu est pleine).
- L'article voisin reçoit un lien vers l'outil (mots déjà là, `updatedDate`).

## Laissé au constructeur

Mise en page exacte, mots des titres de section, ordre fin des liens de la fin, nombre de questions (4 à 7).
