# Outil de cotations en médecine générale — conception

Date : 7 décembre 2026. Chantier 2 de la boîte à outils publique (après `/outils`, MIGRATION.md
§ 9.il). Adresses décidées en § 7 de `2026-12-07-page-outils-menu-design.md` : `/outils/cotations`
et une page par acte, `/outils/cotations/<acte>`.

## 1. L'intention

Le propriétaire (médecin, fondateur d'Hippodoc) veut « un super outil hyper pertinent et intuitif
pour les cotations », dans la boîte à outils gratuite, pour tous les médecins, d'abord la médecine
générale. Deux attentes, comme pour toute la boîte : **de la valeur** (le médecin repart avec la
bonne cotation, sans doute) et **du trafic par Google**. Sa consigne pour ce chantier : « je te fais
confiance, fais ce qui te paraît le plus cohérent ; on doit être dans l'excellence ». Toutes les
décisions de ce document sont donc les miennes, sauf ce qui est cité comme venant de lui ; elles
sont listées en § 10 pour qu'il les relise.

### Ce qui fonde les choix

- **Demande** (Keyword Planner, France, décembre 2026) : ccam 9 900 ; ngap 2 900 ; cotation ECG
  1 600 ; cotation médecine générale 1 300 ; cotation frottis 720 ; APC 480 ; DEQP003 480 ; cotation
  visite à domicile 260 ; cotation suture 260 ; cotation téléconsultation 210 ; retrait implant 210 ;
  holter 70 ; dossier MDPH 50 ; échographie en médecine générale 50. La demande est une longue
  traîne « cotation + un acte », plus une requête de tête, « cotation médecine générale ».
- **Concurrents** : OMNIPrat (URML Pays de la Loire avec l'Assurance Maladie : NGAP et CCAM du
  secteur 1, sans les DOM ni les indemnités de montagne, une trentaine de fiches) ; CotaMG (outil
  bénévole d'un généraliste ingénieur, qui ajoute les majorations possibles) ; Cotation Santé
  (application mobile). Il faut faire nettement mieux : exactitude prouvée, explication de chaque
  ligne, finition.
- **Ce qui existe chez nous** :
  - L'application avait un guide des cotations (`roshangbd/hippodocfinary`,
    `src/data/cotations/medecine-generale.ts`, 71 actes, « mise à jour 01/01/2026 »), retiré de son
    menu le 6 décembre 2026 parce qu'en préparation (§ 9.ik). Il n'est **pas une source** : il cite
    OMNIPrat (un concurrent), a des doublons de codes au sens différent (MIS, CCP) et des tarifs à
    revérifier. Il sert de liste de contrôle des actes à couvrir, rien de plus.
  - Les majorations de la permanence des soins régulée y sont, elles, sourcées et testées
    (`src/__tests__/pdsa/majorations-officielles.test.ts` : article 22-3 de la NGAP, décision UNCAM du
    29 octobre 2024, circulaire CNAM CIR-32/2024 ; huit codes CRS, CRD, CRN, CRM, VRS, VRD, VRN, VRM ;
    grilles 2025 et 2026). Point de départ, revérifié comme le reste.
- **Accès aux sources** : ameli.fr refuse les lectures automatiques depuis l'environnement de
  travail (403, en direct comme par l'agent de lecture web). Légifrance est lisible par l'API
  officielle (outil de données publiques de la session) ; l'ATIH est joignable. La NGAP, le tableau
  des tarifs et les fiches CCAM d'ameli seront fournis par le propriétaire (téléchargés dans son
  navigateur) : c'est une étape du plan, pas une hypothèse.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
1. Un assistant, « Ma consultation » : le médecin dit où (cabinet, domicile, téléconsultation),
   pour qui (âge, médecin traitant, ALD), quand (jour, nuit, dimanche, garde régulée) et ce qu'il a
   fait ; l'outil rend la cotation à saisir, son montant, et **pourquoi**, ligne par ligne, avec le
   texte qui l'autorise ; et ce qu'il ne peut pas ajouter, avec la règle qui l'interdit.
2. Une page par acte pour les actes les plus cherchés (§ 6), qui répond à la question telle qu'elle
   est tapée (« cotation ECG ») et mène à l'assistant pré-rempli.
3. **Zéro chiffre ni règle sans source** : chaque tarif, chaque cumul, chaque condition vient d'un
   texte officiel cité, avec sa date ; la date de vérification est affichée ; un contrôle se relance
   à chaque avenant de la convention ou décision de l'UNCAM.
4. Des cas d'école (situations réelles et leur cotation attendue) validés par un médecin (le
   propriétaire), qui servent de tests au moteur.
