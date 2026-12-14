# La carte des situations du lot 1

Cotations de médecine générale, plan 1, tâche 4. Écrite le 7 décembre 2026 d'après les dix
documents officiels fournis par le propriétaire (`sources/documents/`), relue par un spécialiste de
la facturation (ronde 1 : ses points et les décisions du contrôleur sont appliqués, chaque page
relue avant d'écrire), puis complétée le même jour par les deux documents de la seconde demande au
propriétaire, l'« arrêt A bis » : la page des tarifs d'ameli et la CCAM version 85 (ronde 1 bis),
puis relue une seconde fois par la facturation (ronde 2 : ses sept corrections et les décisions du
contrôleur sur P27 et le modificateur M). Elle fixe le périmètre exact du lot 1 : les questions de
l'assistant, chaque situation couverte avec sa cotation attendue et le texte qui la fonde, les douze
situations à trois appuis au plus, les points contestés, et ce qui reste dehors.

En chiffres (ronde 2) : 42 questions (`jour` a une option de plus, `samedi-matin`), 43 à la relecture de la
famille 6 de la tâche 5 (`tcRegulee`), 42 à sa ronde 2 (`montagne` et `trajetMontagne` réunies en `zoneMontagne`), 20 actes à
cocher, 49 codes NGAP, tous avec un montant écrit, 30 codes d'actes CCAM (29 avec leurs deux
tarifs ; JKGD004 n'en a aucun et ne sert qu'à « Ne pas ajouter ») et un modificateur de la CCAM, M, 177
situations numérotées (A1 à J4), plus les 27 associations de l'ECG (I19 et I50) et la table I22,
douze situations à trois appuis au plus, 27 points contestés, muets, à confirmer ou tranchés, 15
manques relevés (« introuvable »), dont 6 levés par l'arrêt A bis et 1 en partie.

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
| **V85** | `ameli-ccam-v85-2026-12-15.xls` : « CNAM - CCAM version 85 applicable 15/12/2026 » (« CCAM à imprimer », Excel, feuille « CCAM ») | 2 | version 85, applicable le 15/12/2026 |
| **TAR** | `ameli-tarifs-conventionnels-mg-2026-12-03.pdf` : page « Tarifs conventionnels des médecins généralistes et spécialistes » d'ameli, enregistrée en PDF par le propriétaire le 7 décembre 2026 | 3 | « 03 décembre 2026 » ; tableau « Actes/consultations » (p. 1-12, sans titre d'unité) et tableau « Majorations/indemnités », « Tarifs en euros au 1er janvier 2026 » (p. 13-24) ; colonne « Métropole » |
| **MGF** | `mgfrance-plaquette-metropole-2026.pdf` : « Cotation pratique du spécialiste en médecine générale », MG France, France métropolitaine, secteur 1 (plaquette DROM à côté, hors périmètre) ; recoupement seulement | 4 | « au 1er janvier 2026 » |
| **Relevé …** | un relevé déjà fait du Journal officiel (`releves/jo-*.json`, tâche 1) | 1 | — |

- « p. » : le rang de la page dans le fichier PDF. Pour la NGAP, c'est aussi le numéro imprimé en
  pied de page ; la LAP, l'A24, le JO et TAR n'impriment pas de numéro (le JO : « Texte 22 sur 110 »).
- « l. » : pour la V85, le numéro de ligne de la feuille « CCAM » (code en colonne E, texte en G,
  activité en H, phase en I, tarifs en J « Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) » et K
  « Hors secteur 1 / hors adhérent OPTAM/OPTAM-ACO (en euro) ») ; lecture du fichier : README,
  « La CCAM en Excel ».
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
   20 % de l'activité (JO p. 135-136, art. 87-7), qui ne vaut pas pour la patientèle du médecin
   traitant (JO p. 136). Le parcours décide de la prise en charge (« conditionne la prise en charge »,
   JO p. 134) : c'est une question (`tcParcours`, § 2) ; la territorialité reste en « À vérifier ».
2. **Sutures, implant contraceptif et ablation simple de DIU entrent au lot 1 avec la CCAM
   version 85** (ronde 1 bis). Ses libellés relient la nature de la plaie (superficielle ou profonde),
   son siège (face, main, ailleurs) et sa longueur à un code (V85 l. 27462-27507), et nomment
   l'implant (l. 28168-28171). Aucun de ces actes n'est dans les dérogations de cumul (LAP p. 20-22) :
   avec la consultation, « Seul l'acte dont les honoraires sont les plus élevés est noté » (NGAP
   p. 15). L'ablation simple de DIU (JKGD004) n'a aucun tarif (cellules de tarif vides, V85 l. 18827 ;
   absente de l'A24) : la consultation seule, et « Ne pas ajouter JKGD004 ». Le lot 1 couvre sutures
   et implant au cabinet, à toute heure, l'acte comparé à G seul (P27, tranché pour les majorations
   de la NGAP) ; une suture faite en urgence un jour ouvré de 8 h à 20 h porte en plus le
   modificateur M, sauf QZJA002 (P27, non tranché pour les modificateurs) ; ailleurs, « non couvert »
   (§ 4, I28 à I53 ; N5).
3. **La hausse de 2026 des visites de permanence des soins touche les visites régulées et les
   visites justifiées non régulées** (JO p. 81, art. 50-3, « après régulation ou non » ; JO p. 188) ;
   sa date d'effet, le 1er janvier 2026, est confirmée par le tableau d'ameli (P1, tranché, § 6).

## 2. Les questions de l'assistant

L'ordre des tableaux est l'ordre d'affichage et l'ordre de la base : une question ne dépend que des
réponses au-dessus d'elle (`types.ts`, `moteur.ts`). « Apparaît quand » décrit ce que le moteur
déduira des règles (une question n'apparaît que si une règle encore indécise la lit) ; ce n'est pas
une règle à écrire à part. Chaque défaut est une option de la question (l'assembleur refuse un défaut
hors options) et n'ajoute jamais d'argent : quand aucune réponse sûre ne peut l'être, le défaut est
une option neutre, `a-preciser`, qui n'ouvre aucun code, et le résultat dit, en « À vérifier », la
réponse qui manque (point M5, § 8).

### Le contexte

| # | id | Question (libellé proposé) | Options (`valeur` : libellé) | Défaut | Apparaît quand | Lu par | Source |
|---|---|---|---|---|---|---|---|
| 0 | `dateActe` (réservé) | Date de l'acte | date | le jour même, pré-rempli par l'assistant (le moteur n'a pas d'horloge) | toujours | tous les tarifs et toutes les règles datées | tarifs datés : JO p. 185 (« 01 juillet 2025 »), p. 187 (« 1 janvier 2026 ») ; MDM, MVR et GL1-3 en vigueur au 1er janvier 2026 (relevés jo-decision-uncam-2024-10-29-art-8-ii, -art-7-iii-14-1-5, -art-6-ii-d) |
| 1 | `territoire` | Tu exerces… | `metropole` : en France métropolitaine ; `drom` : en Guadeloupe, Martinique, Guyane, à La Réunion ou à Mayotte | `metropole` | toujours (une ligne discrète, en tête : un médecin des DROM sait tout de suite que l'outil ne le couvre pas, et rien d'autre ne s'affiche) | règle hors-champ « DROM » | JO p. 170 (colonnes Métropole / Guadeloupe Martinique / Guyane Réunion / Mayotte) ; EXD p. 1 (G 36 € dans les DROM) ; MG p. 7 |
| 2 | `lieu` | Où vois-tu le patient ? | `cabinet` : au cabinet ; `domicile` : à domicile (y compris en établissement pour personnes âgées) ; `teleconsultation` : en téléconsultation ; `sans-patient` : sans le patient (téléexpertise, demande d'avis) | `cabinet` | toujours | G, VG, TCG et tout ce qui en dépend ; `sans-patient` : TE2 ou RQD seuls, et aucune question de contexte ni de patient (relecture de la famille 3 de la tâche 5) ; sans acte coché (aucun), le message « Sans le patient : coche la téléexpertise donnée ou la demande de téléexpertise. » (tâche 5, famille 4, section 0) ; avec un autre acte, le seul message « les autres actes cochés se font en présence du patient », TE2 et RQD cochés ou non (relecture de la tâche 6, point 12) | NGAP p. 226 (« G – consultation au cabinet du médecin généraliste », « VG – visite au domicile du patient du médecin généraliste »), p. 229 (TCG) ; relevé jo-decision-uncam-2024-10-29-art-6-ii-g-vg ; `sans-patient` : « La téléexpertise est réalisée en dehors de la présence du patient concerné » (NGAP p. 36, art. 14.9.4) ; RQD, acte du requérant (NGAP p. 39-40, art. 14.9.6) |
| 3 | `rangDomicile` | Lors de ce déplacement, ce patient est… (relecture de la tâche 6, point 13 : « Ce patient est… » était aussi le libellé de `relation`) | `a-preciser` : à préciser ; `premier` : le premier patient vu lors de ce déplacement ; `famille` : un patient suivant de la même famille, au même domicile (2e ou 3e) ; `famille-au-dela` : le 4e patient ou plus de la même famille ; `etablissement` : un patient suivant du même établissement pour personnes âgées (2e ou 3e) ; `etablissement-au-dela` : le 4e patient ou plus de cet établissement | `a-preciser` | `lieu` = domicile | VG ou G, MD et ses formes, VRx, IK | « seul le premier acte est compté pour une visite ; les suivants sont considérés comme des consultations, il ne peut être compté plus de deux consultations en sus de la première visite » (NGAP p. 77, art. 16) ; établissement : « les frais de déplacement ne peuvent être facturés… qu'une seule fois » (NGAP p. 23, art. 13.1), MD « pour chaque patient dans la limite de trois par déplacement » (NGAP p. 29, art. 14.2, 4) ; garde : « la majoration ne peut être facturée qu'une seule fois » (NGAP p. 90) |
| 4 | `jour` | Quel jour ? | `ouvre` : du lundi au vendredi ; `samedi-matin` : le samedi avant midi ; `samedi-aprem` : le samedi à partir de midi ; `pont` : un lundi veille ou un vendredi lendemain de jour férié ; `dimanche-ferie` : un dimanche ou un jour férié | `ouvre` | toujours | majorations de garde, MDD, F, MHP ; `samedi-matin` avec `19-20`, `20-21` ou `21-24`, et `samedi-aprem` avec `0-6` ou `6-8`, ne tombent dans aucune ligne : un message (règle hors champ) « Le samedi matin s'arrête à midi : le samedi soir, choisis « le samedi à partir de midi ». » ou « Le samedi à partir de midi s'arrête à minuit… », pas un filtre d'options (tâche 5, famille 4) | NGAP p. 90 (CRD/VRD « dimanche et jours fériés » ; CRS/VRS « samedi, lundi veille de jour férié et vendredi lendemain de jour férié ») ; JO p. 180 et p. 188, notes (2) « La majoration MDD s'applique à partir du samedi midi pour la visite à domicile justifiée » et (3) pour F ; NGAP p. 24 (art. 14 : dimanche et jours fériés) ; TAR p. 21 (CRS, VRS) et p. 24, note (4) (F « à partir du samedi midi uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet ») |
| 5 | `heure` | À quelle heure ? | `jour` : de 8 h à 19 h ; `19-20` : de 19 h à 20 h ; `20-21` : de 20 h à 21 h ; `21-24` : de 21 h à minuit ; `0-6` : de minuit à 6 h ; `6-8` : de 6 h à 8 h | `jour` | toujours | nuit (CRN, CRM, VRN, VRM, MN, MM, MDN, MDI, MHP), SHE | nuit = 20 h à 8 h (NGAP p. 24, art. 14) ; tranches 20h-0h/6h-8h et 0h-6h (NGAP p. 90, art. 22-3 ; JO p. 179) ; SHE « entre 19h et 21h » (NGAP p. 26, art. 14.1.3 ; NGAP p. 90, art. 22-2). 19-20 et 20-21 sont séparés parce que 20 h ouvre la nuit et que 21 h ferme SHE |
| 6 | `garde` | Tu interviens à la demande du médecin chargé de la régulation ou du centre d'appel de l'association de permanence des soins (tu es de garde, ou tu remplaces le médecin de garde indisponible) ? | oui / non | non | `lieu` ≠ téléconsultation, et période de garde possible : `heure` de nuit (`20-21`, `21-24`, `0-6`, `6-8`) ou `jour` ∈ {`samedi-aprem`, `pont`, `dimanche-ferie`} | CRN, CRM, CRD, CRS, VRN, VRM, VRD, VRS ; exclut MD, MDN, MDI, MDD, MN, MM, F, MHP, SNP, SHE, MVR | NGAP p. 90-91, art. 22-3 (« intervient à la demande du médecin chargé de la régulation ou du centre d'appel de l'association de permanence des soins » ; « à titre exceptionnel, par le médecin non inscrit au tableau de garde, qui intervient sur appel du médecin régulateur en remplacement du médecin de permanence indisponible ») ; JO p. 79, art. 50-1 |
| 7 | `adresse` | Le patient t'est adressé par… | `non` : personne ; `sas` : le SAS (service d'accès aux soins), pour une prise en charge sous 48 heures ; `15` : le 15 (régulation médicale de l'aide médicale urgente) | `non` | `garde` = non, `jour` ∈ {`ouvre`, `samedi-matin`}, `heure` ∈ {`jour`, `19-20`, `20-21`} | SNP, SHE, MVR, MRT, MCU | NGAP p. 26 (art. 14.1.3 : SNP, SHE) ; NGAP p. 27 (art. 14.1.5 : MVR ; art. 14.1.6 : MCU « sollicité par… le médecin régulateur du Centre 15 ») ; NGAP p. 89-90 (art. 22-2 : MRT) ; JO p. 76-78 (art. 49-2 et 49-4) |
| 7 bis | `tcRegulee` | À la demande du régulateur (15, SAS ou régulation de la garde) ? | `a-preciser` : à préciser ; `oui` : oui ; `non` : non | `a-preciser` | `lieu` = téléconsultation, aux horaires de la PDSA : `heure` de nuit (de 20 h à 21 h un jour ouvré ou un samedi matin, avec `adresse` = `non`), ou `jour` = `dimanche-ferie` (placée après `adresse`, avant `relation` et `tcParcours`, que la règle de la MHP lit aussi) | MHP en téléconsultation : « non », TCG + MHP ; « oui », TCG seule, ⊘ MHP ; « à préciser », TCG seule, MHP ni sur la ligne ni en « Ne pas ajouter », et un « ? » qui demande la réponse (`verification-precise-tc-regulee`, `-soir`) | « Les consultations et visites non régulées, réalisées aux horaires de PDSA, bénéficient d'une majoration MHP » (NGAP p. 91, art. 22-4 ; JO p. 80, art. 50-2) ; défaut « à préciser » depuis le plan 2 (tâche 1) : le défaut « non » de la relecture de la famille 6 de la tâche 5 ajoutait la MHP sans réponse (un défaut n'ajoute jamais d'argent, M5) |
| 8 | `sas24h` | Visite faite dans les 24 heures qui suivent l'appel du SAS ? | oui / non | non | `lieu` = domicile et `adresse` = `sas` | MVR | NGAP p. 27, art. 14.1.5 ; JO p. 188 (MVR) |
| 9 | `urgence` | Urgence au sens de la NGAP ? Texte affiché : « une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme et nécessitant la mobilisation rapide de ressources humaines et matérielles » | oui / non | non | `garde` = non, `adresse` = `non`, `lieu` ≠ téléconsultation, et `heure` de nuit ou `jour` = `dimanche-ferie` | MN, MM, F | NGAP p. 24, art. 14 (définition, relevé jo-decision-uncam-2024-10-29-art-7-ii) ; JO p. 80, art. 50-2 ; TLM p. 1 (pas en téléconsultation) |
| 10 | `justifiee` | La situation du patient ne permet pas de le recevoir au cabinet ? | oui / non | non | `lieu` = domicile, `garde` = non, `rangDomicile` ∈ {`premier`, `etablissement`} ; en garde régulée (`garde` = oui), le premier patient (relecture de la tâche 6, point 1 : les IK) | MD, MDN, MDI, MDD, MDM ; ouvre les IK, aussi en garde régulée | NGAP p. 28, art. 14.2 (« dès lors que la situation de la personne ne permet pas d'envisager une consultation au cabinet ») ; VLV p. 2 (MD avec VL et VSP) ; NGAP p. 19, art. 13 C (IK) |
| 11 | `mu` | Tu as interrompu tes consultations pour partir sur-le-champ, à la demande du 15 ou à la demande expresse et motivée du patient ? | oui / non | non | `lieu` = domicile, `rangDomicile` = `premier`, `garde` = non, `adresse` ≠ `sas`, `jour` ∈ {`ouvre`, `samedi-matin`}, `heure` ∈ {`jour`, `19-20`} | MU ; ouvre les IK | NGAP p. 25, art. 14.1 ; JO p. 180 (MU) |
| 12 | `zoneMontagne` (relecture de la famille 6, ronde 2 : remplace `montagne` et `trajetMontagne`, identifiants retirés, à ne pas réutiliser) | Ton cabinet et le domicile du patient sont-ils en zone de montagne (loi Montagne) ? `aide` : « Toute la Corse en relève depuis le 1er janvier 2026. » | `aucun` : ni l'un ni l'autre ; `un-seul` : un seul des deux ; `les-deux` : les deux | `aucun` | `lieu` = domicile, et `justifiee` = oui, ou, pour le premier patient, `mu` = oui ou `garde` = oui (les IK ; en garde sans visite justifiée, elle décide de ce que la lecture A facturerait : IK au-delà de 2 km, IKM au-delà de 1 km) ; posée après la relation et les actes, juste avant `vlContexte` : plus pour une visite adressée par le SAS hors patient du médecin, ni quand un acte met le cas hors champ (plan 3, tâche 1) | MDM (`un-seul` ou `les-deux`) ; P8 ; IKM (`les-deux`) ; `un-seul` : IK, et IKM en « Non ajoutée : voir « À vérifier » » (deux lectures, M12) | NGAP p. 29, art. 14.2, 5 (« Si l'un ou l'autre des domiciles du patient ou du cabinet du médecin se situe en zone montagne… le médecin généraliste… facture le code MDM ») ; NGAP p. 19 et p. 21, art. 13 C, 1° et 4° (IK, IKM) ; JO p. 128, art. 80-1 (MDM « si l'un ou l'autre des domiciles du patient ou du cabinet du médecin se situe en zone montagne ») et art. 80-3 (« l'ensemble du territoire de la Collectivité de Corse bénéficie des dispositions applicables aux communes relevant de la loi Montagne le 01 janvier 2026 ») ; JO p. 188 |
| 13 | `appel19h7h` | La demande t'est parvenue entre 19 h et 7 h ? | oui / non | non | `heure` de nuit, `garde` = non, et `urgence` = oui ou `justifiee` = oui | MN, MM, MDN, MDI | NGAP p. 24, art. 14, 2e alinéa (« ces actes ne donnent lieu à majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures ») ; NGAP p. 29, art. 14.2, 1 (MDN « dans les conditions prévues au deuxième alinéa de l'article 14 ») |

« Jour ouvré », dans la carte, c'est `ouvre` ou `samedi-matin` (ronde 2). Les deux ne diffèrent qu'en
garde régulée de nuit : CRS et VRS valent pour le « samedi », sans heures (« Majoration spécifique de
samedi, lundi veille de jour férié et vendredi lendemain de jour férié », NGAP p. 90 ; TAR p. 21), et
concourent le samedi de 0 h à 8 h avec CRN, CRM, VRN, VRM (E9, P4). L'ancienne option `ouvre` (« du
lundi au vendredi, ou le samedi avant midi ») ne permettait pas d'isoler ce moment ; une option de
plus suffit, pas une question (`samedi-matin` ne va qu'avec `0-6`, `6-8` et `jour` : le samedi soir
est `samedi-aprem`). Le défaut reste `ouvre`. Le samedi matin de jour, la question `garde`
ne s'affiche toujours pas (horaires de la permanence des soins : P9, N7) : CRS « de samedi » n'y est
pas proposé.

`rangDomicile`, `justifiee`, `mu` et `choixMajoration` parlent du patient : « Patient suivant » (plan 2)
les remet à leur défaut, comme le patient et les actes. Sans cela, le patient suivant d'une visite
referait VG + MD (relecture, point 6).

### Le patient

| # | id | Question | Options | Défaut | Apparaît quand | Lu par | Source |
|---|---|---|---|---|---|---|---|
| 14 | `age` | Âge du patient | `0-5` : moins de 6 ans ; `6-15` : de 6 à 15 ans ; `16-25` : de 16 à 25 ans ; `26-79` : de 26 à 79 ans ; `80` : 80 ans, pas encore 81 ; `81-plus` : 81 ans et plus | `26-79` | toujours | MEG, COE/COD (< 6), COB (≥ 6), parcours en téléconsultation (< 16), CCP (< 26), GL1-3, MOP, VL c) et d) (80, 81) | MEG « jusqu'à la veille incluse de ses six ans » (NGAP p. 31, art. 14.7) ; COD « moins de 6 ans », COB « à partir de 6 ans » (NGAP p. 32) ; « patients âgés de moins de 16 ans » (JO p. 134, art. 87-4) ; CCP « jeunes de moins de 26 ans » (NGAP p. 31, art. 14.8) ; 80 et 81 : P11. Aucune règle du lot 1 ne lit 2 ans pour un généraliste (les seuils de 2 ans sont ceux du pédiatre : CEH, COH, TCH, NFP, NGAP p. 30 et p. 32 ; l'examen du 24e mois tombe de part et d'autre des 2 ans, NGAP p. 32) : les tranches `0-1` et `2-5` sont fusionnées |
| 15 | `relation` | Ce patient est… | `a-preciser` : à préciser ; `mt` : le mien, ou celui du médecin que je remplace ; `associe` : celui d'un associé (même cabinet ou maison de santé) ; `autre-mt` : celui d'un autre médecin traitant (de passage) ; `sans-mt` : sans médecin traitant ; `choisit` : il me choisit aujourd'hui comme médecin traitant (ou le médecin que je remplace) | `a-preciser` | toujours (MCG, MCU, MOP, SNP, MRT, MUT, GL, VL, VSP, MSH, MIC, IMT et la téléconsultation la lisent) | voir § 3 | remplaçant : « Il adopte la situation du remplacé » ; « Son activité est assimilée à celle du médecin remplacé au regard de la facturation à l'Assurance maladie » (JO p. 9, art. 10-4) ; médecins assimilés au médecin traitant : « le médecin remplaçant qui assure, pour la continuité des soins, la prise en charge du patient ; tout médecin de même spécialité exerçant au sein d'un même cabinet médical ou d'une maison de santé pluriprofessionnelle » (JO p. 18-19, art. 18-3) ; choix du médecin traitant (JO p. 18, art. 18-2) |
| 16 | `adresseParMt` | Son médecin traitant te l'a adressé (plan ou séquence de soins), et tu lui fais un retour écrit ? | oui / non | non | `relation` = `autre-mt` et `adresse` = `non` | MCG | NGAP p. 7, art. 2 bis ; JO p. 123, art. 75 ; JO p. 20, art. 19-2 (« Le médecin correspondant généraliste ») ; relevé jo-decision-uncam-2024-10-29-art-7-i |
| 17 | `sollicite4j` | Son médecin traitant, un urgentiste d'un service d'urgence autorisé ou le régulateur du 15 t'a sollicité, et tu le reçois dans les 4 jours ouvrés ? | oui / non | non | `relation` ∈ {`autre-mt`, `sans-mt`}, `garde` = non, `adresse` ≠ `sas`, `jour` ∈ {`ouvre`, `samedi-matin`}, `heure` ∈ {`jour`, `19-20`} | MCU | « La consultation réalisée dans les 4 jours ouvrés par le médecin correspondant sollicité par le médecin traitant, le médecin urgentiste exerçant au sein d'un service d'urgence autorisé ou le médecin régulateur du Centre 15 est valorisée par la majoration MCU » (NGAP p. 27, art. 14.1.6 ; JO p. 78) |
| 18 | `tcParcours` | Le patient t'est-il orienté par son médecin traitant, ou relève-t-il d'une exception au parcours de soins, organisée dans un cadre territorial ? | `a-preciser` : à préciser ; `oriente` : orienté par son médecin traitant ; `exception` : exception organisée dans un cadre territorial (moins de 16 ans ; pas de médecin traitant désigné, ou médecin traitant pas disponible dans le délai compatible avec son état ; urgence ; établissement pour personnes âgées dépendantes ou pour adultes handicapés ; personne écrouée) ; `non` : ni l'un ni l'autre | `a-preciser` | `lieu` = téléconsultation et `relation` ≠ `mt` | TCG (et tout ce qui s'y ajoute) | « Le respect cumulatif des principes prévus au présent article conditionne la prise en charge de la téléconsultation » ; « les patients en bénéficiant doivent être orientés initialement par leur médecin traitant dans les cas où ce n'est pas ce dernier qui la réalise » (JO p. 134, art. 87-3) ; exceptions et « Dans ces situations, le recours aux téléconsultations doit être organisé dans un cadre territorial » (JO p. 134-135, art. 87-4) |

`relation` par défaut à `a-preciser` : aucune règle qui lit la relation ne s'ouvre (ni GL1-3, VL, VSP,
MSH, MIC, MRT, MUT, IMT, réservés au médecin traitant, ni MOP, MCG, MCU, SNP) ; quand un acte coché
ou le contexte rend la relation utile, le résultat le dit en « À vérifier » : « Précise qui est le
médecin traitant du patient : toi, ou le médecin que tu remplaces ; un associé ; un autre médecin ;
personne. » Pour une consultation seule, rien ne change (G). L'option `mt` réunit « le mien » et
« celui du remplacé » comme le veut la conception ; elles ne diffèrent que sur un point contesté
(MOP, P2). L'erreur classique du remplaçant (MCG, ou MOP, pour un patient du remplacé) se prévient
par l'`aide` de l'option : « Remplaçant : tu factures comme le médecin que tu remplaces, qui est son
médecin traitant ; pas de MCG (convention, art. 10-4 et 18-3). » Autre forme possible, à décider :
deux options, `mien` et `remplace`, qui permettraient un « Ne pas ajouter » ciblé, au prix d'un appui
de plus à chaque patient du remplaçant.

### Les actes

| # | id | Question | Options | Défaut | Apparaît quand | Source |
|---|---|---|---|---|---|---|
| 19 | `actes` | Qu'as-tu fait en plus ? (pastilles, puis recherche) | voir la liste ci-dessous | aucun | toujours | — |
| 20 | `frottisDepistage` | Frottis de dépistage du cancer du col, selon les recommandations de la HAS ? | à préciser / oui / non | à préciser (comme non : seul l'acte le plus élevé, et « ? » ; § 9.iy, l'assistant en consultation) | acte `frottis` | LAP p. 20, art. III-3 A 5 |
| 21 | `articulaireGeste` | Quel geste ? | `a-preciser` : à préciser ; `ponction` : ponction ou cytoponction ; `evacuation` : évacuation de collection ; `injection` : injection ou infiltration | `a-preciser` | acte `articulaire` | LAP p. 21, art. III-3 A 9 |
| 22 | `articulaireSiege` | Où ? | `a-preciser` ; `membre-superieur` : articulation ou bourse du membre supérieur ; `membre-inferieur` : articulation ou bourse du membre inférieur ; `rachis` : articulation vertébrale postérieure (infiltration) | `a-preciser` | acte `articulaire` | idem |
| 23 | `diuGeste` | Quel geste ? | `a-preciser` ; `pose` : pose ; `changement` : changement ; `ablation-prehension` : ablation par un matériel intra-utérin de préhension ; `ablation-simple` : ablation sans matériel de préhension | `a-preciser` | acte `diu` | LAP p. 21, art. III-3 A 10 ; V85 l. 18823-18839 (subdivision « Pose et ablation de dispositif intra-utérin [D.I.U.] [stérilet] » : JKLD001, JKGD004 « Ablation d'un dispositif intra-utérin, par voie vaginale », JKGD001, JKKD001) |
| 24 | `implantGeste` | Quel geste ? | `a-preciser` ; `pose` : pose ; `ablation-changement` : retrait ou changement | `a-preciser` | acte `implant` | « Pose d'implant pharmacologique souscutané » (QZLA004, V85 l. 28168 ; ligne suivante : « Pose d'implant contraceptif souscutané ») ; « Ablation ou changement d'implant pharmacologique souscutané » (QZGA002, V85 l. 28170 ; l. 28171 : « Ablation d'implant contraceptif souscutané ») |
| 25 | `plaie` | Quelle plaie ? | `a-preciser` ; `superficielle-face` : superficielle (peau et tissu sous-cutané), de la face ; `superficielle-main` : superficielle, de la main ; `superficielle-ailleurs` : superficielle, ailleurs ; `profonde-face` : profonde (peau et tissus mous, avec ou sans suture de muscle et de fascia), de la face ; `profonde-main` : profonde, de la main ; `profonde-ailleurs` : profonde, ailleurs ; `autre` : avec lésion d'un tendon, d'un vaisseau, d'un nerf ou d'un viscère, plaie pulpo-unguéale, délabrement de la face, ou plaies de natures ou de sièges différents | `a-preciser` | acte `suture` | V85 l. 27462 (« 16.03.03 Parage et/ou suture de plaie de la peau et des tissus mous », « Avec ou sans : extraction de corps étranger récent »), l. 27467 (« Parage et/ou suture de plaie superficielle de la peau et du tissu cellulaire souscutané »), l. 27482-27484 (« Parage et/ou suture de plaie profonde de la peau et des tissus mous » ; « Avec ou sans : suture de muscle et de fascia » ; « À l'exclusion de : - réparation de plaie de la peau et des tissus mous avec lésion tendineuse, vasculaire, nerveuse ou viscérale ; coder la réparation de la lésion principale. - parage et/ou suture de plaie pulpo-unguéale (cf 16.04.02) ») ; libellés « de la face », « en dehors de la face », « de la main », « en dehors de la face et de la main » (l. 27469-27506) ; la main à part pour la plaie superficielle : modificateur R, « un acte sur des plaies ou brûlures de la face ou des mains » (LAP p. 18), admis par les codes « en dehors de la face » seulement (V85 l. 27470, 27472, 27474 ; N5) |
| 26 | `plaieLongueur` | Longueur de la plaie (grand axe) ? `aide` : « Plusieurs plaies de même nature au même endroit : additionne leurs longueurs. » | `a-preciser` ; `moins-3` : moins de 3 cm ; `3-10` : de 3 à 10 cm ; `plus-10` : plus de 10 cm | `a-preciser` | `plaie` ∈ {`superficielle-face`, `superficielle-ailleurs`, `profonde-face`, `profonde-ailleurs`} (la plaie profonde de la main n'a qu'un code, QCJA001, l. 27506) | « de moins de 3 cm de grand axe », « de 3 cm à 10 cm de grand axe », « de plus de 10 cm de grand axe » (V85 l. 27469-27498) ; « En cas de parage et/ou de suture de plaies multiples, additionner les longueurs des plaies traitées, par localisation et par type de plaies. » (V85 l. 27464) |
| 27 | `soinsUrgence` | Soins faits en urgence ? `aide` : « Un jour ouvré, au cabinet : soins d'urgence faits après avoir examiné le patient en urgence (modificateur M). La nuit, le dimanche ou un jour férié : acte non prévu 8 heures auparavant, pour une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme. » | oui / non | non | acte `suture` ; acte `implant` avec `implantGeste` = `ablation-changement`, `heure` de nuit ou `jour` = `dimanche-ferie` | modificateur M : « Majoration pour soins d'urgence faits au cabinet du médecin généraliste, du pédiatre ou de la sage-femme, après examen en urgence d'un patient » (LAP p. 17 ; 26,88 €, LAP p. 183 et V85 l. 30783), en regard de chaque code de suture (V85, ligne sous le code ; N5) ; urgence de la nuit, du dimanche et des jours fériés (F, P, S, U) : LAP p. 16-17 (« Réalisation d'un acte non prévu 8 heures auparavant, entre 20 heures et 08 heures, le dimanche ou un jour férié… pour une affection ou la suspicion d'une affection mettant en jeu la vie du patient ou l'intégrité de son organisme ») ; QZGA002 admet F, P, S, U (V85 l. 28171). Oui : ligne M dans le contexte de M (I29 à I40), sinon non couvert (I42, I52) |
| 28 | `spiroBpco` | Dépistage de la BPCO : plus de 40 ans, plus de 20 paquets par an, questionnaire de la HAS positif, et tu as suivi la formation à la spirométrie ? | oui / non | non | acte `spirometrie`, et `age` d'au moins 26 ans (`26-79`, qui enjambe 40 ans, `80`, `81-plus`) : « Le patient doit avoir plus de 40 ans » (LAP p. 22, point 11), et l'âge est posé avant (tâche 7, ronde 1) | LAP p. 21-22, art. III-3 A 11 |
| 29 | `examenEnfant` | Quel examen obligatoire ? | `a-preciser` ; `coe-8j` : dans les huit jours suivant la naissance ; `coe-8-10m` : du jour des 8 mois à la veille du jour des 10 mois ; `coe-23-25m` : du jour des 23 mois à la veille du jour des 25 mois ; `autre` : un autre examen obligatoire | `a-preciser` | acte `examen-enfant` | NGAP p. 32, art. 14.9 (« dans les huit jours suivant sa naissance, du jour des 8 mois jusqu'à la veille du jour des 10 mois inclus, du jour des 23 mois jusqu'à la veille du jour des 25 mois incluse ») ; MG p. 2 (« au cours du 9e mois ou du 10e mois et au cours du 24e mois ou du 25e mois »). MG p. 1 écrit autre chose (« de 0 à 8 jours, 8 à 9 mois et 23 à 24 mois ») : écart du mémo, la NGAP (rang 2) l'emporte |
| 30 | `hospitMotif` | Le patient et son séjour à l'hôpital | `a-preciser` ; `insuffisance-cardiaque` : insuffisant cardiaque polypathologique et polymédicamenté, hospitalisé en unité de court séjour pour un épisode de décompensation de sa pathologie (consultation en présence des aidants habituels) ; `severe` : patient polypathologique, présentant une altération de l'autonomie nécessitant un suivi médical rapproché spécifique et la coordination avec au moins un intervenant paramédical, après un séjour en court séjour ou en psychiatrie avec intervention chirurgicale, ou pendant lequel a été diagnostiquée une pathologie chronique grave ou la décompensation d'une pathologie chronique grave préexistante ; `autre` : autre patient ou autre séjour | `a-preciser` | acte `apres-hospit` | MIC : NGAP p. 52, art. 15.5 a ; MSH : NGAP p. 52-53, art. 15.5 b ; GL1 : NGAP p. 41, art. 15.2 a |
| 31 | `hospitDelai` | Sortie de l'hôpital il y a… | `a-preciser` ; `30j` : 30 jours au plus ; `45j` : de 31 à 45 jours ; `2mois` : de 46 jours à la fin du 2e mois ; `plus` : plus longtemps | `a-preciser` | acte `apres-hospit` | MSH « dans les 30 jours » (NGAP p. 52), GL1 « dans les 45 jours » (NGAP p. 41), MIC « avant la fin du 2ème mois » (NGAP p. 52) |
| 32 | `dossier` | Quel dossier ? | `a-preciser` ; `mdph` : premier certificat médical complet pour la MDPH ; `apa` : dossier d'allocation personnalisée d'autonomie (APA) ; `changement-mt` : passage du dossier entre l'ancien et le nouveau médecin traitant (handicap sévère) | `a-preciser` | acte `dossier` | NGAP p. 68-69, art. 15.9 (MPH, contextes 1 à 3) ; NGAP p. 42, art. 15.2 c (GL3) ; JO p. 126, art. 78-1 ; MG p. 4 et p. 6 |
| 33 | `vlContexte` | Pour quelle raison ? | `a-preciser` ; `neurodegeneratif` : maladie neurodégénérative en ALD ; `80-ald` : 80 ans et plus, en ALD ; `premiere-visite-ald` : première visite, patient en ALD (exonération du ticket modérateur), qui ne peut se déplacer et va te déclarer médecin traitant ; `premiere-visite-80` : première visite, patient de plus de 80 ans sans ALD, qui ne peut se déplacer et va te déclarer médecin traitant (les deux branches de la VL d), « soit bénéficiaire d'une exonération du ticket modérateur au titre de l'ALD soit âgé de plus de 80 ans » : tâche 5, famille 3, section 0) | `a-preciser` | acte `visite-longue` | NGAP p. 43-44, art. 15.2.3 a, c, d ; VLV p. 1-2 |
| 34 | `imtAld` | Le patient est en ALD exonérante ? | oui / non | non | acte `imt` | NGAP p. 83, art. 18.2 ; MG p. 3 |
| 35 | `annonceMotif` | Après une consultation d'annonce de… | `a-preciser` ; `mis` : un cancer, une pathologie neurologique grave (avec potentiel évolutif ou à caractère chronique), une pathologie neurodégénérative, ou un trouble du neuro-développement ; `piv` : une infection par le VIH | `a-preciser` | acte `annonce` | NGAP p. 74-75, art. 15.9 b |
| 35 bis | `rdvTranche` | Âge du patient pour le rendez-vous prévention `aide` : « Les tranches d'âge de l'arrêté, bornes incluses. » | `a-preciser` ; `18-25` ; `45-50` ; `60-65` ; `70-75` ; `autre` : un autre âge | `a-preciser` | acte `rdv` | arrêté du 28 mai 2024, art. 2 ; arrêté du 28 juillet 2026, art. 3 (« Entre 18 et 25 ans inclus » …) |
| 35 ter | `rdvConsultation` | Un besoin repéré pendant l'entretien t'a fait faire aussi une consultation ? | oui / non | non | acte `rdv`, au cabinet, tranche d'âge dans l'arrêté | arrêté du 28 mai 2024, art. 5 ; arrêté du 28 juillet 2026, art. 6 (« une consultation de base ou d'un des actes techniques suivants » ; « Une seule consultation, acte technique ou prestation ») |
| 35 quater | `enfant3a12` | L'enfant a-t-il de 3 à 12 ans inclus ? | `a-preciser` ; `oui` ; `non` | `a-preciser` | acte `cso`, `relation` = `mt`, `age` < 16 | NGAP p. 55 (« réservée aux enfants de 3 à 12 ans inclus ») |
| 35 quinquies | `avisDemandeMt` | Son médecin traitant t'a demandé explicitement cet avis, et tu lui adresses tes conclusions écrites ? | oui / non | non | acte `avis-consultant`, `relation` = `autre-mt` (une question à part : `adresseParMt`, lue avant les actes, se serait affichée hors de son chemin) | NGAP p. 78 (« à la demande explicite du médecin traitant » ; « ses conclusions et propositions thérapeutiques ») |

### Le choix de la majoration et le déplacement

Ces quatre questions viennent après les actes et leurs sous-questions (tâche 5, famille 3, section 0 ;
ordre approuvé par le spécialiste) : elles dépendent de l'acte coché (visite longue, VSP) et de la
raison de la visite longue, et une question ne dépend que des réponses au-dessus d'elle. Avec une
visite longue ou une VSP dues, `choixMajoration` ne s'affiche plus, et les questions des IK attendent
que les actes soient connus.

| # | id | Question (libellé proposé) | Options (`valeur` : libellé) | Défaut | Apparaît quand | Lu par | Source |
|---|---|---|---|---|---|---|---|
| 36 | `choixMajoration` | Deux majorations sont possibles et ne se cumulent pas : laquelle factures-tu ? | `a-preciser` : à préciser (aucune des deux) ; `urgence` : la majoration d'urgence (MU ; la nuit, MN ou MM ; le dimanche ou un jour férié, F) ; `deplacement` : la majoration de déplacement (MD ; la nuit, MDN ou MDI ; le dimanche ou un jour férié, MDD) | `a-preciser` | `justifiee` = oui et, soit `mu` = oui, soit `urgence` = oui (avec `appel19h7h` = oui la nuit), sans visite longue ni VSP dues (avec elles, MD vaut sans conflit et MU va en « À vérifier » : relecture de la famille 2 de la tâche 5) | MU, MN, MM, F contre MD, MDN, MDI, MDD ; les IK | « La majoration de déplacement ne se cumule pas avec les majorations mentionnées aux articles 14 et 14.1 » (NGAP p. 29, 3) ; IK si la visite « ouvre droit » à MU ou MD (NGAP p. 19) : avec MN, MM ou F pour une visite justifiée, deux lectures, IK hors de la ligne et « ? » ; l'`aide` le dit sans trancher (relecture de la famille 4 de la tâche 5). Décision du contrôleur (question explicite, approuvée par le relecteur) |
| 37 | `memeAgglomeration` | Ton cabinet et la résidence du patient sont-ils dans la même agglomération, ou à moins de 2 km (1 km en montagne) ? | oui / non | oui | une règle d'IK n'est pas encore fausse : `rangDomicile` = `premier`, et MD (ou ses formes), MU, ou une majoration de garde régulée possible | IK, IKM | NGAP p. 19, art. 13 C (« Lorsque la résidence du malade et le domicile professionnel du professionnel de santé ne sont pas situés dans la même agglomération, et lorsque la distance qui les sépare est supérieure à 2 km en plaine ou 1 km en montagne ») ; NGAP p. 18, art. 13 A |
| 38 | ~~`trajetMontagne`~~ | retirée (relecture de la famille 6, ronde 2) : réunie à `zoneMontagne` (12) ; identifiant à ne pas réutiliser | — | — | — | — | — |
| 39 | `distanceAller` | Distance de ton cabinet au domicile du patient, à l'aller (km) | nombre entier, de 0 à 300 (question `nombre`, tâche 4b) | 0 | `memeAgglomeration` = non | quantité des IK | NGAP p. 19 (« calculée pour chaque déplacement à partir de son domicile professionnel et en fonction de la distance parcourue ») ; bornes de saisie : plan, tâche 4b |

### Le secteur

| # | id | Question | Options | Défaut | Apparaît quand | Source |
|---|---|---|---|---|---|---|
| 40 | `secteur` (réservé) | Ton secteur (remplaçant : celui du médecin remplacé) | `s1` : secteur 1, ou secteur 2 avec OPTAM ou OPTAM-ACO ; `s2` : secteur 2 sans OPTAM, au tarif opposable | `s2` | seulement là où il change une ligne : acte CCAM dont les deux grilles diffèrent, MOP, MSH, MIC, MIS, PIV (dernier groupe, pour n'apparaître que sous l'appui qui le rend utile) | grilles A24 p. 1 et V85 l. 2 (colonnes J et K) ; MOP « réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique tarifaire maîtrisée » (NGAP p. 48) ; MSH, MIC (NGAP p. 51) ; MIS, PIV (code MTX, NGAP p. 72 ; « *non facturable pour les S2 non OPTAM », MG p. 5) ; remplaçant (JO p. 9, art. 10-4) |
| 41 | `c2s` | Patient bénéficiaire de la complémentaire santé solidaire ? | oui / non | non | `secteur` = `s2` et acte `apres-hospit` | « le médecin traitant en secteur à honoraires différents n'ayant pas adhéré… peut coter la MIC ou la MSH pour les bénéficiaires du droit à complémentaire santé solidaire » (NGAP p. 51, art. 15.5) |

- `secteur` par défaut à `s2` : c'est la seule valeur qui n'ajoute jamais d'argent (grille la plus
  basse de l'A24 et de la V85 pour chacun des 29 codes tarifés du lot, ni MOP, ni MSH, MIC, MIS,
  PIV). L'assembleur n'admet que `s1` et `s2` pour cet
  identifiant réservé, donc pas d'option « à préciser ». Le plan 2 pose la question la première fois
  qu'une ligne en dépend (jamais pré-remplie en silence), garde la réponse dans le navigateur, et la
  ligne d'un acte dont les deux grilles diffèrent dit la grille retenue. Son `aide` : « Remplaçant :
  c'est le secteur du médecin que tu remplaces (convention, art. 10-4). Avec un dépassement
  d'honoraires, la cotation change (C, V, COV, COA, TC) et l'outil ne la couvre pas. » Pas de
  question « dépassement » au lot 1 : avec `s2` par défaut, elle s'afficherait à chaque cas (point
  M4, § 8).
