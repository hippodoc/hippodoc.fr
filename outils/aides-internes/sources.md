# Aides de l'interne : sources (relevé du 13 décembre 2026)

La page `/outils/aides-internes` (données : `src/data/aidesInternes.ts`). Point de départ : le tableur
« Aides, primes et salaires de l'interne » d'un syndicat d'internes, transmis par le propriétaire le
13 décembre 2026. Rien n'en est recopié : chaque règle ci-dessous a été relue sur le texte officiel.
Les extraits de Légifrance viennent de l'API Légifrance (PISTE/DILA), qui rend des extraits ;
`[…]` marque une coupure.

## Ce que le tableur disait de faux ou de périmé

| Tableur | Texte en vigueur |
|---|---|
| Transports en commun « plutôt 50 % pour les internes » | 75 % depuis le 1er septembre 2023 (décret 2023-812) |
| Indemnité de transport : tout stage hors CHU, CH compris | Stage **ambulatoire** seulement (D6153-10-1, 7° ; arrêté du 4 mars 2014) |
| Hébergement : ZIP et ZAC | Juste : zones du 1° de L1434-4, qui comprennent les ZIP et les ZAC (corrigé le 14 décembre 2026, § 9.ji ; seule la prime des docteurs juniors, D6153-1-8, 11°, vise la ZIP) |
| « Pas nourri 336,32 € ; pas logé 674,31 € » (accueil) | Inversé : non logé mais nourri 336,32 € ; logé mais non nourri 674,31 € |
| APL « jusqu'à 30 ans » | Forfait étudiant jusqu'à 28 ans (R822-20 CCH, renvoi aux bourses) |
| Prime d'activité : seulement les 3 premiers mois | Ouverte à l'étudiant dont le revenu dépasse 1 162,80 €/mois (L842-2 CSS ; F33375) : un interne le dépasse |
| Garde supplémentaire « payée comme un dimanche » | Même montant (256,86 €), dans un article à part ; pas de règle « comme un dimanche » |
| Forfait mobilités durables : « jours déclaratifs, je dis ça comme ça » | Retiré : déclaration sur l'honneur, l'usage « peut faire l'objet d'un contrôle » |

## Les règles retenues

### Garde supplémentaire
- Arrêté du 20 mai 2016 relatif à l'indemnisation des gardes des internes, art. 1 et 2, montants de
  l'arrêté du 22 décembre 2023 (en vigueur au 1er janvier 2024).
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000048667840
  « Lorsque les nécessités du service l'exigent, les internes […] peuvent assurer des gardes
  supplémentaires, en sus du service de garde normal […] 256,86 € 128,43 €. »
- Art. 1 : nuit de semaine du service normal 234,80 € ; nuit du samedi, dimanche ou férié 256,86 €.
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000048667842
- Service normal : arrêté du 10 septembre 2002, art. 1. « Le service de garde normal comprend une garde
  de nuit par semaine et un dimanche ou jour férié par mois. »
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000051866879

### Indemnité compensatrice d'avantages en nature
- CSP D6153-10-1, 1° ; montants : arrêté du 8 juillet 2022 relatif aux émoluments, annexe X (montants
  au 1er juillet 2023). https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000047847275
  « Majoration pour ceux qui sont non logés et non nourris 1 010,64 . Majoration pour ceux qui sont non
  logés mais nourris 336,32 . […] Majoration pour ceux qui sont non nourris mais logés 674,31 »
  (bruts annuels).

### Indemnité forfaitaire de transport (130 €)
- CSP D6153-10-1, 7° : « indemnité forfaitaire de transport, versée aux internes qui accomplissent un
  stage ambulatoire dont le lieu est situé à une distance de plus de quinze kilomètres, tant du centre
  hospitalier universitaire auquel ils sont rattachés administrativement que de leur domicile. »
- Arrêté du 4 mars 2014 fixant le montant d'une indemnité forfaitaire de transport pour les internes
  qui accomplissent un stage ambulatoire (130 € bruts par mois, recoupé FHF et ISNAR-IMG ; l'article
  du montant n'a pas été rendu par l'API, art. 1 et 3 et l'annexe l'ont été).
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000028690357
  Art. 3 : « L'interne qui souhaite bénéficier de cette indemnité forfaitaire de transport en formule la
  demande auprès du centre hospitalier universitaire de rattachement […] »
  Annexe (modèle de demande) : « J'atteste, par la présente, ne bénéficier d'aucun autre dispositif de
  prise en charge totale ou partielle de frais de transport pendant mon stage. »

