# Aides de l'interne : les demandes prêtes à envoyer — conception

14 décembre 2026. Demande du propriétaire : « ce qui aurait été stylé c'est qu'on leur mâche le
travail pour demander les aides » ; accord sur la conception proposée (« Go, je te fais full
confiance, t'es le boss, pense à tout »). Suite de `2026-12-13-aides-internes-design.md`.

## Intention

La page `/outils/aides-internes` dit à quoi l'interne a droit, puis « demande-la au service des
affaires médicales » : il reste seul devant une page blanche. Ici, il repart avec sa demande écrite,
pré-remplie, avec la liste des pièces à joindre, à copier, envoyer par e-mail ou imprimer pour
signer. Il obtient ses aides, et il retient qu'Hippodoc lui a fait gagner de l'argent.

## Décisions

- **Pas d'e-mail demandé** (décision prise sur délégation du propriétaire) : tout reste dans le
  navigateur. Pas de service d'envoi, pas de consentement, la promesse « rien n'est envoyé » tient.
  Ajoutable plus tard (rappel du forfait mobilités avant le 31 décembre).
- **Un îlot React** (`client:visible`), parce qu'un champ qui remplit un texte demande du script ;
  c'est le cas prévu par CLAUDE.md (« îlots des outils »). Rendu au build : sans script, les
  modèles se lisent avec leurs champs entre crochets.
- **Une section « Tes demandes, prêtes à envoyer »** sous « Tu y as droit » : un formulaire
  d'identité rempli une fois (prénom, nom, année, spécialité, CHU de rattachement, lieu et adresse du
  stage, dates, domicile), gardé dans `localStorage` avec un bouton « Effacer mes informations » ; une
  rangée de pastilles, une par demande ; la demande choisie : destinataire, objet, texte pré-rempli
  (champs vides en évidence), pièces à joindre, puis « Copier », « Ouvrir dans ma messagerie »
  (`mailto:` avec objet et texte), « Imprimer pour signer » (feuille d'impression qui ne garde que
  la lettre).
- **Chaque carte** de « Tu y as droit » qui a une demande gagne un lien « Préparer ma demande »
  (`#demande-<id>`) : il ouvre la bonne pastille.
- **Les demandes** : indemnité de transport (modèle officiel de l'arrêté du 4 mars 2014, mot pour
  mot), indemnité d'hébergement (modèle officiel s'il existe, sinon lettre), remboursement de
  l'abonnement, déclaration sur l'honneur du forfait mobilités durables, ligne d'avantages en nature
  absente de la paie, garde supplémentaire mal payée ; APL et prime d'activité : un pas-à-pas CAF
  (on ne remplit rien à la place de l'interne sur caf.fr).
- **Aucun `<details>`** dans l'îlot : le contrôle FAQ de `verify-site.mjs` refuse un pli hors
  schéma dans l'élément qui contient les plis du schéma (ici `<main>`).
- **Mesure** : champs et textes générés en `ph-no-capture` (rien de l'identité ne part) ; les
  boutons portent `data-ph` et émettent `aides_internes_demande` (`demande`, `action` : copier,
  messagerie, imprimer) par `trackEvent`, sans aucune donnée saisie.
- **Pendant l'hydratation** : le bloc d'attente des îlots (`astro-island[ssr]`, CLAUDE.md), sans
  `inert`.
- **Textes** : logique pure dans `src/lib/aides-internes/demandes.ts` (TypeScript sans
  dépendance, testé par `node --test`) ; sources dans `outils/aides-internes/sources.md`.

## Non-objectifs

Remplir un formulaire de la CAF ou d'un CHU à la place de l'interne ; envoyer quoi que ce soit ;
générer un PDF (l'impression du navigateur suffit).

## Anti-objectifs

Un modèle « officiel » qui ne serait pas le texte exact ; une demande pour une aide à laquelle les
réponses ne donnent pas droit présentée comme due ; une donnée saisie qui part vers PostHog.

## Approches écartées

Modèles statiques à compléter à la main (pas de pré-remplissage : c'est ce qui « mâche le
travail ») ; script en ligne sans React (hors de la liste des scripts admis par CLAUDE.md) ;
génération de PDF (une bibliothèque lourde pour ce que fait l'impression).
