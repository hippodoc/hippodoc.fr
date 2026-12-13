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
fois ; APV et AVY, écrits « à domicile » à côté d'APC et d'APY, comptent chacun) ; **52 dans la base**
(50 avant cette tâche, plus RDV et EPG), **7 à ajouter**, **85 hors champ**.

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
- **CSO, CSE, ASE, CTE** (à ajouter, pas encore). Le généraliste les cote (NGAP, articles 15.8 et 15.9),
  mais ce sont des consultations complexes ou très complexes, avec leurs non-cumuls (pas de MEG, pas de
  majoration de coordination, pas entre elles, pas avec une majoration complexe ou très complexe), leurs
  limites (deux CSO par an, une CSE par an, une CTE par enfant) et, pour la CTE du trouble du
  neurodéveloppement, une formation exigée. Bien faites, elles demandent le travail de la CCP (une
  centaine de règles, dont les cumuls avec chaque acte de la CCAM) : à décider par le propriétaire,
  l'une après l'autre.
- **APC, APV, avis ponctuel de consultant** (à ajouter, pas encore). La NGAP (p. 80, article 18 B,
  « Champ et honoraires ») l'ouvre aux « médecins spécialistes qualifiés en médecine générale par l'Ordre
  des médecins, agissant à titre de consultants, à la demande explicite du médecin traitant » : un
  généraliste peut le coter. Ses conditions (patient non vu dans les 4 mois, conclusions écrites au médecin
  traitant, pas de soins continus, non-cumuls de la p. 78) ne se demandent pas en une question, et le
  tarif de la page des tarifs dit « hors gériatre, psychiatre ou neurologue » sans le réserver : à
  construire, avec une question au propriétaire sur la pratique (qui reçoit, comme généraliste, un avis
  ponctuel ?). Pas de ligne « Ne pas ajouter » : ce serait dire qu'il ne se cote pas.
- **IKS** (à ajouter, pas encore) : l'indemnité « à pied ou à ski » ; l'outil ne demande pas le mode de
  déplacement (carte, § 3).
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
| APC | à ajouter | « L’avis ponctuel de consultant est accessible aux spécialistes suivants : […] médecins spécialistes qualifiés en médecine générale par l’Ordre des médecins, agissant à titre de consultants, à la demande explicite du médecin traitant. » | NGAP p. 80, art. 18 B, « Champ et honoraires », a) | Un généraliste le cote, comme consultant, à la demande explicite du médecin traitant (NGAP p. 78-81, art. 18 B). Conditions : « Le médecin consultant ne doit pas avoir reçu le patient dans les 4 mois précédant l’avis ponctuel de consultant et ne doit pas le revoir dans les 4 mois suivants pour la même pathologie » ; il adresse au médecin traitant « ses conclusions et propositions thérapeutiques » et « s’engage à ne pas donner au patient de soins continus ». Non-cumul : « Les honoraires des avis ponctuels de consultant ne se cumulent pas avec ceux d'autres actes effectués dans le même temps », sauf la radiographie pulmonaire (pneumologue), l’ostéodensitométrie (rhumatologue, MPR), l’électrocardiogramme, le prélèvement cervicovaginal JKHD001 (dépistage selon la HAS) et dix biopsies dont QZHA001, « dans ce cas, l’acte technique est tarifé à 50% de sa valeur » (p. 78-79). Le médecin traitant ne le sollicite pas « plus d’une fois tous les 4 mois » pour la même pathologie ; pas pour des soins protocolisés. Dérogations a) à e) (bilan complémentaire, actes techniques, consultation complexe ou très complexe, téléexpertise suivie d’un avis dans les 3 mois) : p. 79-80. Pas encore dans la base : ces faits ne se demandent pas en une question ; à construire, avec une question au propriétaire. |
| APV | à ajouter | « L’avis ponctuel de consultant est accessible aux spécialistes suivants : […] médecins spécialistes qualifiés en médecine générale par l’Ordre des médecins, agissant à titre de consultants, à la demande explicite du médecin traitant. » | NGAP p. 80, art. 18 B, « Champ et honoraires », a) | Un généraliste le cote, comme consultant, à la demande explicite du médecin traitant (NGAP p. 78-81, art. 18 B). Conditions : « Le médecin consultant ne doit pas avoir reçu le patient dans les 4 mois précédant l’avis ponctuel de consultant et ne doit pas le revoir dans les 4 mois suivants pour la même pathologie » ; il adresse au médecin traitant « ses conclusions et propositions thérapeutiques » et « s’engage à ne pas donner au patient de soins continus ». Non-cumul : « Les honoraires des avis ponctuels de consultant ne se cumulent pas avec ceux d'autres actes effectués dans le même temps », sauf la radiographie pulmonaire (pneumologue), l’ostéodensitométrie (rhumatologue, MPR), l’électrocardiogramme, le prélèvement cervicovaginal JKHD001 (dépistage selon la HAS) et dix biopsies dont QZHA001, « dans ce cas, l’acte technique est tarifé à 50% de sa valeur » (p. 78-79). Le médecin traitant ne le sollicite pas « plus d’une fois tous les 4 mois » pour la même pathologie ; pas pour des soins protocolisés. Dérogations a) à e) (bilan complémentaire, actes techniques, consultation complexe ou très complexe, téléexpertise suivie d’un avis dans les 3 mois) : p. 79-80. Pas encore dans la base : ces faits ne se demandent pas en une question ; à construire, avec une question au propriétaire. |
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
| CSO | à ajouter | « Cette consultation complexe, réalisée par le médecin traitant de l’enfant, est dénommée Consultation Suivi de l’Obésité (CSO). » | NGAP p. 55, art. 15.8 | Enfants de 3 à 12 ans, deux fois par an au plus, code prestation CCX. Pas encore dans la base : consultation complexe à construire sur le modèle de la CCP (non-cumuls de l’article 15.8). |
| ASE | à ajouter | « Cette consultation est réalisée par le médecin généraliste ou le pédiatre. » | NGAP p. 54, art. 15.8 | Entrée du mineur dans le dispositif de protection de l’enfance, CCX. Pas encore dans la base (même modèle que la CSO). |
| CSE | à ajouter | « Elle ne peut être facturée qu’une seule fois par an par un médecin généraliste, pédiatre ou psychiatre. » | NGAP p. 56, art. 15.8 | Enfant autiste, une fois par an, CCX. Pas encore dans la base (même modèle que la CSO). |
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
| CTE | à ajouter | « Cette consultation très complexe est réalisée par un médecin généraliste ou un pédiatre » | NGAP p. 71, art. 15.9 | Repérage d’un TND ou d’un trouble de la relation précoce parents-enfant, une fois par enfant, code prestation CCE, formation exigée pour le TND. Pas encore dans la base (modèle de la MPH). |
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
| IKS | à ajouter | « Pour l'indemnité kilométrique « à pied ou à ski » le code à facturer est IKS. » | NGAP p. 19, art. 13 | Le généraliste peut la coter ; l’outil ne demande pas le mode de déplacement (carte, § 3, « Les IK » : hors du lot 1). À décider. |