### Indemnité forfaitaire d'hébergement (300 €)
- CSP D6153-10-1, 8° : « […] accomplissent un stage ambulatoire situé dans une zone géographique prévue
  au 1° de l'article L. 1434-4 […] »
- Arrêté du 3 juillet 2018, art. 1 (en vigueur) : « L'indemnité forfaitaire d'hébergement prévue au 9° de
  l'article R. 6153-10 du code de la santé publique est fixée à 300 € bruts par mois. »
  https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000042480349
  Art. 2 : « L'étudiant qui souhaite bénéficier de l'indemnité forfaitaire d'hébergement en formule la
  demande auprès du centre hospitalier universitaire dont il relève pour le versement des éléments de
  rémunération […] » https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000042480352

### Remboursement de l'abonnement de transport (75 %)
- Décret n° 2010-676 du 21 juin 2010 ; taux de 75 % par le décret n° 2023-812 du 21 août 2023 (« entrent
  en vigueur le 1er septembre 2023 »). https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000047987737
- Service-public F12163 (vérifiée le 21 février 2026) : 75 %, plafond 104,04 € par mois.
  https://www.service-public.gouv.fr/particuliers/vosdroits/F12163
- Internes : circulaire DGOS/RH4/2013/272 du 8 juillet 2013 : « les étudiants hospitaliers et les internes
  sont éligibles au remboursement partiel des frais de transport pour se rendre sur leur lieu de travail
  […] s'ils utilisent les transports en commun ».
- Non-cumul avec l'indemnité de 130 € : décret 2010-676, art. 10, 1° et l'attestation de l'arrêté du
  4 mars 2014 (plus haut).

### Forfait mobilités durables
- Décret n° 2020-1554 du 9 décembre 2020 (FPH), modifié par le décret n° 2022-1560 du 13 décembre 2022.
  Notice : « […] aux agents titulaires et contractuels ainsi que les internes des établissements publics
  de santé ». https://www.legifrance.gouv.fr/loda/id/JORFTEXT000042636881
- Montants (service-public F12163) : 100 € (30 à 59 jours), 200 € (60 à 99), 300 € (100 et plus).
- Art. 4 : « déclaration sur l'honneur établie par l'agent auprès de son employeur au plus tard le
  31 décembre de l'année au titre duquel le forfait est versé ». Versé l'année suivante (art. 5).
- Art. 8 : cumulable avec le remboursement de l'abonnement, sauf pour un même abonnement.
- Cumul avec l'indemnité de 130 € : aucun texte clair ; la page dit de le demander à l'hôpital.

### APL et ALS
- CCH R822-20 (forfait étudiant), dispositions communes APL et ALS, logement « à usage locatif ».
  https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041419188
- CAF, webinaire « Les aides jeunes », juin 2026 : « Un forfait étudiant est appliqué de façon similaire
  pour tous les étudiants, salariés ou non, quel que soit le montant de leurs revenus » ; étudiant
  « [a] moins de 28 ans au 01/09 de l'année scolaire ».
- Service-public F12006 (APL, logement conventionné) et F1280 (ALS sinon).
- À confirmer : que la CAF classe l'interne comme « poursuit des études » (déduit de son inscription en
  DES) ; la date de la limite d'âge (1er janvier selon la circulaire des bourses, 1er septembre selon la
  CAF). La page le dit et renvoie à la demande sur caf.fr.

### Prime d'activité
- CSS L842-2, 3° : la condition « pas étudiant » « n'est pas applicable aux personnes dont les revenus
  professionnels excèdent mensuellement […] le plafond de rémunération mentionné au 2° de l'article
  L. 512-3 ».
- Service-public F33375 (vérifiée le 1er décembre 2026) : étudiant « dont le revenu mensuel est supérieur
  à 1 162,80 € ». https://www.service-public.gouv.fr/particuliers/vosdroits/F33375
- Aucun montant chiffré pour un interne : renvoi au simulateur de la CAF.

### Ce à quoi l'interne n'a pas droit
- Bourse sur critères sociaux : circulaire du 13 février 2026 (BO n° 9 du 26 février 2026), cas
  d'exclusion : « les étudiants inscrits en troisième cycle des études de médecine ».
  https://www.education.gouv.fr/bo/2026/Hebdo9/ESRS2604201C
