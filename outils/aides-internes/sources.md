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
| Hébergement : ZIP et ZAC | Zone du 1° de L1434-4 (zones d'intervention prioritaire) |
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
