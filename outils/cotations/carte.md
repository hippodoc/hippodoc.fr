# La carte des situations du lot 1

Cotations de médecine générale, plan 1, tâche 4. Écrite le 7 décembre 2026 d'après les dix
documents officiels fournis par le propriétaire (`sources/documents/`), à relire par un spécialiste
de la facturation avant la moindre fiche. Elle fixe le périmètre exact du lot 1 : les questions de
l'assistant, chaque situation couverte avec sa cotation attendue et le texte qui la fonde, les douze
situations à trois appuis au plus, les points contestés, et ce qui reste dehors.

Règle d'écriture : aucun code, montant ou règle n'est écrit de mémoire. Chaque montant est recopié
tel que le document l'écrit, avec la page. Ce qui ne se trouve dans aucun document fourni est dit
« introuvable » et sort du lot 1 (§ 7). Les totaux sont des sommes de montants écrits (le moteur les
calcule ; aucun total n'est un chiffre du texte, sauf mention).

## 0. Comment lire

### Les documents cités

| Abréviation | Fichier (`sources/documents/`) | Rang | Version lue |
|---|---|---|---|
| **JO** | `jo-2024-06-21-arrete-convention-medicale.pdf` : JORF du 21 juin 2024, texte 22 (arrêté du 20 juin 2024 et convention du 4 juin 2024, annexes comprises) | 1 | 2024-06-20 |
| **NGAP** | `ameli-ngap-2026-11-16.pdf` | 2 | en vigueur du 16/11/2026 |
| **LAP** | `ameli-liste-actes-prestations-livres-1-3-2026-11-16.pdf` (CCAM, livres I et III) | 2 | en vigueur du 16/11/2026 |
| **A24** | `ameli-ccam-annexe-24-tarifs.pdf` : annexe 24 de la convention, tarifs CCAM (la même table est au JO, p. 463 et suivantes) | 2 | colonnes « en vigueur », « au 01/01/25 », « au 01/07/25 » |
| **MG** | `ameli-memo-facturation-mg-2026-01-v2.pdf` | 3 | « Facturation au 01 janvier 2026 » |
| **TLM** | `ameli-memo-telemedecine-metropole-2026-01-01.pdf` | 3 | « actualisation au 01 janvier 2026 » |
| **S2** | `ameli-memo-secteur-2-non-optam-2026-01.pdf` | 3 | « au 01 janvier 2026 » |
| **EXM** | `ameli-exemples-courants-metropole-2026-01.pdf` | 3 | « au 01 janvier 2026 » |
| **EXD** | `ameli-exemples-courants-drom-2026-01.pdf` | 3 | « 01 janvier 2026 » |
| **VLV** | `ameli-facturation-visites-longues-vsp.pdf` | 3 | « Facturation : 22 décembre 2024 » |
| **Relevé …** | un relevé déjà fait du Journal officiel (`releves/jo-*.json`, tâche 1) | 1 | — |

- « p. » : le rang de la page dans le fichier PDF. Pour la NGAP, c'est aussi le numéro imprimé en
  pied de page ; la LAP, l'A24 et le JO n'impriment pas de numéro (le JO : « Texte 22 sur 110 »).
- Lu avec `pdftotext -layout`. ⚠️ La couche de texte du JO a perdu les espaces de beaucoup de lignes
  (« Majorationdumédecin… ») et écrit le trait d'union « Ͳ » : un relevé du JO se recopie sur la page
  lue à l'écran, pas sur cette couche (§ 8).
- **S1** : secteur 1, ou secteur 2 adhérent à l'OPTAM ou à l'OPTAM-ACO. **S2** : secteur 2 sans
  OPTAM, au tarif opposable. Ce sont les deux grilles de l'A24 (« Secteur 1/adhérent OPTAM/OPTAM-CO »
  et « hors Secteur 1/ hors adhérent OPTAM/OPTAM-CO », A24 p. 1 ; JO p. 463). Dans la NGAP, le
  secteur 2 sans OPTAM qui respecte le tarif opposable facture les mêmes codes que le secteur 1
  (MG p. 1 : « Médecin S1 ou S2 OPTAM ou S2 sans OPTAM si respect des tarifs opposables » ;
  NGAP p. 32, art. 14.9 ; NGAP p. 34-35, art. 14.9.3).

### Le périmètre (décisions du contrôleur, à ne pas rouvrir ici)

- Médecine générale, France métropolitaine, actes datés **à partir du 1er janvier 2026** (avant :
  « non couvert », aucune règle n'existe avant cette date dans la base).
- Secteurs 1 et 2 (OPTAM ou non) **au tarif opposable**. Les dépassements d'honoraires sont hors
  champ (le secteur 2 sans OPTAM qui pratique un dépassement facture d'autres codes : C, V, COV, COA,
  TC ; S2 p. 1, NGAP p. 32 et p. 35).
- Toutes les régions : les codes de la permanence des soins sont nationaux (NGAP p. 90-91,
  art. 22-3 et 22-4) ; le médecin dit s'il est appelé par le régulateur. Les horaires et jours de
  garde propres à une région se signalent en « À vérifier ».
- DROM : hors champ, par une question discrète, « métropole » par défaut (§ 2, question 1).
- Patient non hospitalisé (les consultations complexes et très complexes « ne peuvent pas être
  facturées pour un patient hospitalisé », NGAP p. 54 et p. 67).

## 1. Ce que les textes changent à la conception

Trois lectures des documents corrigent la conception (§ 5 et § 6) ; elles sont à confirmer par le
relecteur :

1. **Téléconsultation : il n'y a plus de condition de « patient connu » pour le médecin.** La NGAP
   ne la garde que pour la sage-femme (NGAP p. 35, art. 14.9.3 B). Pour le médecin, la convention de
   2024 pose trois principes cumulatifs : parcours de soins (patient orienté par son médecin
   traitant quand ce n'est pas lui qui téléconsulte), alternance présentiel / distance, territorialité
   (JO p. 134, art. 87-3), avec leurs exceptions (JO p. 134-135, art. 87-4 à 87-6) et un plafond de
   20 % de l'activité (JO p. 135-136, art. 87-7). La carte les traite en « À vérifier » (§ 4, bloc C).
2. **Sutures, implant contraceptif et ablation simple de DIU sortent du lot 1** : aucun document
   fourni ne donne le libellé des codes de suture (QZJA…, QAJA…, QCJA001) ni de l'implant (QZLA004,
   QZGA002), donc rien ne relie une taille ou un siège de plaie à un code ; l'ablation simple de DIU
   (JKGD004) a un libellé (JO p. 304) mais aucun tarif dans l'A24 (§ 7).
3. **La hausse de 2026 des visites de permanence des soins touche les visites régulées et les
   visites justifiées non régulées** (JO p. 81, art. 50-3, « après régulation ou non » ; JO p. 188) ;
   seule sa date d'effet reste à confirmer (P1, § 6).

## 2. Les questions de l'assistant

L'ordre du tableau est l'ordre d'affichage et l'ordre de la base : une question ne dépend que des
réponses au-dessus d'elle (`types.ts`, `moteur.ts`). « Apparaît quand » décrit ce que le moteur
déduira des règles (une question n'apparaît que si une règle encore indécise la lit) ; ce n'est pas
une règle à écrire à part. Chaque défaut est une option de la question (l'assembleur refuse un défaut
hors options) et n'ajoute jamais d'argent.

### Le contexte

| # | id | Question (libellé proposé) | Options (`valeur` : libellé) | Défaut | Apparaît quand | Lu par | Source |
|---|---|---|---|---|---|---|---|
| 0 | `dateActe` (réservé) | Date de l'acte | date | le jour même, pré-rempli par l'assistant (le moteur n'a pas d'horloge) | toujours | tous les tarifs et toutes les règles datées | tarifs datés : JO p. 185 (« 01 juillet 2025 »), p. 187 (« 1 janvier 2026 ») ; MDM, MVR et GL1-3 en vigueur au 1er janvier 2026 (relevés jo-decision-uncam-2024-10-29-art-8-ii, -art-7-iii-14-1-5, -art-6-ii-d) |
| 1 | `territoire` | Tu exerces… | `metropole` : en France métropolitaine ; `drom` : en Guadeloupe, Martinique, Guyane, à La Réunion ou à Mayotte | `metropole` | toujours (une ligne discrète, en tête : un médecin des DROM sait tout de suite que l'outil ne le couvre pas, et rien d'autre ne s'affiche) | règle hors-champ « DROM » | JO p. 170 (colonnes Métropole / Guadeloupe Martinique / Guyane Réunion / Mayotte) ; EXD p. 1 (G 36 € dans les DROM) ; MG p. 7 |
| 2 | `lieu` | Où vois-tu le patient ? | `cabinet` : au cabinet ; `domicile` : à domicile (y compris en établissement pour personnes âgées) ; `teleconsultation` : en téléconsultation | `cabinet` | toujours | G, VG, TCG et tout ce qui en dépend | NGAP p. 226 (« G – consultation au cabinet du médecin généraliste », « VG – visite au domicile du patient du médecin généraliste »), p. 229 (TCG) ; relevé jo-decision-uncam-2024-10-29-art-6-ii-g-vg |
| 3 | `jour` | Quel jour ? | `ouvre` : du lundi au vendredi, ou le samedi avant midi ; `samedi-aprem` : le samedi à partir de midi ; `pont` : un lundi veille ou un vendredi lendemain de jour férié ; `dimanche-ferie` : un dimanche ou un jour férié | `ouvre` | toujours | majorations de garde, MDD, F, MHP | NGAP p. 90 (CRD/VRD « dimanche et jours fériés » ; CRS/VRS « samedi, lundi veille de jour férié et vendredi lendemain de jour férié ») ; JO p. 180 et p. 188, notes (2) « La majoration MDD s'applique à partir du samedi midi pour la visite à domicile justifiée » et (3) pour F ; NGAP p. 24 (art. 14 : dimanche et jours fériés) |
| 4 | `heure` | À quelle heure ? | `jour` : de 8 h à 19 h ; `19-20` : de 19 h à 20 h ; `20-21` : de 20 h à 21 h ; `21-24` : de 21 h à minuit ; `0-6` : de minuit à 6 h ; `6-8` : de 6 h à 8 h | `jour` | toujours | nuit (CRN, CRM, VRN, VRM, MN, MM, MDN, MDI, MHP), SHE | nuit = 20 h à 8 h (NGAP p. 24, art. 14) ; tranches 20h-0h/6h-8h et 0h-6h (NGAP p. 90, art. 22-3 ; JO p. 179) ; SHE « entre 19h et 21h » (NGAP p. 26, art. 14.1.3 ; NGAP p. 90, art. 22-2). 19-20 et 20-21 sont séparés parce que 20 h ouvre la nuit et que 21 h ferme SHE |
| 5 | `garde` | Tu interviens à la demande du régulateur de la permanence des soins (tu es de garde, ou tu remplaces le médecin de garde indisponible) ? | oui / non | non | lieu ≠ téléconsultation, et période de garde possible : `heure` de nuit (`20-21`, `21-24`, `0-6`, `6-8`) ou `jour` ∈ {`samedi-aprem`, `pont`, `dimanche-ferie`} | CRN, CRM, CRD, VRN, VRM, VRD, VRS ; exclut MD, MDN, MDI, MDD, MN, MM, F, MHP, SNP, SHE, MVR | NGAP p. 90-91, art. 22-3 (« inscrit sur le tableau… intervient à la demande du médecin chargé de la régulation » ; « à titre exceptionnel, par le médecin non inscrit au tableau de garde, qui intervient sur appel du médecin régulateur en remplacement du médecin de permanence indisponible ») |
| 6 | `adresse` | Le patient t'est adressé par… | `non` : personne ; `sas` : le SAS (service d'accès aux soins), pour une prise en charge sous 48 heures ; `15` : le 15 (centre de régulation de l'aide médicale urgente), sous 48 heures | `non` | `garde` = non, `jour` = `ouvre`, `heure` ∈ {`jour`, `19-20`, `20-21`} | SNP, SHE, MVR, MRT | NGAP p. 26 (art. 14.1.3 : SNP, SHE) ; NGAP p. 27 (art. 14.1.5 : MVR) ; NGAP p. 89-90 (art. 22-2 : MRT) ; JO p. 76-77 (art. 49-2 et 49-4 : « en dehors des horaires de PDSA ») |
| 7 | `sas24h` | Visite faite dans les 24 heures qui suivent l'appel du SAS ? | oui / non | non | `lieu` = domicile et `adresse` = `sas` | MVR | NGAP p. 27, art. 14.1.5 ; JO p. 188 (MVR) |
| 8 | `urgence` | Urgence au sens de la NGAP ? Texte affiché : « une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide de ressources humaines et matérielles » | oui / non | non | `garde` = non, `adresse` = `non`, `lieu` ≠ téléconsultation, et `heure` de nuit ou `jour` = `dimanche-ferie` | MN, MM, F | NGAP p. 24, art. 14 (définition, relevé jo-decision-uncam-2024-10-29-art-7-ii) ; JO p. 80, art. 50-2 ; TLM p. 1 (pas en téléconsultation) |
| 9 | `justifiee` | La situation du patient ne permet pas de le recevoir au cabinet ? | oui / non | non | `lieu` = domicile et `garde` = non | MD, MDN, MDI, MDD, MDM ; ouvre les IK | NGAP p. 28, art. 14.2 (« dès lors que la situation de la personne ne permet pas d'envisager une consultation au cabinet ») ; VLV p. 2 (MD avec VL et VSP) ; NGAP p. 19, art. 13 C (IK) |
| 10 | `mu` | Tu as interrompu tes consultations pour partir sur-le-champ, à la demande du 15 ou à la demande expresse et motivée du patient ? | oui / non | non | `lieu` = domicile, `garde` = non, `adresse` ≠ `sas`, `jour` = `ouvre`, `heure` ∈ {`jour`, `19-20`} | MU ; ouvre les IK | NGAP p. 25, art. 14.1 ; JO p. 180 (MU) |
| 11 | `montagne` | Ton cabinet ou le domicile du patient est-il en zone de montagne (loi Montagne) ? | oui / non | non | `lieu` = domicile et `justifiee` = oui | MDM ; « À vérifier » des IK (IKM, abattement de 1 km) | NGAP p. 29, art. 14.2, 5 ; NGAP p. 19, art. 13 C ; JO p. 188 (MDM, IKM) |
| 12 | `appel19h7h` | La demande t'est parvenue entre 19 h et 7 h ? | oui / non | non | `heure` de nuit, `garde` = non, et `urgence` = oui ou `justifiee` = oui | MN, MM, MDN, MDI | NGAP p. 24, art. 14, 2e alinéa (« ces actes ne donnent lieu à majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures ») ; NGAP p. 29, art. 14.2, 1 (MDN « dans les conditions prévues au deuxième alinéa de l'article 14 ») |

### Le patient

| # | id | Question | Options | Défaut | Apparaît quand | Lu par | Source |
|---|---|---|---|---|---|---|---|
| 13 | `age` | Âge du patient | `0-1` : moins de 2 ans ; `2-5` : de 2 à 5 ans ; `6-15` : de 6 à 15 ans ; `16-25` : de 16 à 25 ans ; `26-79` : de 26 à 79 ans ; `80-plus` : 80 ans et plus | `26-79` | toujours | MEG (< 6), COE/COD (< 6), COB (≥ 6), parcours en téléconsultation (< 16), CCP (< 26), GL1-3, MOP, VL c) et d) (80) | MEG « jusqu'à la veille incluse de ses six ans » (NGAP p. 31, art. 14.7) ; COD « moins de 6 ans », COB « à partir de 6 ans » (NGAP p. 32) ; « patients âgés de moins de 16 ans » (JO p. 134, art. 87-4) ; CCP « jeunes de moins de 26 ans » (NGAP p. 31, art. 14.8) ; 80 ans : NGAP p. 41, p. 44, p. 48 et MG p. 6 (point P11). **2 ans** : aucune règle du lot 1 ne le lit pour un généraliste (les seuils de 2 ans sont ceux du pédiatre : CEH, COH, TCH, NFP, NGAP p. 30 et p. 32) ; borne gardée sur décision du contrôleur, à fusionner si le relecteur n'y trouve aucune règle (l'examen du 24e mois tombe de part et d'autre des 2 ans, NGAP p. 32) |
| 14 | `relation` | Ce patient est… | `mt` : le mien, ou celui du médecin que je remplace ; `associe` : celui d'un associé (même cabinet ou maison de santé) ; `autre-mt` : celui d'un autre médecin traitant (de passage) ; `sans-mt` : sans médecin traitant ; `choisit` : il me choisit aujourd'hui comme médecin traitant (ou le médecin que je remplace) | `mt` | toujours (MCG, MOP, SNP, MRT, GL, VL, MSH, MIC, IMT la lisent) | voir § 3 | remplaçant : « Il adopte la situation du remplacé » ; « Son activité est assimilée à celle du médecin remplacé au regard de la facturation » (JO p. 9, art. 10-4) ; médecins assimilés au médecin traitant : « le médecin remplaçant qui assure, pour la continuité des soins, la prise en charge du patient ; tout médecin de même spécialité exerçant au sein d'un même cabinet médical ou d'une maison de santé pluriprofessionnelle » (JO p. 18-19, art. 18-3) ; choix du médecin traitant (JO p. 18, art. 18-2) |
| 15 | `adresseParMt` | Son médecin traitant te l'a adressé (plan ou séquence de soins), et tu lui fais un retour écrit ? | oui / non | non | `relation` = `autre-mt` et `adresse` = `non` | MCG | NGAP p. 7, art. 2 bis ; JO p. 123, art. 75 ; JO p. 20, art. 19-2 (« Le médecin correspondant généraliste ») ; relevé jo-decision-uncam-2024-10-29-art-7-i |

Le défaut `mt` n'ajoute rien : il écarte MOP, MCG et SNP, et les codes réservés au médecin traitant
(GL1-3, VL, VSP, MSH, MIC, IMT) ne viennent qu'avec un acte coché. L'option fusionne « le mien » et
« celui du remplacé » comme le veut la conception ; elles ne diffèrent que sur un point contesté
(MOP, P2). L'erreur classique du remplaçant (MCG, ou MOP, pour un patient du remplacé) se prévient
par l'`aide` de l'option, pas par une ligne « Ne pas ajouter » qui s'afficherait à chaque
consultation d'un médecin installé : « Remplaçant : tu factures comme le médecin que tu remplaces,
qui est son médecin traitant ; pas de MCG (convention, art. 10-4 et 18-3). » Autre forme possible,
à décider : deux options, `mien` et `remplace`, qui permettraient un « Ne pas ajouter » ciblé, au
prix d'un appui de plus à chaque patient du remplaçant (la relation s'efface à « Patient
suivant »).

