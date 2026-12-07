# Outil de cotations en médecine générale — conception

Date : 7 décembre 2026. Chantier 2 de la boîte à outils publique (après `/outils`, MIGRATION.md
§ 9.il). Adresses : `/outils/cotations` et une page par acte, `/outils/cotations/<acte>` (règle du
§ 7 de `2026-12-07-page-outils-menu-design.md`). Ce document intègre quatre relectures (§ 12).

## 1. L'intention

Le propriétaire (médecin, fondateur d'Hippodoc) veut « un super outil hyper pertinent et intuitif
pour les cotations », dans la boîte à outils gratuite, d'abord pour la médecine générale. Deux
attentes : **de la valeur** (le médecin repart avec la bonne cotation, sans doute, sans risque
d'indu) et **du trafic par Google**. Sa consigne : « je te fais confiance, fais ce qui te paraît le
plus cohérent ; on doit être dans l'excellence », puis, sur les questions de la relecture : « t'es
le boss ». Les décisions de ce document sont donc les miennes ; elles sont listées en § 11.

### Ce qui fonde les choix

- **Demande** (Keyword Planner, France, décembre 2026 ; variantes additionnées par la revue SEO) :
  ECG ≈ 2 300 (cotation ecg 1 600, deqp003 480) ; consultations longues GL1 à GL3 ≈ 2 000 (codes
  nouveaux depuis le 1er janvier 2026) ; « cotation médecine générale » et variantes ≈ 2 400 ;
  frottis ≈ 1 100 (dont jkhd001 320) ; visite longue (VL) ≈ 1 000 ; dossier MDPH (MPH) ≈ 770 ;
  soins non programmés (SNP, SAS) ≈ 600 ; sortie d'hospitalisation ≈ 590 ; suture ≈ 420 ;
  visite à domicile ≈ 340 ; implant contraceptif ≈ 300 ; garde régulée ≈ 280 ; téléconsultation
  210 ; spirométrie 210 ; certificat de décès 130. ccam (9 900) et ngap (2 900) restent à ameli.
- **Résultats de recherche aujourd'hui** : billets de blog, un PDF syndical de novembre 2023 (G à
  26,50 €), des thèses, le forum d'ameli, souvent aux tarifs périmés. Une page juste, datée et
  sourcée peut gagner.
- **Concurrents** :
  - OMNIPrat (URML Pays de la Loire avec l'Assurance Maladie) : métropole et DROM, tarifs selon le
    secteur, une cinquantaine de fiches dont des associations d'actes (revue experte, d'après son
    site ; à revérifier au plan).
  - CotaMG (outil bénévole d'un généraliste ingénieur, qui ajoute les majorations possibles) ;
    Cotation Santé (application mobile). À revérifier de la même façon.
  - Il faut faire nettement mieux sur trois points qu'aucun ne réunit : chaque ligne prouvée par le
    texte exact et sa page, le point de vue du remplaçant, la finition.
- **Ce qui existe chez nous** :
  - L'ancien guide de l'application (`roshangbd/hippodocfinary`, `src/data/cotations/`, 71 actes)
    n'est **pas une source** : il cite OMNIPrat, a des codes en double au sens différent (MIS,
    CCP), facture des certificats non remboursables en G, et se trompe sur MHP, IFD et le forfait
    décès (revue experte). Liste de contrôle seulement.
  - Les majorations de la permanence des soins régulée de l'application sont sourcées et testées
    (`src/__tests__/pdsa/majorations-officielles.test.ts`) : point de départ, revérifié. Un conflit
    y est à trancher sur le texte : la hausse de 2026 des visites régulées (l'application) contre
    des visites non régulées (une présentation de l'URPS Île-de-France).
- **Accès aux sources** : ameli.fr refuse les lectures automatiques depuis l'environnement de
  travail ; Légifrance est lisible par l'API officielle. Les documents d'ameli seront fournis par le
  propriétaire (étape du plan).

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
1. **L'assistant** : le médecin décrit sa consultation ; l'outil rend ce qu'il saisit dans son
   logiciel (codes, modificateurs, code d'association, indicateur de parcours, tiers payant
   obligatoire), le montant, et pourquoi, ligne par ligne, avec le texte qui l'autorise ; ce qu'il
   ne peut pas ajouter, avec la règle ; ce que la caisse peut lui demander.
2. **Les pages d'actes** du lot 1 (§ 8), qui répondent dès le premier écran à la question tapée et
   embarquent l'assistant pré-rempli.
3. **Le moyeu** `/outils/cotations` : l'assistant et le tableau complet des actes de la base, la
   meilleure page pour « cotation médecine générale ».
4. **Zéro valeur ni règle sans source**, chacune avec sa date d'effet ; date de vérification
   affichée ; contrôle mensuel et à chaque texte nouveau.
5. **Pensé remplaçant** : la relation au médecin traitant se pose du point de vue du remplacé, le
   secteur du remplacé est demandé, les gardes régulées sont couvertes.

**Non-objectifs (lot 1)**
- Les autres spécialités ; les DROM (lot suivant prioritaire : OMNIPrat les couvre) ; le calcul des
  dépassements d'honoraires (l'outil donne le tarif opposable et le dit) ; la recherche de toute la
  CCAM ; toute saisie ou télétransmission ; la part du patient ; la reprise dans l'application.

**Anti-objectifs**
- Une valeur, un cumul ou une condition sans texte qui le prouve, ou faux.
- **Pousser à surcoter** : majoration déduite de l'heure du téléphone, « urgence » cochée par
  défaut, le mieux payé de deux codes choisi à la place du médecin, les mots « optimiser », « manque à
  gagner », « pense à ajouter », tout gain promis.
- Une information sur le patient envoyée à PostHog ; un montant dans un attribut.
- Un outil plus lent ou plus lourd que ceux des concurrents ; une question qui ne change rien.
- Une adresse d'acte mal choisie (figée dès la mise en ligne).

## 3. Contraintes (CLAUDE.md, telles quelles)

- Adresses figées, sans barre finale ; noms d'adresse en français clair, sans code, tarif, année,
  ni « ngap » ou « ccam ».
- Zéro JS client hors îlots d'outils : l'assistant est un îlot React (`client:visible`) avec l'état
  d'attente d'avant hydratation (bloc `ssr` de la feuille) ; tout ce qui porte le référencement est
  dans le HTML statique (tableaux, réponses, plis en `<details>`, rien de fermé par Radix).
- DA 2026 sans classe Tailwind dans les pages ; feuille partagée `src/styles/cotations.css`
  (classes `co-*`) ; **pas de jaune dans l'assistant** (un montant facturé n'est pas « ce qu'il te
  reste ») ; pas de libellés en capitales.
- Contrat SEO, `PARTAGE_PAGES`, `STATIC_LASTMOD`, FAQ = `FAQPage`, `verify-site.mjs`, Lighthouse ≥ 95.
- Vie privée (§ 9.im) : `ph-sensitive` sur la racine de l'îlot ; aucun montant ni attribut patient
  dans un événement ou un attribut.
- Textes nouveaux signalés dans MIGRATION.md (§ 9.io et suivantes) ; registre `src/data/outils.ts`.
- WebKit ; tactile (Chromium `hasTouch`) ; bulle de chat et bannière cookies (premier écran, barre
  collante).

## 4. Les approches

- **A. Assistant + pages d'actes + moyeu, sur une base sourcée et datée (retenue).**
- B. Pages d'actes seules : laisse le vrai problème (cumuls, régimes horaires) au médecin. Écartée.
- C. Reprendre le guide de l'application : base non sourcée et fautive, aucun cumul. Écartée.

## 5. La base

### Sources, par rang
1. **Textes publiés au Journal officiel** : convention médicale du 4 juin 2024 (approuvée par
   l'arrêté du 20 juin 2024) et ses avenants ; décisions de l'UNCAM qui modifient la NGAP ou la CCAM.
2. **Nomenclatures en vigueur** : NGAP datée (ameli) ; CCAM de l'Assurance Maladie (livre I,
   dispositions générales ; livre III, règles de facturation ; fiches des actes avec leurs tarifs).
3. **Documents de l'Assurance Maladie** : tableaux des tarifs, circulaires publiées, cahiers des
   charges régionaux de la permanence des soins (ARS).
4. **Recoupement seulement, jamais seule source** : tables d'incompatibilités de SESAM-Vitale,
   présentations syndicales et d'URPS, OMNIPrat (comparer, ne jamais copier).
- Quand un texte se tait ou que deux lectures existent : l'outil ne tranche pas ; il dit le point
  contesté et donne les deux lectures (« À vérifier »). La pratique du propriétaire ne remplace
  jamais un texte : un désaccord se résout avant la mise en ligne.

### Méthode (celle de la licence, § 9.ia)
- `outils/cotations/sources/` : les documents, datés, avec leur provenance (un document trop lourd
  est remplacé par son adresse, sa date et son empreinte).
- `outils/cotations/releves/` : un relevé par règle — extrait mot pour mot, document, page ou
  article, version.
- `outils/cotations/fiches/` : une fiche par code (libellé, tarif par secteur, conditions, cumuls
  permis et interdits, modificateurs), chaque champ renvoyant à un relevé.
- `node outils/cotations/assembler.mjs` écrit `src/data/cotations/*.ts` et **refuse** une valeur sans
  relevé, un code en double, une règle qu'aucun cas positif et aucun cas négatif n'exerce (§ 7).
- **Dates** : chaque valeur porte `depuis` et, s'il y a lieu, `jusquAu` ; une valeur annoncée et pas
  encore en vigueur est « prévue » (le comité d'alerte peut la suspendre : il a reporté à janvier
  2026 des mesures de juillet 2025). Le moteur calcule à la **date de l'acte**.
- `node outils/cotations/controle-sources.mjs`, chaque mois : interroge le Journal officiel
  (Légifrance) pour toute décision UNCAM, avenant ou arrêté nouveau ; signale aussi la période du
  comité d'alerte (juin). S'il trouve du nouveau, le propriétaire retélécharge les documents d'ameli
  concernés. Le contrôle échoue seul, sans bloquer la construction du site.
- À surveiller dès le lot 1 : l'avenant 1 (consultation de la ménopause, permanence des soins), la
  refonte de la CCAM (codes qui changeront), le comité d'alerte de juin.

### Couverture du lot 1 (fixée par la carte des situations, § 7)
Consultations et visites de base (G, VG et majoration de déplacement, indemnités kilométriques
avec la règle du médecin le plus proche, l'abattement et la majoration de montagne), téléconsultation
(et le parcours de soins qui conditionne sa prise en charge, avec ses exceptions ; les textes de 2024
ne posent pas, pour le médecin, de condition de « patient connu » : NGAP p. 34-35, convention
p. 134-136, relu par la carte), consultations et visites longues (GL1 à GL3,
VL, VSP), consultation initiale du médecin traitant (IMT), dossier MDPH (MPH), sorties
d'hospitalisation (MSH, MIC), examens obligatoires de l'enfant (COE et suivants, par examen),
majorations d'âge et de coordination, régimes horaires (garde régulée CRx/VRx, soins non programmés
du SAS en journée, horaires de garde sans régulation, urgence au sens de la NGAP), et les actes
techniques fréquents avec leurs règles de cumul (ECG, frottis, biopsie cutanée, ponction ou
infiltration articulaire, DIU et implant, spirométrie, sutures et association de deux actes). Les
montants sont ceux des textes, à relever ; aucun n'est écrit ici.

## 6. Ce que voit le médecin

### L'assistant
- **Une page, résultat en direct, aucune question inutile.** Chaque règle déclare les réponses
  qu'elle lit ; une question n'apparaît que si une règle accessible depuis les réponses déjà données
  la lit. Le cas courant montre trois rangées (où, quand, patient) et les actes ; « en ALD »,
  « urgence », « adressé par le 15 ou le SAS », « secteur du remplacé » n'apparaissent que là où ils
  changent une ligne, sous l'appui qui les rend utiles, sans rien déplacer au-dessus.
- **Ordre** : le contexte (où, quand, de garde ou non, date de l'acte : aujourd'hui par défaut),
  puis le patient, puis les actes.
- **Réglages par défaut qui n'ajoutent jamais d'argent** : cabinet, jour ouvré, adulte, pas de garde,
  pas d'urgence ; l'outil montre alors G et son montant, y compris avant l'hydratation. Jamais de
  « nuit » déduite de l'horloge : une suggestion d'un appui (« Il est 23 h 40 : nuit ? »).
- **Le patient vu par le remplaçant** : « Ce patient est… » du remplacé ou le mien ; d'un associé ;
  d'un autre médecin traitant, de passage ; sans médecin traitant (ou moins de 16 ans) ; me choisit
  aujourd'hui comme médecin traitant. Âges par tranches qui changent une règle (dont 2, 6, 16, 26 et
  80 ans) ; un examen obligatoire de l'enfant se choisit (« lequel ? »).