- Indemnité de changement de résidence : aucun texte pour un changement de stage en métropole ; seul
  R6153-10, 11° (décret 2020-1136) rembourse le voyage vers un stage outre-mer.
- Chômage : CSP non ; Code du travail L5424-1 et L5424-2 (auto-assurance du CHU) ; CE, 2 avril 2021,
  n° 428312 (refus de renouvellement : pas de privation involontaire). La page dit seulement que c'est
  l'hôpital, pas France Travail, qui instruit, et qu'un poste refusé peut fermer le droit.

## Ajouts du 14 décembre 2026

### Salaire (annexe X de l'arrêté du 8 juillet 2022, montants au 1er juillet 2023)
Arrêté du 29 juin 2023 modifiant l'arrêté du 8 juillet 2022 (JO du 2 juillet 2023),
https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047774474 :
« internes de 5e année 28 448,22 internes de 4e année 28 430,36 internes et résidents de 3e année
28 408,30 internes et résidents de 2e année 21 483,24 internes et résidents de 1re année 19 406,35 » ;
« V-Montant brut annuel de la prime de responsabilité / internes en médecine de 5e année 4 273,93 /
internes en médecine et en pharmacie de 4e année 2 154,10 » ; « Montant brut mensuel de l'indemnité de
sujétions particulières allouée : . aux internes et résidents pour les 1er, 2e, 3e et 4e semestres
435,18 ». Aucune revalorisation de l'annexe X trouvée depuis (point d'indice gelé depuis le
1er juillet 2023) : à relire sur Légifrance avant chaque rentrée.

### Docteurs juniors de médecine générale (4e année, depuis le 1er novembre 2026)
- Instruction DGOS/RH2/DGESIP/2026/44 du 21 mai 2026, VI.a : « une rémunération fixe composée de
  2 375 € bruts d'émoluments mensuels et de 5 000 € bruts de prime d'autonomie supervisée annuelle ».
  Le salaire annuel affiché (« environ 28 500 € ») est 2 375 × 12, calculé ici.
- Arrêté du 27 août 2025 relatif au régime indemnitaire des docteurs juniors de la spécialité de
  médecine générale : « 500 euros bruts par semestre » (200 actes ou consultations par mois en
  moyenne) ; « 1 000 euros bruts par mois de stage » en zone d'intervention prioritaire, sans cumul
  avec les indemnités de transport et d'hébergement.
  https://www.fhf.fr/expertises/ressources-humaines/developpement-des-competences-formation-etudiants-en-sante/ajout-dune-4e-annee-au-des-de-medecine-generale-publication-des-textes-concernant-la-remuneration

### CESP
Arrêté du 16 octobre 2026 relatif au contrat d'engagement de service public (JO du 20 octobre 2026),
art. 7 : « Le montant de l'allocation prévue par l'article R. 631-24-6 du code de l'éducation s'élève à
1 200 euros brut par mois pendant toute la durée des études ou du parcours de consolidation des
compétences. » Code de l'éducation L632-6 : « La durée de leur engagement est égale à celle pendant
laquelle l'allocation leur a été versée et ne peut être inférieure à deux ans. » Gestion : Agence de
services et de paiement (D631-24-16, décret n° 2026-4). Demande auprès du directeur de l'UFR (R631-24-2).
https://www.fhf.fr/sites/default/files/2026-10/Arr%C3%AAt%C3%A9%20du%2016%20octobre%20-%20CESP.pdf

### Aides des collectivités
CGCT L1511-8, I : « Les collectivités territoriales et leurs groupements peuvent également accorder des
indemnités de logement et de déplacement aux étudiants de troisième cycle de médecine générale, de
chirurgie dentaire ou de toute autre spécialité lorsqu'ils effectuent leurs stages dans les zones […]
dans lesquelles est constaté un déficit en matière d'offre de soins. » D1511-52 : « Le montant mensuel
de cette indemnité ne peut excéder 20 % des émoluments forfaitaires mensuels de troisième année
d'internat ». (Textes lus sur codes.droit.org, édition du 1er décembre 2026 ; Légifrance indisponible
ce jour-là. Le lien de la page mène au CGCT sur Légifrance.)