### Les actes

| # | id | Question | Options | Défaut | Apparaît quand | Source |
|---|---|---|---|---|---|---|
| 16 | `actes` | Qu'as-tu fait en plus ? (pastilles, puis recherche) | voir la liste ci-dessous | aucun | toujours | — |
| 17 | `frottisDepistage` | Frottis de dépistage du cancer du col, selon les recommandations de la HAS ? | oui / non | non | acte `frottis` | LAP p. 20, art. III-3 A 5 |
| 18 | `articulaireGeste` | Quel geste ? | `a-preciser` : à préciser ; `ponction` : ponction ou cytoponction ; `evacuation` : évacuation de collection ; `injection` : injection ou infiltration | `a-preciser` | acte `articulaire` | LAP p. 21, art. III-3 A 9 |
| 19 | `articulaireSiege` | Où ? | `a-preciser` ; `membre-superieur` : articulation ou bourse du membre supérieur ; `membre-inferieur` : articulation ou bourse du membre inférieur ; `rachis` : articulation vertébrale postérieure (infiltration) | `a-preciser` | acte `articulaire` | idem |
| 20 | `diuGeste` | Quel geste ? | `a-preciser` ; `pose` : pose ; `changement` : changement ; `ablation-prehension` : ablation par un matériel intra-utérin de préhension | `a-preciser` | acte `diu` | LAP p. 21, art. III-3 A 10 |
| 21 | `spiroBpco` | Dépistage de la BPCO : plus de 40 ans, plus de 20 paquets par an, questionnaire de la HAS positif, et tu as suivi la formation à la spirométrie ? | oui / non | non | acte `spirometrie` | LAP p. 21-22, art. III-3 A 11 |
| 22 | `examenEnfant` | Quel examen obligatoire ? | `a-preciser` ; `coe-8j` : dans les 8 jours qui suivent la naissance ; `coe-9-10m` : au 9e ou au 10e mois ; `coe-24-25m` : au 24e ou au 25e mois ; `autre` : un autre examen obligatoire | `a-preciser` | acte `examen-enfant` | NGAP p. 32, art. 14.9 ; MG p. 2 |
| 23 | `hospitMotif` | Le séjour à l'hôpital… | `a-preciser` ; `insuffisance-cardiaque` : décompensation d'une insuffisance cardiaque ; `severe` : intervention chirurgicale, ou pathologie chronique grave diagnostiquée ou décompensée ; `autre` : autre séjour | `a-preciser` | acte `apres-hospit` | NGAP p. 52-53, art. 15.5 ; NGAP p. 41, art. 15.2 a |
| 24 | `hospitDelai` | Sortie de l'hôpital il y a… | `a-preciser` ; `30j` : 30 jours au plus ; `45j` : de 31 à 45 jours ; `2mois` : de 46 jours à la fin du 2e mois ; `plus` : plus longtemps | `a-preciser` | acte `apres-hospit` | MSH « dans les 30 jours » (NGAP p. 52), GL1 « dans les 45 jours » (NGAP p. 41), MIC « avant la fin du 2ème mois » (NGAP p. 52) |
| 25 | `dossier` | Quel dossier ? | `a-preciser` ; `mdph` : premier certificat médical complet pour la MDPH ; `apa` : dossier d'allocation personnalisée d'autonomie (APA) ; `changement-mt` : passage du dossier entre l'ancien et le nouveau médecin traitant (handicap sévère) | `a-preciser` | acte `dossier` | NGAP p. 68-69, art. 15.9 (MPH, contextes 1 à 3) ; NGAP p. 42, art. 15.2 c (GL3) ; MG p. 4 et p. 6 |
| 26 | `vlContexte` | Pour quelle raison ? | `a-preciser` ; `neurodegeneratif` : maladie neurodégénérative en ALD ; `80-ald` : 80 ans et plus, en ALD ; `premiere-visite` : première visite d'un patient qui ne peut se déplacer et va te déclarer médecin traitant (ALD, ou plus de 80 ans) | `a-preciser` | acte `visite-longue` | NGAP p. 43-44, art. 15.2.3 a, c, d ; VLV p. 1-2 |
| 27 | `imtAld` | Le patient est en ALD exonérante ? | oui / non | non | acte `imt` | NGAP p. 83, art. 18.2 ; MG p. 3 |
| 28 | `secteur` (réservé) | Ton secteur (remplaçant : celui du médecin remplacé) | `s1` : secteur 1, ou secteur 2 avec OPTAM ou OPTAM-ACO ; `s2` : secteur 2 sans OPTAM, au tarif opposable | `s2` | seulement là où il change une ligne : acte CCAM dont les deux grilles diffèrent, MOP, MSH, MIC (dernier groupe, pour n'apparaître que sous l'appui qui le rend utile) | grilles A24 p. 1 ; MOP « réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique tarifaire maîtrisée » (NGAP p. 48) ; MSH, MIC (NGAP p. 51) ; remplaçant (JO p. 9, art. 10-4) |
| 29 | `c2s` | Patient bénéficiaire de la complémentaire santé solidaire ? | oui / non | non | `secteur` = `s2` et acte `apres-hospit` | « le médecin traitant en secteur à honoraires différents n'ayant pas adhéré… peut coter la MIC ou la MSH pour les bénéficiaires du droit à complémentaire santé solidaire » (NGAP p. 51, art. 15.5) |

- `secteur` par défaut à `s2` : c'est la seule valeur qui n'ajoute jamais d'argent (grille la plus
  basse de l'A24, ni MOP ni MSH ni MIC). L'assembleur n'admet que `s1` et `s2` pour cet identifiant
  réservé, donc pas d'option « à préciser ». Son `aide` dit les dépassements : « Avec un dépassement
  d'honoraires, la cotation change (C, V, COV, COA, TC) et l'outil ne la couvre pas. » Pas de
  question « dépassement » au lot 1 : avec `s2` par défaut, elle s'afficherait à chaque cas (point
  M4, § 8).
- `a-preciser` : option par défaut des sous-questions qui choisissent un code (pour qu'aucun code
  ne soit choisi à la place du médecin) ; tant qu'elle reste, l'acte n'est pas sur la ligne et un
  « À vérifier » demande la réponse (règle `verification` par acte, point M5, § 8).

### La liste des actes (`actes`)

| `valeur` | Libellé proposé | Codes possibles | Où |
|---|---|---|---|
| `ecg` | Électrocardiogramme | DEQP003 | cabinet, domicile |
| `frottis` | Frottis (prélèvement cervicovaginal) | JKHD001 | cabinet |
| `articulaire` | Ponction, évacuation ou infiltration d'une articulation | MZHB002, NZHB002, MZJB001, NZJB001, MZLB001, NZLB001, LHLB001 | cabinet, domicile |
| `diu` | Stérilet (dispositif intra-utérin) | JKLD001, JKKD001, JKGD001 | cabinet |
| `biopsie` | Biopsie de peau | QZHA001 | cabinet |
| `spirometrie` | Spirométrie | GLQP012 | cabinet |
| `examen-enfant` | Examen obligatoire de l'enfant | COE, COD, COB | cabinet |
| `apres-hospit` | Consultation après une hospitalisation | GL1, MSH, MIC | cabinet ; à domicile MSH et MIC seulement |
| `deprescription` | Consultation longue de déprescription (80 ans et plus, au moins 10 médicaments, après un bilan de médication en pharmacie) | GL2 | cabinet |
| `dossier` | Dossier MDPH ou APA, ou passage de dossier entre médecins traitants (handicap sévère) | MPH (code prestation CCE), GL3 | cabinet |
| `visite-longue` | Visite longue à domicile | VL | domicile |
| `soins-palliatifs` | Visite de soins palliatifs | VSP | domicile |
| `imt` | Première consultation comme médecin traitant d'un patient en ALD | IMT | cabinet |
| `ccp` | Première consultation de santé sexuelle, de contraception et de prévention (moins de 26 ans) | CCP | cabinet |