5. Pensé pour les remplaçants autant que pour les installés : les majorations du médecin traitant
   se posent du point de vue de celui qu'on remplace, les gardes régulées sont couvertes.

**Non-objectifs (ce chantier)**
- Les autres spécialités (pédiatrie, gynécologie…) : plus tard, le moteur doit pouvoir les porter.
- Les départements d'outre-mer (leurs majorations propres) et les indemnités kilométriques de
  montagne : la page le dit clairement, sans calcul approché.
- Les dépassements d'honoraires (secteur 2, OPTAM) : l'outil donne le tarif opposable et le dit.
- La recherche plein texte de toute la CCAM (9 900 recherches pour « ccam » : la requête appartient
  à ameli ; on ne la vise pas).
- Toute saisie ou télétransmission : l'outil dit quoi saisir, il ne facture pas.
- La reprise de l'assistant dans l'application (elle pourra lier vers l'outil public plus tard).

**Anti-objectifs (échec même si « ça marche »)**
- Un montant, un cumul ou une condition affiché sans texte qui le prouve, ou faux.
- Une « optimisation » qui pousse à coter ce qui n'a pas été fait, ou un gain promis (« gagne plus
  en cotant mieux ») : l'outil dit la règle, il ne promet rien.
- Une information sur le patient qui part chez PostHog (âge, ALD) ou un montant dans un attribut.
- Un outil plus lent ou plus confus que ceux des concurrents, ou une page qui a l'air finie et ne
  l'est pas.
- Une adresse d'acte mal choisie (elles sont figées dès la mise en ligne).

## 3. Contraintes (CLAUDE.md, telles quelles)

- Adresses figées, sans barre finale ; noms d'adresse en français clair, sans code, tarif, année,
  ni « ngap » ou « ccam » (conception de /outils, § 7).
- Zéro JS client hors îlots d'outils : l'assistant est un îlot React (`client:visible`), comme le
  simulateur, avec l'état d'attente avant hydratation (bloc `ssr` de la feuille, « Outils (îlots
  React…) ») ; les pages d'actes et le moyeu sont statiques.
- Le contenu porteur de SEO est dans le HTML statique : rien de fermé par un composant Radix ;
  plis en `<details>`.
- DA 2026, sans classe Tailwind dans les pages ; une feuille `src/styles/cotations.css` partagée par
  le moyeu, les pages d'actes et l'îlot (classes `co-*`).
- Contrat SEO par page, `PARTAGE_PAGES`, `STATIC_LASTMOD`, FAQ égale au `FAQPage` (« 4 septies »),
  `verify-site.mjs` vert, Lighthouse ≥ 95.
- Vie privée (§ 9.im) : `ph-sensitive` sur la racine de l'îlot ; les événements explicites ne
  portent ni l'âge ni l'ALD ni aucun montant ; aucun montant calculé dans un attribut.
- Tout texte nouveau se signale dans MIGRATION.md (§ 9.io et suivantes).
- Le registre `src/data/outils.ts` et ses règles (preuve calculée, « En préparation », menu).
- Moteur de Safari vérifié ; tactile (Chromium `hasTouch`) pour les contrôles de l'assistant.

## 4. Les approches

- **A. Assistant + une page par acte, sur une base sourcée (retenue).** Un moteur de règles en
  TypeScript lit des données générées depuis des relevés de textes officiels ; l'assistant et les
  pages les lisent. Le plus long, le seul qui tienne l'exigence : chaque ligne s'explique.
- **B. Pages d'actes seules.** Bon pour Google, mais laisse le vrai problème (cumuls, majorations)
  au médecin ; CotaMG le traite déjà. Écartée.
- **C. Reprendre le guide de l'application (fiches filtrables).** Rapide, mais sur une base non
  sourcée et sans calcul des cumuls. Écartée.

Choix du propriétaire : délégué ; choix retenu : A.

## 5. La base : sources, relevés, données

Même méthode que la licence fac par fac (§ 9.ia), pour la même raison : rien n'est écrit à la main.

- `outils/cotations/sources/` : les documents officiels, datés, chacun avec sa provenance —
  NGAP (ameli, PDF, version datée), tableau des tarifs des médecins généralistes (ameli, page
  enregistrée en PDF par le propriétaire), fiches CCAM des actes couverts (ameli, ou CCAM
  descriptive de l'ATIH pour les libellés), textes du Journal officiel (convention médicale du
  4 juin 2024 et son arrêté d'approbation, avenants, décisions UNCAM qui modifient la NGAP ou la
  CCAM, lus sur Légifrance). Un document trop lourd pour le dépôt y est remplacé par son adresse,
  sa date et son empreinte.
