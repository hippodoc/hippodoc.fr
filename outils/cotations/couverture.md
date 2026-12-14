# La couverture de la base : chaque code de la page des tarifs a son verdict

Plan 3, tâche 2 (13 décembre 2026 ; MIGRATION.md § 9.iy). Le propriétaire a relevé que le rendez-vous
prévention (RDV) manquait : la liste des codes du lot 1 avait été tirée de la carte (`carte.md`), jamais
rapprochée de la liste entière des codes. Ce fichier fait ce rapprochement pour la page des tarifs des
médecins d'ameli (`ameli-tarifs-mg`, page du 3 décembre 2026, rangée au registre), et le garde :

- `couverture-codes.json` : les codes de la page, tirés du PDF du registre par
  `node outils/cotations/couverture-codes.mjs` (`pdftotext -layout`, chaque ligne « CODE : »), avec
  l'empreinte du PDF lu ;
- l'essai `test/couverture.test.mjs` (dans `npm run test:cotations`) échoue si un code de la page n'a pas
  de ligne ici, si un verdict n'est pas l'un des trois, si une ligne n'a pas de texte cité ou de source, si
  un code « dans la base » n'est pas dans `src/data/cotations/moteur.json`, ou si un code de la base est
  marqué autrement, et si la liste n'est pas tirée du PDF du registre ;
- le contrôle mensuel (`controle-mensuel.md`, § 3 ter ; `controle-sources.mjs`) relit la page des tarifs
  quand une nouvelle version est rangée au registre, et inscrit au journal tout code nouveau sans verdict.

## Les verdicts

- **dans la base** : le code est dans la base (`moteur.json`), avec ses relevés.
- **à ajouter** : un généraliste le cote (la phrase du texte qui le dit est citée), mais il n'est pas
  encore dans la base ; la remarque dit pourquoi, et ce qu'il faudrait pour l'écrire.
- **hors champ** : réservé à une autre spécialité, ou hors du périmètre de l'outil (dépassement
  d'honoraires, patient hospitalisé, IVG sous convention…), avec la phrase qui le dit.

Au 13 décembre 2026 : 144 codes sur la page (un code qui revient, comme CS, TCS ou MN, ne compte qu'une
fois ; APV et AVY, écrits « à domicile » à côté d'APC et d'APY, comptent chacun) ; **58 dans la base**
(50 avant la tâche 2, plus RDV et EPG, puis APC, APV, CSO, CSE, ASE et CTE à la tâche 2b), **0 à ajouter**, **86 hors champ**
(IKS y est passé à la tâche 2b).

Sources : « TAR p. N » est la page N du PDF de la page des tarifs (`ameli-tarifs-mg`) ; « NGAP p. N », la
page de la NGAP du 16 novembre 2026 (`ameli-ngap`) ; un identifiant (`ameli-tarifs-mg-p-2-g`) est un
relevé de `releves/`. Le texte cité est recopié de ces documents ; pour un code de la base, c'est sa ligne
de la page des tarifs.

## Les choix (13 décembre 2026)

- **RDV, rendez-vous prévention** (ajouté). Les conditions ne sont pas dans la NGAP mais dans deux arrêtés
  du Journal officiel, rang 1, lus dans la base ouverte de la DILA et rangés au registre : l'arrêté du
  28 mai 2024 (en vigueur jusqu'au 30 septembre 2026) et l'arrêté du 28 juillet 2026 qui l'abroge
  (« Le présent arrêté entre en vigueur le premier jour du deuxième mois suivant sa parution », JORF du
  2 août 2026 : le 1er octobre 2026). Pour les médecins, leurs phrases sont les mêmes ; chaque règle cite
  les deux. Ce que la base en écrit : 30 € en métropole (« fixé à 30 € en métropole »), aucun dépassement,
  les quatre tranches d'âge (« Entre 18 et 25 ans inclus », 45-50, 60-65, 70-75 : une question,
  `rdvTranche`, parce que la question `age` ne les découpe pas), au cabinet ; le RDV remplace la
  consultation ; « Aucune majoration ne peut être facturée en sus de ces tarifs » (exclusions de toutes les
  majorations) ; un seul complément, « une consultation de base » ou, pour les médecins, le frottis
  (JKHD001) ou l'électrocardiogramme (DEQP003), « dans le cas où un besoin est identifié lors du
  déroulement de l'entretien » (question `rdvConsultation` pour la consultation ; le frottis et l'ECG sont
  les actes cochés) ; tout autre acte : « n'est pas cumulable » (coche l'un ou l'autre) ; une fois par
  tranche d'âge (« À vérifier »). Deux lectures, règle M12 : avec la consultation ajoutée, ses majorations
  (MCG…) ; l'arrêté interdit les majorations « en sus de ces tarifs », sans dire si cela vaut pour la
  consultation : la ligne porte RDV et G, les majorations vont en « Ne pas ajouter », « Non ajoutée : voir
  « À vérifier » ». À domicile (« des frais de déplacement sont facturables dans les conditions prévues par
  les conventions nationales ») et en téléconsultation (le texte n'en dit rien) : non couvert.
- **EPG, examen médical du futur coparent** (ajouté). NGAP p. 123 : « facturé par le médecin avec le code
  prestation EPG », « valorisé comme une consultation de référence à tarif opposable », « pris en charge à
  100% sur le risque maternité », « ne se cumule avec aucune majoration conventionnelle ou définie en
  NGAP ». Au cabinet seulement (« réalisé au cabinet ») ; avec un autre acte coché, non couvert (le texte
  ne dit pas ce qui s'y ajoute).
- **CSO, CSE, ASE, CTE** (ajoutés à la tâche 2b, 14 décembre 2026). Consultations complexes (CCX, 47,50 €) et très
  complexe (CTE, CCE, 60 €) de l'enfant, au cabinet, à tarif opposable. Ce que la base écrit, texte par texte :
  la CSO « réalisée par le médecin traitant de l'enfant » (patient d'un associé ou qui te choisit aujourd'hui : deux
  lectures, non ajoutée, « ? »), « réservée aux enfants de 3 à 12 ans inclus » (une question,
  `enfant3a12`, la question `age` ne coupe pas à 3 et 12 ans), deux par an (« ? ») ; la CSE, une fois par an par
  médecin (« ? »), retour au médecin traitant (« ? ») ; l'ASE à l'entrée du « mineur » ; la CTE, une par enfant, et
  la formation spécifique pour le repérage d'un TND (« ? »). Toutes : pas de MEG, pas de majoration de coordination
  (« n'ouvrent pas droit… », « pas cumulables avec les majorations de coordination »), pas de SNP ni de SHE ;
  au-delà de l'enfance, ⊘ ; de 16 à 25 ans (« enfant » sans borne, « mineur » à 16 ou 17 ans seulement) : non
  ajoutée et « ? » ; à domicile : non couvert (le texte parle d'une consultation) ; en téléconsultation : ⊘ (mémo
  de télémédecine) ; avec un autre acte, quand la consultation est due : non couvert (seul l'acte le plus élevé est noté, et les
  consultations complexes « ne se cumulent pas entre elles » : l'outil n'écrit pas ces paires) ; quand elle n'est pas
  due, G et l'acte. **Écart voulu avec la CCP** : la CCP a ses paires avec chaque acte de la CCAM (exclusions « seul l'acte
  le plus élevé », et les règles « -enfant » des gestes articulaires, du DIU, du frottis et de la biopsie) ; pour les
  quatre consultations, ces paires sont « non couvert » plutôt qu'écrites à moitié. MSH et MIC (« ? » des consultations
  complexes) ne peuvent pas être sur une ligne avec elles : elles demandent l'acte `apres-hospit`, qui rend la
  consultation non couverte quand elle est due ; en garde régulée : non couvert,
  comme la CCP.