- **Régimes horaires séparés** : « De garde ? », « Adressé par le 15 ou le SAS ? », « Urgence au
  sens de la NGAP ? » (définition affichée, « non » par défaut) ; tranches dont samedi à partir de
  12 h, 19 h–21 h et ponts.
- **Les actes** : les six à huit plus fréquents en pastilles, puis un champ de recherche (noms,
  synonymes, codes). Cocher un acte ouvre sa sous-question (taille et siège d'une suture…).
- **Le résultat**, lisible en trois secondes : une ligne par code — le code (jeton qui ne se coupe
  pas, chiffres tabulaires), une raison de huit mots au plus, le montant ; sous chaque ligne, la
  source en petit ; un appui ouvre l'extrait exact, la version du document et le lien vers sa page.
  Puis le total, à l'encre (pas de jaune). « Ne pas ajouter » : trois codes au plus, ceux qu'on
  ajouterait de bonne foi, barrés, avec la règle. « À vérifier » : des questions oui / non (une
  condition qui change la ligne devient une question). Deux codes valides possibles : les deux, avec
  leurs conditions, sans choisir le mieux payé.
- **Ce qu'on saisit** : exactement ce que prend le logiciel (code d'activité, modificateurs, code
  d'association, indicateur de parcours, tiers payant obligatoire). Bouton « Copier » et copie par
  code ; ce que le collage donne se vérifie dans trois logiciels avant la mise en ligne.
- **« Patient suivant »** : garde le contexte, efface le patient et les actes (la garde).
- **Adresse partageable** : toutes les réponses dans l'adresse, pour envoyer un cas à un confrère.
- **Téléphone** : ciel court (fil d'Ariane, titre en deux lignes, date sous le résultat, pas de
  mascotte sous 1 024 px) ; « où » en contrôle segmenté (« Téléconsultation » doit tenir à 320 px),
  âges en grille, « quand » en deux colonnes ; aucun menu déroulant ; cibles de 44 px. Une barre
  collante en bas (codes, total, « Détail ») tant que le résultat complet est hors écran, à 72 px au
  moins du bord droit ou bulle de chat masquée sur ces pages, jamais sur la bannière cookies, avec
  `scroll-padding-bottom`. **Ordinateur** : deux colonnes, résultat collant à droite.
- **Accessibilité** : boutons radio natifs dans `fieldset` et `legend`, cases pour les actes ; un
  `role="status"` caché, différé, annonce « Cotation : G plus M E G, 35 euros » (pas toute la zone
  en `aria-live`) ; le résultat est une région titrée avec un lien d'évitement ; codes épelés dans
  leur nom accessible ; choix visibles en contrastes forcés ; « Copié » annoncé.
- **Signaler une erreur** : un lien qui ouvre le chat (`data-ouvre-chat`, adresse e-mail en `href`).
- La ligne d'honnêteté, une seule : « Établi d'après la NGAP et la CCAM en vigueur le {date de
  l'acte}, vérifiées le {date}. Les textes font foi ; chaque ligne renvoie au sien. »

### Le moyeu `/outils/cotations`
- `<title>` « Cotations en médecine générale : codes et tarifs {année des données} ».
- Ciel court, l'assistant dans la première feuille (premier écran au téléphone).
- **Le tableau des actes**, statique : code, libellé, tarif, date d'effet, condition en une ligne,
  une ancre par ligne ; les actes qui ont une page y renvoient (code dans le texte du lien).
- « Ce qui a changé » : journal daté des changements de tarifs et de règles.
- « Comment on vérifie » : rang des sources, date, ce qui n'est pas couvert (DROM, secteur 2 :
  tarif opposable seulement).
- Auteur et relecture : le médecin qui a validé, nommé, avec la date (seulement s'il a validé).

### Les pages d'actes
- **Lot 1** : `/outils/cotations/ecg`, `/outils/cotations/consultation-longue` (GL1 à GL3),
  `/outils/cotations/frottis`, `/outils/cotations/visite-longue`, `/outils/cotations/dossier-mdph`,
  `/outils/cotations/visite-a-domicile`.
- **Lot 2** (dans l'ordre de la demande) : suture, soins-non-programmes, teleconsultation,
  spirometrie, implant-contraceptif, certificat-de-deces, garde-regulee ; « sortie-hospitalisation » et
  « majoration-urgence » après vérification que la demande vient de médecins.
- **Une page n'existe que si l'acte a ses propres règles, pièges et exemples** ; sinon il reste une
  ligne du moyeu.
- `<title>` et `<h1>` avec le code : « Cotation ECG (DEQP003) : tarif et cumul avec G ».
- **Premier écran** : une phrase-réponse (code, tarif, cumul avec la consultation, total) ; un petit
  tableau des associations courantes, calculé par le moteur ; « En vigueur depuis … · vérifié le … » ;
  le bouton vers l'assistant. Puis les conditions, les pièges, ce que la caisse peut demander, les
  sources, la FAQ, deux ou trois actes voisins. L'assistant, pré-rempli pour l'acte, est embarqué
  plus bas (`client:visible`) : aucun saut, aucune mauvaise réponse le temps du chargement.
- Le moyeu, lui, applique les réponses de l'adresse avant d'afficher un résultat (état d'attente).

## 7. La carte des situations et les cas d'école

- **La carte** : un tableau des situations couvertes (contexte × patient × actes), chacune avec sa
  cotation attendue et ses sources ; il fixe le périmètre exact du lot 1 et la liste des « ≤ 3
  appuis » (les douze situations les plus fréquentes : enfant, 80 ans et plus, domicile, G + ECG,
  suture, nuit régulée…).
- **Les cas d'école** : environ 150, dont **au moins 40 % négatifs** (cumul interdit, condition non
  remplie, hors champ : DROM, secteur 2 non OPTAM) ; des cas de part et d'autre de chaque changement
  de date. **Chaque cas cite sa source** ; chaque règle est exercée par au moins un cas positif et un
  négatif (l'assembleur le vérifie).
- **Invariants** testés sur toutes les combinaisons : jamais deux codes exclusifs ensemble, jamais une
  majoration sans la réponse qui l'ouvre, jamais une valeur hors de ses dates.
- **Relecture** : un agent spécialiste de la facturation relit chaque cas sur les textes ; le
  propriétaire, médecin, valide les cas de la pratique courante (une cinquantaine, dans un tableau à
  cocher) et y ajoute les rejets réels qu'il a connus. Ses écarts avec OMNIPrat sont examinés un par
  un, sans copier.
- Les cas deviennent les tests du moteur (`node --test`, sans dépendance nouvelle) ; `verify-site.mjs`
  vérifie que chaque exemple affiché par une page est un cas du moteur.
- Le moteur combine librement les règles validées ; une combinaison hors de la base s'affiche
  « non couverte », avec ce qui manque.

## 8. Référencement, mesure, menu, registre

- **JSON-LD** : moyeu — `WebApplication` avec `@id` et offre gratuite (0 €), sans note ; pages
  d'actes — `WebPage` avec `about` → `DefinedTerm` (code), `lastReviewed`, `reviewedBy`, `citation`,
  `BreadcrumbList` ; `FAQPage` (trois à cinq vraies questions) partout. Jamais `Product` ni `Offer`
  pour un tarif.
- **Dates** : `lastmod` et `dateModified` de chaque page tirés des règles qu'elle utilise (pas une
  date commune à toutes les pages) ; « vérifié le » (`lastReviewed`) peut avancer chaque mois,
  `dateModified` seulement quand une valeur ou un texte change.
- **Liens** : `/outils` (« Cotations » en ligne, preuve : nombre de codes et date), le moyeu vers
  chaque page, chaque page vers le moyeu et deux ou trois voisines ; une phrase dans quatre articles
  (`checklist-ultime-medecin-remplacant`, `pdsa-exoneration-gardes-regulees`,
  `maitrise-ton-logiciel-metier-en-30-min`, `outils-numeriques-indispensables-cabinet`), signalée.
- **Registre** : `requete` de l'entrée « cotations » : « cotation médecine générale ».
- **Menu** : « Cotations » entre dans la liste « Outils gratuits » et dans le pied **après le bilan à
  30 jours du simulateur (6 janvier 2027)** si le lancement tombe avant, pour ne pas fausser sa
  mesure ; d'ici là, le moyeu est joint par `/outils`. Mesure aux sept largeurs ; le tiroir doit tenir
  à 390 × 844 sans défiler (sinon, une forme plus courte qui garde tout).
- **Fils d'Ariane** : les outils existants passent à Accueil › Outils gratuits › outil (règle de
  /outils), une semaine après le lancement, preuve par script que seul le fil change.
- **Mesure** : `data-ph` `cotations_*` ; événements de l'assistant sans âge, sans relation au patient,
  sans montant (contexte, actes cochés, copie, « Patient suivant », passage d'une page d'acte à
  l'assistant) ; base Search Console de 28 jours avant le lancement (site entier et requêtes
  contenant cotation, ngap, deqp003, jkhd001) ; indexation demandée le jour même ; points à 2, 4, 8 et
  12 semaines (pages explorées non indexées, position par requête, taux de clic, actes demandés sans
  page) ; cible à 90 jours : chaque page du lot 1 dans les dix premiers, le moyeu dans les vingt.

## 9. Lots

- **Lot 1** : sources et relevés, carte et cas d'école, moteur et tests, assistant, moyeu, six pages
  d'actes, registre ; puis menu et fils d'Ariane aux dates dites en § 8 ; liens des articles.
- **Ensuite** : lot 2 des pages, DROM, « Ce qui change au 1er janvier », contexte gardé sur
  l'appareil, autres spécialités, lien depuis l'application.

## 10. Ce que le propriétaire fournira

- Les documents d'ameli qu'on ne peut lire d'ici (NGAP datée, tableaux de tarifs, fiches CCAM des
  actes couverts), nommés un par un au plan, au moment où ils servent.
- La validation d'une cinquantaine de cas de la pratique courante, et ses rejets réels.
- L'accord pour son nom en « relu par » sur ce qu'il a validé.
- L'export Search Console d'avant le lancement.

## 11. Mes décisions (à vérifier en lisant)

1. Approche A, lot 1 en médecine générale, métropole, tarifs opposables des secteurs 1 et 2 (secteur
   du remplacé demandé), sans calcul des dépassements.
2. La base de l'application n'est pas une source ; ses majorations de garde sont revérifiées.
3. Rang des sources (§ 5) ; un point contesté s'affiche avec ses deux lectures.
4. Chaque valeur datée, moteur à la date de l'acte, valeurs « prévues » à part.
5. Environ 150 cas sourcés, 40 % négatifs ; ta validation porte sur la cinquantaine de cas courants.
6. Questions qui n'apparaissent que si elles changent la réponse ; réglages par défaut sans majoration ;
   aucune majoration tirée de l'horloge.
7. Le patient vu du point de vue du remplacé ; régimes horaires séparés (garde, SAS, urgence).
8. Pas de jaune dans l'assistant ; deux codes possibles affichés tous les deux.
9. Six pages au lot 1 (ECG, consultations longues, frottis, visite longue, dossier MDPH, visite à
   domicile).
10. Menu après le 6 janvier 2027 si le lancement est plus tôt ; fils d'Ariane une semaine après.
11. Rien sur le patient ni aucun montant vers PostHog.

## 12. Les relectures, et ce qu'elles ont changé

- **Relecteur de construction** : moteur qui combine les règles (les cas sont des tests) et état
  « non couvert » ; rang des sources ; mise à jour par le Journal officiel ; menu hors de la fenêtre de
  mesure du simulateur ; tiroir mesuré.
- **Spécialiste de la facturation** : régimes horaires séparés (garde, SAS, urgence) ; relation au
  médecin traitant vue du remplaçant (MCG et MOP non facturables pour les patients du remplacé) et
  secteur du remplacé ; corrections (OMNIPrat couvre les DROM ; majoration de montagne depuis 2026 ;
  l'ATIH n'est pas une source de tarifs ; l'ALD ne change le code que dans quelques cas ; tranches
  d'âge à 16 et 26 ans) ; couverture du lot 1 ; dates et valeurs prévues ; 150 cas dont 40 % négatifs
  et invariants ; vocabulaire interdit ; sortie prête à saisir.
- **SEO senior** : pages du lot 1 rechoisies par la demande additionnée ; code dans le titre ; tableau
  statique du moyeu ; pas de page mince ; dates par page et journal des changements ; types JSON-LD ;
  liens des articles ; fils d'Ariane une semaine après le lancement ; plan de mesure.
- **Webdesigner senior** : questions qui n'apparaissent qu'utiles ; réglages par défaut sans argent et
  ≤ 3 appuis pour les cas fréquents ; jamais l'horloge ; actes en pastilles et recherche ; résultat
  lisible en trois secondes, sources dépliables, pas de jaune ; « Patient suivant » ; téléphone et
  barre collante ; assistant embarqué dans les pages d'actes ; accessibilité.

## 13. Ce qui reste au plan

- La carte des situations et la liste exacte des codes, les textes (titres, FAQ, lignes), la maquette
  de l'assistant et ses mesures, la forme du moteur, les documents à demander et quand.