- `outils/cotations/releves/` : un relevé par règle — l'extrait mot pour mot, le document, la page
  ou l'article, la date de la version.
- `outils/cotations/fiches/` : une fiche par acte ou majoration (code, libellé, tarif, conditions,
  cumuls permis et interdits), chaque champ renvoyant à un relevé.
- `node outils/cotations/assembler.mjs` écrit `src/data/cotations/*.ts` et **refuse** une valeur
  sans relevé, un relevé sans document, un code en double.
- `node outils/cotations/controle-sources.mjs` : chaque mois et à chaque avenant ou décision UNCAM,
  revérifie les versions des documents ; un écart arrête la publication jusqu'à relecture.
- Affichage : « Tarifs et règles vérifiés le … sur les textes officiels », avec les liens ;
  `COTATIONS_LAST_UPDATED_ISO` (`pages-lastmod.ts`) ne se relève qu'après ce contrôle.
- **Périmètre de la base, lot 1** : la « carte des situations » (§ 7) fixe la liste exacte ; à titre
  indicatif, consultations et visites de base, téléconsultation, majorations d'âge, du médecin
  traitant et de coordination, majorations horaires et de déplacement, les huit codes de la
  permanence des soins régulée, les actes techniques les plus faits en médecine générale (ECG,
  frottis, sutures, ablation de corps étranger, spirométrie, et ceux que la carte retiendra), et les
  règles de cumul entre consultation et acte technique et entre actes techniques.

## 6. Ce que voit le médecin

### Le moyeu `/outils/cotations`
- Ciel : fil d'Ariane (Accueil › Outils gratuits › Cotations), `<h1>` « Cotations en médecine
  générale », une ligne qui dit ce que fait l'outil et la date de vérification.
- Première feuille : **l'assistant**, visible dès le premier écran sur téléphone (règle du premier
  écran, comme `/outils`).
- Puis « Les actes » : les pages d'actes (titre, code, tarif) et, pour chaque autre acte de la base,
  une ligne avec son code et son tarif (statique, indexable).
- « Comment on vérifie » : les sources et la date, la règle des avenants, ce qui n'est pas couvert
  (DOM, montagne, secteur 2).
- Questions (gabarit `.qa`), scène de fin.

### L'assistant « Ma consultation »
Une seule page, pas d'étapes à cliquer en tunnel ; chaque réponse met le résultat à jour.
```
Où ?              [Cabinet] [Domicile] [Téléconsultation]
Pour qui ?        Âge [moins de 2 ans · 2 à 5 ans · 6 à 79 ans · 80 ans et plus]
                  Patient du médecin traitant ? (toi, ou celui que tu remplaces)  [Oui] [Non]
                  En ALD pour ce motif ?  [Oui] [Non]
Quand ?           [Jour ouvré] [Samedi après-midi] [Dimanche ou férié] [Nuit 20 h–0 h / 6 h–8 h] [0 h–6 h]
                  Appel régulé (15, SAS) ?  [Oui] [Non]
Qu'as-tu fait ?   ☐ ECG  ☐ Frottis  ☐ Suture  …  (liste de la carte des situations)

Ce que tu saisis      G + MEG + DEQP003             Total : …,.. €
Pourquoi              G : consultation au cabinet — NGAP, art. … ; MEG : enfant de moins de 6 ans — …
Tu ne peux pas ajouter  MCG : non cumulable avec … — NGAP, art. …
À vérifier            Téléconsultation : patient vu en présentiel dans les 12 derniers mois — …
```
(maquette textuelle : les réponses exactes viennent de la base ; la mise en page se maquette au plan)
- Le libellé des choix suit le cas d'un remplaçant (« celui que tu remplaces »).
- Le résultat est une zone `aria-live` ; les montants y sont, jamais dans un attribut.
- Bouton « Copier la cotation » (texte à coller dans le logiciel).
- Lien d'une page d'acte vers l'assistant pré-rempli (`?acte=ecg`, lu après le montage).
- Calcul local, instantané, sans réseau.

### Les pages d'actes, lot 1
`/outils/cotations/ecg`, `/outils/cotations/frottis`, `/outils/cotations/visite-a-domicile`,
`/outils/cotations/suture`, `/outils/cotations/teleconsultation` (choisies par la demande et la
pratique de médecine générale ; liste à confirmer par la revue SEO et la carte des situations).
Chacune : `<h1>` « Cotation de … en médecine générale », le code et le tarif en tête, les conditions,
**le cumul avec la consultation** (la question la plus posée), deux ou trois exemples chiffrés tirés
du moteur (jamais écrits à la main), les erreurs fréquentes, les sources et la date, une FAQ, le lien
vers l'assistant pré-rempli. Statique, aucun îlot.