- **APC, APV, avis ponctuel de consultant** (ajoutés à la tâche 2b). La NGAP (article 18 B, p. 78-81) l'ouvre aux
  « médecins spécialistes qualifiés en médecine générale par l'Ordre des médecins, agissant à titre de consultants, à
  la demande explicite du médecin traitant ». La base : APC au cabinet, APV au domicile (premier patient du
  déplacement, ou patient suivant d'un établissement), 60 € ; patient d'un autre médecin traitant (`relation` =
  `autre-mt`) qui l'a demandé (nouvelle question `avisDemandeMt`, « non » par défaut) ; son propre patient, un
  patient sans médecin traitant ou qui le choisit : ⊘ ; patient d'un associé : non couvert ; la règle des 4 mois,
  avant et après, les conclusions écrites, les soins protocolisés : « ? » (l'outil ne peut pas le savoir) ;
  MCG : ⊘ (l'article 2 bis la réserve aux consultations du parcours qu'il liste, et l'article 18 B exclut les « prises en
  charge protocolisées (soins itératifs) ») ; autres majorations et indemnités de déplacement : deux lectures (une
  majoration n'est pas un « acte »), non ajoutées (M12) ; question `avisDemandeMt` « à préciser » par défaut (G et « ? ») ;
  avec un autre acte, seulement quand l'avis est dû (sinon G et l'acte, ⊘ APC) ; biopsie QZHA001 : à 50 % ; ECG ou frottis : non couvert (« dans ce cas, l'acte technique est tarifé à 50% »
  se lit pour les biopsies seules ou pour toutes les exceptions) ; un autre acte : non couvert (non-cumul, et la
  dérogation b) pour les actes nécessaires au diagnostic) ; en téléconsultation : ⊘.
- **IKS** (hors champ, à décider, tâche 2b) : l'indemnité « à pied ou à ski » ; la base devrait demander le mode de
  déplacement à chaque visite avec des IK, une question de plus pour toutes les visites.
- **IVG médicamenteuse en ville (IC, ICS, JC, JCS, IPE, FHV, FMV, IVE)** : hors champ. Un généraliste les
  cote, mais seulement « dans le cadre d'une convention passée avec un établissement de santé » (note (3),
  « Tarif non conventionnel ») ; FHV et FMV sont des forfaits, pas une consultation. À décider par le
  propriétaire s'il veut un chantier IVG.
- **C, V, TC, COV, COA** : hors champ, le périmètre de l'outil est le tarif opposable (carte, § 1) ; ce sont
  les codes du secteur 2 sans OPTAM qui dépasse.

## La NGAP au-delà de la page des tarifs

La page des tarifs ne porte pas tout : la NGAP a d'autres codes (lettres clés et codes prestations, annexe 2,
p. 226 et suivantes). Ceux qu'un généraliste cote au cabinet sont, au 13 décembre 2026, sur la page des
tarifs ou dans la base (consultation et visite, examens de l'enfant, consultations longues et complexes,
téléconsultation et téléexpertise, majorations). Ce rapprochement-là n'est pas gardé par un essai : la NGAP
n'a pas de liste de codes qui se lise d'une seule façon. Il se refait à chaque nouvelle version de la NGAP
(contrôle mensuel, § 5).

## Les plaquettes de MG France (14 décembre 2026)