Pastilles proposées (les huit premières, dans cet ordre) : ECG, frottis, infiltration ou ponction,
stérilet, examen de l'enfant, après une hospitalisation, dossier MDPH ou APA, visite longue (à domicile
seulement). L'ordre suit la demande mesurée de la conception (§ 1) : aucun document fourni ne donne
de fréquence ; **à confirmer par le propriétaire** (sa pratique). Les autres actes viennent par la
recherche.

## 3. Les codes du lot 1

Montants en métropole, tels qu'écrits. « depuis » : date d'effet dans la base (au plus tôt le
1er janvier 2026, consigne-fiches.md) ; la colonne « écrit depuis » dit la date du texte.

### NGAP

| Code | Libellé (source du libellé) | Montant | Écrit depuis | Source du montant | Ce qu'on saisit, et règles propres |
|---|---|---|---|---|---|
| G | « consultation au cabinet du médecin généraliste » (NGAP p. 226 ; relevé …-art-6-ii-g-vg) | 30,00 € | 22/12/2024 (MG p. 1 : « La lettre-clé GS n'est plus utilisée depuis le 22 décembre 2024 » ; relevé …-art-9) | JO p. 181 (« G ou VG 30,00 ») ; MG p. 1 (« G (30 €) ») ; EXM p. 1 | consultation de référence (JO p. 122, art. 74) |
| VG | « visite au domicile du patient du médecin généraliste » (idem) | 30,00 € | idem | JO p. 181 | pas d'indemnité forfaitaire de déplacement (NGAP p. 18, art. 13 A ; JO p. 180) |
| TCG | « Consultation à distance réalisée entre un patient et un médecin généraliste ou une sage-femme dit « téléconsultant » » (NGAP p. 229) | 25,00 € | 2024 | JO p. 171 ; TLM p. 1 (« TCG = 25 € ») | ni MCS, ni F, MM, MN (NGAP p. 35 ; TLM p. 1) |
| MEG | « majoration enfant pour les médecins généralistes (MEG) » (NGAP p. 31, art. 14.7) | 5,00 € | 2024 | JO p. 172 ; MG p. 1 (« MEG (5 €) ») | < 6 ans ; pas avec COE, COD, COB (NGAP p. 33), VL (NGAP p. 45), IMT (NGAP p. 83), MPH (NGAP p. 67) |
| MOP | « Majoration personnes âgées du médecin non traitant » (NGAP p. 229) | 5,00 € | 2024 | JO p. 172 | 80 ans et plus (P11) ; S1 seulement ; « pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l'absence du médecin traitant » (NGAP p. 48) ; remplaçant : P2 ; associé : P3 |
| MCG | « MCG pour le médecin généraliste » (NGAP p. 7, art. 2 bis ; JO p. 173 « Majoration de coordination généraliste : MCG ») | 5,00 € | 2024 | JO p. 173 | patient adressé par son médecin traitant, retour d'information (NGAP p. 7) ; au tarif opposable ; pas avec VL (NGAP p. 44), IMT (p. 83), consultations complexes (p. 54, p. 67), CCP (p. 32), SNP (p. 26) |
| MD | « la majoration de déplacement MD » (NGAP p. 28, art. 14.2) | 10,00 € | 2024 | JO p. 179 ; VLV p. 2 (« la MD à 10 € ») | visite justifiée ; ouvre les IK (NGAP p. 19) ; cumulable avec l'ECG (NGAP p. 29, 2) ; pas avec les art. 14 et 14.1 (NGAP p. 29, 3), ni avec les majorations régulées (NGAP p. 90-91) |
| MDN | « MDN pour les actes de nuit » (NGAP p. 29, art. 14.2, 1) | 45,00 € (20 h-0 h et 6 h-8 h) | 1er janvier 2026 | JO p. 188 (38,50 € avant, JO p. 179) | appel entre 19 h et 7 h ; pas avec MHP (NGAP p. 91), ni MSH/MIC à domicile (NGAP p. 51) |
| MDI | « de 00h00 à 06H00 : MDI » (JO p. 179 et p. 188) | 50,00 € | 1er janvier 2026 | JO p. 188 (43,50 € avant, JO p. 179) | idem MDN (même article : « peut faire l'objet d'une différenciation en fonction de l'heure », NGAP p. 29) |
| MDD | « MDD pour les actes réalisés le dimanche et les jours fériés » (NGAP p. 29) | 29,10 € | 1er janvier 2026 | JO p. 188 (22,60 € avant, JO p. 179) | aussi « à partir du samedi midi pour la visite à domicile justifiée » (JO p. 188, note 2) ; pas avec MHP, ni MSH/MIC |
| MDM | « le code MDM » (NGAP p. 29, art. 14.2, 5) ; « Majoration de déplacement pour visite à domicile justifiée en montagne : MDM » (JO p. 188) | 15,00 € | 1er janvier 2026 | JO p. 188 ; relevé …-art-8-ii | à la place de MD quand le cabinet ou le domicile est en zone de montagne (NGAP p. 29 : cas particulier « des règles de facturation de la MD ») ; de nuit et le dimanche : P8 |
| MU | « Majoration d'urgence du médecin généraliste : MU » (JO p. 180 ; NGAP p. 25) | 22,60 € | 2024 | JO p. 180 | ouvre les IK (NGAP p. 19) ; pas avec art. 14 (NGAP p. 25) ni MD (NGAP p. 29, 3) : P6 ; n'empêche pas l'ECG (NGAP p. 25) |
| MN | « Majoration de nuit de 20H00 à 00H00 et de 06H00 à 08H00 : MN pour les médecins généralistes et les pédiatres » (JO p. 179) | 35,00 € | 2024 | JO p. 179 | urgence au sens de la NGAP, appel entre 19 h et 7 h (NGAP p. 24) ; pas en téléconsultation |
| MM | « Majoration de nuit de 00h00 à 06H00 : MM pour les médecins généralistes et les pédiatres » (JO p. 179) | 40,00 € | 2024 | JO p. 179 | idem |
| F | « Majoration de dimanche et jour férié : F » (JO p. 179) | 19,06 € | 2024 | JO p. 179 | urgence au sens de la NGAP ; samedi après midi : P9 |
| MHP | « Majoration dimanche et nuit hors urgence : MHP » (JO p. 184) | 5,00 € | 22/12/2024 | JO p. 184 ; JO p. 80 (« majoration de 5 euros (MHP) ») | consultations et visites non régulées aux horaires de la permanence des soins, au tarif opposable ; pas avec CRx/VRx, F, MN, MM, MDD, MDN (NGAP p. 91) ; pas avec SNP (NGAP p. 26), MRT (NGAP p. 90) |
| CRN | « majoration spécifique de nuit 20h-0h/6h-8h en cas de consultation au cabinet (CRN) » (NGAP p. 90) | 42,50 € | 2024 | JO p. 179 | garde régulée ; dispense d'avance des frais (JO p. 79) |
| CRM | « … de milieu de nuit 0h-6h en cas de consultation au cabinet (CRM) » (NGAP p. 90) | 51,50 € | 2024 | JO p. 179 | idem |
| CRD | « … de dimanche et jours fériés en cas de consultation au cabinet (CRD) » (NGAP p. 90) | 26,50 € | 2024 | JO p. 179 | idem |
| CRS | « … de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation au cabinet (CRS) » (NGAP p. 90 ; relevé jo-decision-uncam-2025-03-19-art-2) | **introuvable** | — | aucun document fourni n'écrit son montant | hors lot 1 (§ 7) |
| VRN | « … de nuit 20h-0h/6h-8h … en visite (VRN) » (NGAP p. 90) | 52,50 € | 1er janvier 2026 | JO p. 188 (46,00 € avant, JO p. 179) | garde régulée ; IK permises (NGAP p. 91) ; dispense d'avance des frais |
| VRM | « … de milieu de nuit 0h-6h … en visite (VRM) » | 66,00 € | 1er janvier 2026 | JO p. 188 (59,50 € avant) | idem |
| VRD | « … de dimanche et jours fériés … en visite (VRD) » | 36,50 € | 1er janvier 2026 | JO p. 188 (30,00 € avant) | idem |
| VRS | « … de samedi, lundi veille de jour férié et vendredi lendemain de jour férié … en visite (VRS) » | 36,50 € | 1er janvier 2026 | JO p. 188 (30,00 € avant) | idem |
| SNP | « SNP – Majoration pour soins non programmés » (NGAP p. 229) | 15,00 € | 2024 | JO p. 180 | médecin « non médecin traitant », adressé par le SAS sous 48 h ; vingt par semaine au plus ; pas avec MCG, MU, majorations de garde, consultations complexes, patientèle médecin traitant, MHP (NGAP p. 26) |
| SHE | « la majoration SHE » (NGAP p. 26) | 5,00 € | 22/12/2024 | JO p. 184 | en sus de SNP ou de MRT, entre 19 h et 21 h (NGAP p. 26 et p. 90) |
| MVR | « la majoration “MVR” » (NGAP p. 27, art. 14.1.5) | 10,00 € | 1er janvier 2026 | JO p. 188 ; JO p. 77 (« MVR de 10 euros à compter du 1er janvier 2026 ») | visite sous 24 h après l'appel du SAS, au tarif opposable ; cumulable avec SNP et SHE (NGAP p. 27) |
| MRT | « la majoration MRT (majoration médecin traitant régulation) » (NGAP p. 90) | 15,00 € | 2024 | JO p. 173 ; JO p. 77 | médecin traitant, demande du 15, sous 48 h, horaires habituels ; tarif opposable ; pas avec SNP, garde, art. 14, MHP (NGAP p. 90) ; SHE entre 19 h et 21 h |
| COE | « COE – Consultation obligatoire de l'enfant » (NGAP p. 229) | 60,00 € | 1er juillet 2025 | JO p. 186 ; MG p. 2 (« 60€ ») et p. 7 | trois examens à certificat ; tarif opposable ; pas avec MEG (NGAP p. 32-33) |
| COD | « Examens obligatoires de l'enfant de 0 à moins de 6 ans pour le médecin généraliste… » (NGAP p. 226) | 35,00 € | 22/12/2024 | JO p. 182 ; MG p. 1 (« COD (35€) ») | pas avec MEG |
| COB | « Examens obligatoires de l'enfant de 6 ans et plus pour le médecin généraliste… » (NGAP p. 227) | 30,00 € | 22/12/2024 | JO p. 182 ; MG p. 1 (« COB (30€) ») | borne haute : P20 |
| GL1 | « Consultation de sortie d'hospitalisation » (NGAP p. 227) | 60,00 € | 1er janvier 2026 | JO p. 187 ; MG p. 6 (« 60 € ») | médecin traitant ; 80 ans et plus ; sous 45 jours ; une fois par an ; une seule de GL1, MIC, MSH par hospitalisation (NGAP p. 41) |
| GL2 | « Consultation de déprescription de patients hyperpolymédiqués » (NGAP p. 227) | 60,00 € | 1er janvier 2026 | JO p. 187 ; MG p. 6 | médecin traitant ; 80 ans et plus ; au moins 10 lignes ; bilan de médication en pharmacie (NGAP p. 42 ; MG p. 6) |
| GL3 | « Consultation d'orientation vers un parcours médico-social » (NGAP p. 227) | 60,00 € | 1er janvier 2026 | JO p. 187 ; MG p. 6 | médecin traitant ; 80 ans et plus ; dossier APA ; une seule de GL3 ou MPH par patient (NGAP p. 42) |
| MPH | « Consultation très complexe dans le cadre de l'amélioration de la prise en charge des personnes avec handicap ou en perte d'autonomie : MPH » (NGAP p. 67 ; relevé jo-decision-uncam-2025-11-07-art-2-ii) | 60,00 € | 2024 (et 1er janvier 2026 pour l'APA) | JO p. 178 et p. 187 ; MG p. 4 | saisie : code prestation **CCE**, MPH au dossier (NGAP p. 67-68) ; tarif opposable ; pas avec MEG ni MCG (NGAP p. 67) ; pas en téléconsultation (TLM p. 1) |
| IMT | « IMT – Consultation initiale d'inscription d'un médecin en tant que médecin traitant pour un patient relevant d'une ALD exonérante » (NGAP p. 229) | 60,00 € | 2024 | JO p. 176 ; MG p. 3 | une fois par patient ; tarif opposable ; pas avec MCG, MEG (NGAP p. 83) |
| VL | « VL – Visite très complexe réalisée au domicile du patient » (NGAP p. 229) | 60,00 € | 2024 | JO p. 176 ; VLV p. 1-2 ; MG p. 7 | médecin traitant ; contextes a, c, d ; quatre par an et par patient, a et c une fois par trimestre ; pas avec MCG ni MEG (NGAP p. 44-45) ; MD permise (VLV p. 2) |
| VSP | « VSP – Visite Soins Palliatifs » (NGAP p. 229) | 60,00 € | 2024 | JO p. 176 ; VLV p. 1 | médecin traitant ; MD permise (VLV p. 2) |
| MSH | « majoration de sortie d'hospitalisation » (MSH) (NGAP p. 52) | 23,00 € | 2024 | JO p. 174 | médecin traitant ; sous 30 jours ; séjour avec intervention chirurgicale ou pathologie chronique grave ; S1, ou S2 pour un bénéficiaire de la C2S ; tarif opposable ; pas avec MDN, MDD (NGAP p. 51-53) |
| MIC | majoration « MIC » (NGAP p. 52, art. 15.5 a) | 23,00 € | 2024 | JO p. 174 | médecin traitant ; insuffisance cardiaque décompensée ; avant la fin du 2e mois ; mêmes conditions de secteur |
| CCP | « CCP – Consultation de contraception et de prévention » (NGAP p. 228) | 47,50 € | 2024 | JO p. 173 ; MG p. 2 (« 47,50 € ») | moins de 26 ans ; une fois par patient ; tarif opposable ; pas avec la majoration de coordination (NGAP p. 31-32) ; droit à l'anonymat |
| IK | indemnité kilométrique, « en plaine avec le code IK » (NGAP p. 19) | 0,61 € par km | 2024 (inchangé au 1er janvier 2026) | JO p. 180 et p. 188 | voir « Les IK » ci-dessous |
| IKM | « en montagne avec le code IKM » (NGAP p. 19) | 1,00 € par km | 1er janvier 2026 | JO p. 188 (0,91 € avant, JO p. 180) | idem |

### CCAM

Tarif du lot 1 : colonne « au 01/07/25 » de l'A24 (dernière des trois ; point P16). Activité 1,
phase 0 pour chacun (A24, colonnes « Activité » et « Phase » ; LAP p. 7, art. I-3). Aucun
modificateur au lot 1 (point N5).

| Code | Libellé (source) | S1 | S2 | Source du montant | Cumul avec la consultation (LAP art. III-3 A) |
|---|---|---|---|---|---|
| DEQP003 | « Électrocardiographie sur au moins 12 dérivations » (JO p. 242, annexe 7) | 14,77 € | 13,81 € | A24 p. 44 ; JO p. 507 | 100 % avec « la consultation (visite) de référence ou coordonnée » ; avec plusieurs actes, pas de cumul avec la consultation (LAP p. 20, point 3) |
| JKHD001 | « l'acte de prélèvement cervicovaginal (JKHD001) » (LAP p. 20) | 13,00 € | 9,96 € | A24 p. 160 ; JO p. 623 | 100 % « dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur » (LAP p. 20, point 5) |
| QZHA001 | « Biopsie dermoépidermique, par abord direct » (LAP p. 20) | 21,43 € | 20,49 € | A24 p. 246 ; JO p. 709 | **50 %** de l'acte avec la consultation (LAP p. 20, point 6 ; relevé …-art-5-iii) ; arrondi : P15 |
| MZHB002 | « Ponction ou cytoponction d'une articulation du membre supérieur, par voie transcutanée sans guidage » (LAP p. 21) | 30,10 € | 21,49 € | A24 p. 211 ; JO p. 674 | 100 % pour le généraliste, « consultation de référence ou coordonnée à tarif opposable » (LAP p. 21, point 9) |
| NZHB002 | « Ponction ou cytoponction d'une articulation du membre inférieur, par voie transcutanée sans guidage » | 30,10 € | 23,51 € | A24 p. 232 ; JO p. 695 | idem |
| MZJB001 | « Évacuation de collection articulaire du membre supérieur, par voie transcutanée sans guidage » | 83,60 € | 83,60 € | A24 p. 211 ; JO p. 674 | idem |
| NZJB001 | « Évacuation de collection articulaire du membre inférieur, par voie transcutanée sans guidage » | 63,00 € | 48,64 € | A24 p. 232 ; JO p. 695 | idem |
| MZLB001 | « Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre supérieur, par voie transcutanée sans guidage » | 27,30 € | 27,30 € | A24 p. 211 ; JO p. 674 | idem |
| NZLB001 | « Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre inférieur, par voie transcutanée sans guidage » | 32,20 € | 32,20 € | A24 p. 232 ; JO p. 695 | idem |
| LHLB001 | « Infiltration thérapeutique d'articulation vertébrale postérieure, par voie transcutanée sans guidage » | 35,70 € | 35,70 € | A24 p. 188 ; JO p. 651 | idem |
| JKLD001 | « Pose d'un dispositif intra-utérin » (LAP p. 21) | 38,40 € | 38,40 € | A24 p. 160 ; JO p. 623 | 100 % pour le généraliste, consultation à tarif opposable (LAP p. 21, point 10) |
| JKKD001 | « Changement d'un dispositif intra-utérin » | 38,40 € | 38,40 € | idem | idem |
| JKGD001 | « Ablation d'un dispositif intra-utérin par un matériel intra-utérin de préhension, par voie vaginale » | 62,70 € | 62,70 € | idem | idem |
| GLQP012 | « mesure de la capacité vitale lente et de l'expiration forcée, avec enregistrement [Spirométrie standard] (GLQP012) » (LAP p. 21-22) | 41,87 € | 38,80 € | A24 p. 93 ; JO p. 556 | 100 % seulement dans le dépistage de la BPCO (plus de 40 ans, plus de 20 paquets par an, questionnaire HAS, formation ; un cumul par an et par patient) (LAP p. 22, point 11) |

Hors de ces exceptions, la consultation et l'acte ne se cumulent pas : « Seul l'acte dont les
honoraires sont les plus élevés est noté sur la feuille de maladie » (NGAP p. 15, art. 11 A ; LAP
p. 20, art. III-3 A). Une majoration de la NGAP ne s'applique jamais à un acte de la CCAM, ni un
modificateur de la CCAM à un acte de la NGAP (mêmes pages). Avec un acte de la NGAP, « aucun code
association ne doit être noté » (LAP p. 25).

### Les IK (indemnités kilométriques)

Le moteur n'a pas de question numérique (point M2) : au lot 1, les IK ne sont **pas une ligne** ; le
résultat les signale dans « À vérifier », avec leur règle, quand elles sont ouvertes :

- ouvertes pour une visite du généraliste seulement si elle ouvre MU ou MD (MD, MDN, MDI, MDD,
  MDM) (NGAP p. 19, art. 13 C), et en garde régulée malgré l'absence de MD (« à l'exception des
  indemnités kilométriques (IK) », NGAP p. 91) ;
- hors de la même agglomération et à plus de 2 km en plaine, 1 km en montagne ; « sous déduction
  d'un nombre de kilomètres fixé à 2 sur le trajet tant aller que retour », 1 km en montagne (NGAP
  p. 19 ; lecture : P21) ;
- remboursement limité au médecin de même discipline le plus proche, sauf le médecin traitant
  « dans la limite de 10 km en zone urbaine, et de 30 km en zone rurale » (NGAP p. 20) ;
- 0,61 € par km en plaine, 1,00 € en montagne (IKM, depuis le 1er janvier 2026), 4,57 € à pied ou à
  ski (IKS) (JO p. 180 et p. 188) ;
- en établissement pour personnes âgées, plusieurs patients au même passage : frais de déplacement
  facturés une seule fois (NGAP p. 23, art. 13.1).

## 4. Les situations

Réglages de départ (« défauts ») : métropole, cabinet, jour ouvré, 8 h-19 h, pas de garde, personne
n'adresse, pas d'urgence, 26 à 79 ans, « le mien, ou celui du médecin que je remplace », aucun acte,
secteur S2. Chaque ligne donne ce qui change par rapport à eux. « ⊘ » : « Ne pas ajouter » (trois
codes au plus, ceux qu'on ajouterait de bonne foi). « ? » : « À vérifier ». Montants S1 / S2 quand
les grilles diffèrent.

### A. Au cabinet, jour ouvré, hors permanence des soins

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| A1 | Adulte (26-79 ans), patient du médecin ou du remplacé | **G = 30,00 €** | — | JO p. 181 ; MG p. 1 |
| A2 | Enfant de moins de 6 ans (`0-1` ou `2-5`) | **G + MEG = 35,00 €** | — | NGAP p. 31 ; JO p. 172 ; MG p. 1 (« G (30 €) + MEG (5 €) = 35 € ») ; EXM p. 1 |
| A3 | 6 à 25 ans | G = 30,00 € | — | idem A1 |
| A4 | 80 ans et plus, `sans-mt`, S1 | **G + MOP = 35,00 €** | — | NGAP p. 48 ; JO p. 172 |
| A5 | 80 ans et plus, `autre-mt`, S1 | G + MOP = 35,00 € | — | NGAP p. 48 (« pour les patients dont ils ne sont pas le médecin traitant ») |
| A6 | 80 ans et plus, `associe`, S1 | G = 30,00 € | ? MOP : P3 | JO p. 18-19 |
| A7 | 80 ans et plus, `mt` | G = 30,00 € | ? MOP : P2 (installé et son patient : non ; remplaçant : deux lectures) | NGAP p. 48 ; JO p. 9 |
| A8 | 80 ans et plus, `sans-mt` ou `autre-mt`, S2 | G = 30,00 € | ⊘ MOP (« réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique tarifaire maîtrisée ») | NGAP p. 48 |
| A9 | `autre-mt`, `adresseParMt` = oui | **G + MCG = 35,00 €** (+ MEG si moins de 6 ans) | — | NGAP p. 7 ; JO p. 123 ; JO p. 173 |
| A10 | `choisit`, acte `imt`, `imtAld` = oui | **IMT = 60,00 €** | ⊘ MEG (moins de 6 ans), MCG ; ? une seule fois par patient ; ? MOP : P2 | NGAP p. 83 ; JO p. 176 ; MG p. 3 |
| A11 | acte `imt`, mais `relation` ≠ `choisit` ou `imtAld` = non | G = 30,00 € | ⊘ IMT (« facturable lorsque le médecin est déclaré médecin traitant d'un patient relevant d'une affection longue durée ouvrant droit à une exonération du ticket modérateur ») | NGAP p. 83 |
| A12 | Moins de 26 ans, acte `ccp` | **CCP = 47,50 €** | ⊘ MCG ; ? une fois par patient ; ? anonymat possible (NIR anonyme) | NGAP p. 31-32 ; JO p. 173 ; MG p. 2 |
| A13 | 26 ans et plus, acte `ccp` | G = 30,00 € | ⊘ CCP (« réservée aux jeunes de moins de 26 ans ») | NGAP p. 31 |
| A14 | Remplaçant, patient du remplacé (`mt`), de tout âge | comme A1 à A3 (G, + MEG avant 6 ans) | MCG : la question `adresseParMt` ne s'affiche pas (MCG est celle du « médecin généraliste correspondant » qui reçoit un patient « à la demande du médecin traitant ») ; MOP à 80 ans et plus : P2 | JO p. 123 ; JO p. 9 ; JO p. 18-19 |

### B. À domicile, jour ouvré, hors permanence des soins

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| B1 | Visite, `justifiee` = non | **VG = 30,00 €** | ⊘ ID (indemnité forfaitaire de déplacement) ; ? IK non remboursées sans MD ni MU | JO p. 181 ; NGAP p. 18-19 ; JO p. 180 (ID « pour des actes effectués à domicile autre que la visite ») ; P18 |
| B2 | `justifiee` = oui | **VG + MD = 40,00 €** ; IK en « ? » | ? MD : « le médecin communique le motif de la visite… au service médical, à sa demande » ; ? plusieurs patients d'une même famille (art. 16) ; en établissement (art. 13.1 et 14.2, 4 : MD trois fois au plus par déplacement) | NGAP p. 28-29, p. 77, p. 23 ; JO p. 179 |
| B3 | `justifiee` = oui, `montagne` = oui | **VG + MDM = 45,00 €** ; IKM en « ? » | ⊘ MD (MDM le remplace) | NGAP p. 29, 5 ; JO p. 188 ; relevé …-art-8-ii |
| B4 | `mu` = oui | **deux cotations possibles** (ne pas choisir) : VG + MU = 52,60 € ou, si la visite est justifiée, VG + MD = 40,00 € ; IK en « ? » | ? P6 ; le moteur ne sait pas encore rendre ces deux cotations (M1) | NGAP p. 25, p. 29 (3) ; JO p. 179-180 |
| B5 | B1 à B3 avec un enfant de moins de 6 ans | + MEG 5,00 € | — | NGAP p. 31 (« Les consultations et les visites ») |
| B6 | B1 à B3, 80 ans et plus, `sans-mt` ou `autre-mt`, S1 | + MOP 5,00 € | comme A4 à A8 | NGAP p. 48 (« consultations, téléconsultations ou visites ») |
| B7 | B2 + acte `ecg` | **VG + MD + DEQP003 = 54,77 € (S1) / 53,81 € (S2)** | — | NGAP p. 29 (« La facturation de la MD peut se cumuler avec la cotation de l'électrocardiogramme ») ; LAP p. 20 ; A24 p. 44 |
| B8 | `mt`, acte `visite-longue`, `vlContexte` = `neurodegeneratif` ou `80-ald` (80 ans et plus) | **VL = 60,00 €** ; + MD 10,00 € si `justifiee` = oui (70,00 €) | ⊘ VG, MEG, MCG ; ? une fois par trimestre, quatre VL par an au plus | NGAP p. 43-45 ; VLV p. 1-2 ; JO p. 176 |
| B9 | `choisit`, acte `visite-longue`, `vlContexte` = `premiere-visite` | VL = 60,00 € (+ MD si `justifiee`) | ? une seule VL à ce titre ; ? « en incapacité de se déplacer pour raison médicale » ; ? ALD ou plus de 80 ans (P11) | NGAP p. 44 (d) ; VLV p. 2 |
| B10 | acte `visite-longue` hors de ces conditions (`relation` autre, ou contexte `80-ald` avant 80 ans) | VG (+ MD) | ⊘ VL (« par le médecin traitant », ou condition d'âge) | NGAP p. 43-44 |
| B11 | `mt`, acte `soins-palliatifs` | **VSP = 60,00 €** (+ MD si `justifiee`) | ⊘ VG | NGAP p. 43-44 (b) ; VLV p. 1 ; JO p. 176 |
| B12 | `mt`, acte `apres-hospit`, `hospitMotif` = `severe`, `hospitDelai` = `30j`, S1 | **VG + MSH = 53,00 €** (+ MD si `justifiee`, 63,00 €) | ⊘ MDN, MDD la nuit et le dimanche ; ? une seule de GL1, MIC, MSH par séjour | NGAP p. 51-53 ; JO p. 174 |
| B13 | idem, `hospitMotif` = `insuffisance-cardiaque`, délai `30j`, `45j` ou `2mois` | VG + MIC = 53,00 € (+ MD) | idem ; ? « en présence des aidants habituels » | NGAP p. 52 |
| B14 | Visite le samedi après midi, `justifiee` = oui, `garde` = non | **VG + MDD = 59,10 €** | ? P1 (montant du 1er janvier 2026) | JO p. 188, note (2) ; JO p. 188 (MDD) |
| B15 | Visite un jour de pont, `justifiee` = oui, `garde` = non | VG + MD = 40,00 € | ? MHP : P9 | NGAP p. 28 |

### C. Téléconsultation (jour ouvré)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| C1 | Adulte | **TCG = 25,00 €** | ? parcours : patient orienté par son médecin traitant, sauf exceptions (moins de 16 ans, sans médecin traitant ou médecin traitant indisponible, urgence, établissement pour personnes âgées ou adultes handicapés, détenus) ; ? territorialité ; ? 20 % de l'activité au plus | NGAP p. 34-35 ; JO p. 171 ; TLM p. 1 ; JO p. 134-136 |
| C2 | Moins de 6 ans | **TCG + MEG = 30,00 €** | idem (moins de 16 ans : exception au parcours) | TLM p. 1 (« TCG (25 €) + MEG (5 €) = 30 € ») |
| C3 | 80 ans et plus, `sans-mt` ou `autre-mt`, S1 | TCG + MOP = 30,00 € | comme A4 à A8 | NGAP p. 48 |
| C4 | `autre-mt`, `adresseParMt` = oui | TCG + MCG = 30,00 € | ? P19 | NGAP p. 35 (« Ces actes ouvrent droit aux autres majorations applicables à une consultation de référence ou coordonnée ») ; NGAP p. 7 |
| C5 | `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`} | TCG + SNP = 40,00 € (+ SHE de 19 h à 20 h ; de 20 h à 21 h : P10) | ? P19 | NGAP p. 35 ; NGAP p. 26 ; JO p. 135 (art. 87-5 et 87-6 : téléconsultation par le SAS) |
| C6 | Acte `dossier`, `imt`, `ccp`, `apres-hospit`, `deprescription` en téléconsultation | **non couvert** | ? « Les consultations complexes, très complexes et l'avis ponctuel de consultant, par leur nature, ne rentrent pas dans le champ de la téléconsultation » ; GL : texte muet | TLM p. 1 |
| C7 | Téléconsultation aux horaires de la permanence des soins | **non couvert** | ⊘ F, MM, MN ; ? garde régulée, MHP : texte muet (P19) | NGAP p. 35 ; JO p. 80 |

### D. Adressé par le SAS ou par le 15 (jour ouvré, hors garde)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| D1 | `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`}, 8 h-19 h | **G + SNP = 45,00 €** | ? vingt SNP par semaine au plus ; ? sous 48 heures | NGAP p. 26 ; JO p. 180 |
| D2 | idem, `heure` = `19-20` | **G + SNP + SHE = 50,00 €** | — | NGAP p. 26 ; JO p. 184 |
| D2 bis | idem, `heure` = `20-21` | **non couvert** : P10 | — | NGAP p. 26, p. 24 ; JO p. 76 |
| D3 | `adresse` = `sas`, `relation` = `mt` | G = 30,00 € | ⊘ SNP (« les consultations de soins non programmés réalisées pour les patients de la patientèle médecin traitant » ; remplaçant : JO p. 9) | NGAP p. 26 |
| D4 | `adresse` = `sas`, `relation` = `associe` ou `choisit` | G = 30,00 € | ? SNP : P3, P23 | NGAP p. 26 ; JO p. 18-19 |
| D5 | Visite, `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`}, `sas24h` = oui | **VG + SNP + MVR = 55,00 €** (+ SHE de 19 h à 20 h ; de 20 h à 21 h : P10) | ? MD : P7 | NGAP p. 26-27 ; JO p. 188 |
| D6 | Visite, `adresse` = `sas`, `relation` = `mt`, `sas24h` = oui | VG + MVR = 40,00 € | ⊘ SNP ; ? MD : P7 | NGAP p. 27 (MVR ne réserve pas la visite aux non-médecins traitants) |
| D7 | `adresse` = `15`, `relation` = `mt`, cabinet, `jour` ou `19-20` (de 20 h à 21 h : P10, non couvert) | **G + MRT = 45,00 €** (+ SHE de 19 h à 20 h : 50,00 €) | ⊘ SNP ; ? « pendant les horaires habituels de ses consultations », sous 48 heures ; ? « Le médecin doit pouvoir attester d'avoir été appelé par la régulation médicale » | NGAP p. 89-90 ; JO p. 173 ; JO p. 77 |
| D8 | `adresse` = `15`, `relation` ≠ `mt` | G = 30,00 € | ⊘ MRT (« par le médecin traitant du patient ») | NGAP p. 89 |
| D9 | `adresse` = `15`, à domicile ou en téléconsultation | MRT **non couvert** (le texte dit « consultation » ; muet ailleurs) ; à domicile, si `mu` = oui : B4 (VG + MU, ou VG + MD) | ? MRT | NGAP p. 89 ; NGAP p. 25 (MU « à la demande du centre de réception et de régulation des appels du service d'aide médicale urgente (Centre 15) ») |

### E. Garde régulée (`garde` = oui)

Le médecin facture « la consultation (visite) de référence à tarif opposable » et une majoration
spécifique (NGAP p. 90). Toujours : ⊘ MD (et MDN, MDI, MDD), MHP, F (ou MN, MM) ; dispense d'avance
des frais (« Les assurés bénéficient, pour les actes réalisés dans le cadre de la permanence des
soins régulée, d'une dispense d'avance des frais », JO p. 79) ; ? plusieurs patients au même
déplacement : majoration une seule fois (NGAP p. 90) ; ? pas avec les forfaits de régulation dans la
même plage horaire (NGAP p. 91) ; IK en « ? ».

| n° | Situation | Cotation attendue | Sources |
|---|---|---|---|
| E1 | Cabinet, `heure` ∈ {`20-21`, `21-24`, `6-8`}, tout jour sauf dimanche et férié | **G + CRN = 72,50 €** | NGAP p. 90 ; JO p. 179 |
| E2 | Cabinet, `0-6` | **G + CRM = 81,50 €** | idem |
| E3 | Cabinet, dimanche ou férié, `jour` ou `19-20` | **G + CRD = 56,50 €** | idem |
| E4 | Cabinet, samedi après midi ou pont, de jour | **non couvert** : CRS sans montant dans les documents (N1) | NGAP p. 90 ; relevé jo-decision-uncam-2025-03-19-art-2 |
| E5 | Visite, `20-21`, `21-24`, `6-8` | **VG + VRN = 82,50 €** (? P1) | NGAP p. 90 ; JO p. 188 |
| E6 | Visite, `0-6` | **VG + VRM = 96,00 €** (? P1) | idem |
| E7 | Visite, dimanche ou férié, de jour | **VG + VRD = 66,50 €** (? P1) | idem |
| E8 | Visite, samedi après midi ou pont, de jour | **VG + VRS = 66,50 €** (? P1) | idem |
| E9 | E1 à E8 avec un enfant de moins de 6 ans, ou 80 ans et plus hors médecin traitant (S1) | + MEG ou + MOP, 5,00 € | NGAP p. 31 et p. 48 (aucun texte ne les écarte) |
| E10 | E1 à E8 + acte `ecg` | + DEQP003 (14,77 € S1 / 13,81 € S2), sans majoration de garde sur l'acte | LAP p. 20 (point 3, et « les majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques ») ; ? modificateurs de l'acte : N5 |
| E11 | Dimanche ou férié, de nuit (garde régulée) | **non couvert** : P4 | NGAP p. 90 |
| E12 | Garde en téléconsultation (la question `garde` ne s'affiche pas : C7) | **non couvert** : P19 | NGAP p. 90 (« au cabinet… ou en visite ») |

### F. Horaires de la permanence des soins, sans régulation (`garde` = non)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| F1 | Cabinet, nuit (`20-21`, `21-24`, `0-6`, `6-8`), `urgence` = non | **G + MHP = 35,00 €** | — | NGAP p. 91 ; JO p. 184 |
| F2 | Cabinet, dimanche ou férié, de jour, `urgence` = non | **G + MHP = 35,00 €** | — | idem |
| F3 | Cabinet, `20-21`, `21-24`, `6-8`, `urgence` = oui, `appel19h7h` = oui | **G + MN = 65,00 €** | ⊘ MHP | NGAP p. 24 ; JO p. 179 ; JO p. 80 |
| F4 | Cabinet, `0-6`, urgence, appel entre 19 h et 7 h | **G + MM = 70,00 €** | ⊘ MHP | idem |
| F5 | Cabinet, dimanche ou férié, de jour, `urgence` = oui | **G + F = 49,06 €** | ⊘ MHP | idem |
| F6 | Cabinet, nuit, `urgence` = oui, `appel19h7h` = non | G + MHP = 35,00 € | ⊘ MN, MM (« ces actes ne donnent lieu à majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures ») | NGAP p. 24, p. 91 |
| F7 | Visite justifiée, `20-21`, `21-24`, `6-8`, `appel19h7h` = oui, `urgence` = non | **VG + MDN = 75,00 €** | ⊘ MHP ; ? P1 | NGAP p. 29, p. 91 ; JO p. 188 |
| F8 | Visite justifiée, `0-6`, appel entre 19 h et 7 h, sans urgence | **VG + MDI = 80,00 €** | ⊘ MHP ; ? P1 | idem |
| F9 | Visite justifiée, dimanche ou férié, de jour, sans urgence | **VG + MDD = 59,10 €** | ⊘ MHP ; ? P1 | NGAP p. 29 ; JO p. 188 |
| F10 | Visite non justifiée, nuit ou dimanche, sans urgence | **VG + MHP = 35,00 €** | — | NGAP p. 91 |
| F11 | Visite justifiée et urgente, nuit ou dimanche | **non couvert** : deux lectures (P5) | — | NGAP p. 29 (3) ; JO p. 80 |
| F12 | Visite justifiée, nuit, appel avant 19 h | VG + MHP = 35,00 € | ? MD : P24 | NGAP p. 29, p. 91 |
| F13 | Cabinet ou visite, samedi après midi ou pont, de jour, sans régulation | G (ou VG, ou VG + MDD en B14) | ? MHP et F : P9 | JO p. 180, notes (2) et (3) |
| F14 | Dimanche ou férié, de nuit, avec urgence ou visite justifiée | **non couvert** : P4 (sans urgence ni visite justifiée : G ou VG + MHP, F1 et F10, MHP valant pour « dimanche et nuit ») | — | NGAP p. 24, p. 29 ; JO p. 184 |
| F15 | Visite justifiée en montagne, nuit ou dimanche | **non couvert** : P8 | — | NGAP p. 29 |
| F16 | F1 à F10 avec un enfant de moins de 6 ans, ou 80 ans et plus hors médecin traitant (S1) | + MEG ou + MOP, 5,00 € | — | NGAP p. 31, p. 48 |
| F17 | F1 à F10 + acte `ecg` | + DEQP003, sans majoration sur l'acte | ? N5 | LAP p. 20 |

### G. Examens obligatoires de l'enfant (acte `examen-enfant`)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| G1 | `examenEnfant` = `coe-8j`, `coe-9-10m` ou `coe-24-25m`, âge `0-1` ou `2-5` | **COE = 60,00 €** | ⊘ G, MEG ; ? certificat de santé adressé à la PMI sous huit jours ; ? premier examen : assurance maternité | NGAP p. 32-33 ; JO p. 186 ; MG p. 2 |
| G2 | `autre`, moins de 6 ans | **COD = 35,00 €** | ⊘ G, MEG ; ? l'examen est l'un de ceux de l'article R. 2132-1 du code de la santé publique (non fourni, N9) | NGAP p. 32 ; JO p. 182 ; MG p. 1 |
| G3 | `autre`, `6-15` | **COB = 30,00 €** | ⊘ G ; ? idem | NGAP p. 32 ; JO p. 182 ; MG p. 1 |
| G4 | `autre`, `16-25` | **deux cotations possibles** (même montant) : COB = 30,00 € ou G = 30,00 € | ? P20 (« 6 à 18 ans ») | NGAP p. 32 ; MG p. 1 |
| G5 | Un `coe-…` avec un âge de 6 ans ou plus | G (pas de COE) | ⊘ COE (fenêtres de l'examen) | NGAP p. 32 |
| G6 | À domicile ou en téléconsultation | **non couvert** (le texte dit « consultations ») | — | NGAP p. 32 |

### H. Consultations longues et très complexes

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| H1 | Cabinet, `mt`, 80 ans et plus, `apres-hospit`, `hospitDelai` ∈ {`30j`, `45j`}, sans MSH ni MIC possible (`hospitMotif` = `autre`, ou `severe` à `45j`) | **GL1 = 60,00 €** | ⊘ G ; ? une fois par an ; ? une seule de GL1, MIC, MSH par séjour | NGAP p. 41 ; JO p. 187 ; MG p. 6 |
| H2 | Idem, `hospitMotif` = `severe`, `30j`, S1 | **deux cotations possibles** : GL1 = 60,00 € ou G + MSH = 53,00 € | ? « Pour une même hospitalisation une seule cotation GL1 ou MIC ou MSH » | NGAP p. 41, p. 52 |
| H3 | Idem, `insuffisance-cardiaque`, `30j` ou `45j`, S1 | deux cotations possibles : GL1 = 60,00 € ou G + MIC = 53,00 € | idem | NGAP p. 41, p. 52 |
| H4 | `mt`, moins de 80 ans, `severe`, `30j`, S1 | **G + MSH = 53,00 €** | ⊘ GL1 (80 ans) ; ? patient polypathologique, perte d'autonomie, coordination avec au moins un intervenant paramédical | NGAP p. 52-53 ; JO p. 174 |
| H5 | `mt`, `insuffisance-cardiaque`, délai ≤ fin du 2e mois, S1, moins de 80 ans (ou 80 ans et plus à `2mois`) | **G + MIC = 53,00 €** | ? « en présence des aidants habituels » ; ? patient polypathologique et polymédicamenté | NGAP p. 52 |
| H6 | H4 ou H5 en S2 | G + MSH (ou MIC) si `c2s` = oui ; sinon G | ⊘ MSH, MIC (S2 hors C2S) | NGAP p. 51 |
| H7 | `apres-hospit` avec `relation` ≠ `mt`, ou `hospitDelai` = `plus` | G | ⊘ GL1, MSH, MIC (« le médecin traitant » ; délais de 30 jours, 45 jours, fin du 2e mois) | NGAP p. 41, p. 52 |
| H8 | `mt`, 80 ans et plus, `deprescription` | **GL2 = 60,00 €** | ⊘ G ; ? au moins 10 lignes de traitement ; ? bilan de médication en pharmacie ; ? une fois par an | NGAP p. 42 ; MG p. 6 ; JO p. 187 |
| H9 | `dossier` = `apa`, `mt`, 80 ans et plus | **deux cotations possibles** (même montant) : GL3 = 60,00 € ou MPH = 60,00 € (CCE) | ⊘ G ; ? une seule de GL3 ou MPH par patient ; ? P12 (le mémo réserve la MPH APA au patient « dont vous n'êtes pas le médecin traitant ou qui a moins de 80 ans ») | NGAP p. 42, p. 69 ; MG p. 4, p. 6 |
| H10 | `dossier` = `apa`, autre relation ou moins de 80 ans | **MPH = 60,00 €** (saisie : CCE) | ⊘ G, MEG, MCG ; ? une seule de MPH ou GL3 par patient | NGAP p. 69 ; MG p. 4 (« Patient dont vous n'êtes pas le médecin traitant ou qui a moins de 80 ans ») ; JO p. 187 |
| H11 | `dossier` = `mdph` | **MPH = 60,00 €** (CCE) | ⊘ G, MEG, MCG ; ? premier dépôt, certificat complet (pas le certificat simplifié, ni les seuls volets ORL ou ophtalmologique) ; ? une fois par patient | NGAP p. 68-69 ; MG p. 4 |
| H12 | `dossier` = `changement-mt` | **MPH = 60,00 €** (CCE) | ⊘ G, MEG, MCG ; ? handicap sévère (aidant nécessaire) ; ? « L'ancien et le nouveau médecin traitant facturent chacun la MPH » | NGAP p. 69 ; MG p. 4 |
| H13 | GL1-3, MPH, IMT à domicile | **non couvert** (texte muet sur le lieu ; à domicile, la VL existe) | — | NGAP p. 41-44 |
| H14 | GL1-3, MPH, IMT + un acte de la CCAM | **non couvert** : P14 | — | LAP p. 20-22 |

### I. Actes techniques, avec la consultation (G, ou VG + MD pour l'ECG)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I1 | `ecg` | **G + DEQP003 = 44,77 € (S1) / 43,81 € (S2)** | — | LAP p. 20 (point 3) ; A24 p. 44 |
| I2 | `frottis`, `frottisDepistage` = oui | **G + JKHD001 = 43,00 € (S1) / 39,96 € (S2)** | ? recommandations de la HAS (N8) | LAP p. 20 (point 5) ; A24 p. 160 |
| I3 | `frottis`, `frottisDepistage` = non | **G = 30,00 €** | ⊘ JKHD001 (seul l'acte le plus élevé : 30,00 € contre 13,00 € ou 9,96 €) | NGAP p. 15 ; LAP p. 20 |
| I4 | `biopsie` | **G + QZHA001 à 50 % = 30,00 € + 10,72 € (S1) / 10,25 € (S2)** | ? arrondi : P15 ; aucun code association (LAP p. 25) | LAP p. 20 (point 6) ; A24 p. 246 |
| I5 | `articulaire`, `ponction`, `membre-superieur` | **G + MZHB002 = 60,10 € (S1) / 51,49 € (S2)** | — | LAP p. 21 (point 9) ; A24 p. 211 |
| I6 | `ponction`, `membre-inferieur` | **G + NZHB002 = 60,10 € / 53,51 €** | — | LAP p. 21 ; A24 p. 232 |
| I7 | `evacuation`, `membre-superieur` | **G + MZJB001 = 113,60 €** | — | idem ; A24 p. 211 |
| I8 | `evacuation`, `membre-inferieur` | **G + NZJB001 = 93,00 € / 78,64 €** | — | A24 p. 232 |
| I9 | `injection`, `membre-superieur` | **G + MZLB001 = 57,30 €** | — | A24 p. 211 |
| I10 | `injection`, `membre-inferieur` | **G + NZLB001 = 62,20 €** | — | A24 p. 232 |
| I11 | `injection`, `rachis` | **G + LHLB001 = 65,70 €** | — | LAP p. 21 ; A24 p. 188 |
| I12 | `articulaire` avec `ponction` ou `evacuation` et `rachis` | **non couvert** (aucun code du lot 1 : LHLB001 est une infiltration) | ? | LAP p. 21 |
| I13 | `diu`, `pose` | **G + JKLD001 = 68,40 €** | — | LAP p. 21 (point 10) ; A24 p. 160 |
| I14 | `diu`, `changement` | **G + JKKD001 = 68,40 €** | — | idem |
| I15 | `diu`, `ablation-prehension` | **G + JKGD001 = 92,70 €** | — | idem |
| I16 | `spirometrie`, `spiroBpco` = oui | **G + GLQP012 = 71,87 € (S1) / 68,80 € (S2)** | ? un cumul par an et par patient | LAP p. 21-22 (point 11) ; A24 p. 93 |
| I17 | `spirometrie`, `spiroBpco` = non | **GLQP012 = 41,87 € (S1) / 38,80 € (S2)**, seul | ⊘ G (seul l'acte le plus élevé), et avec lui MEG, MOP (pas de majoration NGAP sur un acte CCAM) | NGAP p. 15 ; LAP p. 20 |
| I18 | Tout acte de I avec MEG ou MOP ouverts | la majoration reste sur G | — | NGAP p. 15 (majorations NGAP, pas sur la CCAM) |
| I19 | Deux actes de la CCAM avec la consultation (ECG + frottis, DIU + frottis, deux infiltrations…) | **non couvert** : P13 | — | LAP p. 20, p. 22, p. 25 |
| I20 | Le même acte deux fois (deux genoux) | **non couvert** (le moteur ne porte pas de quantité, M3) | ? LAP p. 12 (art. I-10 : « coder deux fois l'acte en respectant les règles d'association ») | LAP p. 12 |
| I21 | `frottis`, `diu`, `biopsie`, `spirometrie` à domicile ou en téléconsultation ; tout acte en téléconsultation | **non couvert** | — | — |

### J. Hors champ et non couvert

| n° | Situation | Résultat | Source |
|---|---|---|---|
| J1 | `territoire` = `drom` | **hors champ** (« les DROM : lot suivant ») ; aucune autre question | JO p. 170 ; EXD p. 1 |
| J2 | `dateActe` avant le 1er janvier 2026 | **non couvert** (aucune règle avant cette date) | décision du contrôleur ; consigne-fiches.md |
| J3 | Secteur 2 sans OPTAM avec dépassement | dit par l'aide de `secteur` et la ligne d'honnêteté ; pas de question (M4) | S2 p. 1 |
| J4 | Suture, implant, ablation simple de DIU, colposcopie, et les autres actes du § 7 | absents de la liste des actes | § 7 |

## 5. Les douze situations « trois appuis au plus »

Comptés depuis les réglages de départ (§ 4). Un appui = une réponse changée ou un acte coché. La
question `secteur` ne compte que là où elle apparaît (montant de l'acte différent entre S1 et S2,
MOP) ; S1 suppose que le médecin (ou le remplacé) y est.

| n° | Situation (installé ou remplaçant) | Appuis | Cotation | Renvoi |
|---|---|---|---|---|
| 1 | Adulte au cabinet, jour ouvré | 0 | G = 30,00 € | A1 |
| 2 | Enfant de moins de 6 ans | 1 (âge) | G + MEG = 35,00 € | A2 |
| 3 | Téléconsultation d'un adulte | 1 (lieu) | TCG = 25,00 € | C1 |
| 4 | Le soir, hors garde, sans urgence (21 h-minuit) | 1 (heure) | G + MHP = 35,00 € | F1 |
| 5 | Visite à domicile justifiée | 2 (lieu, situation) | VG + MD = 40,00 € (IK à part) | B2 |
| 6 | Consultation et ECG, secteur 1 | 2 (ECG, secteur) | G + DEQP003 = 44,77 € | I1 |
| 7 | Pose de stérilet | 2 (stérilet, pose) | G + JKLD001 = 68,40 € | I13 |
| 8 | Adressé par le SAS, patient d'un autre médecin traitant | 2 (SAS, relation) | G + SNP = 45,00 € | D1 |
| 9 | Garde régulée au cabinet, 21 h-minuit | 2 (heure, garde) | G + CRN = 72,50 € | E1 |
| 10 | Garde régulée, visite un dimanche | 3 (lieu, jour, garde) | VG + VRD = 66,50 € | E7 |
| 11 | 80 ans et plus sans médecin traitant, secteur 1 | 3 (âge, relation, secteur) | G + MOP = 35,00 € | A4 |
| 12 | Examen obligatoire du 9e ou 10e mois | 3 (âge, examen, lequel) | COE = 60,00 € | G1 |

Aussi à trois appuis : infiltration du genou (G + NZLB001 = 62,20 € : acte, geste, siège ; le
secteur ne s'affiche pas, les deux grilles valent 32,20 €) ; frottis de dépistage en secteur 1 (G +
JKHD001 = 43,00 € : acte, dépistage, secteur) ; nuit urgente au cabinet (G + MN = 65,00 € : heure,
urgence, appel) ; certificat MDPH (MPH = 60,00 € : acte, dossier). La conception citait la suture :
elle est hors du lot 1 (§ 7, N2). La visite longue d'un patient de 80 ans en ALD demande cinq appuis
(lieu, âge, acte, contexte, situation) : hors de la liste.

## 6. Points contestés ou textes muets

Trois sortes de points, marqués comme tels :

- **contesté** : deux lectures du texte, chacune avec sa source ; la carte n'en choisit aucune ;
- **texte muet** : le texte ne dit rien de la question ;
- **à confirmer** : le texte répond, et la carte le suit, mais un document manquant ou le relecteur
  doit le confirmer (une lecture en deux temps, une date d'effet).

Pour les deux premières sortes, le comportement proposé au moteur, tant que le relecteur ou le
propriétaire n'a pas décidé, n'ajoute jamais d'argent : la majoration en cause reste hors de la
ligne et va dans « À vérifier » avec les lectures (règle `verification`), ou les deux codes valides
sortent en `alternatives` quand le moteur le sait (deux codes de base), ou le cas sort « non
couvert ».

- **P1 (à confirmer). La hausse de 2026 des visites aux horaires de la permanence des soins.** L'application
  (dépôt `roshangbd/hippodocfinary`, test `src/__tests__/pdsa/majorations-officielles.test.ts`,
  d'après la conception, § 1 ; non relu ici) la place sur les visites régulées, une présentation de
  l'URPS Île-de-France sur les visites non régulées.
  - Ce que disent les textes fournis : « le tarif des visites aux horaires de PDSA est revalorisé de
    6,50 euros le 1er janvier 2026 lorsqu'elles sont facturées à tarif opposable », « (après
    régulation ou non) » (JO p. 81, art. 50-3). Le tableau du 1er janvier 2026 (JO p. 187-188)
    porte VRN 52,50, VRM 66,00, VRD 36,50, VRS 36,50 (régulées ; 46,00, 59,50, 30,00, 30,00 avant,
    JO p. 179), et MDN 45,00, MDI 50,00, MDD 29,10 (visites justifiées non régulées ; 38,50, 43,50,
    22,60 avant). Chaque écart vaut 6,50 €. MHP (visite non régulée et non justifiée) reste à 5,00 €.
  - La NGAP du 16/11/2026 ne porte aucun montant (NGAP p. 90-91) : elle ne tranche rien.
  - Sur la question posée (régulées ou non régulées ?), le texte de rang 1 nomme les deux familles :
    l'application et la présentation de l'URPS en décrivent chacune une seule. La carte ne choisit
    pas entre elles : elle reprend le tableau du JO.
  - Reste une question de date, non tranchée : lecture A, les montants valent depuis le 1er janvier
    2026 (JO, rang 1, date écrite) ; lecture B, l'entrée en vigueur est « subordonnée à la
    modification préalable de la liste des actes et prestations » (JO p. 81) et aucun document
    d'ameli fourni ne montre ces montants appliqués en 2026. Elle se ferme par un document (le
    tableau des tarifs d'ameli, N11), pas par une lecture. Les lignes concernées (B14, E5 à E8, F7 à
    F9) portent « ? P1 » d'ici là.
- **P2 (contesté). MOP pour le remplaçant (patient du remplacé).** NGAP p. 48 : « Elle bénéficie aux médecins
  pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en
  l'absence du médecin traitant. » Lecture A : le remplaçant voit le patient « en l'absence du
  médecin traitant » : MOP facturable. Lecture B : le remplaçant « adopte la situation du remplacé »
  et « son activité est assimilée à celle du médecin remplacé au regard de la facturation » (JO p. 9,
  art. 10-4), et il fait partie de ceux qui « peuvent être considérés, dans le cadre du parcours de
  soins, comme médecin traitant » (JO p. 18-19, art. 18-3) : pas de MOP. Le
  médecin installé qui voit son propre patient : pas de MOP dans les deux lectures. Comme l'option
  `mt` réunit les deux, l'« À vérifier » s'adresse au remplaçant (« Si tu remplaces son médecin
  traitant : … »). La même question vaut pour un patient qui `choisit` le médecin ce jour-là
  (« La date de modification correspond à la date de signature du formulaire », JO p. 18).
  La seconde phrase (« et pour les médecins généralistes… ») ajoute un cas à la première, elle ne
  la restreint pas : le patient de passage d'un autre médecin traitant et le patient sans médecin
  traitant ont droit à MOP dans les deux lectures (A4, A5).
- **P3 (contesté). L'associé (même cabinet, même spécialité).** Assimilé au médecin traitant « dans le cadre du
  parcours de soins » quand le médecin traitant est indisponible (JO p. 18-19, art. 18-3). Lecture A :
  l'assimilation ne vaut que pour le parcours (remboursement du patient) ; l'associé n'est pas son
  médecin traitant : MOP et SNP permis, codes réservés au médecin traitant (GL1-3, VL, VSP, MSH, MIC,
  MRT) refusés. Lecture B : l'associé est traité comme le médecin traitant : l'inverse. Au lot 1 :
  G seul, et « À vérifier ».
- **P4 (texte muet). Dimanche ou férié, de nuit.** NGAP p. 24 : « s'ajoute une majoration du dimanche ou une
  majoration de nuit » (l'une ou l'autre, laquelle n'est pas dite) ; régulé : CRN/VRN ou CRD/VRD
  (NGAP p. 90, aucun ordre) ; visite : MDN/MDI ou MDD (NGAP p. 29). Aucune lecture n'est écrite.
  Au lot 1 : « non couvert ». Fréquent en garde : à trancher en priorité.
- **P5 (contesté). Visite urgente et justifiée, la nuit ou le dimanche.** Les deux familles peuvent s'appliquer :
  art. 14 (MN, MM, F) pour l'urgence, art. 14.2 (MDN, MDI, MDD) pour la visite justifiée, et elles ne
  se cumulent pas (« La majoration de déplacement ne se cumule pas avec les majorations mentionnées
  aux articles 14 et 14.1 », NGAP p. 29, 3). La convention : « il peut bénéficier de majorations
  visées à l'article 14 et 14.2 de la NGAP » (JO p. 80). Deux cotations valides : la règle de la
  conception est de rendre les deux sans choisir ; le moteur ne sait rendre deux cotations que pour
  deux codes de base (M1). Au lot 1 : « non couvert ».
- **P6 (contesté). MU ou MD.** Même non-cumul (NGAP p. 29, 3). Une visite où le médecin quitte son cabinet sur
  l'appel du 15 est souvent aussi justifiée. Deux cotations valides (B4) ; même limite du moteur (M1).
- **P7 (texte muet). MVR et MD.** MVR est « cumulable avec les majorations SNP, SHE et le code prestation MCY »
  (NGAP p. 27) ; rien ne dit MD. Lecture A : MD s'ajoute si la visite est justifiée. Lecture B : la
  liste est fermée. Au lot 1 : MD hors de la ligne, « À vérifier ».
- **P8 (texte muet). Visite justifiée en montagne, de nuit ou le dimanche.** MDM (NGAP p. 29, 5) ou MDN, MDI, MDD
  (NGAP p. 29, 1) : non dit. Au lot 1 : « non couvert ».
- **P9 (texte muet). Samedi après midi et ponts, sans régulation.** F : « s'applique à partir du samedi midi
  uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet » (JO
  p. 180, note 3, sous les « Tarifs en vigueur » de l'article 1) : le médecin « de garde » relève
  aussi des majorations régulées de la même convention (CRS, sans montant fourni, N1), et la note ne
  dit pas laquelle prévaut. MHP vaut « aux
  horaires de PDSA » (NGAP p. 91), et ces horaires, le samedi après midi et les ponts, dépendent de
  l'article R. 6315-1 du code de la santé publique et du cahier des charges régional (JO p. 78,
  art. 50-1), non fournis (N7). Au lot 1 : ni F ni MHP sur la ligne, « À vérifier ». MDD le samedi
  après midi, lui, est écrit sans condition (JO p. 188, note 2) : couvert (B14).
- **P10 (contesté). SAS entre 20 h et 21 h.** SHE vaut « entre 19h et 21h » (NGAP p. 26), mais la prise en charge
  du SAS est titrée « en dehors des horaires de PDSA » (JO p. 76, art. 49), et la nuit commence à
  20 h (NGAP p. 24). La même question vaut pour MRT, rangée par la convention sous le même titre
  (JO p. 76-77, art. 49-4) et elle aussi suivie de SHE « entre 19h et 21h » (NGAP p. 90). Lecture A :
  SNP (ou MRT) + SHE jusqu'à 21 h (texte de la NGAP). Lecture B : à partir de 20 h, horaires de
  garde (MHP, ou majorations régulées). Au lot 1 : de 19 h à 20 h, couvert (D2, D7) ; de 20 h à 21 h,
  « non couvert ».
- **P11 (contesté). « Plus de 80 ans » ou « 80 ans et plus ».** NGAP : GL « patient de plus de 80 ans » (p. 41),
  MOP « patients âgés de plus de 80 ans » (p. 48), VL d) « âgé de plus de 80 ans » (p. 44), mais VL c)
  « 80 ans et plus » (p. 44) ; mémo : GL « Patient de 80 ans ou plus » (MG p. 6) ; VLV p. 2 : « 80 ans
  et plus ». L'écart ne porte que sur le jour du 80e anniversaire (lecture A) ou sur toute la 81e
  année (lecture B : « plus de 80 ans » = 81 ans révolus). Au lot 1 : tranche « 80 ans et plus »
  (mémo, rang 3, et NGAP p. 44 c) ; « À vérifier » sur GL, MOP et VL d.
- **P12 (contesté). GL3 ou MPH pour le dossier APA, médecin traitant, 80 ans et plus.** NGAP : « Pour un même
  patient une seule cotation GL3 ou MPH » (p. 42 et p. 69), sans dire laquelle ; le mémo réserve la
  MPH APA au « Patient dont vous n'êtes pas le médecin traitant ou qui a moins de 80 ans » (MG p. 4).
  Même montant (60,00 €). Lecture A (mémo) : GL3 seul. Lecture B (NGAP) : l'un ou l'autre. Au lot 1 :
  les deux codes rendus en `alternatives` (deux règles de base), avec la phrase du mémo en
  « À vérifier » ; le médecin choisit.
- **P13 (texte muet). Deux actes de la CCAM avec la consultation.** Pour l'ECG : « en cas d'actes multiples dans le
  même temps, les règles de cumul telles que prévues au paragraphe B… s'appliquent sans cumul
  possible avec les honoraires de la consultation » (LAP p. 20). Pour les autres dérogations (frottis,
  articulations, DIU, spirométrie, biopsie) : rien. Règle générale entre actes CCAM : « L'association
  de deux actes au plus… L'acte dont le tarif hors modificateurs est le plus élevé, est tarifé à taux
  plein, le second est tarifé à 50% » (LAP p. 22) ; avec la NGAP : « deux actes au plus peuvent être
  tarifés », 100 % et 50 % (LAP p. 25, modifié le 21/01/26). Lectures : A, la consultation et les
  deux actes (le second à 50 %) ; B, pas de consultation, les deux actes à 100 % et 50 % (codes
  association 1 et 2, LAP p. 25) ; C, la consultation et un seul acte. Au lot 1 : « non couvert ».
- **P14 (contesté). GL, MPH, IMT avec un acte de la CCAM.** Les dérogations de cumul parlent de la
  « consultation (visite) de référence ou coordonnée » (LAP p. 20-22) ; GL, MPH et IMT ne sont pas la
  consultation de référence (JO p. 122, art. 74 : G). Lecture A : pas de cumul, seul le plus élevé.
  Lecture B : cumul comme avec G. Au lot 1 : « non couvert ».
- **P15 (texte muet). L'arrondi d'un acte à 50 %.** 21,43 € × 50 % = 10,715 € ; 20,49 € × 50 % = 10,245 €. Aucun
  document n'écrit l'arrondi. Le moteur arrondit au centime, demi vers le haut (10,72 € ; 10,25 €).
  À recouper avec un logiciel de facturation (le résultat le dira en « À vérifier » tant que rien ne
  l'écrit).
- **P16 (à confirmer). Le tarif CCAM au 1er janvier 2026.** L'A24 donne trois colonnes (« en vigueur », « au
  01/01/25 », « au 01/07/25 », A24 p. 1) et une seule note de date, pour le 1er janvier 2025 (« ou à
  la date d'échéance du délai de 6 mois susmentionné si elle est postérieure », A24 p. 260). Le comité
  d'alerte a reporté des mesures de juillet 2025 à janvier 2026 (README du dossier ; la circulaire
  CIR-14/2025 qui le dirait n'est pas fournie, N12). Les deux dates connues (1er juillet 2025, ou
  report au 1er janvier 2026) donnent la même valeur pour un acte de 2026 : la colonne « au
  01/07/25 ». Seul un report au-delà du 1er janvier 2026 la changerait ; aucun document fourni ne
  l'indique, et les mesures de la NGAP de la même date sont appliquées en janvier 2026 (COE 60 € au
  JO p. 186, repris par le mémo de janvier 2026, MG p. 2). La carte prend la colonne « au 01/07/25 »
  depuis le 1er janvier 2026 ; la circulaire le confirmera.
- **P17 (à confirmer). Les montants que seul le JO écrit.** Aucun mémo de 2026 ne reprend : CRN,
  CRM, CRD, MU, MN, MM, F, MOP, MCG, MRT, SNP, MSH, MIC (article 1 de l'annexe 1, « Tarifs en
  vigueur », JO p. 170-180, non repris dans les « Nouveaux tarifs » de l'article 2, JO p. 181-188) ;
  SHE et MHP (article 2, JO p. 184) ; VRN, VRM, VRD, VRS, MDN, MDI, MDD, MDM, IKM, MVR (1er janvier
  2026, JO p. 188 ; P1). Lecture suivie : un montant de l'article 1 vaut tant qu'un tableau de
  l'article 2 ne le remplace pas (l'article 2 dit « Les tableaux ci-après annulent et remplacent les
  dispositions préexistantes concernées », JO p. 181). Repris par un mémo de 2026 : G, MEG, COD, COB,
  COE, CCP, IMT, MPH, GL1-3, VL, VSP (MG), TCG (TLM) ; MD par VLV (décembre 2024). Le tableau des
  tarifs d'ameli confirmerait le reste (N11).
- **P18 (à confirmer). L'indemnité forfaitaire de déplacement et la visite.** NGAP p. 18 : elle « ne s'applique
  pas… à la visite au domicile du malade effectuée par le médecin généraliste et désignée par la
  lettre clé V » (V, pas VG) ; JO p. 180 : « ID… pour des actes effectués à domicile autre que la
  visite pour le médecin généraliste ». Lecture retenue : pas d'ID avec VG (⊘ en B1).
- **P19 (à confirmer, et texte muet). Téléconsultation et majorations.** « Ces actes ouvrent droit aux autres majorations
  applicables à une consultation de référence ou coordonnée » (NGAP p. 35) : MEG (repris par TLM
  p. 1), MOP (« téléconsultations », NGAP p. 48), MCG et SNP (majorations d'une consultation
  coordonnée ou adressée : C4, C5) ; écrit, mais seul MEG est illustré par un mémo : à faire
  confirmer. Texte muet en revanche pour la garde régulée (« consultation au cabinet » ou « visite »,
  NGAP p. 90) et pour MHP (« Les consultations et visites non régulées », NGAP p. 91) en
  téléconsultation : « non couvert » (C7). Et le « patient connu » de la conception n'existe plus
  pour le médecin (§ 1).
- **P20 (contesté). COB : jusqu'à quel âge ?** NGAP : « à partir de 6 ans » (p. 32), sans borne ; mémo : « 6 à
  18 ans » (MG p. 1). Le calendrier des examens (R. 2132-1 du code de la santé publique) n'est pas
  fourni (N9).
- **P21 (contesté). L'abattement des IK.** « sous déduction d'un nombre de kilomètres fixé à 2 sur le trajet tant
  aller que retour » (NGAP p. 19) : 2 km à l'aller et 2 km au retour (lecture A), ou 2 km pour
  l'aller-retour (lecture B). Sans effet sur une ligne au lot 1 (IK en « À vérifier »), mais le texte
  affiché ne doit pas trancher.
- **P22 (à confirmer). Le remplaçant et les codes du médecin traitant.** GL1-3, VL, VSP, MSH, MIC, MRT, IMT sont
  facturés par « le médecin traitant ». Le remplaçant « adopte la situation du remplacé » et « Son
  activité est assimilée à celle du médecin remplacé au regard de la facturation » (JO p. 9) : la
  carte les lui ouvre pour les patients du remplacé (option `mt`). Ce n'est pas un texte muet, mais
  c'est une lecture en deux temps que le relecteur doit confirmer.
- **P23 (contesté). Le patient qui choisit le médecin ce jour-là, adressé par le SAS.** SNP exclut la
  « patientèle médecin traitant » (NGAP p. 26) ; la déclaration prend effet le jour de la signature
  (JO p. 18). Au lot 1 : G, « À vérifier ».
- **P24 (texte muet). Visite justifiée la nuit, demande avant 19 h.** La nuit, la majoration de déplacement
  « est dénommée MDN pour les actes de nuit effectués dans les conditions prévues au deuxième alinéa
  de l'article 14 » (NGAP p. 29). Hors de ces conditions : MD de jour, ou rien ? MHP n'exclut que MDD
  et MDN (NGAP p. 91). Au lot 1 : VG + MHP, MD en « À vérifier » (F12).

## 7. Hors du lot 1

### Introuvable dans les documents fournis (et le document qui le fonderait)

| n° | Ce qui manque | Effet | Document à fournir |
|---|---|---|---|
| N1 | Montant de CRS (consultation régulée du samedi, des lundis veilles et vendredis lendemains de fériés) | E4 non couvert | tableau des tarifs d'ameli (`ameli-tarifs-mg`) ou circulaire CIR-32/2024 |
| N2 | Libellés des codes de suture (QZJA002, QZJA017, QZJA015, QAJA013, QAJA005, QAJA002, QZJA016, QZJA012, QZJA001, QAJA004, QAJA006, QAJA012, QCJA001) : l'A24 n'a que code et tarif, rien ne relie taille et siège à un code | sutures hors lot 1 | CCAM livre II (fiches) : `ameli-ccam-complete` |
| N3 | Libellés de QZLA004 et QZGA002 (implant contraceptif) | implant hors lot 1 | idem |
| N4 | Tarif de JKGD004 (ablation simple de DIU ; libellé au JO p. 304, annexe 13) : absent de l'A24 | ablation simple hors lot 1 | idem |
| N5 | Modificateurs permis par acte (« Les modificateurs autorisés sont mentionnés explicitement en regard de chacun des actes concernés », LAP p. 12) : M (26,88 €), P (35 €), S (40 €), F (19,06 €) existent (LAP p. 16-17, p. 183), pas la liste des actes qui les admettent | aucun modificateur au lot 1 | idem |
| N6 | Indicateur de parcours et codes de saisie du logiciel (SESAM-Vitale) | « ce qu'on saisit » se limite au code, à l'activité, la phase, le code association, CCE, la dispense d'avance | cahier des charges SESAM-Vitale (rang 4, recoupement) |
| N7 | Horaires de la permanence des soins (samedi après midi, ponts) | P9 | article R. 6315-1 du code de la santé publique (Légifrance) ; cahier des charges de l'ARS (rang 3) |
| N8 | Recommandations de la HAS (dépistage du col ; questionnaire BPCO) | « À vérifier » en I2, I16 | HAS (texte en ligne) |
| N9 | Calendrier des examens obligatoires de l'enfant (R. 2132-1 et R. 2132-2 du CSP) | « À vérifier » en G2 à G4 | Légifrance |
| N10 | Liste des jours fériés | aucun (le médecin répond) | — |
| N11 | Tableau des tarifs d'ameli pour 2026 (confirmerait P1 et P17) | P1, P17 | `ameli-tarifs-mg` |
| N12 | Dates d'entrée en vigueur après le comité d'alerte de 2025 | P16 | circulaire CIR-14/2025 |

### Couvert par un texte, mais pas par le moteur ou pas tranché

Les cas marqués « non couvert » en § 4 : C6, C7, D2 bis, D7 de 20 h à 21 h, D9 (MRT), E4, E11,
E12, F11, F14, F15, G6, H13, H14, I12, I19, I20, I21. B4 : deux cotations qui ne diffèrent que par
une majoration, que le moteur ne sait pas rendre (M1). G4, H2, H3, H9 : deux bases (COB ou G, GL1
ou G, GL3 ou MPH), que le moteur rend en `alternatives`.

### Candidats sourcés, laissés hors du lot 1 (à décider)

La conception (§ 5) ne les cite pas ; tous ont un texte et un montant dans les documents :

- MUT (5,00 €) et MCU (15,00 €), adressage sous 4 jours ouvrés, depuis le 1er janvier 2026 (NGAP
  p. 27-28 ; JO p. 187 ; JO p. 78) ;
- colposcopie JLQE002 avec la consultation, généraliste, depuis le 1er janvier 2026 (LAP p. 22 ; relevé
  jo-decision-uncam-2025-11-07-art-2-i ; A24 p. 163 : 51,98 € / 38,21 €) ;
- biopsie QZHA005 (« Biopsie des tissus souscutanés susfasciaux, par abord direct », LAP p. 20 ; A24
  p. 246 : 26,60 € / 21,07 €), à 50 % avec la consultation ;
- consultations complexes et très complexes du généraliste : CSO, CSE, ASE (47,50 € ; code
  prestation CCX selon la NGAP, p. 54-56, mais « code CCE » pour la CSE dans MG p. 3 : écart à
  relever), CTE (60 €, CCE), majorations MIS et PIV (30 €, code MTX ; « non facturable pour les S2
  non OPTAM ») (NGAP p. 67 ; MG p. 2-5) ;
- YYYY010, traitement de premier recours avec présence prolongée (JO p. 80 ; A24 p. 249 : 48,00 €) ;
- téléexpertise TE2 (JO p. 187 : 23,00 € au 1er janvier 2026).

La CCP est entrée au lot 1 alors que la conception ne la citait pas : c'est la seule règle du lot
qui lit la borne de 26 ans demandée par le contrôleur (à valider).

## 8. Pour les fiches (tâche 5) et les cas (tâche 6)

Les points M1 à M7 concernent le moteur.

- **Relevés à faire** (aucun n'existe encore pour les documents d'ameli et la convention en PDF) :
  chaque citation des § 2 à 6. Les documents sont encore `a-fournir` au registre : il faut d'abord
  les y passer `present` (version, empreinte du LISEZMOI).
- **La couche de texte du JO a perdu ses espaces** (« Majorationdumédecin… », « 20hͲ0h ») : l'extrait
  se recopie sur la page affichée, mot pour mot, et la recherche du libellé et du montant par
  l'assembleur se vérifie sur cet extrait-là. Les numéros de page du JO sont ceux du fichier.
- **M1** : deux cotations valides qui diffèrent par une majoration (B4 ; P5, P6 s'ils sont tranchés
  « les deux ») ne sortent pas en `alternatives` (le moteur ne les fait naître que de deux règles de
  base de codes différents). À décider : évolution du moteur, ou « non couvert ».
- **M2** : pas de question numérique : les IK restent en « À vérifier ».
- **M3** : un même code deux fois (geste bilatéral) n'est pas représentable.
- **M4** : `secteur` à `s2` par défaut, sans question de dépassement (elle s'afficherait partout).
- **M5** : une sous-question laissée à `a-preciser` doit produire un « À vérifier » (« Précise le
  geste ») ; sinon l'acte coché disparaît sans un mot.
- **M6** : « seul l'acte le plus élevé » (I3, I17) s'écrit en exclusions fixes, parce que les tarifs
  du jour le permettent (G 30,00 € contre JKHD001 13,00 € ou 9,96 € ; GLQP012 41,87 € ou 38,80 €
  contre G 30,00 €) ; un changement de tarif qui inverserait l'ordre doit faire échouer l'assembleur
  ou un cas.
- **M7** : `manque` rend `tarif:CODE` quand un tarif manque ; avec le défaut `s2`, aucun code du lot
  n'en manque (chaque code CCAM a ses deux grilles).
- **Cas négatifs à prévoir** (au moins 40 %) : chaque « ⊘ » du § 4, chaque « non couvert », J1, J2,
  et les deux côtés du 1er janvier 2026 (MDM, MVR, GL, IKM et les montants de VRx, MDN, MDI, MDD :
  2025-12-31 non couvert, 2026-01-01 couvert).
- **Les textes de 2026 lus en version du 16/11/2026.** Un acte daté entre le 1er janvier et le
  16 novembre 2026 suit le texte alors en vigueur. Les articles lus portent des modifications de
  2026 : NGAP art. 5 (décision du 21/01/26, NGAP p. 8), art. 11 (08/09/26, NGAP p. 15), art. 13
  (11/03/26 et 08/09/26, NGAP p. 18), annexe 2 (21/01/26 et 02/06/26, NGAP p. 226) ; LAP, « Cas
  particulier » de l'art. III-3 (21/01/26, LAP p. 25). Le README les range parmi les décisions
  « lues et écartées » (autres professions) ; à vérifier article par article avant de dater les
  règles qui en viennent (IK, actes multiples), et avant tout cas daté d'avant ces décisions.