## 7. La carte des situations et les cas d'école

- Avant le code : un tableau des situations couvertes (lieu × patient × moment × actes) et, pour
  chacune, la cotation attendue et ses sources. Il fixe le périmètre exact du lot 1.
- Une revue par un spécialiste de la facturation (agent dédié, sur les textes) puis **la validation
  du propriétaire, médecin** : il coche chaque cas ; un cas non validé ne sort pas.
- Les cas validés deviennent les tests du moteur (`node --test`, sans dépendance nouvelle) et sont
  rejoués par `verify-site.mjs` sur les exemples affichés des pages d'actes.

## 8. Mesure, menu, registre, référencement

- **Mesure** : `data-ph` sur tout ce qui se clique (`cotations_*`) ; événements explicites de
  l'assistant (`cotations_assistant_*` : lieu, moment, actes cochés, copie) sans âge, sans ALD,
  sans montant ; `ph-sensitive` sur la racine de l'îlot.
- **Registre `/outils`** : « Cotations » passe en ligne (`/outils/cotations`, preuve calculée : nombre
  d'actes de la base et date de vérification) ; « En préparation » ne garde que le contrat.
- **Menu** : « Cotations » entre dans la liste « Outils gratuits » (après le simulateur) et dans la
  colonne du pied (sept liens) ; mesures aux sept largeurs, `MESURE_ENTETE_PIED`.
- **Fils d'Ariane** : la première page sous `/outils/…` fait passer les outils existants au fil
  Accueil › Outils gratuits › outil (conception de /outils, § 7 ; CLAUDE.md « Les outils gratuits ») :
  `/simulateur`, `/guide-declarations` et ses pages, la calculette, `/licence-remplacement` et ses
  fiches, `/guide`. Leur adresse ne change pas ; le changement se prouve par script (seul le fil
  change, à l'écran et dans le `BreadcrumbList`).
- **JSON-LD** : moyeu — `WebApplication` (comme le simulateur), `BreadcrumbList`, `FAQPage` ; pages
  d'actes — `BreadcrumbList`, `FAQPage`, et le type que la revue SEO retiendra.
- `PARTAGE_PAGES`, `STATIC_LASTMOD` (`COTATIONS_LAST_UPDATED_ISO`), `llms.txt`, une ligne par page.
- `verify-site.mjs` : un contrôle des cotations (chaque page d'acte affiche le code et le tarif de
  la base ; chaque exemple affiché est un cas du moteur ; la date de vérification est présente).

## 9. Lots

- **Lot 1 (ce chantier)** : sources et relevés, carte des situations, cas validés, moteur et tests,
  assistant, moyeu, cinq pages d'actes, registre, menu, fils d'Ariane, docs.
- **Ensuite** : d'autres actes (pages par demande), autres spécialités, DOM, indemnités
  kilométriques, et l'application qui lie vers l'outil.

## 10. Mes décisions (à vérifier en lisant)

1. Approche A (assistant + pages d'actes sur base sourcée).
2. Lot 1 limité à la médecine générale, secteur 1 (tarifs opposables), métropole.
3. La base de l'application n'est pas une source ; ses majorations de garde sont un point de
   départ revérifié.
4. Méthode « relevés → fiches → assembleur qui refuse » de la licence, avec contrôle à chaque
   avenant.
5. Les cas d'école validés par toi (médecin) sont la condition de mise en ligne et les tests du moteur.
6. Assistant sur une seule page, pensé remplaçant (« celui que tu remplaces »), gardes régulées
   comprises.
7. Cinq pages d'actes au lot 1 : ECG, frottis, visite à domicile, suture, téléconsultation.
8. « Cotations » dans la liste « Outils gratuits » et le pied ; fils d'Ariane des outils existants
   alignés.
9. Rien sur le patient ni aucun montant vers PostHog.

## 11. Ce qui reste au plan

- Les textes exacts (titres, descriptions, FAQ, lignes d'explication), à signaler dans MIGRATION.md.
- La carte des situations et la liste exacte des actes et majorations du lot 1.
- La forme exacte du moteur (données déclaratives des cumuls, ordre d'application des
  majorations), la maquette de l'assistant et sa mesure au téléphone.
- Le type JSON-LD des pages d'actes.
- Les documents à demander au propriétaire, nommés un par un, et le moment où on les lui demande.