Le propriétaire a apporté les plaquettes « Cotation pratique du spécialiste en médecine générale » de MG France
(métropole et DROM, tarifs « au 1er janvier 2026 », registre : `mgfrance-plaquette-metropole-2026`,
`mgfrance-plaquette-drom-2026`, rang 4). Elles servent de liste de contrôle et de recoupement, jamais de source :
chaque code ajouté l'est d'après la CCAM version 85 (`ameli-ccam-complete`), daté par l'annexe 24 (`ameli-ccam-annexe-24`,
colonne « au 01/07/25 », P16) et coté par le livre III de la CCAM et l'article 11 A de la NGAP. Les codes de la plaquette de
métropole qui n'étaient pas dans la base, avec leur verdict (la plaquette DROM porte les mêmes codes, aux tarifs des DROM,
hors du périmètre) ; liste à puces, hors du tableau de la page des tarifs que garde l'essai :

- **Ajoutés à la base** (fiche `actes-du-cabinet.json`, cas `k-actes-du-cabinet.json`), au cabinet, du lundi au samedi
  midi de 8 h à 20 h, sans autre acte coché, sans adressage du SAS ou du 15 : `CAGD001` et `CAGD002` (bouchons d'oreille),
  `AHLB006` (canal carpien), `ALQP003` et `ALQP006` (tests d'évaluation), `CDRP002` et `BLQP010` (dépistage de la
  surdité, vision binoculaire), `MADP001`, `MEEP002`, `MFEP001`, `MZMP001`, `MGMP001`, `NFMP001`, `NFMP002`, `NGMP001`,
  `NGMP002` (contentions, attelles, réductions), `MJPA010`, `EGFA007`, `QAGA003`, `GABD002` (panaris, thrombose
  hémorroïdaire, corps étranger, tamponnement nasal). Aucun n'est dans les dérogations de cumul de la CCAM (livre III,
  article III-3 A, points 1 à 13) : avec la consultation, seul l'acte le plus élevé (NGAP, article 11 A). La nuit, le
  week-end, à domicile, adressé par le SAS ou le 15, avec un autre acte : non couvert, la raison le dit.
- **Ajouté, correction d'une ligne existante** : `YYYY490`, « Supplément pour électrocardiographie réalisée au domicile du
  patient » (V85 l. 30612, 9,60 €, A24 p. 253), « en dehors de tout établissement de soins » (l. 30613) ; la plaquette
  l'écrit avec VG + MD + DEQP003, la base ne l'avait pas. Une question, `ecgDomicile` (chez le patient, ou en établissement
  pour personnes âgées : deux lectures, non ajouté, « ? »).
- **À fournir par le propriétaire** : `K9`, `K16` (brûlures, NGAP p. 97 : « Nettoyage ou pansement d'une brûlure », K 9 et
  K 16, majorés de 50 % pour la face ou les mains). La NGAP ne donne que le coefficient et la page des tarifs la valeur de
  la lettre (1,92) ; aucun document de rang 1 à 3 du registre n'écrit 17,28 € ni 30,72 € (`consigne-releve.md`, règle 2 ;
  la plaquette les écrit, rang 4). Il faudrait un mémo ou un tableau d'ameli qui écrive ces montants.
- **Hors champ, à décider** : les échographies `ZCQM008`, `GFQM001`, `ZCQM003`, `JAQM003`, `JDQM001`, `QZQM001`,
  `PBQM002` et `JNQM001` (échographie de datation de la grossesse), et `GLQP007` (polygraphie respiratoire nocturne) :
  appareil, formation et compte rendu que l'outil ne peut pas demander honnêtement (la plaquette elle-même pose des
  « pré requis » : assurance, formation, appareil homologué, compte rendu complet) ; les échographies ont leurs propres
  règles d'association (livre III, article III-3 B 2 d), et la dérogation de cumul de `GFQM001` (point 13) ne vaut que pour
  les pneumologues. `CERP002` (« Séance de rééducation de la fonction vestibulaire labyrinthique », V85 l. 3950 ; la
  plaquette le range en neurologie) : une rééducation en séances. `QZFA036` avec le forfait `FSD` (exérèse de lésion
  superficielle, « Forfait Sécurité Dermatologie », 45 €, livre III) : le forfait demande l'anesthésie locale et une liste
  d'actes du livre II, et « les actes à visée esthétique ne peuvent pas être facturés » (V85 l. 27743). `YYYY010`
  (traitement de premier recours de détresse) : « facturé dans les situations où l'intervention du médecin est suivie d'un
  passage aux urgences et/ou d'une hospitalisation », sans autre acte technique que l'ECG (V85 l. 30154) ; rarement au
  cabinet, à décider. Les modificateurs `P`, `S`, `U`, `F` de la CCAM (nuit, dimanche) : hors du lot 1 (carte, N5). Le
  certificat de décès (100 €, plaquette p. 9) : un forfait hors NGAP et hors CCAM, aucun document du registre.
- **À décider (ronde 1)** : les immobilisations initiales de fracture sans réduction, que les subdivisions 13.05.01 et 14.05.01
  excluent des contentions et attelles ajoutées (« À l'exclusion de : immobilisation initiale de fracture sans réduction »,
  V85 l. 24340, l. 26592) et qui ont leurs propres codes (13.02.07.03, 14.02.07.04 : par exemple `MZMP004`, appareil rigide du
  poignet et/ou de la main, 30,30 € / 26,35 €, V85 l. 23320 ; `NZMP014`, appareil rigide cruropédieux, 32,52 € / 28,45 €,
  V85 l. 25468). Les contentions de la base portent un « ? » « pas pour l'immobilisation initiale d'une fracture ».
- **Déjà dans la base sous un autre nom** : `MTX`, `CCX`, `CCE` (codes prestations de MIS et PIV, de CSO et CSE, de MPH),
  `IKS` (hors champ, à décider, plus bas).

## Le tableau