- `a-preciser` : option par défaut des questions qui choisiraient un code ou une majoration à la
  place du médecin (`rangDomicile`, `choixMajoration`, `relation`, `tcParcours` et les
  sous-questions des actes, dont `implantGeste`, `plaie` et `plaieLongueur`) ; `rangDomicile` le
  garde (décision du contrôleur, ronde 1 : `premier` ajouterait VG + MD au patient suivant) ; tant
  qu'elle reste, le code n'est pas sur la ligne et un « À vérifier » demande la réponse (règle
  `verification`, point M5, § 8).

### La liste des actes (`actes`)

| `valeur` | Libellé proposé | Codes possibles | Où |
|---|---|---|---|
| `ecg` | Électrocardiogramme | DEQP003 | cabinet, domicile |
| `frottis` | Frottis (prélèvement cervicovaginal) | JKHD001 | cabinet |
| `articulaire` | Ponction, évacuation ou infiltration d'une articulation | MZHB002, NZHB002, MZJB001, NZJB001, MZLB001, NZLB001, LHLB001 | cabinet, domicile |
| `diu` | Stérilet (dispositif intra-utérin) | JKLD001, JKKD001, JKGD001 ; JKGD004 en « Ne pas ajouter » seulement (aucun tarif) | cabinet |
| `implant` | Implant contraceptif (pose, retrait ou changement) | QZLA004, QZGA002 | cabinet |
| `suture` | Suture d'une plaie (parage et/ou suture) | QZJA002, QZJA017, QZJA015, QAJA013, QAJA005, QAJA002, QZJA016, QZJA012, QZJA001, QAJA004, QAJA006, QAJA012, QCJA001 ; le modificateur M (soins d'urgence, I29 à I40) | cabinet |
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
| `annonce` | Consultation initiale d'information et d'organisation de la prise en charge, après une consultation d'annonce | MIS, PIV (code prestation MTX) | cabinet (à domicile : « Non ajoutée : voir À vérifier », deux lectures, B26 ; en téléconsultation : ⊘ MIS, PIV) |
| `adressage-4j` | J'adresse mon patient à un autre spécialiste, pour une prise en charge dans les 4 jours ouvrés | MUT | cabinet, téléconsultation (à domicile : « Non ajoutée : voir À vérifier », deux lectures, B26) |
| `teleexpertise-donnee` | Téléexpertise donnée à un professionnel de santé, sans le patient | TE2 | sans le patient (`lieu` = `sans-patient`) ; ailleurs : ⊘ TE2 |
| `teleexpertise-demandee` | Demande de téléexpertise à un médecin ou à une sage-femme | RQD | cabinet, domicile, téléconsultation (en plus de G, VG ou TCG) ; sans le patient (RQD seul) ; consultation ou visite barrée : ⊘ RQD, « La demande reste facturable seule : choisis « sans le patient ». » (I26) |
| `epg` | Examen médical du futur coparent (au cabinet) | EPG | cabinet seulement (« réalisé au cabinet », NGAP p. 123) : **EPG = 30,00 €**, ⊘ G et toute majoration (« ne se cumule avec aucune majoration conventionnelle ou définie en NGAP ») ; à domicile, en téléconsultation, ou avec un autre acte coché : non couvert ; « ? » rappel : pris en charge à 100 % sur le risque maternité (plan 3, tâche 2 ; couverture.md) |
| `rdv` | Rendez-vous prévention (Mon bilan prévention) | RDV | cabinet, `rdvTranche` dans une des quatre tranches : **RDV = 30,00 €**, ⊘ G et toute majoration ; `rdvConsultation` = oui : **G + RDV = 60,00 €**, majorations de G ⊘ « Non ajoutée : voir « À vérifier » » (deux lectures) ; avec le frottis ou l'ECG : **RDV + JKHD001** ou **RDV + DEQP003** ; deux compléments, ou un autre acte : « coche l'un ou l'autre » ; tranche `autre` : G, ⊘ RDV ; à préciser : G, ses majorations ⊘ « Non ajoutée : voir « À vérifier » » (fix 1 : un défaut n'ajoute pas d'argent), et « ? » ; `age` et tranche qui ne vont pas ensemble (`age` de moins de 16 ans ou de 80 ans et plus, ou `16-25` avec 45-50, 60-65, 70-75 ; `26-79`, l'âge par défaut, ne contredit plus 18-25 : tâche 2b) : « corrige l'un des deux » ; frottis ou ECG : « ? » du besoin repéré, et `frottisDepistage` ne se pose pas ; à domicile, en téléconsultation : non couvert (arrêtés du 28 mai 2024 et du 28 juillet 2026 ; plan 3, tâche 2) |
| `avis-consultant` | Avis ponctuel de consultant, à la demande explicite de son médecin traitant | APC, APV | `relation` = `autre-mt` et `avisDemandeMt` = oui (« à préciser » par défaut : G et « ? ») : au cabinet **APC = 60,00 €**, à domicile (premier patient, ou patient suivant d'un établissement) **APV = 60,00 €** ; ⊘ G ou VG ; MCG ⊘ (article 2 bis, et « soins itératifs » exclus par l'article 18 B) ; autres majorations et indemnités de déplacement ⊘ « Non ajoutée : voir « À vérifier » » (deux lectures) ; biopsie : QZHA001 à 50 % ; ECG, frottis, autre acte : non couvert ; son patient, sans médecin traitant, qui le choisit : ⊘ APC ; patient d'un associé : non couvert ; téléconsultation : ⊘ ; « ? » 4 mois avant et après, conclusions écrites, soins protocolisés (NGAP p. 78-81, art. 18 B ; tâche 2b) |
| `cso` | Suivi de l'obésité de l'enfant (3 à 12 ans), comme médecin traitant | CSO | `relation` = `mt`, `age` < 16, `enfant3a12` = oui : **CSO = 47,50 €** (CCX), ⊘ G, MEG, MCG, SNP, SHE ; « ? » deux par an, courbe de corpulence, remplaçant (P22) ; `autre-mt`, `sans-mt` ou âge : ⊘ ; `associe` (P3) et `choisit` (P2) : « Non ajoutée : voir « À vérifier » » ; avec un autre acte, seulement quand la CSO est due : non couvert (sinon G et l'acte, ⊘ CSO) (NGAP p. 55, art. 15.8) |
| `cse` | Consultation annuelle de suivi d'un enfant autiste | CSE | `age` < 16 : **CSE = 47,50 €** (CCX) ; mêmes ⊘ ; « ? » une par an, retour au médecin traitant ; 16-25 ans : non ajoutée, « ? » (NGAP p. 56) |
| `ase` | Bilan de santé à l'entrée d'un mineur dans la protection de l'enfance | ASE | `age` < 16 : **ASE = 47,50 €** (CCX) ; mêmes ⊘ ; 16-25 ans : non ajoutée, « ? » (« mineur ») (NGAP p. 54) |
| `cte` | Repérage d'un trouble du neuro-développement ou de la relation précoce parents-enfant | CTE | `age` < 16 : **CTE = 60,00 €** (CCE) ; mêmes ⊘ ; « ? » une par enfant, formation (TND), retour au médecin traitant ; 16-25 ans : non ajoutée, « ? » (NGAP p. 71, art. 15.9) |

Pastilles proposées (les huit premières, dans cet ordre) : ECG, frottis, suture, infiltration ou
ponction, stérilet, examen de l'enfant, après une hospitalisation, dossier MDPH ou APA ; à domicile,
visite longue à la place de la suture (cabinet seulement). L'ordre suit la demande mesurée de la
conception (§ 1 : la suture, environ 420, y passe devant l'implant, environ 300, qui vient par la
recherche) : aucun document fourni ne donne de fréquence ; **à confirmer par le propriétaire** (sa
pratique). Les autres actes viennent par la recherche.

## 3. Les codes du lot 1

Montants en métropole, tels qu'écrits. « depuis » : date d'effet dans la base (au plus tôt le
1er janvier 2026, consigne-fiches.md) ; la colonne « écrit depuis » dit la date du texte.

### NGAP

Recoupement (ronde 1 bis) : les 49 montants de ce tableau sont écrits, à l'identique, dans la colonne
« Métropole » de la page des tarifs d'ameli (TAR p. 2-11, « Actes/consultations » ; p. 13-23,
« Majorations/indemnités », sous le titre « Tarifs en euros au 1er janvier 2026 », p. 13), relus un à
un. CRS n'est écrit que là. Ci-dessous, TAR n'est cité que là où il apporte quelque chose (CRS, RQD,
un libellé, une note).

| Code | Libellé (source du libellé) | Montant | Écrit depuis | Source du montant | Ce qu'on saisit, et règles propres |
|---|---|---|---|---|---|
| G | « consultation au cabinet du médecin généraliste » (NGAP p. 226 ; relevé …-art-6-ii-g-vg) | 30,00 € | 22/12/2024 (MG p. 1 : « La lettre-clé GS n'est plus utilisée depuis le 22 décembre 2024 » ; relevé …-art-9) | JO p. 181 (« G ou VG 30,00 ») ; MG p. 1 (« G (30 €) ») ; EXM p. 1 | consultation de référence (JO p. 122, art. 74) |
| VG | « visite au domicile du patient du médecin généraliste » (idem) | 30,00 € | idem | JO p. 181 | pas d'indemnité forfaitaire de déplacement (NGAP p. 18, art. 13 A ; JO p. 180) |
| TCG | « Consultation à distance réalisée entre un patient et un médecin généraliste ou une sage-femme dit « téléconsultant » » (NGAP p. 229) | 25,00 € | 2024 | JO p. 171 ; TLM p. 1 (« TCG = 25 € ») | ni MCS, ni F, MM, MN (NGAP p. 35 ; TLM p. 1) ; prise en charge selon le parcours (`tcParcours`, JO p. 134) |
| MEG | « majoration enfant pour les médecins généralistes (MEG) » (NGAP p. 31, art. 14.7) | 5,00 € | 2024 | JO p. 172 ; MG p. 1 (« MEG (5 €) ») | < 6 ans ; pas avec COE, COD, COB (NGAP p. 33), VL (NGAP p. 45), IMT (NGAP p. 83), MPH (NGAP p. 67) |
| MOP | « Majoration personnes âgées du médecin non traitant » (NGAP p. 229) | 5,00 € | 2024 | JO p. 172 | 81 ans et plus (à 80 ans : P11) ; S1 seulement ; « pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l'absence du médecin traitant » (NGAP p. 48) ; patient sans médecin traitant : ligne ; remplaçant et patient de passage : P2 ; associé : P3 |
| MCG | « MCG pour le médecin généraliste » (NGAP p. 7, art. 2 bis ; JO p. 173 « Majoration de coordination généraliste : MCG ») | 5,00 € | 2024 | JO p. 173 | patient adressé par son médecin traitant, retour d'information (NGAP p. 7) ; au tarif opposable ; pas avec VL (NGAP p. 44), IMT (p. 83), consultations complexes (p. 54, p. 67), CCP (p. 32), SNP (p. 26) |
| MD | « la majoration de déplacement MD » (NGAP p. 28, art. 14.2) | 10,00 € | 2024 | JO p. 179 ; VLV p. 2 (« la MD à 10 € ») | visite justifiée ; ouvre les IK (NGAP p. 19) ; cumulable avec l'ECG (NGAP p. 29, 2) ; pas avec les art. 14 et 14.1 (NGAP p. 29, 3), ni avec les majorations régulées (NGAP p. 90-91) |
| MDN | « MDN pour les actes de nuit » (NGAP p. 29, art. 14.2, 1) | 45,00 € (20 h-0 h et 6 h-8 h) | 1er janvier 2026 | JO p. 188 (38,50 € avant, JO p. 179) | appel entre 19 h et 7 h ; pas avec MHP (NGAP p. 91), ni MSH/MIC à domicile (NGAP p. 51) |
| MDI | « de 00h00 à 06H00 : MDI » (JO p. 179 et p. 188) | 50,00 € | 1er janvier 2026 | JO p. 188 (43,50 € avant, JO p. 179) | idem MDN (même article : « peut faire l'objet d'une différenciation en fonction de l'heure », NGAP p. 29) |
| MDD | « MDD pour les actes réalisés le dimanche et les jours fériés » (NGAP p. 29) | 29,10 € | 1er janvier 2026 | JO p. 188 (22,60 € avant, JO p. 179) | aussi « à partir du samedi midi pour la visite à domicile justifiée » (JO p. 188, note 2) ; pas avec MHP, ni MSH/MIC |
| MDM | « le code MDM » (NGAP p. 29, art. 14.2, 5) ; « Majoration de déplacement pour visite à domicile justifiée en montagne : MDM » (JO p. 188) | 15,00 € | 1er janvier 2026 | JO p. 188 ; relevé …-art-8-ii | à la place de MD quand le cabinet ou le domicile est en zone de montagne (NGAP p. 29 : cas particulier « des règles de facturation de la MD ») ; de nuit et le dimanche : P8 |
| MU | « Majoration d'urgence du médecin généraliste : MU » (JO p. 180 ; NGAP p. 25) | 22,60 € | 2024 | JO p. 180 | ouvre les IK (NGAP p. 19) ; pas avec art. 14 (NGAP p. 25) ni MD (NGAP p. 29, 3) : P6 ; n'empêche pas l'ECG (NGAP p. 25) |
| MN | « Majoration de nuit de 20H00 à 00H00 et de 06H00 à 08H00 : MN pour les médecins généralistes et les pédiatres » (JO p. 179) | 35,00 € | 2024 | JO p. 179 | urgence au sens de la NGAP, appel entre 19 h et 7 h (NGAP p. 24) ; pas en téléconsultation |
| MM | « Majoration de nuit de 00h00 à 06H00 : MM pour les médecins généralistes et les pédiatres » (JO p. 179) | 40,00 € | 2024 | JO p. 179 | idem |
| F | « Majoration de dimanche et jour férié : F » (JO p. 179) | 19,06 € | 2024 | JO p. 179 ; TAR p. 22-23 | urgence au sens de la NGAP ; samedi après midi : P9 (TAR p. 24, note (4), répète la note (3) du JO p. 180) |
| MHP | « Majoration dimanche et nuit hors urgence : MHP » (JO p. 184) | 5,00 € | 22/12/2024 | JO p. 184 ; JO p. 80 (« majoration de 5 euros (MHP) ») | consultations et visites non régulées aux horaires de la permanence des soins, au tarif opposable ; pas avec CRx/VRx, F, MN, MM, MDD, MDN (NGAP p. 91 ; TAR p. 14 : « non cumulable avec les majorations de PDSA pour les actes régulés ou avec les majorations F, MN, MM pour les actes non régulés ») ; pas avec SNP (NGAP p. 26), MRT (NGAP p. 90) |
| CRN | « majoration spécifique de nuit 20h-0h/6h-8h en cas de consultation au cabinet (CRN) » (NGAP p. 90) | 42,50 € | 2024 | JO p. 179 | garde régulée ; dispense d'avance des frais (JO p. 79) |
| CRM | « … de milieu de nuit 0h-6h en cas de consultation au cabinet (CRM) » (NGAP p. 90) | 51,50 € | 2024 | JO p. 179 | idem |
| CRD | « … de dimanche et jours fériés en cas de consultation au cabinet (CRD) » (NGAP p. 90) | 26,50 € | 2024 | JO p. 179 | idem |
| CRS | « … de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation au cabinet (CRS) » (NGAP p. 90 ; relevé jo-decision-uncam-2025-03-19-art-2) ; « CRS : majoration spécifique de permanence des soins de samedi, lundi veille de jour férié et vendredi lendemain de jour férié en cas de consultation dans le cadre de la régulation » (TAR p. 21) | 26,50 € | au 1er janvier 2026 (TAR p. 13, « Tarifs en euros au 1er janvier 2026 ») | TAR p. 21, **rang 3 seul** : aucun texte de rang 1 ou 2 fourni n'écrit ce montant (le JO de 2024 précède la décision du 19 mars 2025 qui crée CRS ; la NGAP ne porte aucun montant) ; au 7 décembre 2026, aucun avenant à la convention n'est publié (README) ; à recouper en tâche 5 si un texte de rang 1 paraît | garde régulée ; dispense d'avance des frais (JO p. 79) ; levé N1 |
| VRN | « … de nuit 20h-0h/6h-8h … en visite (VRN) » (NGAP p. 90) | 52,50 € | 1er janvier 2026 | JO p. 188 (46,00 € avant, JO p. 179) | garde régulée ; IK permises (NGAP p. 91) ; dispense d'avance des frais |
| VRM | « … de milieu de nuit 0h-6h … en visite (VRM) » | 66,00 € | 1er janvier 2026 | JO p. 188 (59,50 € avant) | idem |
| VRD | « … de dimanche et jours fériés … en visite (VRD) » | 36,50 € | 1er janvier 2026 | JO p. 188 (30,00 € avant) | idem |
| VRS | « … de samedi, lundi veille de jour férié et vendredi lendemain de jour férié … en visite (VRS) » | 36,50 € | 1er janvier 2026 | JO p. 188 (30,00 € avant) ; TAR p. 21 | idem |
| SNP | « SNP – Majoration pour soins non programmés » (NGAP p. 229) | 15,00 € | 2024 | JO p. 180 | médecin « non médecin traitant », adressé par le SAS sous 48 h ; vingt par semaine au plus ; pas avec MCG, MU, majorations de garde, consultations complexes et très complexes (CCP, COE, MPH, IMT, VL, VSP : D12), patientèle médecin traitant, MHP (NGAP p. 26) |
| MUT | « Majoration d'urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés : MUT » (JO p. 187) ; « la majoration MUT » (NGAP p. 27) | 5,00 € | 1er janvier 2026 | JO p. 187 ; JO p. 78 ; TAR p. 15 (« MUT : majoration d'urgence du médecin traitant pour adressage vers le médecin correspondant dans les 4 jours ouvrés ») | « La consultation du médecin traitant adressant le patient à un autre spécialiste pour une intervention dans les 4 jours ouvrés » ; tarif opposable ; pas avec les majorations de la garde régulée (NGAP p. 27-28) |
| MCU | « Majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés : MCU » (JO p. 187) ; « la majoration MCU » (NGAP p. 27) | 15,00 € | 1er janvier 2026 | JO p. 187 ; JO p. 78 ; TAR p. 15 (« MCU : majoration du médecin correspondant hors psychiatre sollicité par le médecin traitant dans les 4 jours ouvrés ») | consultation « dans les 4 jours ouvrés par le médecin correspondant sollicité par le médecin traitant, le médecin urgentiste exerçant au sein d'un service d'urgence autorisé ou le médecin régulateur du Centre 15 » ; tarif opposable ; pas avec les majorations de la garde régulée (NGAP p. 27-28) ; avec MCG : P25 |
| SHE | « la majoration SHE » (NGAP p. 26) | 5,00 € | 22/12/2024 | JO p. 184 | en sus de SNP ou de MRT, entre 19 h et 21 h (NGAP p. 26 et p. 90) ; pas avec les consultations complexes et très complexes (D12, NGAP p. 26) |
| MVR | « la majoration “MVR” » (NGAP p. 27, art. 14.1.5) | 10,00 € | 1er janvier 2026 | JO p. 188 ; JO p. 77 (« MVR de 10 euros à compter du 1er janvier 2026 ») | visite sous 24 h après l'appel du SAS, au tarif opposable ; cumulable avec SNP et SHE (NGAP p. 27) |
| MRT | « la majoration MRT (majoration médecin traitant régulation) » (NGAP p. 90) | 15,00 € | 2024 | JO p. 173 ; JO p. 77 | médecin traitant, demande du 15, sous 48 h, horaires habituels ; tarif opposable ; pas avec SNP, garde, art. 14, MHP (NGAP p. 90) ; SHE entre 19 h et 21 h |
| MIS | « Majoration pour consultation initiale d'information du patient et de mise en place d'une stratégie thérapeutique pour les patients atteints de cancer ou de pathologie neurologique grave ou neurodégénérative ou d'un trouble du neuro-développement : MIS » (JO p. 177) | 30,00 € | 2024 | JO p. 177 ; MG p. 5 (« 30 € ») ; TAR p. 18-19 | après une consultation d'annonce ; une seule fois par patient ; saisie : code prestation **MTX** ; S1 seulement (NGAP p. 72 ; MG p. 5) ; pas avec une consultation complexe ou très complexe, ni une autre majoration complexe ou très complexe (NGAP p. 72) ; avec MEG : « G + MEG + MIS = 65 € » (MG p. 5) |
| PIV | « Majoration pour consultation initiale d'information et organisation de la prise en charge en cas d'infection par le VIH : PIV » (JO p. 177) | 30,00 € | 2024 | JO p. 177 ; MG p. 5 (« 30€ ») ; TAR p. 19 | une seule fois par patient, « lors de l'initiation de la prise en charge » (NGAP p. 75) ; saisie : MTX ; mêmes conditions que MIS |
| TE2 | « Acte de téléexpertise d'un médecin ou d'une sage-femme sollicité par un autre professionnel de santé : TE2 » (JO p. 187) | 23,00 € | 1er janvier 2026 | JO p. 187 (20,00 € avant, JO p. 172) | hors de la présence du patient ; « facturable à tarif opposable, sans cumul possible avec aucun acte ou majoration de la NGAP, majoration conventionnelle ou acte de la CCAM » ; quatre par an, par médecin requis, pour un même patient ; réponse dans un délai de 7 jours (NGAP p. 36-37) ; seulement avec `lieu` = `sans-patient`, ailleurs ⊘ TE2 (relecture de la famille 3 de la tâche 5) |
| RQD | « RQD : acte de demande d'une téléexpertise par un professionnel de santé auprès d'un médecin ou d'une sage-femme » (JO p. 172) | 10,00 € (écrit « 10 ») | 2024 | JO p. 170 (titre du tableau : « Article 1 Tarifs en vigueur en euros ») et p. 172 (« 10 ») ; TAR p. 7 (« 10 », dans un tableau sans titre d'unité) : le relevé cite le titre et la ligne du JO (décision du contrôleur ; levé N14) | « 4 actes par an et à tarif opposable, par médecin requérant pour un même patient » ; « peut être facturée au patient en complément de l'acte durant lequel le consentement du patient a été recueilli » (NGAP p. 39-40) : P26, tranché ; en plus de G, VG ou TCG, ou seul avec `lieu` = `sans-patient` (relecture de la famille 3 de la tâche 5) |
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
| IK | indemnité kilométrique, « en plaine avec le code IK » (NGAP p. 19) | 0,61 € par km | 2024 (inchangé au 1er janvier 2026) | JO p. 180 et p. 188 ; TAR p. 23 | voir « Les IK » ci-dessous |
| IKM | « en montagne avec le code IKM » (NGAP p. 19) | 1,00 € par km | 1er janvier 2026 | JO p. 188 (0,91 € avant, JO p. 180) ; TAR p. 23 | idem |