## Ajouts du 14 décembre 2026 (soir) : les demandes prêtes à envoyer

Textes lus au Journal officiel (copies diffusées par la FHF ; Légifrance consolidé indisponible ce
jour-là) et sur codes.droit.org (CSP, mise à jour du 11 décembre 2026).

- **Transport** : arrêté du 4 mars 2014, JORF n° 0055 du 6 mars 2014, texte 19, NOR AFSH1400797A.
  Art. 2 : « Cette indemnité est fixée mensuellement à 130 [€] brut. » Art. 3 : « […] en formule la
  demande auprès du centre hospitalier universitaire de rattachement dont il relève pour le versement
  des éléments de rémunération et s'engage à ne bénéficier d'aucun autre dispositif de prise en charge
  totale ou partielle de frais de transport. […] La demande d'indemnité forfaitaire de transport est
  établie conformément au modèle fixé en annexe du présent arrêté. » Annexe : `modeles/transport-annexe.txt`.
- **Hébergement** : arrêté du 3 juillet 2018 (JORF du 5 juillet 2018, NOR SSAH1817600A) modifié par
  l'arrêté du 29 octobre 2020 (NOR SSAH2024295A). Art. 2 : « L'étudiant qui souhaite bénéficier de
  l'indemnité forfaitaire d'hébergement en formule la demande auprès du centre hospitalier universitaire
  dont il relève pour le versement des éléments de rémunération. Il fournit une attestation sur
  l'honneur au centre hospitalier universitaire par laquelle il certifie supporter la charge d'un
  logement à titre onéreux. » Pas d'annexe. CSP D6153-10-1, 8° : « Les internes qui bénéficient d'un
  hébergement octroyé par une collectivité territoriale ou un établissement public, ou qui bénéficient
  d'une aide financière versée par une collectivité territoriale pour un hébergement, ou qui disposent
  d'un logement à titre gratuit, ne perçoivent pas cette indemnité. »
- **Abonnement** : décret 2010-676, art. 5 : versée « sur présentation du ou des justificatifs de
  transport » ; les titres « doivent être nominatifs » ; « Les agents doivent signaler tout changement
  de leur situation individuelle […] ».
- **Forfait mobilités durables** : décret 2020-1554, art. 4 (modifié 2022) : la déclaration sur
  l'honneur « certifie l'utilisation de l'un ou des moyens de transport mentionnés à l'article 1er
  ainsi que le nombre de jours de déplacements réalisés à l'aide de ces moyens de transport durant
  l'année civile au titre de laquelle le forfait est versé ». Pas de modèle officiel.
- **CAF** : service-public.fr, F12006 (vérifiée le 1er juillet 2026) et F2882 (vérifiée le
  1er décembre 2026) ; intitulés des téléservices : « Demande d'aide personnelle au logement (APL, ALF,
  ALS) », « Vérifier vos droits à la prime d'activité », « Demande de prime d'activité ». Les écrans de
  caf.fr n'ont pas pu être lus (anti-robot) : la page ne dit pas où se trouve chaque case.

## Relecture du 14 décembre 2026 (« dit-on des bêtises ? »)

- **Docteurs juniors de toutes les spécialités** : annexe XI de l'arrêté du 8 juillet 2022 (montants au
  1er juillet 2023), « Année de phase 3 28 495,49 »
  (https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000047779517) ; prime d'autonomie
  supervisée, arrêté du 11 février 2020, art. 2 : « 1° Pour l'année de phase 3 : 5 000 € ; 2° Pour la
  seconde année de phase 3, lorsqu'elle est prévue par la maquette de formation : 6 000 €. »
  (https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000041582655). Le salaire de la seconde année
  de phase 3 n'a pas été relevé : la page donne celui de l'année de phase 3.
- **Hébergement** : l'interne logé par l'hôpital (établissement public) en est exclu (D6153-10-1, 8°) :
  la case « L'hôpital te loge » la retire.

## Prime de responsabilité en SASPAS (14 décembre 2026, soir)