| Code | Verdict | Ce que dit le texte | Source | Remarque |
|---|---|---|---|---|
| G | dans la base | « G : consultation pour le médecin généraliste ou spécialiste de médecine générale (1) » | ameli-tarifs-mg-p-2-g | |
| VG | dans la base | « VG : visite pour les médecins généralistes ou spécialiste de médecine générale (1) » | ameli-tarifs-mg-p-2-vg | |
| CS | hors champ | « hormis pédiatre, gériatre, gynécologue médicale, MPR, psychiatre, neurologue, de médecine générale » | TAR p. 2 | Le généraliste cote G et VG. |
| VS | hors champ | « hormis pédiatre, gériatre, gynécologue médicale, MPR, psychiatre, neurologue, de médecine générale » | TAR p. 2 | Le généraliste cote G et VG. |
| CNP | hors champ | « consultation pour les psychiatres et les neurologues » | TAR p. 3 | une autre spécialité |
| VNP | hors champ | « consultation pour les psychiatres et les neurologues » | TAR p. 3 | une autre spécialité |
| CEH | hors champ | « consultation ou visite pour les pédiatres » | TAR p. 3 | une autre spécialité |
| CEK | hors champ | « consultation ou visite pour les pédiatres » | TAR p. 3 | une autre spécialité |
| CEG | hors champ | « consultation ou visite pour les pédiatres » | TAR p. 3 | une autre spécialité |
| CP | hors champ | « consultation ou visite pour les psychiatres (2) ou neurologues (2) » ; « CP 0,8 : prise en charge intensive continue d'un épisode de décompensation psychique » | TAR p. 3 et 5 | une autre spécialité |
| TCH | hors champ | « Acte de téléconsultation du pédiatre » | TAR p. 3 | une autre spécialité |
| TCK | hors champ | « Acte de téléconsultation du pédiatre » | TAR p. 3 | une autre spécialité |
| TCS | hors champ | « Acte de téléconsultation du médecin spécialiste (1) - hors psychiatrie, neurologie et gynécologie médicale (code spécialité 70 ou 79, de médecine générale) » | TAR p. 3 | Le généraliste cote TCG. |
| APC | dans la base | « APC (ou APV à domicile) : avis ponctuel de consultant hors gériatre, psychiatre ou neurologue » | ameli-tarifs-mg-p-3-apc | Ajouté le 14 décembre 2026 (tâche 2b, § « Les choix ») ; conditions : NGAP p. 78-81, article 18 B (ameli-ngap-p-80-art-18-b-champ-a : « médecins spécialistes qualifiés en médecine générale par l’Ordre des médecins, agissant à titre de consultants, à la demande explicite du médecin traitant »). |
| APV | dans la base | « APC (ou APV à domicile) : avis ponctuel de consultant hors gériatre, psychiatre ou neurologue » | ameli-tarifs-mg-p-3-apc | Ajouté le 14 décembre 2026 (tâche 2b) ; « APV : Avis ponctuel de consultant pour une visite au domicile du malade » (ameli-ngap-p-81-art-18-b-apc-apv). |
| APY | hors champ | « APY: Avis ponctuel de consultant pour une consultation au cabinet d'un psychiatre, neuropsychiatre, d'un neurologue ou d’un gériatre » | NGAP p. 81, art. 18 B | une autre spécialité |
| AVY | hors champ | « APY: Avis ponctuel de consultant pour une consultation au cabinet d'un psychiatre, neuropsychiatre, d'un neurologue ou d’un gériatre » | NGAP p. 81, art. 18 B | une autre spécialité |
| APU | hors champ | « avis ponctuel de consultant par un professeur des universités-praticien hospitalier » | TAR p. 4 | Réservé aux PU-PH. |
| CEP | hors champ | « consultation de recours au pédiatre sur adressage écrit du service de protection maternelle et infantile (PMI) » | TAR p. 4 | une autre spécialité |
| COD | dans la base | « COD : examen obligatoire de l’enfant de 0 à moins de 6 ans pour les médecins généralistes (1) » | ameli-tarifs-mg-p-4-cod | |
| COB | dans la base | « COB : examen obligatoire de l’enfant de 6 ans et plus pour les médecins généralistes (1) » | ameli-tarifs-mg-p-4-cob | |
| COH | hors champ | « examen obligatoire de l’enfant […] pour les pédiatres » | TAR p. 4-5 | Le généraliste cote COD, COB ou COE. |
| COK | hors champ | « examen obligatoire de l’enfant […] pour les pédiatres » | TAR p. 4-5 | Le généraliste cote COD, COB ou COE. |
| COG | hors champ | « examen obligatoire de l’enfant […] pour les pédiatres » | TAR p. 4-5 | Le généraliste cote COD, COB ou COE. |
| COV | hors champ | « pour les médecins généralistes (2) » ; note (2) : « Médecin secteur 2 non optam en cas de non respect du tarif opposable (avec dépassement) » | TAR p. 4-5 et p. 24 | Hors du périmètre : l’outil cote au tarif opposable (carte, § 1, « Le périmètre » ; aide de `secteur`). |
| COA | hors champ | « pour les médecins généralistes (2) » ; note (2) : « Médecin secteur 2 non optam en cas de non respect du tarif opposable (avec dépassement) » | TAR p. 4-5 et p. 24 | Hors du périmètre : l’outil cote au tarif opposable (carte, § 1, « Le périmètre » ; aide de `secteur`). |
| COJ | hors champ | « examen obligatoire de l’enfant […] pour les pédiatres » | TAR p. 4-5 | Le généraliste cote COD, COB ou COE. |
| COE | dans la base | « COE : consultation pour les 3 examens obligatoires de l’enfant donnant lieu à certificat : (prévue à l’article 14.9 de la NGAP) » | TAR p. 5 | |
| U03 | hors champ | « consultation du médecin urgentiste […] exerçant dans un service d’urgence privé » | TAR p. 5 | Service d’urgence, hors cabinet. |
| U45 | hors champ | « consultation du médecin urgentiste […] exerçant dans un service d’urgence privé » | TAR p. 5 | Service d’urgence, hors cabinet. |
| CDE | hors champ | « réalisée au cabinet par un médecin spécialiste en dermatologie » | TAR p. 5 | une autre spécialité |
| C | hors champ | « C : consultation au cabinet du médecin (2) » ; note (2) : « Médecin secteur 2 non optam en cas de non respect du tarif opposable (avec dépassement) » | TAR p. 5 et p. 24 | Hors du périmètre : dépassement d’honoraires (carte, § 1, « Le périmètre »). |
| V | hors champ | « V : visite au domicile du malade du médecin (2) » ; note (2) : « Médecin secteur 2 non optam en cas de non respect du tarif opposable (avec dépassement) » | TAR p. 5 et p. 24 | Hors du périmètre : dépassement d’honoraires (carte, § 1, « Le périmètre »). |
| TCG | dans la base | « TCG : acte de téléconsultation du médecin généraliste (1) » | ameli-tarifs-mg-p-6-tcg | |
| TC | hors champ | « TC : acte de téléconsultation du médecin généraliste (2) » ; note (2) : « avec dépassement » | TAR p. 6 et p. 24 | Hors du périmètre : dépassement d’honoraires (carte, § 1). Les autres lignes TC sont de spécialistes. |
| TE2 | dans la base | « TE2 : acte de téléexpertise d’un médecin ou d’une sage-femme sollicité par un autre professionnel de santé (prévu à l’article 14.9.4 de la NGAP) » | ameli-tarifs-mg-p-6-te2 | |
| RQD | dans la base | « RQD : acte de demande d’une téléexpertise par un professionnel de santé auprès d’un médecin ou d’une sage-femme (prévue à l’article 14.9.6 de la NGAP) » | ameli-tarifs-mg-p-7-rqd | |
| MCY | hors champ | « consultation réalisée au cabinet par un psychiatre » | TAR p. 7 | une autre spécialité |
| CSC | hors champ | « par un médecin spécialiste en pathologie cardiovasculaire » | TAR p. 7 | une autre spécialité |
| CCP | dans la base | « CCP : première consultation de santé sexuelle, de contraception et de prévention des maladies sexuellement transmissibles (prévue à l’article 14.8 de la NGAP) » | TAR p. 7 | |
| CSO | dans la base | « CSO : consultation de suivi et coordination de la prise en charge des enfants de 3 à 12 ans en risque avéré d’obésité par le médecin traitant » | ameli-tarifs-mg-p-7-cso | Ajouté le 14 décembre 2026 (tâche 2b) ; NGAP p. 55, article 15.8. |
| ASE | dans la base | « ASE : consultation complexe à l’entrée du mineur dans le dispositif de protection de l’enfance » | ameli-tarifs-mg-p-7-ase | Ajouté le 14 décembre 2026 (tâche 2b) ; NGAP p. 54, article 15.8. |
| CSE | dans la base | « CSE : consultation de suivi et de coordination de la prise en charge d’un enfant autiste par un généraliste, pédiatre ou psychiatre » | ameli-tarifs-mg-p-7-8-cse | Ajouté le 14 décembre 2026 (tâche 2b) ; NGAP p. 56, article 15.8. Code prestation : CCX (NGAP, rang 2) ; le mémo de facturation d’ameli écrit « code CCE pour FSP » (rang 3) : la NGAP l’emporte. |
| CSM | hors champ | « Cette consultation réalisée par pédiatre doit donner lieu à l’inscription dans le dossier médical du patient du code consultation CSM. » | NGAP p. 55, art. 15.8 | une autre spécialité |
| CBX | hors champ | « des médecins stomatologistes et spécialistes en chirurgie orale ou maxillo-faciale » | TAR p. 8 | une autre spécialité |
| VL | dans la base | « VL : consultation très complexe réalisée au domicile du patient (prévue à l’article 15.2.3 de la NGAP) » | ameli-tarifs-mg-p-8-vl | |
| VSP | dans la base | « VSP : consultation très complexe réalisée au domicile du patient pour soins palliatifs par le médecin traitant (prévue à l’article 15.2.3 de la NGAP) » | ameli-tarifs-mg-p-8-vsp | |
| IMT | dans la base | « IMT : consultation initiale d’inscription d’un médecin en tant que médecin traitant pour un patient relevant d’une affection longue durée exonérante (prévue à l’article 18.2 de la NGAP) » | TAR p. 8 | |
| GL1 | dans la base | « GL1 : consultation longue du médecin traitant pour les patients de plus de 80 ans - consultation de sortie d'hospitalisation » | TAR p. 8 | |
| GL2 | dans la base | « GL2 : consultation longue du médecin traitant pour les patients de plus de 80 ans - consultation de déprescription de patients hyperpolymédiqués » | TAR p. 9 | |
| GL3 | dans la base | « GL3 : consultation longue du médecin traitant pour les patients de plus de 80 ans - consultation d'orientation vers un parcours médicosocial » | TAR p. 9 | |
| EPH | hors champ | « Consultation très complexe de prise en charge d’un enfant présentant une pathologie chronique grave ou un handicap neurosensoriel sévère nécessitant un suivi régulier par le pédiatre ou par le médecin spécialiste en médecine physique et réadaptation. » | NGAP p. 69, art. 15.9 | une autre spécialité |
| CGP | hors champ | « Cette consultation réalisée par le pédiatre doit donner lieu à l’inscription dans le dossier médical du patient du code consultation CGP. » | NGAP p. 70, art. 15.9 | une autre spécialité |
| CTE | dans la base | « CTE : consultation de repérage des signes de trouble du neurodéveloppement » ; « CTE : consultation de repérage d’un trouble de la relation précoce parents-enfant » | ameli-tarifs-mg-p-9-cte-tnd, ameli-tarifs-mg-p-9-cte-relation | Ajouté le 14 décembre 2026 (tâche 2b) ; NGAP p. 71, article 15.9. |
| MPH | dans la base | « MPH : consultation très complexe dans le cadre de l’amélioration de la prise en charge des personnes avec handicap ou des personnes en perte d'autonomie » | TAR p. 9 | |
| STH | hors champ | « STH : forfait de surveillance thermal (prévu au titre XV chapitre 4, article 2 de la NGAP) » | TAR p. 9 | Hors champ, à décider : la carte ne le cite pas ; c’est le forfait du médecin qui surveille une cure thermale, une activité de station thermale et non de cabinet de médecine générale, qu’aucune question de l’outil ne décrit. |
| HS | hors champ | « L’honoraire de surveillance HS est un forfait journalier versé au médecin par patient hospitalisé pour lequel il assure la surveillance. » | NGAP p. 84 | Patient hospitalisé : hors du périmètre (carte, § 1, « Le périmètre » : « Patient non hospitalisé »). |
| RNO | hors champ | « bilan visuel réalisé à distance en coopération entre orthoptiste et ophtalmologiste » | TAR p. 10 | une autre spécialité |
| K | hors champ | « K : actes de chirurgie et de spécialité pratiqués par le médecin (prévu à l’article 2.1 de la NGAP) » (valeur de la lettre : 1,92) | TAR p. 10 | Hors champ, à décider : la carte ne le cite pas. La page ne donne que la valeur de la lettre clé ; un acte coté par coefficient n’entre dans la base que si son montant est écrit (consigne-releve.md, règle 2), et aucun acte du lot ne se cote en K (les actes techniques du généraliste sont à la CCAM). |
| ORT | hors champ | « traitements d’orthopédie dento-faciale » | TAR p. 10 | une autre spécialité |
| KMB | hors champ | « utilisée exclusivement par le médecin biologiste » | TAR p. 10 | une autre spécialité |
| BDE | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| BDA | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| BDB | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| BDD | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| BDP | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| EPG | dans la base | « EPG : examen médical du futur coparent réalisé au cabinet défini à l'article L. 2122-3 du code de santé publique réalisé par le médecin généraliste » | ameli-tarifs-mg-p-11-epg | Ajouté le 13 décembre 2026 (§ « Les choix ») ; conditions : NGAP p. 123 (ameli-ngap-p-123-titre-xi-ch-2-epg). |
| RDV | dans la base | « RDV : rendez-vous prévention (tarif par arrêté) » | ameli-tarifs-mg-p-11-rdv | Ajouté le 13 décembre 2026 (§ « Les choix ») ; conditions : arrêtés du 28 mai 2024 et du 28 juillet 2026 (jo-arrete-2024-05-28-rdv-prevention, jo-arrete-2026-07-28-rdv-prevention). Nomenclature : `NGAP` dans la base, faute d’autre valeur (le type `Code` n’admet que `NGAP` ou `CCAM`) ; le code est un code prestation fixé « par arrêté », hors NGAP, ce que dit le libellé de la page (« tarif par arrêté ») et le tableau du moyeu. |
| Z | hors champ | « Z pour les stomatologistes » | TAR p. 11 | une autre spécialité |
| IC | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| ICS | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| JC | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| JCS | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| IPE | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| FHV | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| FMV | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| IVE | hors champ | note (3) : « Tarif non conventionnel. Pour les praticiens, centres de santé ou centres de planification ou d'éducation familiale pratiquant les IVG médicamenteuses dans le cadre d'une convention passée avec un établissement de santé. » | TAR p. 11-12 et p. 24 | Le généraliste peut les coter, mais seulement sous convention avec un établissement : un fait que l’outil ne demande pas, et un forfait (FHV, FMV) qui n’est pas une consultation. Hors du lot ; à décider (propriétaire). |
| NFP | hors champ | « majoration pour les enfants de 0 à 2 ans pour les pédiatres (2) » | TAR p. 13 | une autre spécialité |
| MP | hors champ | « majoration des psychiatres » | TAR p. 13 | une autre spécialité |
| MVU | hors champ | « lorsque le passage est suivi de l’hospitalisation du patient de plus de 75 ans qui arrivent dans le service d’urgence » | TAR p. 13 | Service d’urgence. |
| MCE | hors champ | « par les spécialistes en endocrinologie et en médecine interne » | TAR p. 13 | une autre spécialité |
| MPF | hors champ | « par le psychiatre et pédopsychiatre » | TAR p. 13-14 | une autre spécialité |
| MAF | hors champ | « par le psychiatre et pédopsychiatre » | TAR p. 13-14 | une autre spécialité |
| SHE | dans la base | « SHE : majoration pour prise en charge du patient entre 19 h et 21 h sur demande de la régulation SAS en sus de la cotation SNP ou sur demande de la régulation médicale en sus de la MRT » | ameli-tarifs-mg-p-14-she | |
| MVR | dans la base | « MVR : majoration visite rapide - médecin intervenant au domicile du patient dans les 24 heures suivant l'appel de la régulation du SAS » | ameli-tarifs-mg-p-14-mvr | |
| MHP | dans la base | « MHP : majoration hors urgence durant les horaires de PDSA (non cumulable avec les majorations de PDSA pour les actes régulés ou avec les majorations F, MN, MM pour les actes non régulés) » | ameli-tarifs-mg-p-14-mhp | |
| MEG | dans la base | « MEG : majoration enfant du médecin généraliste pour la prise en charge des enfants jusqu’à 6 ans (prévue à l’article 14.7 de la NGAP) » | ameli-tarifs-mg-p-14-meg | |
| MOP | dans la base | « MOP : majoration personnes âgées du médecin non traitant (prévue à l’article 15.2.5 de la NGAP) (6) » | ameli-tarifs-mg-p-14-15-mop | |
| MCS | hors champ | « majoration de coordination du spécialiste (1) (hors psychiatrie, neurologie) » | TAR p. 15 | Le généraliste cote MCG (dans la base). |
| MCC | hors champ | « majoration de coordination cardiologues » | TAR p. 15 | une autre spécialité |
| MCG | dans la base | « MCG : majoration de coordination généraliste (1) » | ameli-tarifs-mg-p-15-mcg | |
| MUT | dans la base | « MUT : majoration d’urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés » | ameli-tarifs-mg-p-15-mut | |
| MCU | dans la base | « MCU : majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés » | ameli-tarifs-mg-p-15-mcu | |
| MRT | dans la base | « MRT : majoration du médecin traitant pour la consultation réalisée en urgence sur demande du centre de régulation médicale des urgences (prévue dans la convention médicale) » | ameli-tarifs-mg-p-15-mrt | |
| MIC | dans la base | « MIC : majoration pour une consultation longue et complexe par le médecin traitant d’un patient insuffisant cardiaque après hospitalisation pour décompensation cardiaque (prévue à l’article 15.5 de la NGAP) » | ameli-tarifs-mg-p-15-16-mic | |
| MSH | dans la base | « MSH : majoration pour la consultation de suivi de sortie d’hospitalisation de court séjour des patients à forte comorbidité par le médecin traitant (prévue à l’article 15.5- B de la NGAP) » | ameli-tarifs-mg-p-16-msh | |
| MTA | hors champ | « par les médecins spécialistes ou qualifiés en médecine physique et réadaptation » | TAR p. 16 | une autre spécialité |
| BDH | hors champ | « examen de prévention bucco-dentaire » ; « supplément à l'EBD » | TAR p. 10-11 et 16 | Actes de chirurgien-dentiste. |
| PTG | hors champ | « par un médecin spécialiste en médecine vasculaire, un médecin spécialiste en pathologie cardiovasculaire, un médecin gynécologue ou gynécologue-obstétricien » | NGAP p. 60 | une autre spécialité |
| POG | hors champ | « par un ophtalmologue » | NGAP p. 64 | une autre spécialité |
| PEG | hors champ | « par un endocrinologue, un gynécologue, un gynécologue-obstétricien » | NGAP p. 66 | une autre spécialité |
| MCT | hors champ | « par un spécialiste de médecine physique et réadaptation, un neurologue ou un pédiatre avec une compétence spécifique en neurologie » | NGAP p. 63 | une autre spécialité |
| MCA | hors champ | « par un pneumologue ou un pédiatre avec une compétence spécifique en pneumologie » | NGAP p. 61 | une autre spécialité |
| PPR | hors champ | « par un rhumatologue » | NGAP p. 61 | une autre spécialité |
| PPN | hors champ | « par un neurologue ou un pédiatre avec une compétence spécifique en neurologie » | NGAP p. 62 | une autre spécialité |
| MPS | hors champ | « Majoration MPS pour une consultation complexe de prise en charge d’un couple dans le cadre de la stérilité, par un gynécologue ou un gynécologue-obstétricien » | NGAP p. 57 | une autre spécialité |
| TCA | hors champ | « anorexie mentale par un endocrinologue ou un pédiatre ; ou obésité morbide par un endocrinologue » | NGAP p. 58 | une autre spécialité |
| MPT | hors champ | « par un pneumologue ou par un médecin spécialiste des maladies infectieuses et tropicales » | NGAP p. 59 | une autre spécialité |
| SGE | hors champ | « par un rhumatologue, un spécialiste de médecine physique et réadaptation ou un chirurgien » | NGAP p. 59 | une autre spécialité |
| MMF | hors champ | « par un pneumologue ou par un médecin spécialiste des maladies infectieuses et tropicales » | NGAP p. 60 | une autre spécialité |
| SLA | hors champ | « par un neurologue ou un spécialiste de médecine physique et de réadaptation » | NGAP p. 63 | une autre spécialité |
| MSP | hors champ | « Majoration MSP de suivi par le pédiatre » | NGAP p. 64 | une autre spécialité |
| MIS | dans la base | « MIS : majoration pour consultation initiale d’information du patient et de mise en place d’une stratégie thérapeutique pour les patients atteints de cancer ou de pathologie neurologique grave ou neurodégénérative ou d’un trouble du neurodéveloppement » | ameli-tarifs-mg-p-18-19-mis | |
| PIV | dans la base | « PIV : majoration pour consultation initiale d’information et organisation de la prise en charge en cas d’infection par le VIH » | ameli-tarifs-mg-p-19-piv | |
| MAV | hors champ | « par un rhumatologue, un médecin de médecine interne, ou un dermatologue » | NGAP p. 76 | une autre spécialité |
| MPB | hors champ | « par un rhumatologue, un dermatologue, un médecin interniste ou un gastro-entérologue » | NGAP p. 75 | une autre spécialité |
| MMM | hors champ | « par un gynécologue-obstétricien ou un gynécologue » | NGAP p. 73 | une autre spécialité |
| CPM | hors champ | « par le chirurgien pédiatrique » | NGAP p. 73 | une autre spécialité |
| IGR | hors champ | « par un médecin néphrologue » | NGAP p. 72 | une autre spécialité |
| MIA | hors champ | « par un neurologue ou par un ophtalmologue » | NGAP p. 77 | une autre spécialité |
| MA | hors champ | « majoration forfaitaire de sujétion particulière pour l’ensemble des actes liés à chaque accouchement réalisé la nuit, le dimanche et les jours fériés (NGAP titre XI, chapitre II) » | TAR p. 20 | Accouchement : hors du lot. |
| MG | hors champ | « majoration forfaitaire de sujétion particulière pour l’ensemble des actes liés à chaque accouchement réalisé la nuit, le dimanche et les jours fériés (NGAP titre XI, chapitre II) » | TAR p. 20 | Accouchement : hors du lot. |
| CRN | dans la base | « CRN : majoration de permanence des soins spécifique de nuit 20 h-0 h/6 h-8 h en cas de consultation au cabinet dans le cadre de la régulation » | ameli-tarifs-mg-p-20-crn | |
| VRN | dans la base | « VRN : majoration de permanence des soins spécifique de nuit 20 h-0 h/6 h-8 h en cas de visite dans le cadre de la régulation » | ameli-tarifs-mg-p-20-21-vrn | |
| CRM | dans la base | « CRM : majoration spécifique de permanence des soins de milieu de nuit 0 h - 6 h en cas de consultation au cabinet dans le cadre de la régulation » | ameli-tarifs-mg-p-21-crm | |
| VRM | dans la base | « VRM : majoration spécifique de permanence des soins de milieu de nuit 0 h-6 h en cas de visite dans le cadre de la régulation » | ameli-tarifs-mg-p-21-vrm | |
| CRD | dans la base | « CRD : majoration spécifique de permanence des soins de dimanche et jours fériés en cas de consultation au cabinet dans le cadre de la régulation » | ameli-tarifs-mg-p-21-crd | |
| VRD | dans la base | « VRD : majoration spécifique de permanence des soins de dimanche et jours fériés en cas de visite dans le cadre de la régulation » | ameli-tarifs-mg-p-21-vrd | |
| CRS | dans la base | « CRS : majoration spécifique de permanence des soins de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation dans le cadre de la régulation » | ameli-tarifs-mg-p-21-crs | |
| VRS | dans la base | « VRS : majoration spécifique de permanence des soins de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de visite dans le cadre de la régulation » | ameli-tarifs-mg-p-21-vrs | |
| MD | dans la base | « MD : majoration de déplacement pour visite à domicile justifiée (prévue à l’article 14.2 de la NGAP) » | ameli-tarifs-mg-p-21-22-md | |
| MDM | dans la base | « MDM : majoration de déplacement pour visite à domicile justifiée en montagne » | ameli-tarifs-mg-p-22-mdm | |
| MDN | dans la base | « MDN : majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 20 H 00 à 00 H 00 et de 06 H 00 à 08 H 00 » | ameli-tarifs-mg-p-22-mdn | |
| MDI | dans la base | « MDI : majoration de déplacement pour visite à domicile justifiée de nuit (prévue à l’article 14.2 de la NGAP) de 00 h 00 à 06 H 00 » | ameli-tarifs-mg-p-22-mdi | |
| MDD | dans la base | « MDD : majoration de déplacement pour visite à domicile justifiée de dimanche et jour férié prévue à l’article 14.2 de la NGAP) » | ameli-tarifs-mg-p-22-mdd | |
| MN | dans la base | « MN : majoration urgence de nuit de 20 H 00 à 00 H 00 et de 06 H 00 à 08 H 00 : pour les médecins généralistes et les pédiatres (prévue à l’article 14 de la NGAP) » | ameli-tarifs-mg-p-22-mn | |
| MM | dans la base | « MM : majoration de urgence de nuit de 00 h 00 à 06 H 00 : pour les médecins généralistes et les pédiatres (prévue à l’article 14 de la NGAP) » | ameli-tarifs-mg-p-22-mm | |
| F | dans la base | « F : majoration urgence de dimanche et jour férié (4) (prévue à l’article 14 de la NGAP) » | ameli-tarifs-mg-p-22-23-f | |
| MU | dans la base | « MU : majoration d’urgence du médecin généraliste (prévue à l’article 14.1 de la NGAP) » | ameli-tarifs-mg-p-23-mu | |
| SNP | dans la base | « SNP : majoration pour la prise en charge par un médecin correspondant non médecin traitant pour un patient adressé par le médecin régulateur du service d'accès aux soins (SAS) pour une prise en charge dans les 48 heures (1) (prévue à l’article 14.1.3 de la NGAP) » | ameli-tarifs-mg-p-23-snp | |
| ID | dans la base | « ID : indemnité forfaitaire de déplacement pour des actes effectués à domicile autre que la visite pour le médecin généraliste (prévue à l’article 13 de la NGAP) » | ameli-tarifs-mg-p-23-id | |
| IK | dans la base | « IK : indemnité kilométrique en plaine (prévue à l’article 13 de la NGAP) » | ameli-tarifs-mg-p-23-ik | |
| IKM | dans la base | « IKM : indemnité kilométrique en montagne (prévue à l’article 13 de la NGAP) » | ameli-tarifs-mg-p-23-ikm | |
| IKS | hors champ | « Pour l'indemnité kilométrique « à pied ou à ski » le code à facturer est IKS. » | NGAP p. 19, art. 13 | Hors champ, à décider (tâche 2b) : le généraliste peut la coter, mais la base devrait demander le mode de déplacement (à pied, à ski) à chaque visite avec des IK, une question de plus pour toutes les visites ; et son tarif s’applique aussi aux déplacements en pirogue de Guyane (NGAP p. 19), hors de la métropole. |