### CCAM

Tarif du lot 1 : colonne « au 01/07/25 » de l'A24 (dernière des trois ; point P16), depuis le
1er janvier 2026. La CCAM version 85 (V85, rang 2) écrit les mêmes montants pour les 29 codes tarifés
du lot, relus code par code, et donne leurs libellés ; elle s'applique le 15 décembre 2026 : elle
confirme la valeur à cette date et ne date rien avant (README, « La CCAM en Excel »). Aucun code du
lot n'a de tarif écrit dans la V85 seule ; si la tâche 5 en rencontre un, il vaut `depuis:
2026-12-15`, `statut: 'prevue'` jusqu'à cette date, jamais avant sans un document daté qui le porte.
Activité 1, phase 0 pour chacun (A24 et V85, colonnes « Activité » et « Phase » ; LAP p. 7,
art. I-3). Un seul modificateur au lot 1 : M, sur les douze codes de suture qui l'emportent sur G
seul (ronde 2, décision du contrôleur ; I29 à I40). La V85 donne la liste des modificateurs admis
sous chaque code (ligne entre crochets, sans titre de colonne : lecture argumentée en N5) ; les
autres modificateurs restent hors du lot 1, et les cas qu'ils décident sortent « non couverts »
(I41, I42, I52).

| Code | Libellé (source) | S1 | S2 | Source du montant | Cumul avec la consultation (LAP art. III-3 A) |
|---|---|---|---|---|---|
| DEQP003 | « Électrocardiographie sur au moins 12 dérivations » (JO p. 242, annexe 7 ; V85 l. 3983) | 14,77 € | 13,81 € | A24 p. 44 ; JO p. 507 ; V85 l. 3983 | 100 % avec « la consultation (visite) de référence ou coordonnée » ; avec plusieurs actes, pas de cumul avec la consultation (LAP p. 20, point 3) |
| JKHD001 | « Prélèvement cervicovaginal » (V85 l. 16491) ; « l'acte de prélèvement cervicovaginal (JKHD001) » (LAP p. 20) | 13,00 € | 9,96 € | A24 p. 160 ; JO p. 623 ; V85 l. 16491 | 100 % « dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur » (LAP p. 20, point 5) |
| QZHA001 | « Biopsie dermoépidermique, par abord direct » (LAP p. 20 ; V85 l. 27189) | 21,43 € | 20,49 € | A24 p. 246 ; JO p. 709 ; V85 l. 27189 | **50 %** de l'acte avec la consultation (LAP p. 20, point 6 ; relevé …-art-5-iii) ; arrondi : P15 |
| MZHB002 | « Ponction ou cytoponction d'une articulation du membre supérieur, par voie transcutanée sans guidage » (V85 l. 22667 ; la LAP p. 21 imprime « parvoie transcutanée ») | 30,10 € | 21,49 € | A24 p. 211 ; JO p. 674 ; V85 l. 22667 | 100 % pour le généraliste, « consultation de référence ou coordonnée à tarif opposable » (LAP p. 21, point 9) |
| NZHB002 | « Ponction ou cytoponction d'une articulation du membre inférieur, par voie transcutanée sans guidage » (V85 l. 24612 ; la LAP p. 21 imprime « parvoie transcutanée ») | 30,10 € | 23,51 € | A24 p. 232 ; JO p. 695 ; V85 l. 24612 | idem |
| MZJB001 | « Évacuation de collection articulaire du membre supérieur, par voie transcutanée sans guidage » (V85 l. 23921) | 83,60 € | 83,60 € | A24 p. 211 ; JO p. 674 ; V85 l. 23921 | idem |
| NZJB001 | « Évacuation de collection articulaire du membre inférieur, par voie transcutanée sans guidage » (V85 l. 26242) | 63,00 € | 48,64 € | A24 p. 232 ; JO p. 695 ; V85 l. 26242 | idem |
| MZLB001 | « Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre supérieur, par voie transcutanée sans guidage » (V85 l. 23923) | 27,30 € | 27,30 € | A24 p. 211 ; JO p. 674 ; V85 l. 23923 | idem |
| NZLB001 | « Injection thérapeutique d'agent pharmacologique dans une articulation ou une bourse séreuse du membre inférieur, par voie transcutanée sans guidage » (V85 l. 26245) | 32,20 € | 32,20 € | A24 p. 232 ; JO p. 695 ; V85 l. 26245 | idem |
| LHLB001 | « Infiltration thérapeutique d'articulation vertébrale postérieure, par voie transcutanée sans guidage » (V85 l. 21493) | 35,70 € | 35,70 € | A24 p. 188 ; JO p. 651 ; V85 l. 21493 | idem |
| JKLD001 | « Pose d'un dispositif intra-utérin » (LAP p. 21 ; V85 l. 18825) | 38,40 € | 38,40 € | A24 p. 160 ; JO p. 623 ; V85 l. 18825 | 100 % pour le généraliste, consultation à tarif opposable (LAP p. 21, point 10) |
| JKKD001 | « Changement d'un dispositif intra-utérin » (V85 l. 18839) | 38,40 € | 38,40 € | A24 p. 160 ; JO p. 623 ; V85 l. 18839 | idem |
| JKGD001 | « Ablation d'un dispositif intra-utérin par un matériel intra-utérin de préhension, par voie vaginale » (V85 l. 18828) | 62,70 € | 62,70 € | A24 p. 160 ; JO p. 623 ; V85 l. 18828 | idem |
| GLQP012 | « Mesure de la capacité vitale lente et de l'expiration forcée, avec enregistrement [Spirométrie standard] » (V85 l. 9900) ; « mesure de la capacité vitale lente… (GLQP012) » (LAP p. 21-22) | 41,87 € | 38,80 € | A24 p. 93 ; JO p. 556 ; V85 l. 9900 | 100 % seulement dans le dépistage de la BPCO (plus de 40 ans, plus de 20 paquets par an, questionnaire HAS, formation ; un cumul par an et par patient) (LAP p. 22, point 11) |
| QZJA002 | « Parage et/ou suture de plaie superficielle de la peau de moins de 3 cm de grand axe, en dehors de la face » (V85 l. 27469) | 26,60 € | 24,21 € | A24 p. 246 ; V85 l. 27469 | aucune dérogation de cumul (LAP p. 20) : seul l'acte le plus élevé (NGAP p. 15 ; LAP p. 173) ; G l'emporte (I28) ; avec M : P27, non couvert (I42) |
| QZJA017 | « Parage et/ou suture de plaie superficielle de la peau de 3 cm à 10 cm de grand axe, en dehors de la face » (V85 l. 27471) | 53,95 € | 40,07 € | A24 p. 246 ; V85 l. 27471 | idem ; l'acte l'emporte (I29) |
| QZJA015 | « Parage et/ou suture de plaie superficielle de la peau de plus de 10 cm de grand axe, en dehors de la face » (V85 l. 27473) | 64,29 € | 46,07 € | A24 p. 246 ; V85 l. 27473 | idem (I30) |
| QAJA013 | « Parage et/ou suture de plaie superficielle de la peau de la face de moins de 3 cm de grand axe » (V85 l. 27475) | 31,35 € | 31,35 € | A24 p. 237 ; V85 l. 27475 | idem ; l'acte l'emporte sur G seul, même avec des majorations sur G (P27, tranché pour les majorations ; I31) |
| QAJA005 | « Parage et/ou suture de plaie superficielle de la peau de la face de 3 cm à 10 cm de grand axe » (V85 l. 27477) | 77,60 € | 58,18 € | A24 p. 237 ; V85 l. 27477 | idem (I32) |
| QAJA002 | « Parage et/ou suture de plaie superficielle de la peau de la face de plus de 10 cm de grand axe » (V85 l. 27479) | 86,46 € | 63,31 € | A24 p. 237 ; V85 l. 27479 | idem (I33) |
| QZJA016 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de moins de 3 cm de grand axe, en dehors de la face et de la main » (V85 l. 27486) | 50,99 € | 47,13 € | A24 p. 246 ; V85 l. 27486 | idem (I34) |
| QZJA012 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de 3 cm à 10 cm de grand axe, en dehors de la face et de la main » (V85 l. 27488) | 64,29 € | 54,84 € | A24 p. 246 ; V85 l. 27488 | idem (I35) |
| QZJA001 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de plus de 10 cm de grand axe, en dehors de la face et de la main » (V85 l. 27490) | 88,68 € | 68,99 € | A24 p. 246 ; V85 l. 27490 | idem (I36) |
| QAJA004 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de la face de moins de 3 cm de grand axe » (V85 l. 27493) | 62,70 € | 62,70 € | A24 p. 237 ; V85 l. 27493 | idem (I37) |
| QAJA006 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de la face de 3 cm à 10 cm de grand axe » (V85 l. 27495) | 99,03 € | 83,77 € | A24 p. 237 ; V85 l. 27495 | idem (I38) |
| QAJA012 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de la face de plus de 10 cm de grand axe » (V85 l. 27498) | 125,63 € | 99,20 € | A24 p. 237 ; V85 l. 27498 | idem (I39) |
| QCJA001 | « Parage et/ou suture de plaie profonde de la peau et des tissus mous de la main » (V85 l. 27506) | 62,70 € | 62,70 € | A24 p. 239 ; V85 l. 27506 | idem (I40) |
| QZLA004 | « Pose d'implant pharmacologique souscutané » (V85 l. 28168 ; l. 28169 : « Pose d'implant contraceptif souscutané ») | 18,77 € | 14,92 € | A24 p. 247 ; V85 l. 28168 | aucune dérogation ; G l'emporte (I45) |
| QZGA002 | « Ablation ou changement d'implant pharmacologique souscutané » (V85 l. 28170 ; l. 28171 : « Ablation d'implant contraceptif souscutané ») | 41,80 € | 41,80 € | A24 p. 245 ; V85 l. 28170 | aucune dérogation ; l'acte l'emporte sur G (I46), CCP sur l'acte (I47) |
| M (modificateur) | « Majoration pour soins d'urgence faits au cabinet du médecin généraliste, du pédiatre ou de la sage-femme, après examen en urgence d'un patient » (LAP p. 17 ; V85 l. 30783, rubrique 19.03.01 « Urgence ») ; « Facturation : par exception, le modificateur s'applique pour la suture de plaie réalisée en urgence par un médecin généraliste ou un pédiatre, au domicile du patient » (LAP p. 17 ; V85 l. 30783) | 26,88 € | 26,88 € | LAP p. 183 (annexe 1, « Valeur monétaire et pourcentage des modificateurs ») ; V85 l. 30783 ; date : P16 | une ligne à part, après celle de l'acte (« modificateur M, à porter sur la ligne de l'acte ») ; seulement sur les douze codes de suture du contexte de M (§ 4, I29 à I40), jamais sur G ; « Seuls peuvent être facturés les modificateurs se rapportant à des actes ayant un tarif » (LAP p. 12) |
| JKGD004 | « Ablation d'un dispositif intra-utérin, par voie vaginale » (V85 l. 18827 ; JO p. 304, annexe 13) | aucun | aucun | V85 l. 18827 : cellules de tarif vides (d'autres actes portent « Non pris en charge ») ; absent de l'A24 | jamais sur une ligne : « Ne pas ajouter JKGD004 » (I49) |

Modificateurs que la V85 met en regard (ligne entre crochets sous le code, l. du code + 1) :
DEQP003, JKGD001, NZJB001 et QZGA002 : [F, P, S, U] ; MZJB001 : [F, J, K, T, P, S, U, O] ; QZJA002,
QZJA017, QZJA015 : [F, M, P, R, S, U] ; QAJA013, QAJA005, QAJA002, QZJA016, QZJA012, QAJA004 :
[F, M, P, S, U] ; QZJA001 et QAJA006 : [A, F, M, P, S, U, 7, 3] ; QAJA012 : [A, F, J, K, M, P, S, T, U,
O, 7, 3] ; QCJA001 : [A, F, J, K, M, P, S, T, U, 7, 3] ; les autres codes du lot (JKHD001, QZHA001,
MZHB002, NZHB002, MZLB001, NZLB001, LHLB001, JKLD001, JKKD001, JKGD004, GLQP012, QZLA004) : aucune
liste. F, P, S et U sont les modificateurs d'urgence de nuit, du dimanche et des jours fériés (LAP
p. 16-17), M celui des « soins d'urgence faits au cabinet » (LAP p. 17), R celui des plaies « de la
face ou des mains » (+50 %, LAP p. 18 et p. 184). J vise les actes « réalisés en équipe sur un
plateau technique lourd », K et T les accouchements et les chirurgiens, O les chirurgiens et
spécialistes qu'il nomme, A, 7 et 3 l'anesthésie générale ou locorégionale et l'anesthésiste (LAP
p. 16-19) : aucun ne vise le généraliste qui suture au cabinet. Restent M, au lot 1 un jour ouvré de
8 h à 20 h (`soinsUrgence` ; I29 à I40, sauf QZJA002 : I42), R (plaie superficielle de la main :
« non couvert », I41 ; un modificateur en pourcentage demande au moteur une autre forme de ligne), et
F, P, S, U la nuit, le dimanche et les jours fériés, en urgence (« non couverts », I52).

Ce que la V85 écrit pour les sutures, au-dessus des codes (subdivision 16.03.03, l. 27462-27464) :
« Parage et/ou suture de plaie de la peau et des tissus mous » ; « Avec ou sans : extraction de corps
étranger récent » ; « En cas de parage et/ou de suture de plaies multiples, additionner les longueurs
des plaies traitées, par localisation et par type de plaies. » Pour les plaies profondes
(l. 27482-27484) : « Avec ou sans : suture de muscle et de fascia » ; « À l'exclusion de : -
réparation de plaie de la peau et des tissus mous avec lésion tendineuse, vasculaire, nerveuse ou
viscérale ; coder la réparation de la lésion principale. - parage et/ou suture de plaie
pulpo-unguéale (cf 16.04.02) ».

Hors de ces exceptions, la consultation et l'acte ne se cumulent pas (« les honoraires de celle-ci ne
se cumulent pas avec ceux des actes techniques », LAP p. 20, art. III-3 A) : « Seul l'acte dont les
honoraires sont les plus élevés est noté sur la feuille de maladie » (NGAP p. 15, art. 11 A ; repris
LAP p. 173 ; la LAP p. 20 ne porte pas cette phrase : relecture de la famille 5 de la tâche 5). Une
majoration de la NGAP ne s'applique jamais à un acte de la CCAM, ni un modificateur de la CCAM à un
acte de la NGAP (mêmes pages). Avec un acte de la NGAP, « aucun code
association ne doit être noté » (LAP p. 25).

Deux suites de ces règles (§ 4, I19 et I22). L'ECG avec un autre acte de la CCAM : « sans cumul
possible avec les honoraires de la consultation ou de la visite », les deux actes à 100 % et 50 %
(LAP p. 20, point 3 ; LAP p. 22). Les dérogations des points 3, 9, 10 et 11 exigent « la consultation
(visite) de référence ou coordonnée » (LAP p. 20-22), qui est G ou VG (JO p. 122, art. 74) : avec
CCP, COE, COD, COB, GL1-3, IMT, MPH, VL ou VSP, seul l'acte le plus élevé.

### Les IK (indemnités kilométriques) : ce que le moteur calcule

Les IK sont une **ligne** au lot 1 : le moteur reçoit une question numérique et une ligne à quantité
(plan, tâche 4b). Cette section est la spécification que la tâche 4b et les fiches liront ; chaque
morceau a sa source.

1. **Quand une IK est due.** Trois conditions, toutes nécessaires :
   - la visite ouvre MU ou MD : « Pour les visites réalisées par les médecins généralistes,
     l'indemnité horokilométrique mentionnée ci-dessus est remboursée à la condition que la visite
     ouvre droit à la majoration d'urgence (MU) prévue à l'article 14-1 ou à la majoration de
     déplacement prévue à l'article 14-2 » (NGAP p. 19). MD et ses formes de l'art. 14.2 (MDN, MDI,
     MDD, MDM) en sont. En garde régulée, sans MD : « à l'exception des indemnités kilométriques
     (IK) de l'article 13 (C) » (NGAP p. 90-91) ; deux lectures (relecture de la tâche 6, point 1) : 22-3 lève la
     condition de 13 C (IK dues), ou 13 C vaut encore (IK seulement pour une visite qui ouvre droit à
     la MD : justifiée). La question `justifiee` se pose donc en garde : justifiée, IK sur la ligne
     (les deux lectures) ; non justifiée, IK (ou IKM) en « Non ajoutée : voir « À vérifier » », avec
     les deux lectures (M12). Avec MN, MM ou F à la
     place de MDN, MDI ou MDD (question `choixMajoration`) : deux lectures (la visite justifiée
     « ouvre droit » à la MD même quand l'urgence est facturée, et l'art. 14 ajoute sa majoration
     « en plus … le cas échéant, de l'indemnité de déplacement » ; ou pas de MD facturée, pas d'IK) :
     IK en « Non ajoutée : voir « À vérifier » », « ? » (relecture de la famille 4 de la tâche 5 ; « Non
     ajoutée » : relecture de la tâche 6, point 3). Un geste articulaire qui
     l'emporte sur la visite (I bis) garde les IK que la visite ouvre : les deux lectures les facturent
     (tâche 5, famille 6, section 0) ;
   - hors de la même agglomération et au-delà d'un seuil : « Lorsque la résidence du malade et le
     domicile professionnel du professionnel de santé ne sont pas situés dans la même agglomération, et
     lorsque la distance qui les sépare est supérieure à 2 km en plaine ou 1 km en montagne » (NGAP
     p. 19) : `memeAgglomeration` = non et `distanceAller` > 2 (plaine) ou > 1 (montagne)
     (condition `plusDe`) ;
   - une fois par déplacement : le premier patient seulement (`rangDomicile` = `premier`). En
     établissement : « les frais de déplacement ne peuvent être facturés… qu'une seule fois » (NGAP
     p. 23, art. 13.1) ; dans une même famille, les patients suivants sont des consultations (NGAP
     p. 77, art. 16), sans frais de déplacement.
2. **Le code et le tarif.** « Elle est facturée en plaine avec le code IK et en montagne avec le code
   IKM » (NGAP p. 19). IK : 0,61 € par km (JO p. 180 ; inchangé au 1er janvier 2026, JO p. 188).
   IKM : 1,00 € par km depuis le 1er janvier 2026 (JO p. 188 ; JO p. 128, art. 80-1 : « revalorisés à
   1 € en métropole le 1er janvier 2026 ») ; 0,91 € avant (JO p. 180). Plaine ou montagne : question
   `zoneMontagne` (toute la Corse est en montagne depuis le 1er janvier 2026, JO p. 128,
   art. 80-3 ; une seule question pour la MDM et les IK depuis la ronde 2 de la relecture de la famille 6). L'IKM vaut « pour le professionnel de santé dans les territoires définis par la Loi Montagne »
   (NGAP p. 21, 4°) : là où il exerce, ou là où va le déplacement. Cabinet et domicile du patient
   tous deux en zone (`les-deux`) : l'IKM dans toutes les lectures. Un seul des deux (`un-seul`) :
   deux lectures ; M12 : les IK de plaine (2 km déduits) sur la ligne, que les deux lectures
   remboursent au moins, et l'IKM en « Non ajoutée : voir « À vérifier » » ; aucun : IK (décision
   du contrôleur, relecture de la famille 6 ; avant, la question portait sur « le déplacement » et
   la ligne suivait la réponse). La même réponse donne la MDM (« Si l'un ou l'autre des domiciles du
   patient ou du cabinet du médecin se situe en zone montagne », NGAP p. 29, art. 14.2, 5 ; JO p. 128) :
   `un-seul` ou `les-deux` ; deux questions séparées pouvaient se contredire (ronde 2).
3. **La quantité.** « L'indemnité due au professionnel de santé est calculée pour chaque déplacement
   à partir de son domicile professionnel et en fonction de la distance parcourue sous déduction d'un
   nombre de kilomètres fixé à 2 sur le trajet tant aller que retour. Cet abattement est réduit à
   1 km en montagne et en haute montagne » (NGAP p. 19). Lecture A, retenue (P21) : 2 km à l'aller
   et 2 km au retour en plaine, 1 et 1 en montagne. Avec `d` la distance aller en kilomètres entiers,
   et le retour égal à l'aller :
   - plaine : quantité = 2 × (d − 2), code IK, 0,61 € ; règle `quantite: { q: 'distanceAller',
     moins: 2, allerRetour: true }` ;
   - montagne : quantité = 2 × (d − 1), code IKM, 1,00 € ; `moins: 1` ;
   - montant = tarif × quantité, arrondi au centime (tâche 4b). Exemple : d = 7 km en plaine,
     2 × (7 − 2) = 10 km, 10 × 0,61 = 6,10 € ; en montagne, 2 × (7 − 1) = 12 km, 12 × 1,00 = 12,00 €.
     Une quantité nulle ou négative ne fait pas de ligne.
4. **Ce qui reste en « À vérifier ».**
   - Le plafond du médecin le plus proche : « Le remboursement accordé par la caisse pour le
     déplacement d'un professionnel de santé ne peut excéder le montant de l'indemnité calculé par
     rapport au professionnel de santé de la même discipline… dont le domicile professionnel est le
     plus proche de la résidence du malade » ; le médecin traitant y déroge « dans la limite de 10 km
     en zone urbaine, et de 30 km en zone rurale » (NGAP p. 20). Le moteur ne connaît pas le médecin
     le plus proche : il calcule sur la distance saisie et le signale.
   - Un retour différent de l'aller (« la distance parcourue ») : la quantité suppose un retour égal.
   - Le remplaçant : le « domicile professionnel » (NGAP p. 19, 13 C, 1°) est celui où il exerce le
     remplacement (il « adopte la situation du remplacé », JO p. 9), ou le sien : deux lectures. La
     plus courte des deux distances est remboursée dans l'une et l'autre (M12) : l'aide de
     `memeAgglomeration` et de `distanceAller` demande au remplaçant de répondre pour le plus proche
     des deux, et le « ? » de la distance le dit ; pas de question de plus (tâche 5, famille 6).
   - Ce que le logiciel attend pour la quantité (nombre de kilomètres en coefficient ?) : aucun
     document fourni ne le dit (N6).
- L'indemnité forfaitaire de déplacement ne vaut pas pour la visite du généraliste (NGAP p. 18,
  art. 13 A ; JO p. 180 : « ID… pour des actes effectués à domicile autre que la visite pour le
  médecin généraliste ») ; IKS (à pied ou à ski, 4,57 €, JO p. 180) est hors du lot 1.

## 4. Les situations

Réglages de départ (« défauts ») : métropole, cabinet, jour ouvré, 8 h-19 h, pas de garde, personne
n'adresse, pas d'urgence, 26 à 79 ans, relation à préciser, aucun acte, secteur S2 ; à domicile, rang
du patient à préciser, même agglomération. Chaque ligne donne ce qui change par rapport à eux. « ⊘ » :
« Ne pas ajouter » (trois codes au plus, ceux qu'on ajouterait de bonne foi). « ? » : « À vérifier ».
« Précise la relation » : l'« À vérifier » du § 2 quand `relation` = `a-preciser` rend la relation
utile. Montants S1 / S2 quand les grilles diffèrent.

### A. Au cabinet, jour ouvré, hors permanence des soins

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| A1 | Adulte (26-79 ans), toute relation | **G = 30,00 €** | — | JO p. 181 ; MG p. 1 |
| A2 | Enfant de moins de 6 ans (`0-5`) | **G + MEG = 35,00 €** | — | NGAP p. 31 ; JO p. 172 ; MG p. 1 (« G (30 €) + MEG (5 €) = 35 € ») ; EXM p. 1 |
| A3 | 6 à 25 ans | G = 30,00 € | — | idem A1 |
| A4 | 81 ans et plus, `sans-mt`, S1 | **G + MOP = 35,00 €** | — | NGAP p. 48 ; JO p. 172 |
| A5 | 80 ans (pas encore 81), `sans-mt`, S1 | G = 30,00 € | ⊘ MOP (« Non ajoutée : voir « À vérifier » », M12 ; relecture de la tâche 6, point 3) ; ? MOP : P11 (« plus de 80 ans ») | NGAP p. 48 |
| A6 | 80 ans et plus, `autre-mt`, S1 | G = 30,00 € | ⊘ MOP (« Non ajoutée : voir « À vérifier » », M12 ; relecture de la tâche 6, point 3) ; ? MOP : P2, troisième lecture (« et pour les médecins généralistes en l'absence du médecin traitant ») | NGAP p. 48 |
| A7 | 80 ans et plus, `associe` ou `choisit`, S1 | G = 30,00 € | ⊘ MOP (« Non ajoutée : voir « À vérifier » », M12 ; seconde relecture de la tâche 6, point 4) ; ? MOP : P3 (`associe`), P2 (`choisit`) | JO p. 18-19 ; JO p. 18 |
| A8 | 80 ans et plus, `mt` | G = 30,00 € | S1 : ? MOP : P2 (installé et son patient : non ; remplaçant : deux lectures) ; S2 : pas de « ? » (tâche 7, section 0) | NGAP p. 48 ; JO p. 9 |
| A9 | 80 ans et plus, `a-preciser` | G = 30,00 € | ? Précise la relation | — |
| A10 | 81 ans et plus, `sans-mt`, S2 | G = 30,00 € | ⊘ MOP (« réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique tarifaire maîtrisée ») | NGAP p. 48 |
| A11 | `autre-mt`, `adresseParMt` = oui | **G + MCG = 35,00 €** (+ MEG si moins de 6 ans) | — | NGAP p. 7 ; JO p. 123 ; JO p. 173 |
| A12 | `autre-mt` ou `sans-mt`, `sollicite4j` = oui | **G + MCU = 45,00 €** | ? tarif opposable ; avec `adresseParMt` = oui aussi : non couvert (P25) | NGAP p. 27-28 ; JO p. 187 ; JO p. 78 |
| A13 | `mt`, acte `adressage-4j` | **G + MUT = 35,00 €** | ? « pour une intervention dans les 4 jours ouvrés » ; « La prise en charge par le médecin correspondant sollicité par le médecin traitant doit intervenir dans les 4 jours ouvrés suivants l’adressage » (JO p. 78, art. 49-4 ; relecture de la tâche 6, point 9) ; tarif opposable | NGAP p. 27 ; JO p. 187 ; JO p. 78 |
| A14 | acte `adressage-4j`, `relation` ∉ {`mt`, `a-preciser`} | G = 30,00 € | ⊘ MUT (« La consultation du médecin traitant adressant le patient… ») | NGAP p. 27 |
| A15 | `choisit`, acte `imt`, `imtAld` = oui | **IMT = 60,00 €** | ⊘ MEG (moins de 6 ans), MCG ; ? une seule fois par patient ; ? MOP : P2 (S1, 80 ans et plus) | NGAP p. 83 ; JO p. 176 ; MG p. 3 |
| A16 | acte `imt`, mais `relation` ≠ `choisit` ou `imtAld` = non | G = 30,00 € | ⊘ IMT (« facturable lorsque le médecin est déclaré médecin traitant d'un patient relevant d'une affection longue durée ouvrant droit à une exonération du ticket modérateur ») | NGAP p. 83 |
| A17 | Moins de 26 ans, acte `ccp` | **CCP = 47,50 €** | ⊘ MCG ; ? une fois par patient ; ? anonymat possible (NIR anonyme) | NGAP p. 31-32 ; JO p. 173 ; MG p. 2 |
| A18 | 26 ans et plus, acte `ccp` | G = 30,00 € | ⊘ CCP (« réservée aux jeunes de moins de 26 ans ») | NGAP p. 31 |
| A19 | acte `annonce`, `annonceMotif` = `mis`, S1 | **G + MIS = 60,00 €** (+ MEG avant 6 ans : 65,00 €) | saisie : MTX ; ? après une consultation d'annonce ; ? une fois par patient ; avec MSH ou MIC dues : G + MIS, MSH et MIC hors de la ligne, ? (« Les majorations complexes et/ou très complexes ne se cumulent pas entre elles », NGAP p. 72 ; MSH et MIC ne sont pas dans les listes des articles 15.8 et 15.9 : deux lectures ; relecture de la famille 3 de la tâche 5) | NGAP p. 72, p. 74 ; JO p. 177 ; MG p. 5 (« G + MIS = 60 € », « G + MEG + MIS = 65 € ») |
| A20 | acte `annonce`, `annonceMotif` = `piv`, S1 | **G + PIV = 60,00 €** (+ MEG : 65,00 €) | saisie : MTX ; ? « lors de l'initiation de la prise en charge » ; ? une fois par patient ; avec MSH ou MIC dues : comme A19 | NGAP p. 72, p. 75 ; JO p. 177 ; MG p. 5 |
| A21 | acte `annonce` en S2 | G = 30,00 € | ⊘ MIS, PIV (MTX « peut être facturé dès lors que le médecin est en secteur à honoraires opposables ou en secteur à honoraires différents adhérant aux dispositifs de pratique tarifaire maîtrisée » ; « *non facturable pour les S2 non OPTAM ») | NGAP p. 72 ; MG p. 5 |
| A22 | Remplaçant, patient du remplacé (`mt`), de tout âge | comme A1 à A3 (G, + MEG avant 6 ans) | MCG : la question `adresseParMt` ne s'affiche pas (MCG est celle du « médecin généraliste correspondant » qui reçoit un patient « à la demande du médecin traitant ») ; MOP à 80 ans et plus, en S1 : P2 | JO p. 123 ; JO p. 9 ; JO p. 18-19 |
| A23 | `relation` = `a-preciser`, avec un acte réservé au médecin traitant (`adressage-4j`, `imt`, `apres-hospit`, `deprescription`, `dossier` APA, `cso`) ou qui dépend de lui (`avis-consultant`), `adresse` ≠ `non`, ou 80 ans et plus | G (sans le code qui dépend de la relation) | ? Précise la relation | NGAP p. 27, p. 41-42, p. 48, p. 83 |
| A24 | acte `epg`, au cabinet (tout jour, toute relation) | **EPG = 30,00 €** | ⊘ G ; ⊘ toute majoration que le contexte poserait (MCG, MHP, MEG, MOP…) : « Le code EPG ne se cumule avec aucune majoration conventionnelle ou définie en NGAP » ; ? rappel : 100 % maternité | NGAP p. 123 ; TAR p. 11 |
| A25 | acte `epg` à domicile ou en téléconsultation, ou avec un autre acte | non couvert | — | NGAP p. 123 ; NGAP p. 15 |
| A26 | acte `rdv`, au cabinet, dans une tranche d'âge ; avec la consultation, le frottis ou l'ECG pour un besoin repéré | **RDV = 30,00 €** ; **G + RDV = 60,00 €** ; **RDV + JKHD001** ; **RDV + DEQP003** | ⊘ G sans la consultation ; ⊘ majorations (« Aucune majoration ne peut être facturée en sus de ces tarifs ») ; avec la consultation, ses majorations ⊘ « Non ajoutée : voir « À vérifier » » et « ? » (deux lectures) ; ? une fois par tranche d'âge | arrêtés du 28 mai 2024 (art. 2, 4, 5) et du 28 juillet 2026 (art. 3, 5, 6) ; TAR p. 11 |
| A27 | acte `rdv` hors des tranches d'âge ; tranche à préciser | **G = 30,00 €** ; à préciser, **G = 30,00 €** sans majoration | ⊘ RDV ; à préciser, majorations ⊘ « Non ajoutée : voir « À vérifier » » et « ? » | arrêtés, art. 2 et art. 3 ; art. 4 IV (2024), 5 IV (2026) |
| A28 | acte `rdv` avec deux compléments, ou avec un autre acte ; à domicile ; en téléconsultation | « coche l'un ou l'autre » ; non couvert ; non couvert | — | arrêtés, art. 4 et 5 (2024), art. 5 et 6 (2026) |

### B. À domicile, jour ouvré, hors permanence des soins

IK : ligne quand elles sont dues (§ 3, « Les IK ») ; montants ci-dessous sans IK.

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| B1 | Visite, `rangDomicile` = `a-preciser` | **VG = 30,00 €** | ? « Précise : premier patient vu lors de ce déplacement, ou patient suivant ? » ; ni MD ni IK d'ici là | NGAP p. 77, p. 23 |
| B2 | `premier`, `justifiee` = non | **VG = 30,00 €** | ⊘ ID (indemnité forfaitaire de déplacement) ; pas d'IK sans MD ni MU | JO p. 181 ; NGAP p. 18-19 ; JO p. 180 ; P18 |
| B3 | `premier`, `justifiee` = oui | **VG + MD = 40,00 €** ; + IK si dues (ex. 7 km aller en plaine : + 6,10 €) | ? MD : « le médecin communique le motif de la visite… au service médical, à sa demande » | NGAP p. 28-29, p. 19 ; JO p. 179 |
| B4 | `premier`, `justifiee` = oui, `zoneMontagne` ∈ {`un-seul`, `les-deux`} | **VG + MDM = 45,00 €** ; + IK ou IKM si dues | ⊘ MD (MDM le remplace) | NGAP p. 29, 5 ; JO p. 128, p. 188 ; relevé …-art-8-ii |
| B5 | `mu` = oui, `justifiee` = non | **VG + MU = 52,60 €** ; + IK si dues | — | NGAP p. 25, p. 19 ; JO p. 180 |
| B6 | `mu` = oui et `justifiee` = oui | selon `choixMajoration` : `urgence` → **VG + MU = 52,60 €** ; `deplacement` → **VG + MD = 40,00 €** ; les deux avec IK si dues ; `a-preciser` → VG = 30,00 €, sans IK | ? « Deux majorations possibles, qui ne se cumulent pas » (P6) | NGAP p. 25, p. 29 (3), p. 19 ; JO p. 179-180 |
| B7 | `famille` (2e ou 3e patient de la même famille) | **G = 30,00 €** (+ MEG, MOP selon l'âge et la relation) | ⊘ VG, MD ; pas d'IK | NGAP p. 77, art. 16 |
| B8 | `famille-au-dela` (4e patient ou plus) | aucune ligne | ⊘ G (« il ne peut être compté plus de deux consultations en sus de la première visite ») ; avec un acte coché de la NGAP (après une hospitalisation, déprescription, dossier, IMT, CCP, annonce, adressage, visite longue, VSP), ⊘ chacun de ses codes, « 4e patient de la famille : rien à facturer » (tâche 5, famille 6 : le contrôle de silence le demande) | NGAP p. 77 |
| B9 | `etablissement` (2e ou 3e patient), `justifiee` = oui | **VG + MD = 40,00 €** ; pas d'IK | ? « dans la limite de trois par déplacement » | NGAP p. 29, 4 ; NGAP p. 23 |
| B10 | `etablissement-au-dela` (4e patient ou plus) | **VG = 30,00 €** ; pas d'IK | ⊘ MD (« dans la limite de trois par déplacement ») | NGAP p. 29, 4 |
| B11 | B2 à B10 avec un enfant de moins de 6 ans | + MEG 5,00 € (sur VG ou G) | — | NGAP p. 31 (« Les consultations et les visites ») |
| B12 | B2 à B10, 81 ans et plus, `sans-mt`, S1 | + MOP 5,00 € | autres relations, 80 ans : comme A5 à A9 | NGAP p. 48 (« consultations, téléconsultations ou visites ») |
| B13 | B3 + acte `ecg` | **VG + MD + DEQP003 = 54,77 € (S1) / 53,81 € (S2)** ; + IK si dues | — | NGAP p. 29 (« La facturation de la MD peut se cumuler avec la cotation de l'électrocardiogramme ») ; LAP p. 20 ; A24 p. 44 |
| B14 | `mt`, acte `visite-longue`, `vlContexte` = `neurodegeneratif`, ou `80-ald` à 80 ans et plus | **VL = 60,00 €** ; + MD 10,00 € si `justifiee` = oui (premier patient, ou 2e et 3e en établissement : 70,00 €), + IK si dues (premier patient) | ⊘ VG, MEG (moins de 6 ans), MCG ; ? une fois par trimestre, quatre VL par an au plus ; `mu` = oui : pas de MU, ? « aucun texte ne prévoit ni n'exclut la MU avec la visite longue », MD si justifiée et les IK par MD seulement (relecture de la famille 2) | NGAP p. 43-45, p. 25 ; VLV p. 1-2 ; JO p. 176 |
| B15 | `choisit`, acte `visite-longue`, `vlContexte` = `premiere-visite-ald` (à tout âge), ou `premiere-visite-80` à 81 ans et plus | **VL = 60,00 €** (+ MD si justifiée) | ⊘ VG ; ? une seule VL à ce titre ; ? « en incapacité de se déplacer pour raison médicale » ; `premiere-visite-80` à 80 ans : VG (+ MD), VL hors de la ligne, ? P11 (« soit âgé de plus de 80 ans ») ; `premiere-visite-80` avant 80 ans : ⊘ VL (ni ALD, ni plus de 80 ans) | NGAP p. 44 (d) ; VLV p. 2 |
| B16 | acte `visite-longue` ou `soins-palliatifs` hors de ces conditions | VG (+ MD si justifiée) | contextes `neurodegeneratif` et `80-ald` avec `autre-mt` ou `sans-mt` : ⊘ VL (« par le médecin traitant ») ; `80-ald` avant 80 ans : ⊘ VL (« 80 ans et plus ») ; VSP avec `autre-mt` ou `sans-mt` : ⊘ VSP (« par le médecin traitant ») ; `associe` : ? P3 (deux lectures, pas de ⊘) ; `premiere-visite-ald` ou `premiere-visite-80` avec `mt`, `autre-mt` ou `sans-mt`, et `neurodegeneratif` ou `80-ald` avec `choisit` : ? relation et raison à revoir (la première visite vaut pour le patient qui n'a pas de médecin traitant ou en change, et te déclare médecin traitant : « il me choisit aujourd'hui »), pas de ⊘ ; VSP avec `choisit` : ? (texte muet) ; `premiere-visite-80` à 80 ans : ? P11 (B15) ; `a-preciser` : ? Précise la relation (relecture de la famille 2 de la tâche 5) | NGAP p. 43-44 ; VLV p. 1-2 ; JO p. 18-19 |
| B17 | `mt`, acte `soins-palliatifs` | **VSP = 60,00 €** (+ MD si justifiée) | ⊘ VG ; `mu` = oui : comme B14 (pas de MU, « ? », IK par MD seulement) | NGAP p. 43-44 (b), p. 25 ; VLV p. 1 ; JO p. 176 |
| B18 | `mt`, acte `apres-hospit`, `hospitMotif` = `severe`, `hospitDelai` = `30j`, S1 | **VG + MSH = 53,00 €** (+ MD si justifiée, 63,00 €) | ⊘ MDN, MDD la nuit et le dimanche (et le samedi après midi, MDD), et MDI (la MDN différenciée de 0 h à 6 h, NGAP p. 29, 14.2, 1) ; la nuit et le dimanche, + MHP (VG + MSH + MHP = 58,00 € : 22-4 et JO p. 80 n'excluent la MHP qu'avec les majorations régulées, de l'art. 14 et de l'art. 14.2, aucune facturée ici) ; IK hors de la ligne, ? (la visite justifiée ouvre droit à la MD, qui n'est pas facturable avec MSH ou MIC) ; ? une seule de GL1, MIC, MSH par séjour (relecture de la famille 4 de la tâche 5) | NGAP p. 51-53 ; JO p. 174 |
| B19 | idem, `hospitMotif` = `insuffisance-cardiaque`, délai `30j`, `45j` ou `2mois` | VG + MIC = 53,00 € (+ MD) | idem | NGAP p. 52 |
| B20 | Visite le samedi après midi, de jour, `premier`, `justifiee` = oui, `garde` = non | **VG + MDD = 59,10 €** ; + IK si dues | — (montant du 1er janvier 2026 : P1, tranché) | JO p. 188, note (2), seule : la ligne MDD de TAR (p. 22) n'a pas de note du samedi, et sa note (4) parle de F ; montant : JO p. 188 |
| B21 | Visite un jour de pont, de jour, `premier`, `justifiee` = oui, `garde` = non | **VG + MD = 40,00 €** ; + IK si dues | ⊘ MHP (« n'est pas cumulable avec… les actes aux horaires PDSA non régulés visées aux articles 14 et 14.2 de la NGAP ») | NGAP p. 28 ; JO p. 80 |
| B22 | VL ou VSP + acte `ecg` | VL ou VSP (+ MD si justifiée) | ⊘ DEQP003 (VL et VSP ne sont pas la consultation de référence : seul l'acte le plus élevé, I22) | LAP p. 20 ; NGAP p. 15 ; LAP p. 173 ; JO p. 122 |
| B23 | VL ou VSP dues + acte `articulaire` qui vaut plus qu'elles (MZJB001 ; NZJB001 en S1) ; tout acte CCAM pour un patient suivant ; VL ou VSP pour un patient suivant de la même famille (`famille` : « considérés comme des consultations », NGAP p. 77) | **non couvert** | — | NGAP p. 15, p. 77 ; LAP p. 173 ; LAP p. 20 |
| B27 | VL ou VSP dues + acte `articulaire` qui vaut moins qu'elles (60,00 €) : MZHB002, NZHB002, MZLB001, NZLB001, LHLB001, NZJB001 en S2 | **VL ou VSP = 60,00 €** (+ MD si justifiée ; + MVR, adressé par le SAS, visite sous 24 h) | ⊘ l'acte (VL et VSP ne sont pas la visite de référence : seul l'acte le plus élevé, I22) (relecture de la famille 5 de la tâche 5 : B23 suit I22) | LAP p. 21 ; NGAP p. 15 ; LAP p. 173 ; JO p. 122 ; A24 |
| B24 | Acte `visite-longue` coché au cabinet ou en téléconsultation | G (ou TCG) | ⊘ VL (« Visite réalisée au domicile du patient ») (relecture de la famille 3 de la tâche 5 ; numéro donné en famille 4, section 0, C11 et C12 étant pris) | NGAP p. 229 (« VL – Visite très complexe réalisée au domicile du patient ») ; NGAP p. 43 |
| B25 | Acte `soins-palliatifs` coché au cabinet ou en téléconsultation | G (ou TCG) | ⊘ VSP (« Visite réalisée au domicile du patient ») (idem) | NGAP p. 43 (b) ; NGAP p. 229 |
| B26 | Acte `annonce` ou `adressage-4j` à domicile | VG (+ MD, IK si dues) | MIS (cancer…) ou PIV (VIH), selon le motif, et MUT : « Non ajoutée : voir À vérifier » ; en secteur 2 sans OPTAM, MIS et PIV ne sont dues dans aucune lecture : la raison de A21 (MTX, « *non facturable pour les S2 non OPTAM », MG p. 5 ; NGAP p. 72 ; relecture de la tâche 6, point 4), les deux quand le motif est à préciser, et pas de « ? » (seconde relecture de la tâche 6, point 2) ; en secteur 1, ? deux lectures : ces majorations sont celles d'une « consultation » (MIS « consultation initiale », NGAP p. 74-75 ; MUT « La consultation du médecin traitant adressant le patient », NGAP p. 27), mais la NGAP appelle aussi « consultation » l'acte fait chez le patient (« Consultation réalisée au domicile du patient », NGAP p. 43, art. 15.2.3) (tâche 5, famille 4, section 0) | NGAP p. 27, p. 43, p. 74-75 |

### C. Téléconsultation

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| C1 | `relation` = `mt`, adulte | **TCG = 25,00 €** | ? alternance et territorialité, deux principes cumulatifs (JO p. 134, art. 87-3, 2 et 3 ; relecture de la tâche 6, point 10) | NGAP p. 34-35 ; JO p. 171 ; TLM p. 1 ; JO p. 134 |
| C2 | `relation` ≠ `mt`, `tcParcours` = `oriente` ou `exception` | **TCG = 25,00 €** | ? alternance et territorialité ; ? « un seuil maximal d'actes réalisés en téléconsultation à hauteur de 20 % du volume d'activité globale conventionnée », qui ne vaut pas pour « les téléconsultations du médecin traitant auprès de sa patientèle médecin traitant » | JO p. 134-136 |
| C3 | `tcParcours` = `non` | **non couvert** : pas de prise en charge | ⊘ TCG (« Le respect cumulatif des principes prévus au présent article conditionne la prise en charge de la téléconsultation ») ; avec un acte coché de la NGAP, ⊘ chacun de ses codes, « Hors parcours de soins : pas de prise en charge » (tâche 5, famille 6) | JO p. 134 |
| C4 | `tcParcours` = `a-preciser` | aucune ligne | ? « Précise : patient orienté par son médecin traitant, exception, ou ni l'un ni l'autre ? » (la relation ne décide pas de TCG : l'orientation par le médecin traitant suffit, JO p. 134, art. 87-3, 1 ; relecture de la famille 1 de la tâche 5) | JO p. 134 |
| C5 | C1 ou C2, moins de 6 ans | **TCG + MEG = 30,00 €** | — | TLM p. 1 (« TCG (25 €) + MEG (5 €) = 30 € ») |
| C6 | C2, 81 ans et plus, `sans-mt`, S1 | **TCG + MOP = 30,00 €** | autres relations, 80 ans : comme A5 à A9 | NGAP p. 48 (« consultations, téléconsultations ou visites ») |
| C7 | C2, `autre-mt`, `adresseParMt` = oui | **TCG + MCG = 30,00 €** | — | NGAP p. 35 (« Ces actes ouvrent droit aux autres majorations applicables à une consultation de référence ou coordonnée ») ; NGAP p. 7 |
| C8 | C2, `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`} | **TCG + SNP = 40,00 €** (+ SHE de 19 h à 21 h : 45,00 €) | — | NGAP p. 35 ; NGAP p. 26 ; JO p. 135 (art. 87-5 et 87-6 : téléconsultation par le SAS) |
| C9 | Acte `dossier`, `imt`, `ccp`, `annonce`, `apres-hospit`, `deprescription` ou un acte technique en téléconsultation | **TCG = 25,00 €** si le parcours est respecté ; ⊘ CCP, IMT, MPH (TLM p. 1 ; IMT : JO p. 18, art. 18-2) ; GL1 à GL3 : TCG et « ? » (aucun texte) ; ⊘ MIS, PIV (« consultation initiale, très complexe », NGAP p. 74-75) ; `adressage-4j` avec `mt` : **TCG + MUT = 30,00 €** ; `teleexpertise-demandee` : **TCG + RQD = 35,00 €** ; `teleexpertise-donnee` : ⊘ TE2 (relecture de la famille 3 de la tâche 5) ; MSH, MIC : TCG et « ? » (deux lectures : la TCG « ouvre droit aux autres majorations applicables à une consultation de référence », NGAP p. 35 ; MSH et MIC accompagnent une « consultation longue et complexe », NGAP p. 51-52 ; tâche 5, famille 3) ; acte technique en téléconsultation : non couvert | ⊘ : « Les consultations complexes, très complexes et l'avis ponctuel de consultant, par leur nature, ne rentrent pas dans le champ de la téléconsultation » (TLM p. 1) ; IMT : la déclaration de choix du médecin traitant « ne peut pas être réalisée en téléconsultation » (JO p. 18) ; GL : texte muet (relecture de la famille 1 de la tâche 5) | TLM p. 1 ; JO p. 18 |
| C10 | Téléconsultation aux horaires de la permanence des soins | la nuit, le dimanche et les jours fériés, hors régulation (`tcRegulee` = non), **TCG + MHP = 30,00 €** (+ MEG, MOP comme C5, C6) : la TCG « ouvre droit aux autres majorations applicables à une consultation de référence », seules MCS, F, MM, MN exclues (NGAP p. 35 A ; TLM p. 1) ; JO p. 80 (« pas facturables dans le cadre d'une téléconsultation ») ne vise que les majorations d'urgence des art. 14 et 14.2 (relecture de la famille 4 de la tâche 5) ; samedi après midi et pont, de jour : TCG, ? MHP (P9) ; à la demande du régulateur (`tcRegulee` = oui) : **TCG = 25,00 €**, ⊘ MHP (« non régulées », NGAP p. 91), et une information : les majorations de la garde régulée ne valent qu'au cabinet et en visite (P19 ; relecture de la famille 6, ronde 2) ; la nuit et le dimanche, sans réponse à `tcRegulee` (« à préciser ») : **TCG = 25,00 €**, et « ? » : précise si le régulateur l'a demandée (plan 2, tâche 1) | ⊘ F, MM, MN (celle du moment : MN de 20 h à 0 h et de 6 h à 8 h, sauf adressé par le SAS ou le 15 de 20 h à 21 h ; MM de 0 h à 6 h ; F le dimanche et les jours fériés (tâche 5, famille 4)) ; la garde régulée ne connaît que le cabinet et la visite (NGAP p. 90) | NGAP p. 35 ; JO p. 80 ; TLM p. 1 |
| C11 | C1 ou C2, `mt`, acte `adressage-4j` | **TCG + MUT = 30,00 €** | ? « pour une intervention dans les 4 jours ouvrés » ; tarif opposable | NGAP p. 35 (« Ces actes ouvrent droit aux autres majorations applicables à une consultation de référence ou coordonnée ») ; NGAP p. 27 ; JO p. 187 (relecture de la famille 3 de la tâche 5) |
| C12 | C2, `autre-mt` ou `sans-mt`, `sollicite4j` = oui, jour ouvré de 8 h à 20 h | **TCG + MCU = 40,00 €** ; avec `adresseParMt` = oui aussi : non couvert (P25) | ? tarif opposable | NGAP p. 35 ; NGAP p. 27-28 ; JO p. 187 (relecture de la famille 3 de la tâche 5) |

### D. Adressé par le SAS ou par le 15 (jour ouvré, hors garde)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| D1 | `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`}, 8 h-19 h | **G + SNP = 45,00 €** | ? vingt SNP par semaine au plus ; ? sous 48 heures | NGAP p. 26 ; JO p. 180 |
| D2 | idem, `heure` = `19-20` ou `20-21` | **G + SNP + SHE = 50,00 €** | ⊘ MHP : de 20 h à 21 h, « Les majorations SNP et SHE ne se cumulent pas avec… la majoration MHP » ; de 19 h à 20 h, la MHP n'est due dans aucune lecture (avant 20 h, hors des horaires de PDSA, N7), et la raison le dit (relecture de la tâche 6, point 4) | NGAP p. 26 ; JO p. 184 ; P10 |
| D3 | `adresse` = `sas`, `relation` = `mt` | G = 30,00 € | ⊘ SNP (« les consultations de soins non programmés réalisées pour les patients de la patientèle médecin traitant » ; remplaçant : JO p. 9) | NGAP p. 26 |
| D4 | `adresse` = `sas`, `relation` = `associe`, `choisit` ou `a-preciser` | G = 30,00 € | `associe`, `choisit` : ⊘ SNP, et SHE de 19 h à 21 h (« Non ajoutée : voir « À vérifier » », M12 ; seconde relecture de la tâche 6, point 4) ; ? SNP : P3, P23 ; avec une consultation complexe ou très complexe à la place de G, D12 (tâche 7, ronde 1) ; avec un acte de la CCAM qui l'emporte sur G (I29 à I40, QZGA002, GLQP012…), l'acte seul, ⊘ SNP (et SHE) pour la raison de l'acte (« pas de majoration NGAP sur un acte CCAM », NGAP p. 15), sans « ? » : aucune lecture ne la pose sur l'acte (tâche 7, section 0) ; `a-preciser` : ? Précise la relation | NGAP p. 26 ; JO p. 18-19 |
| D5 | Visite, `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`}, `rangDomicile` = `premier`, `sas24h` = oui | **VG + SNP + MVR = 55,00 €** (+ SHE de 19 h à 21 h : 60,00 €) | visite justifiée : ⊘ MD (« Non ajoutée : voir « À vérifier » », M12 ; relecture de la tâche 6, point 3) ; ? MD : P7, les deux lectures (NGAP p. 28, « en sus des honoraires » ; NGAP p. 29, 14.2, 3 : « La majoration de déplacement ne se cumule pas avec les majorations mentionnées aux articles 14 et 14.1 ci-dessus »), et les IK qu'ouvrirait la MD, nommées (seconde relecture de la tâche 6, points 4 et 5) ; pas d'IK sans MD | NGAP p. 26-29, p. 19 ; JO p. 188 |
| D6 | Visite, `adresse` = `sas`, `relation` = `mt`, `premier`, `sas24h` = oui | VG + MVR = 40,00 € | ⊘ SNP ; visite justifiée : ⊘ MD (« Non ajoutée ») ; ? MD : P7, comme D5 (`associe`, `choisit` : VG + MVR, ⊘ SNP comme D4) | NGAP p. 27 (MVR ne réserve pas la visite aux non-médecins traitants) |
| D7 | `adresse` = `15`, `relation` = `mt`, cabinet | **G + MRT = 45,00 €** (+ SHE de 19 h à 21 h : 50,00 €) | ⊘ SNP, MHP (« n'est pas cumulable avec… la majoration MHP ») ; ? « pendant les horaires habituels de ses consultations », dans les 48 heures ; ? « Le médecin doit pouvoir attester d'avoir été appelé par la régulation médicale » | NGAP p. 89-90 ; JO p. 173 ; JO p. 77 ; P10 |
| D8 | `adresse` = `15`, `relation` ∈ {`autre-mt`, `sans-mt`}, `sollicite4j` = oui, 8 h-20 h | **G + MCU = 45,00 €** | ⊘ MRT (« par le médecin traitant du patient ») | NGAP p. 27-28, p. 89 ; JO p. 187 |
| D9 | `adresse` = `15`, `relation` ≠ `mt`, `sollicite4j` = non | G = 30,00 € | ⊘ MRT | NGAP p. 89 |
| D10 | `adresse` = `15`, à domicile ou en téléconsultation | MRT **non couvert** (le texte dit « consultation » ; muet ailleurs) ; à domicile, si `mu` = oui : B5, B6 ; écrit en famille 4 : la ligne sans MRT, et le « ? » (`relation` = `mt` ou `associe` ; ⊘ MRT pour `autre-mt`, `sans-mt`, `choisit`, comme D9) | ? MRT | NGAP p. 89 ; NGAP p. 25 (MU « à la demande du centre de réception et de régulation des appels du service d'aide médicale urgente (Centre 15) ») |
| D11 | Visite justifiée, `adresse` = `sas`, `relation` ∈ {`autre-mt`, `sans-mt`}, `premier`, `sas24h` = non | **VG + SNP = 45,00 €** (+ SHE de 19 h à 21 h : 50,00 €) | ⊘ MD (« Non ajoutée : voir « À vérifier » », M12) ; ? MD : P7 bis (lecture A : la MD « en sus des honoraires », NGAP p. 28, et la liste des non-cumuls de la SNP ne la nomme pas, NGAP p. 26 ; lecture B : « La majoration de déplacement ne se cumule pas avec les majorations mentionnées aux articles 14 et 14.1 ci-dessus », NGAP p. 29, et la SNP est à l'article 14.1.3), les IK qu'ouvrirait la MD nommées (ce chemin ne pose pas les questions de distance) ; `associe`, `choisit` : VG, ⊘ SNP (et SHE) comme D4, ⊘ MD, les mêmes « ? » ; `mt`, de 8 h à 20 h : ni SNP (⊘ comme D3) ni MVR (« dans les 24 heures », NGAP p. 27) sur la ligne, et l'article 14.2, 3 n'écarte la MD que des majorations des articles 14 et 14.1 : la MD est due dans toutes les lectures, **VG + MD = 40,00 €**, et ce qu'elle ouvre, comme B3 et B4 (MDM en montagne, IK hors de l'agglomération ; ? motif, ? distance) (tâche 7, section 0) ; `mt`, de 20 h à 21 h : la nuit, la majoration de déplacement est la MDN « pour les actes de nuit effectués dans les conditions prévues au deuxième alinéa de l'article 14 » (NGAP p. 29, 14.2, 1), celles de l'appel « entre 19 heures et 7 heures » (NGAP p. 24) : `appel19h7h` se pose ; oui, aucune majoration des articles 14 ou 14.1 sur la ligne, la MDN est due dans toutes les lectures, **VG + MDN = 75,00 €**, et les IK hors de l'agglomération (? motif, ? distance), comme la nuit ordinaire (F7), et en montagne **non couvert** (P8) ; non, P24 : VG, ⊘ MD (« Non ajoutée : voir « À vérifier » »), ? les deux lectures (la MD de jour et ses IK, ou pas de majoration de déplacement ; pas de MHP, que la visite adressée par le SAS ne porte pas) (tâche 7, ronde 1) | NGAP p. 24 ; NGAP p. 26-29 ; NGAP p. 19 |
| D12 | `adresse` = `sas`, une consultation complexe ou très complexe à la place de G ou de VG : CCP (« Cette consultation complexe », NGAP p. 32), COE (NGAP p. 80, art. 18, B, c : « CCP, COE, IGR, EPH, CGP, MSP et CSO », consultations complexes ou très complexes « telles que définies dans la convention aux articles 28.3 et 28.4 »), MPH (NGAP p. 67, art. 15.9, a : « Les codes consultations CGP, EPH, CTE et MPH »), IMT (« Cette consultation très complexe », NGAP p. 83), VL et VSP (« Consultation très complexe réalisée au domicile du patient », titre de l'art. 15.2.3, NGAP p. 43) ; toute relation | la consultation seule : **CCP = 47,50 €** ; **COE, MPH, IMT ou VL = 60,00 €** (+ MVR pour la VL sous 24 h) | ⊘ SNP, et SHE de 19 h à 21 h (« Les majorations SNP et SHE ne se cumulent pas avec : […] les consultations complexes et très complexes du champ des soins non programmés », NGAP p. 26 : le patient adressé par le SAS est dans ce champ), pour toutes les relations, sans le « ? » de P3 ou de P23 : aucune lecture ne les pose (tâche 7, ronde 1 ; avant, CCP + SNP + SHE = 67,50 €, MPH ou COE + SNP = 75,00 €). De la liste de p. 80 et de celle de p. 67, la base n'a que CCP, COE et MPH ; l'APA s'y cote MPH (NGAP p. 69, 15.9, a, 3 : « La MPH est facturable une seule fois par patient au titre du remplissage du dossier pour l’obtention de l’APA »). La VSP ne se trouve jamais sur une ligne avec la SNP (sur la ligne pour `mt` seulement, où la SNP est déjà ⊘, D3) | NGAP p. 26, p. 32, p. 43, p. 67, p. 69, p. 80, p. 83 |

### D bis. Précisions écrites en famille 4 (tâche 5)

- D1 à D6 valent aussi de 20 h à 21 h hors garde (`adresse` s'y pose) ; à domicile, premier patient seulement :
  un patient suivant adressé par le SAS est **non couvert** (aucun texte ne dit comment le coter). En
  téléconsultation (C8), SNP et SHE demandent un parcours répondu (`oriente` ou `exception`).
- ⊘ MHP avec SHE (D2, D7 : de 19 h à 21 h) ; ⊘ SNP avec MRT (D7). D8 et D9 : ⊘ MRT aussi pour `choisit` ; `associe` :
  ? P3 (deux lectures, pas de ⊘), comme les autres codes du médecin traitant.
- D5 et D6, visite justifiée : ? P7 (MVR et MD) ; MD en « Non ajoutée : voir « À vérifier » » (relecture de la tâche 6, point 3) ; ni MD ni IK sur la ligne. D11 : de même avec la SNP, sans MVR (seconde relecture de la tâche 6, point 5) ; pour `mt` de 8 h à 20 h, la MD et ses IK sur la ligne (tâche 7, section 0) ; de 20 h à 21 h, la MDN et ses IK quand la demande est venue entre 19 h et 7 h, P24 sinon (tâche 7, ronde 1).
- `relation` = `a-preciser` avec `adresse` ≠ `non` : ? Précise la relation (A23).

### E. Garde régulée (`garde` = oui)

Le médecin facture « la consultation (visite) de référence à tarif opposable » et une majoration
spécifique (NGAP p. 90). Toujours : ⊘ MD (et MDN, MDI, MDD), MHP, F (ou MN, MM) ; dispense d'avance
des frais (« Les assurés bénéficient, pour les actes réalisés dans le cadre de la permanence des
soins régulée, d'une dispense d'avance des frais », JO p. 79) ; ? pas avec les forfaits de régulation
dans la même plage horaire (NGAP p. 91) ; IK : ligne si dues (§ 3) et la visite justifiée ; non justifiée, IK en « Non ajoutée », deux lectures (§ 3, « Les IK » ; NGAP p. 90-91, art. 22-3 ; relecture de la tâche 6, point 1).

| n° | Situation | Cotation attendue | Sources |
|---|---|---|---|
| E1 | Cabinet, `heure` ∈ {`20-21`, `21-24`, `6-8`}, `jour` = `ouvre` (du lundi au vendredi) | **G + CRN = 72,50 €** | NGAP p. 90 ; JO p. 179 |
| E2 | Cabinet, `0-6`, `jour` = `ouvre` (du lundi au vendredi) | **G + CRM = 81,50 €** | idem |
| E3 | Cabinet, dimanche ou férié, `jour` ou `19-20` | **G + CRD = 56,50 €** | idem |
| E4 | Cabinet, samedi après midi ou pont, `jour` ou `19-20` | **G + CRS = 56,50 €** | NGAP p. 90 ; relevé jo-decision-uncam-2025-03-19-art-2 ; TAR p. 21 |
| E5 | Visite, `premier`, `20-21`, `21-24`, `6-8`, `jour` = `ouvre` (du lundi au vendredi) | **VG + VRN = 82,50 €** | NGAP p. 90 ; JO p. 188 ; TAR p. 20-21 |
| E6 | Visite, `premier`, `0-6`, `jour` = `ouvre` (du lundi au vendredi) | **VG + VRM = 96,00 €** | idem |
| E7 | Visite, `premier`, dimanche ou férié, de jour | **VG + VRD = 66,50 €** | idem |
| E8 | Visite, `premier`, samedi après midi ou pont, de jour | **VG + VRS = 66,50 €** | idem |
| E9 | Samedi, ou jour de pont, de nuit (`samedi-matin` de 0 h à 8 h, `0-6` ou `6-8` ; `samedi-aprem`, `20-21` ou `21-24` ; toute tranche de nuit un jour de pont), au cabinet ou en visite | **non couvert** : P4 (CRN, CRM, VRN, VRM contre CRS, VRS, qui valent pour le « samedi » sans heures ; TAR p. 20-21 donne leurs montants, sans ordre ni note qui départage). Le samedi de 0 h à 8 h y entre à la ronde 2 (décision du contrôleur ; il était en E1, E2, E5, E6) | NGAP p. 90 ; TAR p. 20-21 |
| E10 | Dimanche ou férié, de nuit | **non couvert** : P4 | NGAP p. 90 |
| E11 | Visite, `rangDomicile` ≠ `premier` (patient suivant du même déplacement) | `famille` : G ; `etablissement`, `etablissement-au-dela` : VG ; `famille-au-dela` : aucune ligne ; jamais d'IK ; ⊘ la majoration de garde (« la majoration ne peut être facturée qu'une seule fois ») | NGAP p. 90, p. 77, p. 23 |
| E12 | Visite, `rangDomicile` = `a-preciser` | VG = 30,00 € ; ? Précise le rang (la majoration de garde et les IK l'attendent) | NGAP p. 90 |
| E13 | E1 à E8 avec un enfant de moins de 6 ans, ou 81 ans et plus `sans-mt` (S1) | + MEG ou + MOP, 5,00 € | NGAP p. 31 et p. 48 (aucun texte ne les écarte) |
| E15 | Garde régulée avec un acte qui change la consultation (`examen-enfant`, `apres-hospit`, `deprescription`, `dossier`, `imt`, `ccp`, `visite-longue`, `soins-palliatifs`) | **non couvert** : la majoration spécifique accompagne « la consultation (visite) de référence » (NGAP p. 90) (tâche 5, famille 4) | NGAP p. 90 ; JO p. 122 |
| E16 | Précisions de la famille 4 : ⊘ MHP toujours ; ⊘ MN, MM ou F au cabinet selon le moment (F aussi le samedi après midi au cabinet, note 3 de F) ; en visite, ⊘ la forme de MD du moment (MDN, MDI, MDD, ou MD un jour de pont) ; E11 : ⊘ VRN, VRM, VRD ou VRS ; la dispense d'avance des frais est portée par la saisie des codes CRx et VRx (« tiers payant obligatoire ») et un « ? » qui rappelle aussi les forfaits de régulation | — | NGAP p. 90-91 ; JO p. 79 |
| E14 | E1 à E8 + acte `ecg` | + DEQP003 (14,77 € S1 / 13,81 € S2), sans majoration de garde sur l'acte | LAP p. 20 (point 3, et « les majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques ») ; ? DEQP003 admet F, P, S, U (V85 l. 3984), modificateurs d'urgence de nuit et du dimanche : non portés au lot 1 (N5) |

### F. Horaires de la permanence des soins, sans régulation (`garde` = non)

Visites : premier patient (`rangDomicile` = `premier`), sauf F21 et F22. Un patient suivant du même
déplacement, **en urgence**, la nuit, le dimanche ou un jour férié, sans régulation : **non couvert**
(aucun texte ne dit quelle majoration d'urgence suit les patients suivants de l'art. 16 et de
l'art. 13.1). Sans urgence : F21, F22 ; le samedi après midi et un jour de pont, de jour : F13 (et
B21 le jour de pont, MD aussi au 2e et 3e patient de l'établissement) (relecture de la famille 4 de la tâche 5).
IK : ligne si dues (§ 3), au premier patient seulement.

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| F1 | Cabinet, nuit (`20-21`, `21-24`, `0-6`, `6-8`), tout jour, `urgence` = non | **G + MHP = 35,00 €** | — | NGAP p. 91 ; JO p. 184 ; JO p. 80 |
| F2 | Cabinet, dimanche ou férié, de jour, `urgence` = non | **G + MHP = 35,00 €** | — | idem |
| F3 | Cabinet, `20-21`, `21-24`, `6-8`, hors dimanche et férié, `urgence` = oui, `appel19h7h` = oui | **G + MN = 65,00 €** | ⊘ MHP ; le samedi soir, hors garde : MN, F ne valant que pour le médecin « de garde au cabinet » (JO p. 180, note 3) ; un « ? » dit qu'un médecin de garde répond « oui » à `garde` (alors P4, non couvert) (relecture de la famille 6) | NGAP p. 24 ; JO p. 179 ; JO p. 80 |
| F4 | Cabinet, `0-6`, hors dimanche et férié, urgence, appel entre 19 h et 7 h | **G + MM = 70,00 €** | ⊘ MHP | idem |
| F5 | Cabinet, dimanche ou férié, de jour, `urgence` = oui | **G + F = 49,06 €** | ⊘ MHP | idem |
| F6 | Cabinet, nuit, `urgence` = oui, `appel19h7h` = non | G + MHP = 35,00 € | ⊘ MN, MM (« ces actes ne donnent lieu à majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures ») | NGAP p. 24, p. 91 |
| F7 | Visite justifiée, `20-21`, `21-24`, `6-8`, `jour` ∈ {`ouvre`, `samedi-matin`, `pont`}, `appel19h7h` = oui, `urgence` = non | **VG + MDN = 75,00 €** ; + IK si dues | ⊘ MHP | NGAP p. 29, p. 91 ; JO p. 188 ; JO p. 80 |
| F8 | Visite justifiée, `0-6`, `jour` ∈ {`ouvre`, `samedi-matin`, `pont`}, appel entre 19 h et 7 h, sans urgence | **VG + MDI = 80,00 €** ; + IK si dues | ⊘ MHP | idem |
| F9 | Visite justifiée, dimanche ou férié, de jour, sans urgence | **VG + MDD = 59,10 €** ; + IK si dues | ⊘ MHP | NGAP p. 29 ; JO p. 188 ; JO p. 80 |
| F10 | Visite non justifiée, nuit ou dimanche, sans urgence | **VG + MHP = 35,00 €** ; pas d'IK | — | NGAP p. 91, p. 19 |
| F11 | Visite justifiée et urgente : nuit (`ouvre`, `samedi-matin` ou `pont`, appel entre 19 h et 7 h) ou dimanche et férié de jour | selon `choixMajoration` : `urgence` → **VG + MN = 65,00 €**, **VG + MM = 70,00 €** ou **VG + F = 49,06 €**, IK en « Non ajoutée : voir « À vérifier » » et « ? » (deux lectures, voir § 3, « Les IK ») (relecture de la famille 4 de la tâche 5 ; relecture de la tâche 6, point 3) ; `deplacement` → **VG + MDN = 75,00 €**, **VG + MDI = 80,00 €** ou **VG + MDD = 59,10 €**, + IK si dues ; `a-preciser` → VG = 30,00 €, sans IK | ⊘ MHP ; ? P5 | NGAP p. 24, p. 29 (3), p. 19 ; JO p. 80 |
| F12 | Visite justifiée, nuit, `appel19h7h` = non | **VG = 30,00 €** ; pas d'IK | ⊘ MD et MHP (« Non ajoutée : voir « À vérifier » ») et ? P24 : la MD, si elle est due (lecture A), exclut la MHP (JO p. 80) ; sinon, la MHP (lecture B) ; la ligne porte la visite, que les deux facturent (M12 ; tâche 5, famille 6 ; VG + MHP avant) ; avec `urgence` = oui : ⊘ MN, MM (comme F6) (tâche 5, famille 4) | NGAP p. 29, p. 91 ; JO p. 80 |
| F13 | Samedi après midi ou pont, de jour, sans régulation, au cabinet ou en visite non justifiée ; les patients suivants aussi (`famille` : G ; `etablissement`, `etablissement-au-dela` : VG) (relecture de la famille 4 de la tâche 5) | G ou VG = 30,00 € | ? MHP et F : P9 (en visite, MHP seule) ; visite justifiée : B20, B21 ; le samedi, 2e ou 3e patient de l'établissement, visite justifiée : VG + MDD (comme F22 et B20 ; NGAP p. 29, 4) | JO p. 180, notes (2) et (3) ; TAR p. 24, note (4) (même phrase que la note (3) du JO) |
| F14 | Samedi après midi, de nuit (`20-21`, `21-24`), visite justifiée | **non couvert** : P4 (MDN contre MDD) | — | NGAP p. 29 ; JO p. 188, note (2) |
| F15 | Dimanche ou férié, de nuit, avec urgence ou visite justifiée | **non couvert** : P4 (sans urgence ni visite justifiée : G ou VG + MHP, F1 et F10, MHP valant pour « dimanche et nuit ») | — | NGAP p. 24, p. 29 ; JO p. 184 |
| F16 | Visite justifiée en montagne, nuit ou dimanche (et le samedi après midi : MDD contre MDM, même silence (tâche 5, famille 4)) | **non couvert** : P8 | — | NGAP p. 29 |
| F17 | F1 à F12 avec un enfant de moins de 6 ans, ou 81 ans et plus `sans-mt` (S1) | + MEG ou + MOP, 5,00 € | — | NGAP p. 31, p. 48 |
| F19 | Visite non justifiée, urgente : nuit (appel entre 19 h et 7 h) ou dimanche et férié de jour (la carte n'en avait pas de ligne (tâche 5, famille 4)) | **VG + MN = 65,00 €**, **VG + MM = 70,00 €** ou **VG + F = 49,06 €** ; pas d'IK | ⊘ MHP | NGAP p. 24 (« les actes effectués la nuit ou le dimanche… donnent lieu… à une majoration » ; 14 A 1 : « Visites du dimanche… visites de nuit ») ; JO p. 179 |
| F21 | Patient suivant (`famille`, `etablissement`, `etablissement-au-dela`), la nuit, le dimanche ou un jour férié, sans régulation, sans urgence (et, en établissement, sans visite justifiée qui ouvre F22) | **G + MHP = 35,00 €** (`famille`) ; **VG + MHP = 35,00 €** (établissement, 4e patient et plus compris) ; `famille-au-dela` : aucune ligne (B8) | ⊘ VG, MD comme B7 à B10 | NGAP p. 91 (22-4 : « Les consultations et visites non régulées ») ; NGAP p. 77, p. 23 (relecture de la famille 4 de la tâche 5) |
| F22 | 2e ou 3e patient de l'établissement (`etablissement`), visite justifiée, sans urgence, la nuit (appel entre 19 h et 7 h, hors dimanche), le dimanche de jour, ou le samedi après midi de jour (règle nationale, comme B20 ; tâche 5, famille 5, section 0) | **VG + MDN = 75,00 €**, **VG + MDI = 80,00 €** ou **VG + MDD = 59,10 €** (le samedi après midi : **VG + MDD = 59,10 €**) ; pas d'IK | ⊘ MHP ; ? trois par déplacement ; ? motif au service médical ; appel hors de 19 h-7 h : VG, ⊘ MD et MHP, ? P24 (comme F12) ; samedi soir, dimanche de nuit : P4 ; montagne : P8 | NGAP p. 29 (14.2, 4 : « pour chaque patient dans la limite de trois par déplacement » ; 14.2, 1) ; JO p. 188 ; le samedi après midi, JO p. 188, note (2) (« La majoration MDD s'applique à partir du samedi midi pour la visite à domicile justifiée »), et NGAP p. 29 (14.2, 4) (relecture de la famille 4 de la tâche 5) |
| F20 | VL ou VSP dues, la nuit, le dimanche, un jour férié ou le samedi après midi (garde ou non) | **non couvert** : aucun texte ne dit quelle majoration de nuit, du dimanche ou de garde s'y ajoute (tâche 5, famille 4) | — | NGAP p. 43-44, p. 29, p. 90 |
| F18 | F1 à F12 + acte `ecg` | + DEQP003, sans majoration sur l'acte | ? DEQP003 admet F, P, S, U (V85 l. 3984) : non portés au lot 1 (N5) | LAP p. 20 |

### G. Examens obligatoires de l'enfant (acte `examen-enfant`)

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| G1 | `examenEnfant` = `coe-8j`, `coe-8-10m` ou `coe-23-25m`, âge `0-5` | **COE = 60,00 €** | ⊘ G, MEG ; ? certificat de santé adressé à la PMI sous huit jours ; ? premier examen : assurance maternité | NGAP p. 32-33 ; JO p. 186 ; MG p. 2 |
| G2 | `autre`, moins de 6 ans | **COD = 35,00 €** | ⊘ G, MEG ; ? l'examen est l'un de ceux de l'article R. 2132-1 du code de la santé publique (non fourni, N9) | NGAP p. 32 ; JO p. 182 ; MG p. 1 |
| G3 | `autre`, `6-15` | **COB = 30,00 €** | ⊘ G ; ? idem | NGAP p. 32 ; JO p. 182 ; MG p. 1 |
| G4 | `autre`, `16-25` | **deux cotations possibles** (même montant) : COB = 30,00 € ou G = 30,00 € | ? P20 (« 6 à 18 ans ») | NGAP p. 32 ; MG p. 1 |
| G5 | Un `coe-…` avec un âge de 6 ans ou plus | G (pas de COE) | ⊘ COE (fenêtres de l'examen) | NGAP p. 32 |
| G6 | À domicile ou en téléconsultation | **non couvert** (texte muet sur le lieu : le texte dit « consultations ») | — | NGAP p. 32 |
| G7 | COE, COD ou COB + un acte des points 3, 9, 10, 11 | seul l'acte le plus élevé (I22) | — | LAP p. 20-22 ; NGAP p. 15 ; LAP p. 173 |
| G8 | `autre`, 26 ans et plus | G = 30,00 € | ⊘ COB (« Examens obligatoires de l’enfant de 6 ans et plus ») (relecture de la famille 3 de la tâche 5) | NGAP p. 227 ; JO p. 182 |

### H. Consultations longues et très complexes

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| H1 | Cabinet, `mt`, 80 ans ou 81 ans et plus, `apres-hospit`, `hospitDelai` ∈ {`30j`, `45j`}, sans MSH ni MIC possible (`hospitMotif` = `autre`, ou `severe` à `45j`) | **GL1 = 60,00 €** | ⊘ G ; ? une fois par an ; ? une seule de GL1, MIC, MSH par séjour ; à 80 ans : **G = 30,00 €**, ⊘ GL1 (« Non ajoutée : voir « À vérifier » »), ? P11 (M12 ; tâche 5, famille 6 ; avant : GL1, comme le mémo) | NGAP p. 41 ; JO p. 187, p. 126 ; MG p. 6 |
| H2 | Idem, `hospitMotif` = `severe`, `30j`, S1 | **deux cotations possibles** : GL1 = 60,00 € ou G + MSH = 53,00 € ; à 80 ans : **G + MSH = 53,00 €**, ⊘ GL1, ? P11 (M12 ; tâche 5, famille 6) | ? « Pour une même hospitalisation une seule cotation GL1 ou MIC ou MSH » | NGAP p. 41, p. 52 ; JO p. 126 |
| H3 | Idem, `insuffisance-cardiaque`, `30j` ou `45j`, S1 | deux cotations possibles : GL1 = 60,00 € ou G + MIC = 53,00 € ; à 80 ans : G + MIC, ⊘ GL1, ? P11 | idem | NGAP p. 41, p. 52 |
| H4 | `mt`, moins de 80 ans, `severe`, `30j`, S1 | **G + MSH = 53,00 €** | ⊘ GL1 (80 ans) | NGAP p. 52-53 ; JO p. 174 |
| H5 | `mt`, `insuffisance-cardiaque`, délai ≤ fin du 2e mois, S1, moins de 80 ans (ou 80 ans et plus à `2mois`) | **G + MIC = 53,00 €** | — | NGAP p. 52 |
| H6 | H4 ou H5 en S2 | G + MSH (ou MIC) si `c2s` = oui ; sinon G | ⊘ MSH, MIC (S2 hors C2S) | NGAP p. 51 |
| H7 | `apres-hospit` avec `relation` ∉ {`mt`, `a-preciser`}, ou `hospitDelai` = `plus` | G | ⊘ GL1, MSH, MIC (« le médecin traitant » ; délais de 30 jours, 45 jours, fin du 2e mois) ; `a-preciser` : ? Précise la relation | NGAP p. 41, p. 52 |
| H8 | `mt`, 80 ans ou plus, `deprescription` | **GL2 = 60,00 €** | ⊘ G ; ? au moins 10 lignes de traitement ; ? bilan de médication en pharmacie ; ? une fois par an ; à 80 ans : **G = 30,00 €**, ⊘ GL2, ? P11 (M12 ; tâche 5, famille 6) | NGAP p. 42 ; MG p. 6 ; JO p. 187, p. 126 |
| H8 bis | `deprescription` avec `relation` ∈ {`autre-mt`, `sans-mt`, `choisit`}, ou moins de 80 ans | G = 30,00 € | ⊘ GL2 (« réservée au médecin traitant » ; « plus de 80 ans ») ; `associe` : ? P3 (deux lectures, pas de ⊘) ; à 80 ans : P11 (relecture de la famille 3 de la tâche 5) | NGAP p. 42 ; JO p. 126 ; JO p. 18-19 |
| H9 | `dossier` = `apa`, `mt`, 80 ans ou plus | **deux cotations possibles** (même montant) : GL3 = 60,00 € ou MPH = 60,00 € (CCE) ; à 80 ans : **MPH = 60,00 €**, ⊘ GL3, ? P11 (la MPH est due dans les deux lectures ; M12 ; tâche 5, famille 6) | ⊘ G ; ? une seule de GL3 ou MPH par patient ; ? P12 | NGAP p. 42, p. 69 ; JO p. 126 ; MG p. 4, p. 6 |
| H10 | `dossier` = `apa`, autre relation ou moins de 80 ans | **MPH = 60,00 €** (saisie : CCE) | ⊘ G, MEG (moins de 6 ans), MCG ; ? « Pour une même demande APA, la majoration MPH ne peut être facturée si une GL3 a été facturée » | NGAP p. 69 ; JO p. 126 ; MG p. 4 ; JO p. 187 |
| H11 | `dossier` = `mdph` | **MPH = 60,00 €** (CCE) | ⊘ G, MEG (moins de 6 ans), MCG ; ? premier dépôt, certificat complet (pas le certificat simplifié, ni les seuls volets ORL ou ophtalmologique) ; ? une fois par patient ; `mt`, 80 ans et plus, S1 : ? MOP : P2 (la MPH du certificat MDPH n'est pas réservée au médecin traitant ; seconde relecture de la tâche 6, point 3) | NGAP p. 68-69 ; MG p. 4 ; NGAP p. 48 |
| H12 | `dossier` = `changement-mt` | **MPH = 60,00 €** (CCE) | ⊘ G, MEG (moins de 6 ans), MCG ; ? handicap sévère (aidant nécessaire) ; ? « L'ancien et le nouveau médecin traitant facturent chacun la MPH » | NGAP p. 69 ; MG p. 4 |
| H13 | GL1-3, MPH, IMT, CCP à domicile (quand le code serait dû au cabinet) | **non couvert** (texte muet sur le lieu ; à domicile, la VL existe) | IMT : le message renvoie à la visite longue, raison « première visite, patient en ALD » (B15 ; NGAP p. 44, art. 15.2.3 d ; tâche 5, famille 4, section 0) | NGAP p. 41-44 ; CCP : NGAP p. 31 (« La consultation de santé sexuelle… ») ; IMT : NGAP p. 83 (relecture de la famille 3 de la tâche 5 : règles posées) |
| H14 | GL1-3, MPH, IMT + un acte des points 3, 9, 10, 11 (ECG, articulation, DIU, spirométrie) | seul l'acte le plus élevé (I22) ; GL1 ou GL2 à 80 ans avec un acte technique : **non couvert** (P11 : lecture A, la consultation longue et seul l'acte le plus élevé ; lecture B, G et l'acte ; pas de part commune ; tâche 5, famille 6) | — | LAP p. 20-22 ; NGAP p. 15 ; LAP p. 173 ; JO p. 122 |
| H15 | GL1-3, MPH, IMT + frottis ou biopsie | **non couvert** : P14 | — | LAP p. 20 |

H4 à H7 : ⊘ GL1 avant 80 ans, quel que soit le séjour (NGAP p. 41 ; JO p. 126), comme le font les
fiches (relecture de la famille 1 de la tâche 5).

### I. Actes techniques

Avec la consultation de référence (G, ou VG + MD pour l'ECG) :

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I1 | `ecg` | **G + DEQP003 = 44,77 € (S1) / 43,81 € (S2)** | — | LAP p. 20 (point 3) ; A24 p. 44 |
| I2 | `frottis`, `frottisDepistage` = oui | **G + JKHD001 = 43,00 € (S1) / 39,96 € (S2)** | ? recommandations de la HAS (N8) | LAP p. 20 (point 5) ; A24 p. 160 |
| I3 | `frottis`, `frottisDepistage` = non | **G = 30,00 €** | ⊘ JKHD001 (seul l'acte le plus élevé : 30,00 € contre 13,00 € ou 9,96 €) | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 |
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
| I16 | `spirometrie`, `spiroBpco` = oui (26 ans et plus : la question ne se pose pas avant) | **G + GLQP012 = 71,87 € (S1) / 68,80 € (S2)** | ? un cumul par an et par patient | LAP p. 21-22 (point 11) ; A24 p. 93 |
| I17 | `spirometrie`, `spiroBpco` = non, ou patient de moins de 26 ans (tâche 7, ronde 1) | **GLQP012 = 41,87 € (S1) / 38,80 € (S2)**, seul | ⊘ G (seul l'acte le plus élevé, contre G seul : P27), et avec lui ses majorations, quelles qu'elles soient (pas de majoration NGAP sur un acte CCAM) | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 |
| I18 | Tout acte de I1 à I16 avec MEG ou MOP ouverts | la majoration reste sur G | — | NGAP p. 15 (majorations NGAP, pas sur la CCAM) |

**I19. L'ECG et un autre acte de la CCAM** (avec ou sans consultation) : « en cas d'actes multiples
dans le même temps, les règles de cumul telles que prévues au paragraphe B ci-dessous s'appliquent
sans cumul possible avec les honoraires de la consultation ou de la visite » (LAP p. 20, point 3) ;
paragraphe B : « L'association de deux actes au plus… L'acte dont le tarif hors modificateurs est le
plus élevé, est tarifé à taux plein, le second est tarifé à 50% de sa valeur » (LAP p. 22) ; codes
association : « Le code 1 signifie que l'acte est tarifé à 100 %. Le code 2 signifie que l'acte est
tarifé à 50 %. » (LAP p. 25). Donc ⊘ G (et MEG, MOP, qui ne vont pas sur un acte CCAM), l'acte au tarif
le plus élevé à 100 % (code 1), l'autre à 50 % (code 2). Un acte qui ne serait pas noté avec la
consultation seule (le frottis hors dépistage, I3 ; QZJA002, QZLA004, I50) compte : le point 3 compte les
actes faits dans le même temps, et « non noté avec la consultation seule » est la logique de l'article
11 A, que la phrase du point 3 écarte pour l'ECG ; leur « ? » est une information (relecture de la
famille 6). L'ablation simple de stérilet (JKGD004, sans tarif) est contestée : I49. Montants (tarifs de l'A24, colonne « au
01/07/25 » ; arrondi des 50 % : P15) :

| Avec l'ECG | Acte à 100 % (code 1) | Acte à 50 % (code 2) | S1 | S2 |
|---|---|---|---|---|
| frottis | DEQP003 | JKHD001 (6,50 € / 4,98 €) | 21,27 € | 18,79 € |
| biopsie | QZHA001 | DEQP003 (7,39 € / 6,91 €) | 28,82 € | 27,40 € |
| ponction, membre supérieur | MZHB002 | DEQP003 | 37,49 € | 28,40 € |
| ponction, membre inférieur | NZHB002 | DEQP003 | 37,49 € | 30,42 € |
| évacuation, membre supérieur | MZJB001 | DEQP003 | 90,99 € | 90,51 € |
| évacuation, membre inférieur | NZJB001 | DEQP003 | 70,39 € | 55,55 € |
| injection, membre supérieur | MZLB001 | DEQP003 | 34,69 € | 34,21 € |
| injection, membre inférieur | NZLB001 | DEQP003 | 39,59 € | 39,11 € |
| infiltration, rachis | LHLB001 | DEQP003 | 43,09 € | 42,61 € |
| pose ou changement de DIU | JKLD001, JKKD001 | DEQP003 | 45,79 € | 45,31 € |
| ablation de DIU (préhension) | JKGD001 | DEQP003 | 70,09 € | 69,61 € |
| spirométrie | GLQP012 | DEQP003 | 49,26 € | 45,71 € |

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I20 | Deux actes de la CCAM sans ECG, avec la consultation (DIU + frottis, deux infiltrations de sites différents…) | **non couvert** : P13 | — | LAP p. 20, p. 22, p. 25 |
| I21 | Le même acte deux fois (deux genoux) | **non couvert** (le moteur ne porte pas de quantité par code : M3) | ? LAP p. 12 (art. I-10 : « coder deux fois l'acte en respectant les règles d'association ») | LAP p. 12 |

**I22. Une consultation qui n'est pas « de référence ou coordonnée », et un acte des points 3, 9, 10
ou 11** (ECG, articulation, DIU, spirométrie). Ces dérogations exigent « la consultation (visite) de
référence ou coordonnée » (LAP p. 20-22) ; la consultation de référence est G (VG pour la visite)
(JO p. 122, art. 74). CCP, COE, COD, COB, GL1-3, IMT, MPH, VL et VSP n'en sont pas : pas de cumul,
« Seul l'acte dont les honoraires sont les plus élevés est noté sur la feuille de maladie » (NGAP
p. 15, art. 11 A ; LAP p. 173). Qui l'emporte (tarifs du § 3 ; aucune égalité) :

| Consultation (tarif) | L'acte l'emporte | La consultation l'emporte |
|---|---|---|
| COE, GL1, GL2, GL3, IMT, MPH, VL, VSP (60,00 €) | MZJB001 (83,60 €), JKGD001 (62,70 €) ; NZJB001 en S1 (63,00 €) | NZJB001 en S2 (48,64 €) et tous les autres |
| CCP (47,50 €) | MZJB001, NZJB001 (63,00 € / 48,64 €), JKGD001 | DEQP003, MZHB002, NZHB002, MZLB001, NZLB001, LHLB001 (35,70 €), JKLD001 et JKKD001 (38,40 €), GLQP012 (41,87 € / 38,80 €) |
| COD (35,00 €) | LHLB001 (35,70 €), JKLD001, JKKD001, GLQP012, MZJB001, NZJB001, JKGD001 | DEQP003, MZHB002 (30,10 € / 21,49 €), NZHB002 (30,10 € / 23,51 €), MZLB001 (27,30 €), NZLB001 (32,20 €) |
| COB (30,00 €) | MZHB002 et NZHB002 en S1 (30,10 €), NZLB001 (32,20 €), LHLB001, JKLD001, JKKD001, GLQP012, MZJB001, NZJB001, JKGD001 | DEQP003, MZLB001 (27,30 €), MZHB002 et NZHB002 en S2 |

Quand l'acte l'emporte, la consultation et ses majorations NGAP sortent (« Par extension, les
majorations prévues à la NGAP ne peuvent pas être appliquées à des actes techniques figurant à la
CCAM », NGAP p. 15). À domicile, la VL ou la VSP gardent la MD quand elles l'emportent ; quand l'acte
l'emporte à domicile : B23 (non couvert).

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I23 | Une consultation non de référence + frottis ou biopsie (« avec ceux de la consultation », LAP p. 20, points 5 et 6) | **non couvert** : P14 | — | LAP p. 20 |
| I24 | G avec une majoration complexe ou très complexe (MSH, MIC, MIS, PIV) + un acte de la CCAM | **non couvert** : P14 | — | LAP p. 20 ; NGAP p. 51, p. 72 |
| I25 | acte `teleexpertise-donnee`, `lieu` = `sans-patient` | **TE2 = 23,00 €**, seul ; avec RQD : « coche l'un des deux » (hors champ) ; avec un autre acte : hors champ (acte fait en présence du patient) ; au cabinet, à domicile, en téléconsultation : ⊘ TE2 (« réalisée en dehors de la présence du patient ») | sans cumul (« sans cumul possible avec aucun acte ou majoration de la NGAP, majoration conventionnelle ou acte de la CCAM ») ; ? hors de la présence du patient ; ? quatre par an, par médecin requis, pour un même patient ; ? réponse dans un délai de 7 jours ; ? compte-rendu au requérant et au médecin traitant | NGAP p. 36-37 ; JO p. 187 |
| I26 | acte `teleexpertise-demandee`, au cours d'une consultation, d'une visite ou d'une téléconsultation (consentement recueilli) ; ou seul, `lieu` = `sans-patient` | **G + RQD = 40,00 €**, **VG + RQD** (+ MD, IK), **TCG + RQD = 35,00 €** ; sans le patient : **RQD = 10,00 €** (relecture de la famille 3 de la tâche 5) ; consultation ou visite barrée (téléconsultation hors parcours, C3 ; 4e patient d'une famille, B8) : aucune ligne, ⊘ RQD « La demande reste facturable seule : choisis « sans le patient ». » (NGAP p. 39-40 ; tâche 5, famille 4, section 0) ; `lieu` = `sans-patient` sans acte coché : « Sans le patient : coche la téléexpertise donnée ou la demande de téléexpertise. » | ? quatre par an et à tarif opposable, par médecin requérant, pour un même patient (P26 : tranché, tâche 5, famille 6) ; ? demande rapportée au dossier et au DMP | NGAP p. 39-40 ; JO p. 170 et p. 172 ; TAR p. 7 |
| I27 | `frottis`, `diu`, `biopsie`, `spirometrie` à domicile ; tout acte technique en téléconsultation | **non couvert** | — | — |

**Sutures, implant contraceptif et ablation simple de DIU** (ronde 1 bis, revue en ronde 2 ; codes et
libellés : § 3, CCAM). Aucun de ces actes n'est dans les dérogations de cumul (LAP p. 20-22, points 1
à 13) : avec la consultation, « Seul l'acte dont les honoraires sont les plus élevés est noté sur la
feuille de maladie » (NGAP p. 15, art. 11 A ; LAP p. 173), la consultation comptée seule,
sans ses majorations (P27, tranché pour les majorations de la NGAP), et quand l'acte l'emporte, la
consultation sort avec ses majorations (« les majorations prévues à la NGAP ne peuvent pas être
appliquées à des actes techniques figurant à la CCAM », mêmes pages). Un acte seul ne porte pas de
code association (LAP p. 25 : les codes association disent le taux d'un acte dans une association).

**Contexte couvert** (I28 à I48, I50) : au cabinet, à tout jour et toute heure, en garde régulée ou
non, adressé ou non (SAS, 15, MCU) ; consultation G (CCP aussi pour l'implant, I47) ; aucun autre acte
coché que `ecg` (I50) et `adressage-4j` (MUT) ; `soinsUrgence` = non (pour l'implant, la question ne
paraît que pour un retrait ou un changement, la nuit, le dimanche ou un jour férié : seul QZGA002 y
admet des modificateurs d'urgence). L'acte est comparé à G seul : 30,00 € (P27). Avec CRN, CRM, CRD, CRS,
MHP, MUT ou MCU (P27 par analogie), quand l'acte vaut moins que G et cette majoration, l'ordre change
selon la lecture : **non couvert** (relecture de la tâche 6, point 3 ; P27). La MHP y compte (pour le
non couvert comme pour le « ? » par analogie) quand G la porterait : sans urgence, ou pour un acte urgent
la nuit dont la demande est venue hors de 19 h à 7 h (ni MN ni MM : « ces actes ne donnent lieu à
majoration que si l'appel au praticien a été fait entre 19 heures et 7 heures », NGAP p. 24) ; pas quand
G porterait MN ou MM (urgence la nuit, demande entre 19 h et 7 h) ou F (urgence le dimanche ou un jour
férié), qui excluent la MHP (NGAP p. 91) (tâche 7 ; ronde 1).

**Contexte de M** (ligne M, modificateur de la CCAM, I29 à I40) : `soinsUrgence` = oui ; au cabinet
(la suture « au domicile du patient », que M couvre aussi « par exception », reste hors du lot 1 :
I52) ; un jour ouvré (`jour` ∈ {`ouvre`, `samedi-matin`}), `heure` ∈ {`jour`, `19-20`} (la garde régulée
ne s'y pose pas) ; sans ECG ; un code de suture qui l'emporte sur G seul dans les deux grilles (tous
sauf QZJA002, I42) et qui porte M dans sa liste (les douze : § 3). La ligne M (26,88 €, les deux
grilles ; LAP p. 183, V85 l. 30783) suit celle de l'acte : « modificateur M, à porter sur la ligne de
l'acte » ; jamais sur G, et G n'est pas facturé. Toute ligne M porte : ? « soins d'urgence faits au
cabinet… après examen en urgence » (LAP p. 17) : aucun texte ne définit cette urgence ; la définition
de la rubrique « Urgence » (V85 l. 30766-30767 ; LAP p. 16) vise un acte « réalisé soit, entre 20 heures
et 8 heures soit, le dimanche ou un jour férié », ou l'établissement de santé, pas le cabinet en
journée : elle ne peut pas être celle de M.

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I28 | `suture`, `plaie` = `superficielle-ailleurs`, `moins-3`, `soinsUrgence` = non | **G = 30,00 €** (avec ses majorations) | ⊘ QZJA002 (26,60 € / 24,21 € : seul l'acte le plus élevé) ; soins d'urgence : I42 | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 ; V85 l. 27469 ; A24 p. 246 |
| I29 | `superficielle-ailleurs`, `3-10` | **QZJA017 = 53,95 € (S1) / 40,07 € (S2)**, seul ; contexte de M : **QZJA017 + M = 80,83 € / 66,95 €** | ⊘ G, et avec lui MEG, MOP, MCG, MUT et les majorations de nuit, du dimanche, de garde ou du SAS (pas de majoration NGAP sur un acte CCAM) | NGAP p. 15 ; LAP p. 173, p. 20, p. 17, p. 183 ; V85 l. 27471, l. 30783 ; A24 p. 246 |
| I30 | `superficielle-ailleurs`, `plus-10` | **QZJA015 = 64,29 € / 46,07 €**, seul ; avec M : **91,17 € / 72,95 €** | idem | V85 l. 27473 ; A24 p. 246 |
| I31 | `superficielle-face`, `moins-3` | **QAJA013 = 31,35 €**, seul, même quand G porte MEG, MOP, MCG ou MUT (G seul : 30,00 €, P27) ; avec M : **58,23 €** | idem | V85 l. 27475 ; A24 p. 237 |
| I32 | `superficielle-face`, `3-10` | **QAJA005 = 77,60 € / 58,18 €**, seul ; avec M : **104,48 € / 85,06 €** | idem | V85 l. 27477 ; A24 p. 237 |
| I33 | `superficielle-face`, `plus-10` | **QAJA002 = 86,46 € / 63,31 €**, seul ; avec M : **113,34 € / 90,19 €** | idem | V85 l. 27479 ; A24 p. 237 |
| I34 | `profonde-ailleurs`, `moins-3` | **QZJA016 = 50,99 € / 47,13 €**, seul ; avec M : **77,87 € / 74,01 €** | idem | V85 l. 27486 ; A24 p. 246 |
| I35 | `profonde-ailleurs`, `3-10` | **QZJA012 = 64,29 € / 54,84 €**, seul ; avec M : **91,17 € / 81,72 €** | idem | V85 l. 27488 ; A24 p. 246 |
| I36 | `profonde-ailleurs`, `plus-10` | **QZJA001 = 88,68 € / 68,99 €**, seul ; avec M : **115,56 € / 95,87 €** | idem | V85 l. 27490 ; A24 p. 246 |
| I37 | `profonde-face`, `moins-3` | **QAJA004 = 62,70 €**, seul ; avec M : **89,58 €** | idem | V85 l. 27493 ; A24 p. 237 |
| I38 | `profonde-face`, `3-10` | **QAJA006 = 99,03 € / 83,77 €**, seul ; avec M : **125,91 € / 110,65 €** | idem | V85 l. 27495 ; A24 p. 237 |
| I39 | `profonde-face`, `plus-10` | **QAJA012 = 125,63 € / 99,20 €**, seul ; avec M : **152,51 € / 126,08 €** | idem | V85 l. 27498 ; A24 p. 237 |
| I40 | `profonde-main` (toute longueur ; `plaieLongueur` ne s'affiche pas) | **QCJA001 = 62,70 €**, seul ; avec M : **89,58 €** | idem | V85 l. 27506 ; A24 p. 239 |
| I41 | `superficielle-main` | **non couvert** : modificateur R (+50 %, « un acte sur des plaies ou brûlures de la face ou des mains », LAP p. 18 et p. 184), admis par QZJA002, QZJA017, QZJA015 (V85 l. 27470, 27472, 27474) ; un modificateur en pourcentage demande au moteur une autre forme de ligne : hors du lot 1 (décision du contrôleur, ronde 2) | — | LAP p. 18 ; V85 |
| I42 | `superficielle-ailleurs`, `moins-3`, contexte de M (`soinsUrgence` = oui) | **non couvert**, comme P4 : deux lectures et une seule valide (P27, modificateurs) | ? lecture A, les honoraires de l'acte comprennent M : QZJA002 + M = 53,48 € (S1) / 51,09 € (S2), contre G = 30,00 € : l'acte et M, sans G ; ? lecture B, QZJA002 seul (26,60 € / 24,21 €) contre G : **G = 30,00 €**, QZJA002 n'est pas noté, M non plus | LAP p. 12, p. 17, p. 20, p. 22 ; NGAP p. 15 ; V85 l. 27469, l. 30783 |
| I43 | `plaie` = `autre` (lésion d'un tendon, d'un vaisseau, d'un nerf ou d'un viscère ; plaie pulpo-unguéale ; délabrement de la face ; plaies de natures ou de sièges différents) | **non couvert** (un autre code, ou plusieurs codes associés : P13) | — | V85 l. 27464, l. 27484 ; LAP p. 22 |
| I44 | `plaie` ou `plaieLongueur` = `a-preciser` | **G = 30,00 €** (avec ses majorations) | ? Précise la plaie (nature, siège, longueur) : le code en dépend | M5 |
| I45 | `implant`, `implantGeste` = `pose` | **G = 30,00 €** (avec ses majorations) | ⊘ QZLA004 (18,77 € / 14,92 € : seul l'acte le plus élevé) | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 ; V85 l. 28168 ; A24 p. 247 |
| I46 | `implant`, `ablation-changement` (la nuit, le dimanche ou un jour férié : `soinsUrgence` = non) | **QZGA002 = 41,80 €**, seul | ⊘ G, et avec lui ses majorations (G seul : 30,00 €, P27) | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 ; V85 l. 28170 ; A24 p. 245 |
| I47 | `implant` (pose, retrait ou changement) avec l'acte `ccp` (moins de 26 ans) | **CCP = 47,50 €** | ⊘ QZLA004 ou QZGA002 (seul l'acte le plus élevé : 47,50 € contre 18,77 € ou 41,80 €) | NGAP p. 15, p. 31-32 ; V85 |
| I48 | `implant`, `implantGeste` = `a-preciser` | **G = 30,00 €** (avec ses majorations) | ? Précise le geste | M5 |
| I49 | `diu`, `diuGeste` = `ablation-simple` | la consultation du contexte, avec ses majorations (au cabinet, jour ouvré : **G = 30,00 €**) | ⊘ **JKGD004** (aucun tarif : cellules de tarif vides, V85 l. 18827 ; absent de l'A24) ; avec l'ECG, contesté (relecture de la famille 6) : A, une ablation est faite, les actes sont multiples (point 3, « sans cumul possible avec les honoraires de la consultation ») : l'ECG seul ; B, les règles du paragraphe B tarifent une association d'actes (« L'association de deux actes au plus… peut être tarifée », LAP p. 22) et JKGD004 n'a pas de tarif : G + ECG ; M12 : **DEQP003 = 14,77 € (S1) / 13,81 € (S2)**, seul ; G et ses majorations en « Non ajoutée : voir « À vérifier » » (MHP à côté de MN, MM ou F : « Due dans aucune lecture ») ; le « ? » des deux lectures ne sort que sur cette ligne | V85 l. 18827 ; A24 ; LAP p. 20 ; LAP p. 22 |

**I50. La suture ou l'implant avec l'ECG** (contexte couvert, `soinsUrgence` = non ; sans I41 ni
I42 ; avec soins d'urgence et ECG : I52) : la règle de I19, « sans cumul possible avec les honoraires
de la consultation » (LAP p. 20, point 3) ; l'acte le plus cher à 100 % (code 1), l'ECG à 50 %
(code 2 ; 7,39 € / 6,91 € : arrondi P15). Chaque acte de la table coûte plus que l'ECG dans les deux
grilles. Comme pour le frottis (I19), le total peut être plus bas que G + DEQP003 (44,77 €, I1) :
c'est la règle écrite. QZJA002 et QZLA004 perdent contre G seul : ils ne seraient pas notés avec la
consultation seule, et comptent quand même : le point 3 compte les actes faits dans le même temps (I19 ;
information, relecture de la famille 6). Aucun acte de la table n'a de cumul propre avec la consultation :
le « ? » de l'ECG et d'un second acte y est une information, « les deux actes, sans la consultation », dans
toutes les lectures (ronde 2) ; les montants ci-dessous appliquent le point 3.

| Avec l'ECG | Acte à 100 % (code 1) | S1 | S2 |
|---|---|---|---|
| plaie superficielle hors face et main, moins de 3 cm | QZJA002 | 33,99 € | 31,12 € |
| plaie superficielle hors face et main, 3 à 10 cm | QZJA017 | 61,34 € | 46,98 € |
| plaie superficielle hors face et main, plus de 10 cm | QZJA015 | 71,68 € | 52,98 € |
| plaie superficielle de la face, moins de 3 cm | QAJA013 | 38,74 € | 38,26 € |
| plaie superficielle de la face, 3 à 10 cm | QAJA005 | 84,99 € | 65,09 € |
| plaie superficielle de la face, plus de 10 cm | QAJA002 | 93,85 € | 70,22 € |
| plaie profonde hors face et main, moins de 3 cm | QZJA016 | 58,38 € | 54,04 € |
| plaie profonde hors face et main, 3 à 10 cm | QZJA012 | 71,68 € | 61,75 € |
| plaie profonde hors face et main, plus de 10 cm | QZJA001 | 96,07 € | 75,90 € |
| plaie profonde de la face, moins de 3 cm | QAJA004 | 70,09 € | 69,61 € |
| plaie profonde de la face, 3 à 10 cm | QAJA006 | 106,42 € | 90,68 € |
| plaie profonde de la face, plus de 10 cm | QAJA012 | 133,02 € | 106,11 € |
| plaie profonde de la main | QCJA001 | 70,09 € | 69,61 € |
| pose d'implant | QZLA004 | 26,16 € | 21,83 € |
| retrait ou changement d'implant | QZGA002 | 49,19 € | 48,71 € |

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| I51 | Suture ou implant avec un autre acte de la CCAM que l'ECG (DIU, frottis, deux sutures de codes différents…) | **non couvert** : P13 | — | LAP p. 20, p. 22, p. 25 |
| I52 | Suture ou implant à domicile ; suture avec `soinsUrgence` = oui hors du contexte de M (nuit, samedi après midi, jour de pont, dimanche ou jour férié, ou avec l'ECG) ; retrait ou changement d'implant en urgence la nuit, le dimanche ou un jour férié | **non couvert**. À domicile : M s'y applique « par exception » à la suture faite en urgence par un généraliste (LAP p. 17), mais un acte autre que la visite y ouvre l'indemnité forfaitaire de déplacement ou les IK selon d'autres règles (NGAP p. 18-19 ; ID 3,50 €, JO p. 180 ; P18), que le lot 1 n'écrit pas. En urgence la nuit, le dimanche ou un jour férié : modificateurs F, P, S, U (LAP p. 16-17), hors du lot 1 (N5), et la place de M parmi eux n'est pas dite | — | LAP p. 16-17 ; NGAP p. 18-19 |
| I53 | Suture ou implant avec une autre consultation que G (COE, COD, COB, GL1-3, IMT, MPH ; CCP pour la suture), ou avec un autre acte coché que `ecg` et `adressage-4j` | **non couvert** (seul l'acte le plus élevé vaut aussi ici, I22 ; les paires ne sont pas écrites au lot 1) | — | NGAP p. 15 ; LAP p. 173 ; LAP p. 20 |

### I bis. Précisions écrites en famille 5 (tâche 5)

Ce que la carte ne disait pas, et que les fiches (`actes-techniques.json`, `associations.json`) écrivent ;
rien n'y ajoute d'argent hors d'un texte, et chaque « non couvert » est une règle hors champ qui dit
pourquoi.

- **À domicile, l'ECG** (B13) va avec la visite de référence VG, premier patient seulement, avec ou
  sans MD (le point 3 dit « de la consultation ou de la visite » ; NGAP 14.2, 2 : la MD « peut se
  cumuler » avec l'ECG ; MD n'est pas une condition) ; à toute heure, comme au cabinet (E14, F18).
  Rang `a-preciser` : VG, et « ? Précise le rang » qui nomme l'acte. ECG et geste articulaire ensemble
  à domicile : **non couvert** (le point 3 retire la visite, et un acte autre que la visite ouvre l'ID
  ou les IK selon d'autres règles, comme en I52).
- **À domicile, les gestes articulaires avec la visite : deux lectures** (relecture de la famille 5,
  principe du § 8). Lecture A : les points 9 à 11 ouvrent le cumul avec « la consultation de référence
  ou coordonnée » (LAP p. 21-22), quand le point 3, même liste, même décision, dit « de la
  consultation ou de la visite : la consultation (visite) de référence » ; sans cumul avec la visite,
  « Seul l'acte dont les honoraires sont les plus élevés est noté » (NGAP p. 15), VG comparée seule
  (P27). Lecture B : la consultation de référence comprend la visite (« G (VG pour la visite) », JO
  p. 122, art. 74) : VG, ses majorations, ses IK et l'acte à 100 %. **La ligne porte ce que les deux
  facturent** : VG et ses majorations (et les IK) quand VG vaut au moins l'acte (MZLB001 ; MZHB002 et
  NZHB002 en S2), l'acte seul quand il vaut plus que VG et les majorations VRN, VRM, VRD, VRS, MHP ou
  MVR qu'elle porterait (P27 par analogie : leurs articles ne disent pas « en sus des honoraires » ;
  MZJB001, NZJB001, NZLB001, LHLB001 ; MZHB002 et NZHB002 en S1), avec les IK quand la visite les ouvre (MD et ses formes, MU, garde régulée) : la
  lecture A les facture aussi, l'acte de la CCAM fait à domicile ouvrant l'indemnité forfaitaire de
  déplacement (ID) et les IK, qui se cumulent (« Pour les actes en K, Z, … ou les actes équivalents
  inscrits à la CCAM, l'indemnité horokilométrique se cumule avec les indemnités forfaitaires prévues
  aux paragraphes A et D », NGAP p. 19, art. 13 C) ; le reste en « Ne pas ajouter », raison « Non
  ajoutée : voir « À vérifier » » (l'ID compris, de la seule lecture A), et un « ? » qui donne les deux
  lectures. Une majoration que la visite excluait déjà n'est due dans aucune lecture et le dit : MHP à
  côté de MDN, MDI, MDD, MN, MM ou F (« Due dans aucune lecture : la MDN l'exclut »…), MD à côté de MDM
  (« … : la MDM la remplace ») (tâche 5, famille 6, section 0). Exemple : VG + MD + NZLB001, 8 km en
  plaine (72,20 € et les IK dans la lecture B) donne NZLB001 + IK = 32,20 € + 7,32 € = 39,52 €, ⊘ ID,
  MD, VG ; à 22 h, VG + MDN + NZLB001 donne NZLB001 (+ IK), ⊘ ID, MDN, VG (« Non ajoutée ») et MHP
  (« Due dans aucune lecture : la MDN l'exclut »). **Entre les deux**, quand l'acte vaut plus que VG
  seule et moins que VG et la majoration qu'elle porte (sur sa ligne, ou en « Non ajoutée » : la MHP de
  P24), l'ordre change selon la lecture, comme au cabinet (P27) : **non couvert** (tâche 7, ronde 1 ;
  avant, l'acte seul). Avec VRN (82,50 €), VRM (96,00 €), VRD ou VRS (66,50 €) : NZLB001, LHLB001,
  NZJB001 (63,00 € / 48,64 €), MZHB002 et NZHB002 en S1 (30,10 €), et MZJB001 (83,60 €) avec VRM
  seule ; avec MVR (40,00 €) : NZLB001, LHLB001, MZHB002 et NZHB002 en S1 ; avec MHP (35,00 €) :
  NZLB001, MZHB002 et NZHB002 en S1. Exemple : en garde régulée à 22 h, VG + VRN = 82,50 € contre
  NZLB001 = 32,20 € : non couvert ; MZJB001 (83,60 €) vaut plus : l'acte seul. Une VL ou une VSP due remplace
  VG : le cas sort de la bande et suit B27 (plan 3, tâche 2c).
- **Visite longue ou de soins palliatifs** : avec l'ECG, VL ou VSP, ⊘ DEQP003 (B22) ; avec un geste
  articulaire, B23 suit I22 (relecture de la famille 5) : la VL ou la VSP (+ MD) quand elle vaut plus
  que l'acte, ⊘ l'acte (B27) ; **non couvert** quand l'acte vaut plus qu'elle (MZJB001 ; NZJB001 en S1,
  B23).
- **L'ECG et un second acte** (I19, I50) : sans la consultation ni ses majorations. Quand le second acte a
  son propre cumul avec la consultation (frottis de dépistage, biopsie, gestes articulaires, DIU,
  spirométrie : points 5, 6, 9, 10 et 11), un « ? » à deux lectures (relecture de la famille 5) : la
  restriction est écrite dans l'exception de l'ECG (point 3) ; la ligne ne change pas. Sinon (sutures,
  implant, frottis hors dépistage), une information (relecture de la famille 6, rondes 1 et 2). Second acte à
  préciser (geste, articulation, plaie, longueur, implant, stérilet) : **non couvert** tant qu'il
  n'est pas précisé, avec le message « précise l'acte » (G et l'ECG feraient plus que la règle écrite,
  par exemple pour une injection du membre supérieur). Avec un autre acte coché que `adressage-4j`
  (consultation particulière, téléexpertise…), ou une troisième ligne : **non couvert**. L'ablation
  simple de stérilet, sans tarif, est contestée avec l'ECG : l'ECG seul (I49, relecture de la famille 6) ; avec un autre acte technique que l'ECG, elle compte
  (I20, non couvert).
- **I22 dans les deux sens.** L'acte qui l'emporte sur COE, COD, COB, GL1, GL2, IMT, MPH ou CCP retire
  aussi G (que la consultation retirait) et les majorations de la NGAP. Dossier APA d'un patient de
  80 ans et plus dont on est le médecin traitant (GL3 ou MPH, H9) : l'acte moins cher va en « Ne pas
  ajouter » (« GL3 ou MPH l'emporte »), l'acte plus cher reste seul. COB de 16 à 25 ans (COB ou G,
  G4) avec un acte des points 3, 9, 10 ou 11 : **non couvert** (COB n'est pas de référence, G l'est ;
  les deux cotations ne sont pas écrites).
- **I23 et I24** valent aussi pour les cas à deux cotations (COB de 16 à 25 ans, GL1 ou G + MSH/MIC,
  GL3 ou MPH), et I24 à domicile (VG + MSH ou MIC, ECG ou geste articulaire).
- **Demande de téléexpertise (RQD) et acte technique** : **non couvert** (RQD se facture « en
  complément de l'acte durant lequel le consentement du patient a été recueilli », NGAP p. 40 ; rien
  ne dit comment avec un acte de la CCAM).
- **Implant, CCP et ECG ensemble** : **non couvert** (I47 et I50 ne se combinent pas par un texte).
- **Le « ? » des modificateurs d'urgence F, P, S, U** (E14, F18) se pose sur l'ECG, la nuit, le
  dimanche ou un jour férié, et depuis la tâche 5, famille 6, de la même façon sur JKGD001, MZJB001
  et NZJB001, qui les admettent aussi (V85 l. 18829, 23922, 26243 ; MZJB001 et NZJB001 aussi à
  domicile, quand l'acte reste seul).
- **Le modificateur M** : ligne « M » de la CCAM, nature `majoration` (l'assembleur accepte un code
  d'un seul caractère pour un modificateur ; consigne-fiches.md), rangée après les actes, donc après
  la ligne de l'acte ; rien dans la `saisie` de l'acte (le code de l'acte est le même avec ou sans M).
- **JKGD004** : un code sans tarif (`"tarifs": []`), que l'assembleur n'admet qu'en « Ne pas ajouter »
  (M9).

### K. Actes du cabinet d'après les plaquettes de MG France (14 décembre 2026)

Vingt actes de la CCAM que la plaquette de MG France (MGF, rang 4) cote et que la base n'avait pas, écrits d'après la V85
(libellé, tarifs S1 et S2), datés par l'A24 (colonne « au 01/07/25 », P16) ; fiche `actes-du-cabinet.json`, cas
`k-actes-du-cabinet.json`. Aucun n'est dans les dérogations de cumul (LAP p. 20-22, points 1 à 13) : avec la consultation,
« Seul l'acte dont les honoraires sont les plus élevés est noté » (NGAP p. 15), l'acte comparé à G seule (P27, tranché pour
les majorations « en sus » : MEG, MOP, MCG ; par analogie pour MCU : non couvert quand l'acte vaut moins que G + MCU,
45,00 €).

**Contexte couvert** : au cabinet ; jour ouvré ou samedi matin, de 8 h à 20 h (le contexte du modificateur M) ; adressé par
personne (`adresse` = `non`) ; aucun autre acte coché. Ailleurs, non couvert : à domicile (l'ID ou les IK, NGAP art. 13),
en téléconsultation ou sans le patient, la nuit, le samedi après midi, un jour de pont, le dimanche ou un jour férié
(majorations de la consultation et modificateurs F, P, S, U), adressé par le SAS ou le 15 (SNP, MRT, SHE), avec un autre
acte (paires non écrites ; avec l'ECG ou un autre acte technique, l'association de la CCAM).

| n° | Situation | Cotation attendue | ⊘ et ? | Sources |
|---|---|---|---|---|
| K1 | `oreille`, `cerumen` | **G = 30,00 €** | ⊘ CAGD001 (20,00 € / 17,65 €) | V85 l. 3569 ; A24 p. 30 ; NGAP p. 15 |
| K2 | `oreille`, `epidermique` | **CAGD002 = 31,20 €** en S1 ; **G = 30,00 €** en S2 | ⊘ G en S1 ; ⊘ CAGD002 (22,13 €) en S2 | V85 l. 3571 ; A24 p. 30 |
| K3 | `canal-carpien` | **AHLB006 = 30,80 €** | ⊘ G et ses majorations | V85 l. 1477 ; A24 p. 13 |
| K4 | `test-evaluation`, `depression` ou `cognitif` | **ALQP003** ou **ALQP006 = 69,12 €** | ⊘ G ; ? « Selon les recommandations de la HAS en vigueur » (V85 l. 448, l. 442) et « Facturation : diagnostic initial, éventuel examen annuel de contrôle » (en tête de la subdivision 01.01.13, V85 l. 439 : la fréquence que MGF résume « 1 fois/an » ; ronde 1) | V85 l. 447, l. 441 ; A24 p. 17 |
| K5 | `depistage-enfant`, `surdite`, moins de 6 ans, `surditeMoins3Ans` = oui | **CDRP002 = 50,40 € / 41,33 €** | ⊘ G, MEG ; `surditeMoins3Ans` = non ou âge de 6 ans et plus : G, ⊘ CDRP002 (« avant l'âge de 3 ans ») ; à préciser (défaut) : G, « ? » (ronde 1 : la tranche `0-5` ne dit pas « avant 3 ans ») | V85 l. 3484 ; A24 p. 33 |
| K6 | `depistage-enfant`, `vision` | **G = 30,00 €** (+ MEG) | ⊘ BLQP010 (26,02 €) | V85 l. 2030 ; A24 p. 29 |
| K7 | `depistage-enfant`, `les-deux`, moins de 6 ans, `surditeMoins3Ans` = oui | **CDRP002 (code 1) + BLQP010 à 50 % (code 2) = 63,41 € (S1) / 54,34 € (S2)** | ⊘ G, MEG ; ? la lecture retenue (P13 bis) ; moins de 3 ans non, ou à préciser : comme K6 (G l'emporte sur BLQP010 seul), CDRP002 ⊘ ou « ? » | LAP p. 22, p. 25 ; NGAP p. 15 ; MGF p. 11 |
| K8 | `traumatologie` : `clavicule`, `epaule`, `contention-membre-superieur`, `contention-genou` | **MADP001 = 41,80 €**, **MEEP002 = 41,38 € / 37,17 €**, **MZMP001 = 31,35 €**, **NFMP001 = 41,80 €** ; en urgence (`soinsUrgence`), **+ M = 26,88 €** | ⊘ G ; ? immobilisation provisoire (MADP001, MZMP001) ; ? de M | V85 ; A24 p. 194, 200, 211, 225 ; LAP p. 17, p. 183 |
| K9 | `traumatologie` : `attelle-poignet`, `attelle-genou`, `attelle-cheville` (et K8 : MZMP001, NFMP001 ; K11 : NGMP001) — ? « pas pour l'immobilisation initiale d'une fracture » (13.05.01, 14.05.01 : « À l'exclusion de : immobilisation initiale de fracture sans réduction », V85 l. 24340, l. 26592 ; ronde 1) | **MGMP001 = 46,90 € / 35,98 €**, **NFMP002 = 49,70 € / 41,99 €**, **NGMP002 = 42,70 € / 33,54 €** (pas de M dans leur liste) | ⊘ G ; ? « l'immobilisation provisoire préalable à un traitement sanglant ne peut pas être facturée » | V85 ; A24 p. 204, 225, 227 |
| K10 | `traumatologie`, `pronation` | de 0 à 15 ans : **MFEP001 = 31,35 €** ; 16 à 25 ans : non couvert ; 26 ans et plus : **G**, ⊘ MFEP001 (« Indication : pronation douloureuse chez l'enfant ») | ⊘ G, MEG | V85 l. 23548-23549 ; A24 p. 202 |
| K11 | `traumatologie`, `contention-cheville` ; `petit-geste`, `tamponnement` | **G = 30,00 €** | ⊘ NGMP001 (20,90 €), GABD002 (28,80 € / 24,77 €) ; en urgence : non couvert, comme I42 (deux lectures du M) | V85 ; A24 p. 227, p. 80 |
| K12 | `petit-geste` : `panaris`, `thrombose`, `corps-etranger` | **MJPA010 = 39,91 € / 31,93 €**, **EGFA007 = 62,70 €**, **QAGA003 = 49,51 € / 41,88 €** | ⊘ G | V85 ; A24 p. 209, 69, 237 |
| K13 | une question de geste à `a-preciser` | **G = 30,00 €** | ? Précise | M5 |
| K14 | MCU (`sollicite4j`), acte de plus de 45,00 € (ALQP003, ALQP006, EGFA007 ; CDRP002, MGMP001, NFMP002, QAGA003 en S1 ; CDRP002 + BLQP010 dans les deux grilles, ronde 2) | l'acte seul | ⊘ G, MCU ; ? P27 de la MCU | NGAP p. 27-28 |
| K15 | MCU, acte de 30,00 € à 45,00 € | **non couvert** (P27) | — | NGAP p. 27-28 |

**P13 bis (tranché par le contrôleur, ronde 1 du 14 décembre 2026 ; à confirmer par le propriétaire) : CDRP002 et BLQP010
dans la même séance.** MGF : « CDRP002 + ½ BLQP010 | 50,40 + 26,02/2 = 63,41 ». Aucune des deux épreuves n'a de dérogation de
cumul : pas de consultation (LAP p. 20, III-3 A ; le point 3, pour l'ECG, le dit aussi : « sans cumul possible avec les
honoraires de la consultation »). Entre les deux actes, la règle d'association (« L'association de deux actes au plus […] peut
être tarifée. L'acte dont le tarif hors modificateurs est le plus élevé, est tarifé à taux plein, le second est tarifé à 50% de
sa valeur », LAP p. 22 ; codes 1 et 2, LAP p. 25) : l'article 11 A de la NGAP écarte la consultation, il ne fond pas deux actes
de la CCAM en un. Ligne : CDRP002 (code 1) + BLQP010 à 50 % (code 2) : 50,40 + 13,01 = 63,41 € (S1) ; 41,33 + 13,01 = 54,34 €
(S2 ; BLQP010 vaut 26,02 € dans les deux grilles, V85 l. 2030, A24 p. 29 ; 26,02 × 50 % = 13,01, sans arrondi). Avant la ronde 1,
deux lectures (la vision « Non ajoutée »). P13 reste muet pour les autres paires. Avec la MCU en S2, le cas reste non couvert
(CDRP002 seul, 41,33 €, est sous G + MCU) : ronde 2, la paire (54,34 €) dépasse G + MCU (45,00 €) dans toutes les lectures, elle suit K14 (G et MCU ⊘, « ? » P27) ; seule la surdité sans la vision reste non couverte en S2 (K15).

**Pour de futures paires** (ronde 1) : l'audiométrie inclut « l'ablation unilatérale ou bilatérale de bouchon de cérumen ou de
corps étranger du méat acoustique externe » (03.01.01.01, V85 l. 3466) : CAGD001 ne s'ajoute pas à une audiométrie. La
subdivision 16.03.04 exclut « ablation de corps étranger récent de la peau et des tissus mous au cours du parage d'une plaie »
(V85 l. 27515) : QAGA003 ne s'ajoute pas à une suture du même corps étranger.

**YYYY490, le supplément de l'ECG à domicile** (correction de B13) : « Supplément pour électrocardiographie réalisée au
domicile du patient » (V85 l. 30612, 9,60 €, A24 p. 253), « Facturation : en dehors de tout établissement de soins »
(l. 30613) ; « Les suppléments peuvent être codés et tarifés en sus et à taux plein » (LAP p. 22). Avec l'ECG à domicile
(premier patient), sur la question `ecgDomicile` : chez le patient, **VG + MD + DEQP003 + YYYY490 = 64,37 € (S1)** (MGF p. 8
écrit le même total) ; dans un établissement pour personnes âgées, deux lectures (un EHPAD est-il un établissement de soins ?) :
YYYY490 « Non ajoutée » et « ? » ; à préciser (le défaut) : rien de plus, « ? Précise ». Avec VL ou VSP, l'ECG n'est pas noté
(B22) : son supplément non plus.

**I53 revu (14 décembre 2026)** : la CCP ne retire l'implant du P27 que quand elle est due (moins de 26 ans) ; cochée pour
un adulte, le retrait d'implant face à G et sa majoration de garde ou MCU sort non couvert, comme sans elle.

**I41 revu (14 décembre 2026)** : la plaie superficielle de la main reste non couverte (le modificateur R est un pourcentage,
+50 %, LAP p. 184, et le moteur ne porte que des montants écrits) ; la raison dit désormais le code selon la longueur
(QZJA002, QZJA017 ou QZJA015) et que R s'y ajoute.

### J. Hors champ et non couvert

| n° | Situation | Résultat | Source |
|---|---|---|---|
| J1 | `territoire` = `drom` | **hors champ** (« les DROM : lot suivant ») ; aucune autre question (règle `hors-champ-drom`, tâche 5, famille 6 : la question `territoire` s'affiche donc, en tête, et la réponse `drom` arrête l'écran) | JO p. 170 et p. 181 (G : 30,00 en métropole, 36,00 dans les DROM) ; TAR p. 2 ; EXD p. 1 |
| J2 | `dateActe` avant le 1er janvier 2026 | **non couvert** (aucune règle avant cette date) : le moteur rend « non couvert » sans ligne, sans « manque » et sans message (aucune règle ne peut le dire : l'assembleur refuse `depuis` avant le 1er janvier 2026) ; le message (« acte daté d'avant le 1er janvier 2026 : hors de l'outil ») est à l'assistant, plan 2 (tâche 5, famille 6) | décision du contrôleur ; consigne-fiches.md |
| J3 | Secteur 2 sans OPTAM avec dépassement | dit par l'aide de `secteur` (« Avec un dépassement d'honoraires, la cotation change (C, V, COV, COA, TC) et l'outil ne la couvre pas. ») et la ligne d'honnêteté (plan 2) ; pas de question (M4) | S2 p. 1 |
| J4 | Colposcopie, certificat de décès, et les autres actes du § 7 | absents de la liste des actes | § 7 |

## 5. Les douze situations « trois appuis au plus »

Comptés depuis les réglages de départ (§ 4). Un appui = une réponse changée ou un acte coché. La
question `secteur` ne compte que là où elle apparaît (montant de l'acte différent entre S1 et S2,
MOP) ; S1 suppose que le médecin (ou le remplacé) y est. Le défaut `a-preciser` de la relation ne
change rien à la consultation seule (0 appui) ; il ajoute un appui là où la relation décide d'un code
(téléconsultation, SAS, 15, codes du médecin traitant, MOP).

| n° | Situation (installé ou remplaçant) | Appuis | Cotation | Renvoi |
|---|---|---|---|---|
| 1 | Adulte au cabinet, jour ouvré | 0 | G = 30,00 € | A1 |
| 2 | Enfant de moins de 6 ans | 1 (âge) | G + MEG = 35,00 € | A2 |
| 3 | Téléconsultation d'un patient dont on est (ou dont le remplacé est) le médecin traitant | 2 (lieu, relation) | TCG = 25,00 € | C1 |
| 4 | Le soir, hors garde, sans urgence (21 h-minuit) | 1 (heure) | G + MHP = 35,00 € | F1 |
| 5 | Visite à domicile justifiée, premier patient | 3 (lieu, rang, situation) | VG + MD = 40,00 € (les IK demandent deux réponses de plus : agglomération, distance) | B3 |
| 6 | Consultation et ECG, secteur 1 | 2 (ECG, secteur) | G + DEQP003 = 44,77 € | I1 |
| 7 | Pose de stérilet | 2 (stérilet, pose) | G + JKLD001 = 68,40 € | I13 |
| 8 | Adressé par le SAS, patient d'un autre médecin traitant | 2 (SAS, relation) | G + SNP = 45,00 € | D1 |
| 9 | Garde régulée au cabinet, 21 h-minuit, jour ouvré | 2 (heure, garde) | G + CRN = 72,50 € | E1 |
| 10 | Petite plaie superficielle (moins de 3 cm, hors de la face et de la main), suturée au cabinet, soins non faits en urgence (`soinsUrgence` = non, le défaut) | 3 (suture, plaie, longueur) | G = 30,00 € ; Ne pas ajouter QZJA002 (26,60 € / 24,21 € : seul l'acte le plus élevé) ; en urgence : non couvert (I42) | I28 |
| 11 | 81 ans et plus sans médecin traitant, secteur 1 | 3 (âge, relation, secteur) | G + MOP = 35,00 € | A4 |
| 12 | Examen obligatoire entre le 8e et le 10e mois | 3 (âge, examen, lequel) | COE = 60,00 € | G1 |

Ce qui a bougé depuis la première version : la téléconsultation (n° 3) demande la relation (1 → 2
appuis), parce que la prise en charge en dépend (JO p. 134) ; la visite justifiée (n° 5) demande le
rang du patient (2 → 3) ; la visite de garde du dimanche demande désormais lieu, jour, garde et rang
(4 appuis) : elle sort de la liste, remplacée par la garde au cabinet du dimanche (n° 10) ; la MOP
(n° 11) passe à 81 ans et plus (P11). Ronde 1 bis : la suture revient (n° 10, I28), comme le voulait
la conception (§ 7 : « G + ECG, suture, nuit régulée… ») ; la garde régulée au cabinet du dimanche
passe parmi les « aussi » (deux gardes régulées sur douze, et la suture pèse plus dans la demande de
la conception, § 1 : environ 420 contre environ 280 pour la garde régulée). Ronde 2 : la ligne du
n° 10 nomme sa condition (soins non faits en urgence) ; la petite suture faite en urgence, le cas
réel courant, reste non couverte (I42 : QZJA002 + M dépend de P27, non tranché pour les
modificateurs). Une suture en urgence couverte demande trois appuis au plus pour la plaie profonde
de la main (QCJA001 + M, ci-dessous) ; les autres en demandent quatre (la longueur), cinq en S1 quand
les grilles diffèrent.

Aussi à trois appuis : garde régulée au cabinet le dimanche (G + CRD = 56,50 € : jour, garde) ou le
samedi après midi (G + CRS = 56,50 € : jour, garde) ; plaie profonde de la main (QCJA001 = 62,70 € :
suture, plaie), et soignée en urgence un jour ouvré (QCJA001 + M = 89,58 € : suture, plaie,
urgence ; le secteur ne s'affiche pas) ; plaie profonde de la face de moins de 3 cm (QAJA004 = 62,70 € : suture, plaie,
longueur ; le secteur ne s'affiche pas) ; retrait ou changement d'implant (QZGA002 = 41,80 € :
implant, geste) ; ablation simple de stérilet (G = 30,00 €, Ne pas ajouter JKGD004 : stérilet,
geste) ; infiltration du genou (G + NZLB001 = 62,20 € : acte, geste, siège ; le secteur ne s'affiche
pas, les deux grilles valent 32,20 €) ; frottis de dépistage en secteur 1 (G + JKHD001 = 43,00 € :
acte, dépistage, secteur) ; nuit urgente au cabinet (G + MN = 65,00 € : heure, urgence, appel) ;
certificat MDPH (MPH = 60,00 € : acte, dossier) ; consultation d'annonce, secteur 1 (G + MIS =
60,00 € : acte, motif, secteur). La visite longue d'un patient de 80 ans en ALD demande six appuis (lieu,
rang, âge, relation, acte, contexte), sept avec la MD : hors de la liste.

## 6. Points contestés, textes muets, points tranchés

Quatre sortes de points, marqués comme tels :

- **contesté** : deux lectures du texte, chacune avec sa source ; la carte n'en choisit aucune ;
- **texte muet** : le texte ne dit rien de la question ;
- **à confirmer** : le texte répond, et la carte le suit, mais un document manquant ou le relecteur
  doit le confirmer (une lecture en deux temps, une date d'effet) ;
- **tranché** : contesté ou à confirmer dans une version précédente, tranché depuis par les
  documents (relecture de la facturation, décisions du contrôleur, documents de l'arrêt A bis) ; la
  citation qui tranche est donnée.

Pour les deux premières sortes, le comportement proposé au moteur, tant que le relecteur ou le
propriétaire n'a pas décidé, n'ajoute jamais d'argent : la majoration en cause reste hors de la
ligne et va dans « À vérifier » avec les lectures (règle `verification`), ou les deux codes valides
sortent en `alternatives` quand le moteur le sait (deux codes de base), ou le médecin choisit par une
question explicite (`choixMajoration`, sans réponse : aucune des deux), ou le cas sort « non
couvert ».

- **P1 (tranché, ronde 1 bis). La hausse de 2026 des visites aux horaires de la permanence des soins.** L'application
  (dépôt `roshangbd/hippodocfinary`, test `src/__tests__/pdsa/majorations-officielles.test.ts`,
  d'après la conception, § 1 ; non relu ici) la place sur les visites régulées, une présentation de
  l'URPS Île-de-France sur les visites non régulées.
  - Ce que disent les textes fournis : « le tarif des visites aux horaires de PDSA est revalorisé de
    6,50 euros le 1er janvier 2026 lorsqu'elles sont facturées à tarif opposable », « (après
    régulation ou non) » (JO p. 81, art. 50-3 ; repris JO p. 128, art. 80 : « Les visites réalisées
    aux horaires de la permanence des soins ambulatoires ou dans le cadre de la régulation sont
    revalorisées selon les modalités définies à l'Article 50 »). Le tableau du 1er janvier 2026 (JO p. 187-188)
    porte VRN 52,50, VRM 66,00, VRD 36,50, VRS 36,50 (régulées ; 46,00, 59,50, 30,00, 30,00 avant,
    JO p. 179), et MDN 45,00, MDI 50,00, MDD 29,10 (visites justifiées non régulées ; 38,50, 43,50,
    22,60 avant). Chaque écart vaut 6,50 €. MHP (visite non régulée et non justifiée) reste à 5,00 €.
  - La NGAP du 16/11/2026 ne porte aucun montant (NGAP p. 90-91) : elle ne tranche rien.
  - Sur la question posée (régulées ou non régulées ?), le texte de rang 1 nomme les deux familles :
    l'application et la présentation de l'URPS en décrivent chacune une seule. La carte ne choisit
    pas entre elles : elle reprend le tableau du JO.
  - Restait une question de date : lecture A, les montants valent depuis le 1er janvier 2026 (JO,
    rang 1, date écrite) ; lecture B, l'entrée en vigueur est « subordonnée à la modification
    préalable de la liste des actes et prestations » (JO p. 81) et aucun document d'ameli fourni ne
    montrait ces montants appliqués en 2026.
  - **Tranché par le tableau d'ameli** : sous le titre « Tarifs en euros au 1er janvier 2026 » (TAR
    p. 13), il écrit VRN 52,50, VRM 66,00, VRD 36,50, VRS 36,50 (TAR p. 20-21), MDN 45,00, MDI 50,00,
    MDD 29,10 (TAR p. 22) : lecture A. Les lignes B20, E5 à E8, F7 à F9 et F11 perdent leur « ? P1 ».
- **P2 (contesté). MOP pour le remplaçant, et pour le patient d'un autre médecin traitant.**
  NGAP p. 48 : « Elle bénéficie aux médecins pour les patients dont ils ne sont pas le médecin
  traitant et pour les médecins généralistes en l'absence du médecin traitant. »
  - Le remplaçant (patient du remplacé). Lecture A : il voit le patient « en l'absence du médecin
    traitant » : MOP facturable. Lecture B : il « adopte la situation du remplacé » et « Son activité
    est assimilée à celle du médecin remplacé au regard de la facturation à l'Assurance maladie »
    (JO p. 9, art. 10-4), et il fait partie de ceux qui « peuvent être considérés, dans le cadre du
    parcours de soins, comme médecin traitant » (JO p. 18-19, art. 18-3) : pas de MOP. Le médecin
    installé qui voit son propre patient : pas de MOP dans les deux lectures. Comme l'option `mt`
    réunit les deux, l'« À vérifier » s'adresse au remplaçant (« Si tu remplaces son médecin
    traitant : … »). La même question vaut pour un patient qui `choisit` le médecin ce jour-là (« La
    date de modification correspond à la date de signature du formulaire », JO p. 18).
  - Le patient d'un autre médecin traitant, de passage (troisième lecture, déclarée à la relecture).
    Lecture C : la seconde phrase ajoute un cas à la première (« pour les patients dont ils ne sont
    pas le médecin traitant ») : MOP facturable. Lecture D : la seconde phrase restreint le
    généraliste, qui ne la facture qu'« en l'absence du médecin traitant » : pas de MOP pour le
    patient de passage dont le médecin traitant n'est pas absent. Au lot 1 : MOP hors de la ligne, en
    « Non ajoutée : voir « À vérifier » » (M12 ; relecture de la tâche 6, point 3), « À vérifier » avec les deux lectures
    (A6, B12, C6). Le « ? » du remplaçant ne se pose pas quand un code réservé au médecin traitant est
    sur la ligne, ou quand l'acte coché est l'un des siens (après une hospitalisation, déprescription,
    dossier de passage entre médecins traitants ou APA, visite longue, VSP, adressage) : l'outil y traite déjà le remplaçant en médecin traitant
    (P22 ; relecture de la tâche 6, point 8). Le certificat MDPH garde le « ? » : sa MPH n'est pas réservée
    au médecin traitant (NGAP p. 68 ; seconde relecture de la tâche 6, point 3). Ces « ? » de la MOP (remplaçant,
    certificat MDPH, `choisit`, `associe`, `autre-mt`) ne se posent qu'en secteur 1 : en secteur 2 sans OPTAM, la MOP est
    « réservée aux médecins exerçant en secteur à honoraires opposables et à ceux ayant adhéré aux dispositifs de pratique
    tarifaire maîtrisée » (NGAP p. 48), aucune lecture ne la facture (tâche 7, section 0).
  - Le patient sans médecin traitant (`sans-mt`) : MOP dans toutes les lectures (A4).
- **P3 (contesté). L'associé (même cabinet, même spécialité).** Assimilé au médecin traitant « dans le cadre du
  parcours de soins » quand le médecin traitant est indisponible (JO p. 18-19, art. 18-3). Lecture A :
  l'assimilation ne vaut que pour le parcours (remboursement du patient) ; l'associé n'est pas son
  médecin traitant : MOP et SNP permis, codes réservés au médecin traitant (GL1-3, VL, VSP, MSH, MIC,
  MRT) refusés. Lecture B : l'associé est traité comme le médecin traitant : l'inverse. Au lot 1 :
  G seul ; MOP et SNP (et SHE avec elle) en « Non ajoutée : voir « À vérifier » » (M12 ; seconde relecture de la tâche 6, point 4),
  et « À vérifier » ; la MOP en secteur 1 seulement, la SNP tant qu'un acte de la NGAP reste sur la ligne (sur un acte de la
  CCAM qui l'emporte, aucune lecture ne la pose) (tâche 7, section 0).
- **P4 (texte muet). Deux majorations de jour et de nuit pour un même moment.** Aucune n'est
  dite prioritaire :
  - dimanche ou jour férié, de nuit : NGAP p. 24, « s'ajoute une majoration du dimanche ou une
    majoration de nuit » (l'une ou l'autre, laquelle n'est pas dite) ; régulé : CRN/VRN ou CRD/VRD
    (NGAP p. 90, aucun ordre) ; visite justifiée : MDN/MDI ou MDD (NGAP p. 29) ;
  - samedi à partir de midi, de nuit, et lundi veille ou vendredi lendemain de jour férié, de nuit
    (relecture, point 1), et le samedi de 0 h à 8 h (ronde 2 : CRS et VRS disent « samedi » sans
    heures, NGAP p. 90 ; TAR p. 21) : en garde régulée, CRN, CRM, VRN, VRM ou CRS, VRS (« majoration
    spécifique de samedi, lundi veille de jour férié et vendredi lendemain de jour férié », NGAP p. 90,
    sans ordre avec les majorations de nuit) ; en visite justifiée, le samedi seulement, MDN/MDI ou MDD (« La
    majoration MDD s'applique à partir du samedi midi pour la visite à domicile justifiée », JO
    p. 188, note 2) ; un jour de pont, MDD ne s'applique pas (« MDD pour les actes réalisés le
    dimanche et les jours fériés », NGAP p. 29 ; la note 2 ne vise que le samedi) : la visite
    justifiée de nuit d'un jour de pont reste MDN ou MDI (F7, F8) ;
  - l'urgence de l'art. 14 n'a pas ce conflit le samedi ni les jours de pont : F ne vaut que le
    dimanche et les jours fériés (« Majoration de dimanche et jour férié : F », JO p. 179), sauf la
    note 3 du samedi midi (P9) ; la nuit, MN ou MM.
  Aucune lecture n'est écrite. Au lot 1 : « non couvert » (E9, E10, F14, F15). Fréquent en garde :
  à trancher en priorité. Les documents de l'arrêt A bis ne le tranchent pas : la page des tarifs
  d'ameli donne les montants de chaque majoration (TAR p. 20-23) sans ordre ni note qui départage
  (sa note (4) ne parle que de F, p. 24), et la CCAM ne traite pas des majorations de la NGAP. Il
  faut une décision du propriétaire ou un texte de plus.
- **P5 (tranché : question explicite). Visite urgente et justifiée, la nuit ou le dimanche.** Les
  deux familles s'appliquent : art. 14 (MN, MM, F) pour l'urgence, art. 14.2 (MDN, MDI, MDD) pour la
  visite justifiée, et elles ne se cumulent pas (« La majoration de déplacement ne se cumule pas avec
  les majorations mentionnées aux articles 14 et 14.1 », NGAP p. 29, 3). La convention : « il peut
  bénéficier de majorations visées à l'article 14 et 14.2 de la NGAP » (JO p. 80). Deux cotations
  valides : le médecin choisit (`choixMajoration`, décision du contrôleur approuvée par le
  relecteur) ; sans réponse, aucune des deux. Avec MN, MM ou F, les IK se lisent de deux façons
  (la visite justifiée « ouvre droit » à la MD, NGAP p. 19 ; l'art. 14 ajoute la majoration « en plus
  … de l'indemnité de déplacement », NGAP p. 24 ; ou pas de MD facturée, pas d'IK) : IK hors de la
  ligne et « ? » (F11 ; relecture de la famille 4 de la tâche 5, qui retire « pas d'IK » affirmé).
- **P6 (tranché : question explicite). MU ou MD.** Même non-cumul (NGAP p. 29, 3). Une visite où le
  médecin quitte son cabinet sur l'appel du 15 est souvent aussi justifiée : le médecin choisit
  (`choixMajoration`) ; les IK suivent l'une comme l'autre (NGAP p. 19) (B6).
- **P7 (texte muet). MVR et MD.** MVR est « cumulable avec les majorations SNP, SHE et le code prestation MCY »
  (NGAP p. 27) ; rien ne dit MD. Lecture A : MD s'ajoute si la visite est justifiée (« en sus des
  honoraires », NGAP p. 28). Lecture B : la liste est fermée, et « La majoration de déplacement ne se
  cumule pas avec les majorations mentionnées aux articles 14 et 14.1 ci-dessus » (NGAP p. 29, 14.2, 3) :
  la MVR (14.1.5) et la SNP (14.1.3) en sont. P7 bis : de même sans MVR, quand la visite est faite plus de
  24 heures après l'appel du SAS (D11) ; pour `mt`, ni SNP ni MVR sur la ligne : la MD est due dans les deux lectures, et, de 8 h à 20 h, elle est sur la ligne avec ses IK (tâche 7, section 0). Au lot 1, sinon : MD hors de la ligne, en « Non ajoutée : voir « À vérifier » » (M12 ; relecture de la tâche 6,
  point 3), « À vérifier ».
- **P8 (texte muet). Visite justifiée en montagne, de nuit ou le dimanche.** MDM (NGAP p. 29, 5) ou MDN, MDI, MDD
  (NGAP p. 29, 1) : non dit. Au lot 1 : « non couvert ».
- **P9 (texte muet). Samedi après midi et ponts, sans régulation.** F : « s'applique à partir du samedi midi
  uniquement pour les consultations réalisées par le médecin généraliste de garde au cabinet » (JO
  p. 180, note 3, sous les « Tarifs en vigueur » de l'article 1) : le médecin « de garde » relève
  aussi des majorations régulées de la même convention (CRS, 26,50 €, TAR p. 21), et la note ne
  dit pas laquelle prévaut. La page des tarifs d'ameli répète la note mot pour mot (TAR p. 24, note
  (4)) : rien de plus. MHP vaut « aux
  horaires de PDSA » (NGAP p. 91), et ces horaires, le samedi après midi et les ponts, dépendent de
  l'article R. 6315-1 du code de la santé publique et du cahier des charges régional (JO p. 78,
  art. 50-1), non fournis (N7). Au lot 1 : ni F ni MHP sur la ligne, « À vérifier ». MDD le samedi
  après midi, lui, est écrit sans condition (JO p. 188, note 2) : couvert (B20). MD et MHP s'excluent (JO p. 80, art. 50-2) : un jour de pont, la visite justifiée garde MD, sans MHP (B21).
- **P10 (tranché). SAS et 15 entre 20 h et 21 h.** SHE vaut « entre 19h et 21h » (NGAP p. 26 et
  p. 90), et les textes écartent MHP, qui n'existe qu'aux horaires de la permanence des soins : « Les
  majorations SNP et SHE ne se cumulent pas avec : … la majoration MHP (article 22-4) » (NGAP p. 26) ;
  MRT « n'est pas cumulable avec… la majoration MHP (article 22.4) » (NGAP p. 90). Ils prévoient donc
  SNP ou MRT aux horaires de la permanence des soins : SNP (ou MRT) + SHE jusqu'à 21 h, sans MHP
  (C8, D2, D5, D7).
- **P11 (contesté). « Plus de 80 ans » ou « 80 ans et plus ».** Les textes, page par page : GL
  « chacune une fois par patient de plus de 80 ans » (NGAP p. 41), GL1 et GL2 « son patient de plus
  de 80 ans », GL3 « un patient de plus de 80 ans » (NGAP p. 41-42), « pour les patients de plus de
  80 ans » (JO p. 126 et p. 187) ; MOP « patients âgés de plus de 80 ans » (NGAP p. 48) ; VL c) « 80
  ans et plus » (NGAP p. 44 ; VLV p. 2), VL d) « soit âgé de plus de 80 ans » (NGAP p. 44 ; VLV
  p. 2) ; mémo : GL « Patient de 80 ans ou plus » (MG p. 6). Lecture A : « plus de 80 ans » commence
  au 80e anniversaire. Lecture B : il commence à 81 ans (« plus de 80 ans » révolus). La tranche
  « 80 ans et plus » de la première version ajoutait de l'argent la 80e année : elle est coupée en
  `80` (« 80 ans, pas encore 81 ») et `81-plus` (décision du contrôleur). À 81 ans et plus : GL, MOP,
  VL c) et d) dans les deux lectures. À 80 ans : VL c) (« 80 ans et plus », écrit) ; GL, MOP et VL d)
  hors de la ligne (la MOP en « Non ajoutée » depuis la relecture de la tâche 6, point 3), « À vérifier » avec les deux lectures (A5, B15, H1 à H3, H8, H9). Pour les GL, la
  carte suivait le mémo (rang 3, qui lit A) ; depuis la tâche 5, famille 6 (M12), la ligne porte ce
  que les deux lectures facturent : G (G + MSH ou MIC quand elles sont dues, H2 et H3 ; la MPH du
  dossier APA, H9, que la convention ouvre sans condition d'âge, P12), et la GL en « Ne pas ajouter »,
  raison « Non ajoutée : voir « À vérifier » » ; deux alternatives (GL ou G, comme H2) ne
  conviendraient pas : une seule des deux lectures est juste, et le médecin choisirait entre une
  cotation due et une qui ne l'est peut-être pas. GL1 ou GL2 à 80 ans avec un acte technique des
  points 3, 5, 6, 9 à 11 (H14) : non couvert (lecture A, la GL et seul l'acte le plus élevé ; lecture
  B, G, consultation de référence, et l'acte : pas de part commune).
- **P12 (à confirmer). GL3 ou MPH pour le dossier APA, médecin traitant, 80 ans et plus.** NGAP :
  « Pour un même patient une seule cotation GL3 ou MPH » (p. 42 et p. 69), sans dire laquelle. Le
  mémo réserve la MPH APA au « Patient dont vous n'êtes pas le médecin traitant ou qui a moins de 80
  ans » (MG p. 4) : lecture A, GL3 seule. La convention : « Une consultation avec remplissage du
  dossier pour l'obtention de l'allocation personnalisée d'autonomie (APA) sans condition d'âge sera
  facturable par les médecins, quelle que soit leur spécialité, via la cotation de la majoration MPH »
  et « Pour une même demande APA, la majoration MPH ne peut être facturée si une GL3 a été facturée »
  (JO p. 126, art. 78-1) : lecture B, l'une ou l'autre. Le JO est de rang 1 et le mémo de rang 3
  (README : « le rang le plus haut l'emporte ») : la carte suit B (deux codes en `alternatives`, même
  montant, H9), et l'« À vérifier » cite le mémo ; à confirmer par le relecteur.
- **P13 (tranché pour l'ECG ; texte muet pour les autres). Deux actes de la CCAM avec la
  consultation.** Pour l'ECG, le texte tranche : « en cas d'actes multiples dans le même temps, les
  règles de cumul telles que prévues au paragraphe B ci-dessous s'appliquent sans cumul possible avec
  les honoraires de la consultation ou de la visite » (LAP p. 20, point 3) ; paragraphe B : « L'acte
  dont le tarif hors modificateurs est le plus élevé, est tarifé à taux plein, le second est tarifé à
  50% de sa valeur » (LAP p. 22) ; codes association 1 et 2 (LAP p. 25) : I19. Pour deux actes sans
  ECG (frottis, articulations, DIU, spirométrie, biopsie), rien : lectures A, la consultation et les
  deux actes (le second à 50 %) ; B, pas de consultation, les deux actes à 100 % et 50 % ; C, la
  consultation et un seul acte. Avec la NGAP : « deux actes au plus peuvent être tarifés », 100 % et
  50 % (LAP p. 25, modifié le 21/01/26). Au lot 1 : « non couvert » (I20). Même silence pour une
  suture ou un implant avec un autre acte de la CCAM que l'ECG (I51).
- **P14 (tranché pour les points 3, 9, 10, 11 ; contesté pour les points 5 et 6). Une consultation
  qui n'est pas de référence, avec un acte de la CCAM.** Les dérogations de l'ECG, des articulations,
  du DIU et de la spirométrie parlent de « la consultation (visite) de référence ou coordonnée » (LAP
  p. 20-22, points 3, 9, 10, 11) ; la consultation de référence est G (VG) (JO p. 122, art. 74) :
  CCP, COE, COD, COB, GL1-3, IMT, MPH, VL et VSP n'en ont pas le bénéfice, et « Seul l'acte dont les
  honoraires sont les plus élevés est noté » (NGAP p. 15) : tranché (B22, G7, H14, I22). Le frottis
  et la biopsie disent « avec ceux de la consultation » (LAP p. 20, points 5 et 6) : lecture A, toute
  consultation ; lecture B, la consultation de référence seulement. Au lot 1 : « non couvert » (H15,
  I23). Même doute pour G avec une majoration complexe ou très complexe (MSH, MIC, MIS, PIV) et un
  acte de la CCAM : la consultation reste-t-elle « de référence » ? « non couvert » (I24).
- **P15 (texte muet). L'arrondi d'un acte à 50 %.** 21,43 € × 50 % = 10,715 € ; 20,49 € × 50 % =
  10,245 € ; l'ECG en second acte (I19) : 14,77 € × 50 % = 7,385 €, 13,81 € × 50 % = 6,905 €. Aucun
  document n'écrit l'arrondi. Le moteur arrondit au centime, demi vers le haut (10,72 € ; 10,25 € ;
  7,39 € ; 6,91 €).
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
  depuis le 1er janvier 2026 ; la circulaire le confirmera. La CCAM version 85 (rang 2, applicable
  le 15 décembre 2026) écrit les mêmes montants pour les 29 codes tarifés du lot : la carte et la
  V85 s'accordent au 15 décembre 2026 ; du 1er janvier au 14 décembre 2026, la date reste à
  confirmer (N12). Même lecture pour le modificateur M (ronde 2) : 26,88 € dans l'annexe 1 de la LAP
  (p. 183, version en vigueur du 16/11/2026), sans date de modification en marge de sa ligne (les
  dates de la page s'arrêtent au 24/01/18), et dans la V85 (l. 30783) ; aucun document fourni ne le
  date au 1er janvier 2026 : la carte le prend depuis cette date, à confirmer. Le « ? » qui le disait
  sur toute ligne de la CCAM (tâche 5, famille 6) est retiré à la relecture (décision du contrôleur) : la
  colonne porte sa date (« TARIF au 01/07/25 », A24 p. 1), la note (2) n'est appelée que par les colonnes
  « au 01/01/25 » (A24 p. 1 et p. 260), et la V85 écrit les mêmes montants ; le point reste ici.
- **P17 (tranché, ronde 1 bis). Les montants que seul le JO écrit.** Aucun mémo de 2026 ne reprend : CRN,
  CRM, CRD, MU, MN, MM, F, MOP, MCG, MRT, SNP, MSH, MIC (article 1 de l'annexe 1, « Tarifs en
  vigueur », JO p. 170-180, non repris dans les « Nouveaux tarifs » de l'article 2, JO p. 181-188) ;
  SHE et MHP (article 2, JO p. 184) ; VRN, VRM, VRD, VRS, MDN, MDI, MDD, MDM, IKM, MVR (1er janvier
  2026, JO p. 188 ; P1). Lecture suivie : un montant de l'article 1 vaut tant qu'un tableau de
  l'article 2 ne le remplace pas (l'article 2 dit « Les tableaux ci-après annulent et remplacent les
  dispositions préexistantes concernées », JO p. 181). Repris par un mémo de 2026 : G, MEG, COD, COB,
  COE, CCP, IMT, MPH, GL1-3, VL, VSP (MG), TCG (TLM) ; MD par VLV (décembre 2024). **Tranché** : le
  tableau d'ameli (TAR, « Tarifs en euros au 1er janvier 2026 ») écrit tous ces montants à
  l'identique en métropole (§ 3), et CRS (26,50 €) en plus : la lecture suivie est confirmée.
- **P18 (à confirmer). L'indemnité forfaitaire de déplacement et la visite.** NGAP p. 18 : elle « ne s'applique
  pas… à la visite au domicile du malade effectuée par le médecin généraliste et désignée par la
  lettre clé V » (V, pas VG) ; JO p. 180 : « ID… pour des actes effectués à domicile autre que la
  visite pour le médecin généraliste ». Lecture retenue : pas d'ID avec VG (⊘ en B2), et un « ? » qui
  le dit (`verification-id-visite`, tâche 5, famille 6).
- **P19 (tranché ; la garde régulée aussi, depuis la ronde 2 de la relecture de la famille 6). Téléconsultation et majorations.** « Ces actes
  ouvrent droit aux autres majorations applicables à une consultation de référence ou coordonnée
  définie à la convention médicale en vigueur » (NGAP p. 35) : MEG (repris par TLM p. 1), MCG et SNP
  (C7, C8) ; MOP est écrite : « La majoration MOP est facturable en sus des consultations,
  téléconsultations ou visites » (NGAP p. 48) (C6). La garde régulée ne vaut qu'au cabinet et en visite
  (« en cas de consultation au cabinet… ou en visite », NGAP p. 90) : aucune lecture ne la facture en
  téléconsultation (lue d'abord comme un texte muet ; ronde 2 de la relecture de la famille 6). Texte
  muet pour MHP (« Les consultations et visites non régulées », NGAP p. 91) en téléconsultation : TCG
  seul, MHP en « ? » (C10 ; depuis, TCG + MHP la nuit et le dimanche, famille 4). La téléconsultation faite à la demande du régulateur :
  la MHP ne vaut que pour « Les consultations et visites non régulées » (NGAP p. 91 ; JO p. 80) ; aux
  horaires de la PDSA, la question `tcRegulee` le demande (défaut « à préciser » depuis le plan 2, tâche 1 : TCG
  seule et un « ? » qui demande la réponse ; « non » : TCG + MHP) : « oui », TCG seule, ⊘ MHP, et une information : CRN,
  CRM et CRD sont définies « en cas de consultation au cabinet » ou « en visite » (NGAP p. 90) ; aucune lecture ne
  les facture en téléconsultation (`verification-teleconsultation-regulee`, ronde 2 : pas « le texte ne dit rien »). Et le
  « patient connu » de la conception n'existe plus pour le médecin (§ 1) : le parcours de soins, lui,
  décide de la prise en charge (`tcParcours`, JO p. 134).
- **P20 (contesté). COB : jusqu'à quel âge ?** NGAP : « à partir de 6 ans » (p. 32), sans borne ; mémo : « 6 à
  18 ans » (MG p. 1). Le calendrier des examens (R. 2132-1 du code de la santé publique) n'est pas
  fourni (N9).
- **P21 (tranché). L'abattement des IK.** « sous déduction d'un nombre de kilomètres fixé à 2 sur le
  trajet tant aller que retour. Cet abattement est réduit à 1 km en montagne et en haute montagne »
  (NGAP p. 19) : 2 km à l'aller et 2 km au retour en plaine, 1 et 1 en montagne (lecture A, retenue
  par le relecteur ; c'est aussi la lecture qui donne le montant le plus bas). Calcul : § 3, « Les
  IK ».
- **P22 (à confirmer). Le remplaçant et les codes du médecin traitant.** GL1-3, VL, VSP, MSH, MIC, MRT, MUT, IMT
  sont facturés par « le médecin traitant ». Le remplaçant « adopte la situation du remplacé » et « Son
  activité est assimilée à celle du médecin remplacé au regard de la facturation » (JO p. 9) : la
  carte les lui ouvre pour les patients du remplacé (option `mt`). Ce n'est pas un texte muet, mais
  c'est une lecture en deux temps que le relecteur doit confirmer ; un « ? » le dit sur ces codes, avec
  `relation` = `mt` (`verification-remplacant-codes-medecin-traitant`, tâche 5, famille 6).
- **P23 (contesté). Le patient qui choisit le médecin ce jour-là, adressé par le SAS.** SNP exclut la
  « patientèle médecin traitant » (NGAP p. 26) ; la déclaration prend effet le jour de la signature
  (JO p. 18). Au lot 1 : G ; SNP (et SHE) en « Non ajoutée : voir « À vérifier » » (M12 ; seconde relecture de la tâche 6, point 4) ; « À vérifier ».
- **P24 (texte muet). Visite justifiée la nuit, demande avant 19 h.** La nuit, la majoration de
  déplacement « est dénommée MDN pour les actes de nuit effectués dans les conditions prévues au
  deuxième alinéa de l'article 14 » (NGAP p. 29). Hors de ces conditions : MD de jour, ou rien ? Ce
  qui est écrit : MD et MHP s'excluent (« Cette majoration [MHP] n'est pas cumulable avec… les actes
  aux horaires PDSA non régulés visées aux articles 14 et 14.2 de la NGAP », JO p. 80, art. 50-2 ; la
  NGAP p. 91 ne nomme que MDD et MDN). Lecture A : MD de jour (et les IK qu'elle ouvre), sans MHP.
  Lecture B : pas de majoration de déplacement, et MHP. Au lot 1 (M12 ; tâche 5, famille 6) : la
  visite seule, que les deux lectures facturent ; MD et MHP en « Ne pas ajouter », raison « Non
  ajoutée : voir « À vérifier » », et le « ? » qui donne les deux lectures (F12, F22 ; avant : VG +
  MHP).
- **P25 (texte muet). MCG et MCU ensemble.** Un patient adressé par son médecin traitant (MCG, NGAP
  p. 7) peut l'être pour une prise en charge dans les 4 jours ouvrés (MCU, NGAP p. 27-28). MCU ne se
  cumule pas « avec les autres majorations applicables dans le cadre de la permanence des soins »
  (NGAP p. 28) ; rien sur MCG. Au lot 1 : les deux réponses à oui donnent « non couvert », avec les
  deux codes en « À vérifier » (A12).
- **P26 (tranché, tâche 5, famille 6). RQD au cours d'une consultation.** « Par dérogation à
  l'article 11 B des dispositions Générales de la NGAP, cette demande peut être facturée au patient en
  complément de l'acte durant lequel le consentement du patient a été recueilli » (NGAP p. 40). La
  dérogation vise l'art. 11 B (actes en K, SF, AMI, AMO…) ; l'art. 11 A (consultations) n'est pas
  nommé. Lecture écartée : sans l'art. 11 A, la consultation resterait seule. Le texte tranche : la
  phrase est dans l'article qui crée « cette demande », « ouvert aux médecins » d'abord, avec la limite
  du « médecin requérant » (NGAP p. 39) ; le médecin recueille le consentement au cours d'une
  consultation, d'une visite ou d'une téléconsultation, que vise « l'acte durant lequel le
  consentement du patient a été recueilli » ; et la NGAP écrit de même ses autres permissions de
  cumul, sans nommer l'art. 11 A (« La facturation de la MD peut se cumuler avec la cotation de
  l'électrocardiogramme », NGAP p. 29 ; la MU « ne fait pas obstacle à la cotation de
  l'électrocardiogramme », NGAP p. 25), que la base applique (B13). G + RQD (I26), sans « ? » de
  lecture (la règle `verification-rqd-cumul` est retirée). Le montant de RQD, « 10 »
  dans le tableau « Article 1 Tarifs en vigueur en euros » (JO p. 170-172), se lit avec ce titre,
  cité dans le même relevé que la ligne (décision du contrôleur ; N14 levé) ; TAR p. 7 écrit aussi
  « 10 ».
- **P27 (tranché pour les majorations de la NGAP, ronde 2 ; contesté pour les modificateurs de la
  CCAM). Les « honoraires » que compare « seul l'acte le plus élevé ».** « Seul l'acte dont les
  honoraires sont les plus élevés est noté sur la feuille de maladie » (NGAP p. 15, art. 11 A ; LAP
  p. 173).
  - **Majorations de la NGAP : tranché, on compare la consultation seule** (décision du
    contrôleur). La NGAP met ses majorations à côté des honoraires : les actes de nuit, du dimanche
    et des jours fériés « donnent lieu, en plus des honoraires normaux et, le cas échéant, de
    l'indemnité de déplacement, à une majoration » (p. 24) ; MU : « en sus des honoraires normaux
    et, le cas échéant, des indemnités horokilométriques, à une majoration forfaitaire d'urgence »
    (p. 25) ; SNP : « ouvre droit, en sus des honoraires, à une majoration » (p. 26) ; MD : « en sus
    des honoraires et, le cas échéant, des indemnités horokilométriques, à la majoration de
    déplacement MD » (p. 28) ; MDN, MDI, MDD : « en sus de l'honoraire » (p. 29) ; MEG : « ouvrent
    droit, en sus des honoraires, à une majoration » (p. 31) ; MCG : « facture en sus de la
    consultation une majoration de coordination » (p. 7) ; MOP : « facturable en sus des
    consultations, téléconsultations ou visites » (p. 48). Les autres majorations du lot ne portent
    pas ces mots (« bénéficie des majorations spécifiques », CRx et VRx, p. 90 ; « bénéficient d'une
    majoration MHP », p. 91 ; « valorisée par la majoration MUT », « … MCU », p. 27) : la décision les
    range avec les autres, parce que ce sont des majorations de la NGAP — **par analogie, à confirmer**
    pour CRx et VRx, MHP, MUT et MCU (tâche 5, famille 4 ; les comparaisons avec les actes de la CCAM
    sont écrites en famille 5 ; un « ? » le dit quand un acte qui l'emporte sur G seule est sur la ligne
    et que G aurait porté CRN, CRM, CRD, CRS, MHP, MUT ou MCU : `verification-p27-*`, tâche 5,
    famille 6). Effets : I17 couvert dans
    tous les cas (GLQP012 seul) ; I31 (QAJA013 l'emporte même avec MEG, MOP ou MCG) ; le contexte
    couvert des sutures et de l'implant s'étend à toute heure, à la garde, au SAS, au 15 et à MCU
    (§ 4) ; I22 n'a plus ce doute. **Par analogie seulement** (CRN, CRM, CRD, CRS, MHP, MUT, MCU), les
    deux lectures (comparer l'acte à G seule, ou à G et cette majoration) n'ont pas de ligne commune
    quand l'ordre change : l'acte vaut plus que G seule et moins que G et la majoration (QZJA017 en S1,
    53,95 €, contre G + CRN, 72,50 € ; QAJA013, 31,35 €, contre G + MUT, 35,00 €). **Non couvert**, comme
    I42, avec les deux lectures ; l'acte seul reste sur la ligne quand il vaut au moins G et la
    majoration (QAJA012 contre G + CRN) (relecture de la tâche 6, point 3 ; règles `hors-champ-p27-*`).
  - **Modificateurs de la CCAM : contesté.** Lecture A, les honoraires d'un acte comprennent son
    modificateur : « L'application d'un modificateur conduit à une majoration du tarif de l'acte »
    (LAP p. 12) ; ses valeurs sont « soit en pourcentage du tarif de l'acte, soit en valeur monétaire
    qui s'ajoute au tarif de l'acte » (LAP p. 20). Lecture B, non : aucun texte ne dit que les
    « honoraires » d'un acte comprennent son modificateur, et la LAP écrit « hors modificateurs »
    quand elle l'écarte d'une comparaison (« L'acte dont le tarif hors modificateurs est le plus
    élevé », p. 22). Les deux lectures ne diffèrent que pour un acte qui perd contre G seul et le
    gagne avec son modificateur : au lot 1, QZJA002 + M (53,48 € en S1, 51,09 € en S2, contre
    30,00 €). **Non couvert, comme P4** : les deux lectures en « À vérifier », sans alternatives (une
    seule des deux est valide) (I42). Les douze autres codes de suture l'emportent sur G seul sans
    M : M s'y ajoute dans les deux lectures (I29 à I40).
  - L'assembleur ne voit ni l'un ni l'autre : il compare des tarifs de codes (M6).

## 7. Hors du lot 1

### Introuvable dans les documents fournis (et le document qui le fonderait)

L'« arrêt A bis » est la seconde demande au propriétaire (contrôleur) : la page des tarifs d'ameli
et la « CCAM à imprimer ». Les deux sont arrivées le 7 décembre 2026 (TAR, V85) : six manques sont
levés (N1 à N4, N11, N14), N5 en partie ; la colonne « Effet » le dit. Les numéros ne changent pas.

| n° | Ce qui manque | Effet | Document à fournir |
|---|---|---|---|
| N1 | Montant de CRS (consultation régulée du samedi, des lundis veilles et vendredis lendemains de fériés) | **levé** : 26,50 € au 1er janvier 2026 (TAR p. 13 et p. 21) ; E4 couvert | — |
| N2 | Libellés des codes de suture (QZJA002, QZJA017, QZJA015, QAJA013, QAJA005, QAJA002, QZJA016, QZJA012, QZJA001, QAJA004, QAJA006, QAJA012, QCJA001) : l'A24 n'a que code et tarif, rien ne relie taille et siège à un code | **levé** : V85 l. 27462-27507 ; sutures au lot 1 (I28 à I44, I50) | — |
| N3 | Libellés de QZLA004 et QZGA002 (implant contraceptif) | **levé** : V85 l. 28168-28171 ; implant au lot 1 (I45 à I48, I50) | — |
| N4 | Tarif de JKGD004 (ablation simple de DIU ; libellé au JO p. 304, annexe 13, liste OPTAM) : absent de l'A24 | **levé** : aucun tarif (V85 l. 18827, cellules de tarif vides) ; « Ne pas ajouter JKGD004 » (I49) | — |
| N5 | Modificateurs permis par acte (« Les modificateurs autorisés sont mentionnés explicitement en regard de chacun des actes concernés », LAP p. 12) : M (26,88 €), P (35 €), S (40 €), F (19,06 €) existent (LAP p. 16-17, p. 183), pas la liste des actes qui les admettent | **en partie** : la V85 met sous chaque code une liste entre crochets, sans titre de colonne (« [F, M, P, R, S, U] » sous QZJA002, l. 27470 ; liste du lot : § 3). Lecture argumentée (ronde 2) : c'est la liste des modificateurs admis par l'acte. « Les modificateurs autorisés sont mentionnés explicitement en regard de chacun des actes concernés » (LAP p. 12) ; les 6 174 lignes à crochets de la feuille, toutes en colonne E, ne contiennent que des codes de modificateurs de la subdivision 19.03 (l. 30763 et suivantes), et aucune autre colonne n'en porte (compté par programme) ; R n'est admis que par les codes « en dehors de la face », pas par ceux « de la face », que leur tarif couvre. À confirmer par une notice d'ameli. Au lot 1 : M seulement (I29 à I40) ; R (I41), F, P, S, U (I52) « non couverts » ; « ? » en E14, F18 | une notice d'ameli qui donne la légende de cette colonne (livre I de la CCAM, ou fiche d'un acte) |
| N6 | Indicateur de parcours et codes de saisie du logiciel (SESAM-Vitale), dont la façon de saisir la quantité des IK | « ce qu'on saisit » se limite au code, à l'activité, la phase, le code association, CCE, MTX, la dispense d'avance | cahier des charges SESAM-Vitale (rang 4, recoupement) |
| N7 | Horaires de la permanence des soins, tous (pas seulement le samedi après midi et les ponts) : ils sont fixés par l'article R. 6315-1 du code de la santé publique (« définie aux articles R. 6315-1 et suivants », JO p. 78, art. 50-1), non fourni. L'outil prend pour horaires de PDSA la nuit de l'article 14 (20 h-8 h, NGAP p. 24), les dimanches et jours fériés ; le samedi après midi et les ponts restent en P9 (relecture de la tâche 6, point 11) | P9 ; MHP, garde, « avant 20 h » de D2 | article R. 6315-1 du code de la santé publique (Légifrance) ; cahier des charges de l'ARS (rang 3) |
| N8 | Recommandations de la HAS (dépistage du col ; questionnaire BPCO) | « À vérifier » en I2, I16 | HAS (texte en ligne) |
| N9 | Calendrier des examens obligatoires de l'enfant (R. 2132-1 et R. 2132-2 du CSP) | « À vérifier » en G2 à G4 | Légifrance |
| N10 | Liste des jours fériés | aucun (le médecin répond) | — |
| N11 | Tableau des tarifs d'ameli pour 2026 (confirmerait P1, P17, et peut trancher P4) | **levé** : TAR ; P1 et P17 tranchés ; P4 ne l'est pas | — |
| N12 | Dates d'entrée en vigueur après le comité d'alerte de 2025 | P16 | circulaire CIR-14/2025 |
| N13 | Certificat de décès (code et montant) : aucun des douze documents fournis ; la page des tarifs d'ameli ne le porte pas non plus (aucun « décès » dans ses 25 pages) | hors lot 1 | le texte qui le tarife (aucun document fourni ne le nomme) |
| N14 | Montant de RQD écrit « 10 », sans décimales ni « € » (JO p. 172, tableau « Tarifs en vigueur en euros », JO p. 170) : l'assembleur ne lit un montant rond qu'avec ses décimales ou « € » (consigne-fiches.md) | **levé** : décision du contrôleur (le relevé cite le titre du tableau, « Article 1 Tarifs en vigueur en euros », JO p. 170, et la ligne de RQD, JO p. 172) ; TAR p. 7 écrit aussi « 10 », dans un tableau sans titre d'unité ; I26 couvert | — |
| N15 | La liste d'ameli des « actes CCAM concernés » par les dérogations de cumul de 2026 (TAR p. 12 : « Consulter la liste des actes CCAM concernés par cette possibilité de cumul », un lien) | aucun : la LAP du 16/11/2026 (rang 2, art. III-3 A, p. 20-22) fait foi, et ne cite ni suture ni implant ; TAR p. 12 rappelle que ces cumuls ne valent que « pour une consultation de référence ou coordonnée facturée à tarif opposable » (comme la LAP) | la liste liée, pour recoupement |

### Couvert par un texte, mais pas par le moteur ou pas tranché

Les cas marqués « non couvert » en § 4 : B23, C3, C9 (acte technique), D10 (MRT), D bis (patient suivant adressé
par le SAS), E9, E10, E15, F (patients suivants
en urgence aux horaires de la permanence des soins), F14, F15, F16, F20, G6, H13, H15, I12, I20, I21, I23, I24,
I27, I41, I42 (P27, modificateurs), I43, I51, I52, I53, ceux de I bis (tâche 5, famille 5), et A12 avec MCG (P25). Les deux cotations de G4, H2, H3, H9 sont deux bases (COB ou G, GL1 ou G, GL3
ou MPH), que le moteur rend en `alternatives` ; celles de B6 et F11 passent par la question
`choixMajoration`.

### Candidats sourcés, laissés hors du lot 1 (à décider)

La conception (§ 5) ne les cite pas ; tous ont un texte et un montant dans les documents :

- colposcopie JLQE002 avec la consultation, généraliste, depuis le 1er janvier 2026 (LAP p. 22 ; relevé
  jo-decision-uncam-2025-11-07-art-2-i ; A24 p. 163 : 51,98 € / 38,21 € ; mêmes montants et libellé
  « Colposcopie », V85 l. 16361, avec « Facturation : le compte-rendu intègre une reproduction de
  l'aspect du col avec cartographie… », l. 16362) ;
- biopsie QZHA005 (« Biopsie des tissus souscutanés susfasciaux, par abord direct », LAP p. 20 ; V85
  l. 27192 ; A24 p. 246 : 26,60 € / 21,07 €), à 50 % avec la consultation ;
- consultations complexes et très complexes du généraliste : CSO, CSE, ASE (47,50 € ; code
  prestation CCX selon la NGAP, p. 54-56, mais « code CCE » pour la CSE dans MG p. 3 : écart à
  relever), CTE (60 €, CCE) (MG p. 2-3) ;
- YYYY010, traitement de premier recours avec présence prolongée (JO p. 80 ; A24 p. 249 : 48,00 € ;
  V85 l. 30153, avec « Facturation : - est facturé dans les situations où l'intervention du médecin
  est suivie d'un passage aux urgences et/ou d'une hospitalisation. - ne peut pas être facturé avec
  des actes techniques des chapitres 1 à 17 à l'exception de : Électrocardiographie sur au moins 12
  dérivations (DEQP003) », l. 30154) ;
- le modificateur R sur une plaie superficielle de la main (+50 %, LAP p. 18 et p. 184) : un
  pourcentage du tarif de l'acte demande au moteur une autre forme de ligne (décision du contrôleur,
  ronde 2 : hors du lot 1) ;
- la suture faite en urgence à domicile, que M couvre « par exception » (LAP p. 17) : il faudrait
  écrire l'indemnité forfaitaire de déplacement et les IK d'un acte qui n'est pas une visite (NGAP
  p. 18-19 ; P18).

Entrés au lot 1 à la relecture : MUT, MCU, TE2, RQD, MIS, PIV (§ 3). À la ronde 1 bis (arrêt A bis) :
CRS, les treize codes de suture, l'implant (QZLA004, QZGA002) et l'ablation simple de DIU (JKGD004,
en « Ne pas ajouter » seulement). À la ronde 2 : le modificateur M, sur douze codes de suture. La CCP est entrée au lot 1 alors
que la conception ne la citait pas : c'est la seule règle du lot qui lit la borne de 26 ans demandée
par le contrôleur (à valider).

## 8. Pour les fiches (tâche 5) et les cas (tâche 6)

Les points M1 à M12 concernent le moteur, l'assistant et les fiches.

- **M12 : deux lectures qui donnent des lignes différentes** (principe du contrôleur, relecture de la
  famille 5 de la tâche 5) : la ligne porte ce que toutes les lectures facturent ; ce qu'une seule
  facture va dans « Ne pas ajouter », raison « Non ajoutée : voir « À vérifier » », avec une règle
  `verification` qui donne les lectures. Si ce commun est vide ou ne se calcule pas proprement : non
  couvert (hors champ), avec les lectures. Exemples : les gestes articulaires avec la visite (I bis) ;
  QZJA002 et M (I42 : le commun est vide, non couvert). Appliqué ensuite aux familles 1 à 4 (tâche 5,
  famille 6) : les GL à 80 ans (P11 : G, ou G + MSH ou MIC, ou la MPH du dossier APA ; avec un acte
  technique, non couvert), la visite justifiée de nuit demandée avant 19 h (P24 : la visite seule) et
  la distance des IK du remplaçant (la plus courte des deux, demandée par l'aide des questions). Un
  code qu'aucune lecture ne facture le dit : « Due dans aucune lecture : la MDN l'exclut » (I bis).

- **Relevés à faire** (aucun n'existe encore pour les documents d'ameli et la convention en PDF) :
  chaque citation des § 2 à 6. TAR (`ameli-tarifs-mg`, version 2026-12-03) et la V85
  (`ameli-ccam-complete`, version « version 85 applicable 15/12/2026 ») sont `present` au registre
  depuis la ronde 1 bis ; les dix documents de la première demande ne le sont pas encore (six ont
  une entrée `a-fournir`, l'A24, EXM, EXD et VLV n'en ont pas) : il faut d'abord les y passer
  `present` ou les y ajouter (version, empreinte du LISEZMOI). Un relevé de la V85 suit le README (« La CCAM en
  Excel ») : la ligne de la feuille, les intitulés de colonnes avec « (en euro) », les montants à la
  virgule (« 26,60 »). Un relevé de TAR pour un montant cite le titre de son tableau s'il en a un
  (« Tarifs en euros au 1er janvier 2026 », p. 13, pour les majorations) ; le tableau des actes
  (p. 1-12) n'en a pas : RQD se relève au JO (p. 170 et p. 172).
- **La couche de texte du JO a perdu ses espaces** (« Majorationdumédecin… », « 20hͲ0h ») : l'extrait
  se recopie sur la page affichée, mot pour mot, et la recherche du libellé et du montant par
  l'assembleur se vérifie sur cet extrait-là. Les numéros de page du JO sont ceux du fichier.
- **M1** : deux cotations valides qui diffèrent par une majoration (B6, F11) passent par la question
  explicite `choixMajoration` (décision du contrôleur, approuvée par le relecteur) ; sans réponse,
  aucune des deux ; le moteur n'a pas à changer.
- **M2** : retiré. Les IK sont une ligne : question numérique et ligne à quantité (tâche 4b), d'après
  la spécification du § 3, « Les IK ».
- **M3** : un même code deux fois (geste bilatéral) n'est pas représentable : hors du lot 1 (décision
  approuvée).
- **M4** : `secteur` à `s2` par défaut, sans question de dépassement (elle s'afficherait partout) ;
  le plan 2 la pose la première fois qu'une ligne en dépend et garde la réponse.
- **M5** : une question laissée à `a-preciser` (`relation`, `rangDomicile`, `tcParcours`,
  `choixMajoration`, sous-questions des actes) doit produire un « À vérifier » qui la demande (règle
  `verification`) ; sinon le code disparaît sans un mot.
- **M6** : « seul l'acte le plus élevé » (I3, I17, B22, I22, I28 à I40, I45 à I47) s'écrit en
  exclusions fixes marquées `plusEleve: true` (décision du contrôleur ; tâche 4b) : pour chaque
  période de tarif où la règle vaut et chaque secteur que sa condition n'écarte pas, l'assembleur
  vérifie que le tarif du code gardé n'est pas plus bas que celui du code retiré, et refuse la base
  sinon ; un changement de tarif qui inverserait l'ordre arrête donc la construction. Trois de ces
  exclusions dépendent du secteur (NZJB001 contre les consultations à 60,00 € ; MZHB002 et NZHB002
  contre COB) et se conditionnent sur `secteur` ; aucune des nouvelles (sutures, implant, CCP contre
  l'implant) n'en dépend : le même code l'emporte dans les deux grilles (vérifié). Le contrôle
  compare des tarifs de codes, ce qui suffit depuis que P27 est tranché pour les majorations de la
  NGAP (on compare G seul) ; il ne voit pas un modificateur, et P27 reste ouvert pour eux : d'où
  QZJA002 + M non couvert (I42), et M seulement sur les douze codes qui l'emportent sur G seul.
- **M10** : M est une ligne ordinaire (décision du contrôleur, ronde 2) : un code `M` de la CCAM,
  libellé de la LAP p. 17, tarif 26,88 € dans les deux grilles, ajouté par une règle `ajout` sur les
  douze codes de suture dans le contexte de M (§ 4), avec un « À vérifier » sur l'urgence. La tâche
  4b n'a rien à y ajouter ; le plan 2 affiche la ligne M rattachée à celle de l'acte (« modificateur
  M, à porter sur la ligne de l'acte »). Si la base a déjà un code nommé `M` ailleurs, la tâche 5 lui
  donne un identifiant distinct en gardant `M` comme code à saisir.
- **M11 (libellés de la V85, datés à partir du 1er janvier 2026)** : les libellés des sutures et de
  l'implant ne viennent que de la V85, applicable le 15 décembre 2026 ; seuls les tarifs sont datés,
  par l'A24. Hypothèse écrite : le libellé d'un code de la CCAM ne change pas sans changement de
  code. Elle ne se recoupe pas par l'A24, qui ne porte pas de libellés (colonnes « Code Acte »,
  « Activité », « Phase », « Coef DROM » et les tarifs, A24 p. 1 ; même table au JO, p. 463 et
  suivantes) ; hors de cette table, le JO ne cite QCJA001 et QAJA012 que dans des listes de codes
  (p. 398, p. 410, p. 427). Trois points d'appui : JKGD004, même libellé au JO de 2024 (p. 304) et
  dans la V85 ; DEQP003, même libellé au JO (p. 242) et dans la V85 ; les codes des dérogations,
  mêmes libellés dans la LAP du 16/11/2026 (p. 20-22) et dans la V85 (à la majuscule près pour
  GLQP012). La tâche 5 le recoupe si un document daté de 2026 porte ces libellés.
- **M7** : `manque` rend `tarif:CODE` quand un tarif manque ; avec le défaut `s2`, aucun code du lot
  n'en manque (chaque code CCAM a ses deux grilles).
- **M8** : « Patient suivant » (plan 2) remet aussi à leur défaut `rangDomicile`, `justifiee`, `mu`
  et `choixMajoration`, qui parlent du patient (§ 2).
- **M9** : JKGD004 n'a aucun tarif : il ne paraît que dans « Ne pas ajouter » (I49), jamais sur une
  ligne. Si l'assembleur exige un tarif de tout `Code` de la base, la tâche 5 dira comment une règle
  `ne-pas-ajouter` nomme un code sans tarif (son libellé et sa source, V85 l. 18827, restent dus).
- **Cas négatifs à prévoir** (au moins 40 %) : chaque « ⊘ » du § 4, chaque « non couvert », J1, J2,
  et les deux côtés du 1er janvier 2026 (MDM, MVR, MUT, MCU, GL, IKM, TE2, CRS et les montants de
  VRx, MDN, MDI, MDD : 2025-12-31 non couvert, 2026-01-01 couvert) ; pour les IK, une distance au
  seuil (2 km en plaine : pas de ligne ; 3 km : 2 km facturés) et la même agglomération ; CRS (garde
  régulée au cabinet le samedi après midi : G + CRS ; sans garde : F13) ; chaque suture de part et
  d'autre de ses bornes (moins de 3 cm, de 3 à 10 cm, plus de 10 cm ; face, main, ailleurs), QZJA002
  et QZLA004 en « Ne pas ajouter », QAJA013 avec MEG (l'acte l'emporte), I41, I42, I52 ; M de part et
  d'autre de son contexte (19 h-20 h et 20 h-21 h ; jour ouvré et samedi après midi ; avec et sans
  ECG) ; le samedi de 0 h à 8 h en garde (E9) et le vendredi à la même heure (E1, E2) ; JKGD004 jamais
  sur une ligne.
- **Les textes de 2026 lus en version du 16/11/2026.** Un acte daté entre le 1er janvier et le
  16 novembre 2026 suit le texte alors en vigueur. Les articles lus portent des modifications de
  2026 : NGAP art. 5 (décision du 21/01/26, NGAP p. 8), art. 11 (08/09/26, NGAP p. 15), art. 13
  (11/03/26 et 08/09/26, NGAP p. 18), annexe 2 (21/01/26 et 02/06/26, NGAP p. 226) ; LAP, « Cas
  particulier » de l'art. III-3 (21/01/26, LAP p. 25). Le README les range parmi les décisions
  « lues et écartées » (autres professions) ; à vérifier article par article avant de dater les
  règles qui en viennent (IK, actes multiples), et avant tout cas daté d'avant ces décisions.
- **La V85 s'applique le 15 décembre 2026.** Aucun de ses montants ne date une valeur d'avant cette
  date : les tarifs CCAM du lot se datent par l'A24 (§ 3, P16), et la V85 en est le recoupement de
  rang 2 et la source des libellés. Un cas daté du 15 décembre 2026 ou après lit les mêmes tarifs.