CSP D6153-10-1, 3° : « Une prime de responsabilité, versée aux internes de médecine générale lorsqu'ils
accomplissent un stage autonome en soins primaires ambulatoires supervisé et aux internes de médecine,
pharmacie et odontologie à partir de leur quatrième année d'internat […] ». Arrêté du 4 mars 2014 (NOR
AFSH1400794A, JORF n° 0055 du 6 mars 2014, texte 18 ; copie du JO diffusée par la FHF), art. 1 : « Le
montant brut de la prime de responsabilité prévue au 4° de l'article R. 6153-10 susvisé pour les internes
de médecine générale pendant leur stage autonome en soins primaires ambulatoires supervisé est fixé à
125 € par mois. » L'annexe X de l'arrêté du 8 juillet 2022 (version du 29 juin 2023) n'a pas de ligne
pour le SASPAS : rien ne remplace ce montant. Légifrance consolidé non joignable ce jour-là.

## Salaire net (14 décembre 2026, nuit)

Retenues salariales 2026 d'un agent contractuel de droit public (régime général et IRCANTEC), note
« Cotisations et contributions 2026 » du centre de gestion de la Gironde (5 juin 2026, section V),
https://www.cdg33.fr/wp-content/uploads/ressources/20260605_NIF_cotisationscontributions2026.pdf :
vieillesse plafonnée 6,90 % (PMSS 2026 : 4 005 €, arrêté du 22 décembre 2025), déplafonnée 0,40 % ;
IRCANTEC tranche A 2,84 % (« À compter du 1er janvier 2026, les taux d'appel des cotisations IRCANTEC
augmentent […] 2,84 % (contre 2,80 % jusqu'à présent) ») ; maladie, allocations familiales : pas de part
salariale. CSG et CRDS : service-public.fr F2971 (vérifiée le 1er décembre 2026) : CSG « 9,2 % », dont
« 6,8 % » déductible, CRDS « 0,5 % », assiette « 98,25 % du revenu brut ».
Le net de la page est calculé (`netAvantImpot`), « environ », avant impôt. Recoupement : 1re année,
2 052,38 € brut (sujétions comprises) → 1 649 € ; Thotis « environ 1 650 euros par mois hors gardes »,
Lonasanté « ≈ 1 620 € » (retenues incomplètes, de son propre aveu « environ 21 % »).
Urssaf, IRCANTEC et Légifrance non joignables ce jour-là : taux à recouper sur le BOSS à la prochaine
vérification.

## Revue indépendante (14 décembre 2026, nuit ; MIGRATION.md § 9.ji)

- Hébergement : D6153-10-1, 8° vise « une zone géographique prévue au 1° de l'article L. 1434-4 » ; les ARS
  classent dans le 1° deux catégories, ZIP et ZAC (pages des ARS Centre-Val de Loire, Nouvelle-Aquitaine,
  Normandie : https://centre-val-de-loire.ars.sante.fr/media/98716/download?inline=). La prime des docteurs
  juniors (D6153-1-8, 11°) vise, elle, la « zone d'intervention prioritaire » seule, et seule elle n'est pas
  cumulable avec le transport et l'hébergement (« Cette indemnité n'est pas cumulable avec les indemnités
  prévues aux 6° et 7° du présent article »).
- Outre-mer : D6153-10-1, 9° : « Une indemnité spéciale mensuelle, non soumise à cotisation au régime de
  retraite complémentaire et égale à 40 % des émoluments mentionnés au 1° de l'article R. 6153-10, pour les
  internes qui exercent leurs fonctions dans un lieu de stage agréé […] ».
- Famille : R6153-10, 1° : les émoluments « sont majorés, pour les internes chargés de famille, d'un
  supplément dont le montant est calculé selon les règles […] pour le supplément familial de traitement ».

## Distance, Rézone, prix de l'abonnement (14 décembre 2026 ; MIGRATION.md § 9.jj)

- Transport : D6153-10-1, 7° : lieu de stage « situé à plus de 15 kilomètres » du CHU de rattachement et du
  domicile. Hébergement : 8°, la zone seule (pas de distance). Preuve : itinéraires Google Maps, adresse
  publique documentée « Maps URLs » (https://developers.google.com/maps/documentation/urls/get-started,
  `https://www.google.com/maps/dir/?api=1&origin=…&destination=…&travelmode=driving`).
- Zonage : Rézone, https://rezonemed.ameli.fr/ (l'adresse rezone.ameli.fr/rezone/ répond 404).
- Abonnement : remboursement de 75 % du prix, au plus 104,04 € par mois en 2026 (voir plus haut) ; le total
  de la page applique ce calcul au prix saisi.
