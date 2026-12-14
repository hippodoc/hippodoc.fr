# La base des cotations de médecine générale

Les données de l'outil de cotations (`/outils/cotations`, chantier 2 de la boîte à outils ;
conception : `docs/superpowers/specs/2026-12-07-cotations-design.md`, plan :
`docs/superpowers/plans/2026-12-07-cotations-base.md`). Chaque code, tarif, condition et règle de la
base vient d'un texte officiel, cité mot pour mot et daté. Même méthode que la licence de
remplacement (`outils/licence-conseils/`, MIGRATION.md § 9.ia).

## La méthode

```
documents (sources/)  →  relevés mot pour mot (releves/)  →  fiches (fiches/)  →  assembleur  →  src/data/cotations/
```

1. **Les documents** : `sources/index.json` est le registre de tous les documents dont la base peut
   se servir, avec leur rang, leur adresse, leur version et leur empreinte. Les documents fournis (PDF et
   Excel d'ameli, Journal officiel authentifié) sont rangés dans le dépôt, sous `sources/documents/`
   (`present` : 12 fichiers, 21 Mo au 13 décembre 2026, le plus lourd 5,3 Mo), avec leur empreinte ;
   les textes lus en ligne (Journal officiel par les archives de la DILA, sites) restent représentés par
   leur adresse et leur version (`texte-en-ligne`). Faut-il garder les fichiers lourds à chaque nouvelle
   version : à décider (MIGRATION.md § 9.ir, « Pour le plan 2 »).
2. **Les relevés** : `releves/<document>.json`, un relevé par passage utile (un tarif, une
   condition, un cumul, une date) : `{ id, document, localisation, adresse, extrait, version,
   releveLe }`, soit l'extrait mot pour mot, l'endroit exact en mots (article, annexe, page),
   l'adresse où le lire (pour le Journal officiel, la page Légifrance de l'article), la version du
   document, la date du relevé. Règles : `consigne-releve.md`.
3. **Les fiches** (tâche 5) : une fiche par famille (questions, codes et leurs tarifs datés,
   règles) ; chaque valeur renvoie à un relevé. Règles d'écriture : `consigne-fiches.md`.
4. **L'assembleur** (tâche 3, `node outils/cotations/assembler.mjs [--sec] [--sans-cas]`) écrit
   `src/data/cotations/base.ts` (et, à côté, la même base coupée pour l'îlot : `moteur.json` et
   `releves.json`, minifiés ; plan 2, tâche 2) et refuse, entre autres, une valeur sans relevé, un montant absent de
   l'extrait de son relevé, un relevé sans document du registre, un code en double, des exclusions
   en cycle, une règle qu'aucun cas positif et aucun cas négatif n'exerce (liste entière :
   `consigne-fiches.md`). Les cas : les cas d'école (`cas/`, écrits d'après la carte : `consigne-cas.md`)
   et les cas de chemin (`cas-chemin/`, tâche 7, écrits par `node outils/cotations/cas-chemin.mjs` pour
   les règles que les cas d'école n'exercent pas, attendu = sortie du moteur). `npm run test:cotations`
   les rejoue et passe les contrôles permanents sur un échantillon ; `npm run test:cotations:lourd`, en
   grand.
5. **Le contrôle mensuel** (tâche 8, le 3 de chaque mois, procédure : `controle-mensuel.md`) : une
   session lit le Journal officiel depuis le dernier contrôle (décisions de l'UNCAM, avenants,
   arrêtés), lance `node outils/cotations/controle-sources.mjs` (local : documents présents inchangés,
   valeurs prévues échues, date de vérification de moins de 36 jours, base à jour des fiches) et
   inscrit son passage au journal des contrôles, `sources/controles.json` (`{ le,
   journalOfficielJusquAu, resultat, baseAJour }`). La date de vérification de la base (`verifieLe`) est
   la plus récente des dates des relevés cités et des contrôles du journal à `baseAJour: true` : un
   contrôle sans nouvelle (base réassemblée) la relève ; un contrôle qui trouve du nouveau ou un écart
   s'inscrit à `baseAJour: false` et ne la bouge pas.

6. **La couverture** (plan 3, tâche 2, `couverture.md`) : chaque code de la page des tarifs d'ameli a un verdict
   (« dans la base », « à ajouter », « hors champ ») avec la phrase du texte qui le dit ; la liste des codes est
   tirée du PDF du registre (`couverture-codes.mjs`, `couverture-codes.json`), et `test/couverture.test.mjs`
   et `controle-sources.mjs` échouent quand un code n'a pas de verdict (`controle-mensuel.md`, § 3 ter).

Jamais une valeur écrite à la main, tirée de la mémoire, d'une habitude, de l'ancien guide de
l'application (`roshangbd/hippodocfinary`, `src/data/cotations/` : liste de contrôle seulement) ou
déduite d'un autre document.

## Le rang des sources

| Rang | Documents | Usage |
|---|---|---|
| 1 | **Journal officiel** : convention nationale des médecins libéraux du 4 juin 2024 (approuvée par l'arrêté du 20 juin 2024) et ses avenants ; décisions de l'UNCAM relatives à la liste des actes et prestations (NGAP, CCAM). | Fait foi. |
| 2 | **Nomenclatures en vigueur** : NGAP datée (ameli) ; CCAM de l'Assurance Maladie (livre I, dispositions générales ; livre III, dispositions diverses et règles de facturation ; fiches des actes avec leurs tarifs). | Version consolidée des textes de rang 1. |
| 3 | **Documents de l'Assurance Maladie** : tableaux des tarifs, mémos de facturation, circulaires publiées ; cahiers des charges régionaux de la permanence des soins (ARS). | Application, dates, détail. |
| 4 | **Recoupement seulement** : tables d'incompatibilités de SESAM-Vitale, présentations syndicales et d'URPS, OMNIPrat, communiqués de presse. | Comparer, jamais seule source d'une valeur, jamais copié. |

- Deux documents qui divergent : on relève les deux ; le rang le plus haut l'emporte, et l'écart est
  dit dans la fiche.
- Un texte muet ou deux lectures possibles : l'outil ne tranche pas. La fiche porte une règle
  `verification` qui donne les deux lectures, chacune avec son relevé (« À vérifier »).
- La pratique du propriétaire ne remplace jamais un texte : un désaccord se résout avant la mise en
  ligne.

## Les dates

Chaque valeur porte `depuis` et, s'il y a lieu, `jusquAu` (exclu). Une valeur annoncée et pas
encore en vigueur est « prévue » (`statut: 'prevue'`) et le moteur ne l'applique jamais : le comité
d'alerte peut la suspendre (il a reporté à janvier 2026 des mesures prévues en juillet 2025). Le
moteur calcule à la **date de l'acte**.

## Le registre (`sources/index.json`)

Un tableau ; une entrée par document :

| Champ | Contenu |
|---|---|
| `id` | identifiant en minuscules, mots séparés par des tirets ; préfixe selon l'émetteur : `jo-` (Journal officiel), `legi-` (article de code consolidé), `ameli-`, `ars-`, `urps-`, `cnam-`, `omniprat-`, `atih-`, `mgfrance-`. Une fiche CCAM, si une est un jour demandée : `ameli-ccam-<code>`. Jamais renommé ni réutilisé. |
| `titre` | le titre exact du document. |
| `emetteur` | qui le publie. |
| `rang` | 1, 2, 3 ou 4 (tableau ci-dessus). |
| `adresse` | la page où on le lit ou le télécharge (pour le Journal officiel : la page Légifrance du texte). |
| `version` | la date du texte (ISO) ou le numéro de version imprimé sur le document ; pour un site sans version (OMNIPrat), la date de son inscription au registre (on n'en tire aucun relevé). `a-preciser` **seulement** pour un document `a-fournir` pas encore arrivé : on lira sa version sur le document en le passant à `present`. |
| `empreinte` | `sha256` du fichier tel qu'il a été lu, sinon `null`. |
| `fichier` | chemin du fichier dans `sources/`, sinon `null`. |
| `statut` | `present` (le fichier est dans `sources/`), `texte-en-ligne` (lisible en ligne, pas de fichier gardé), `a-fournir` (le propriétaire doit le télécharger). |

Contrôle du registre :

```bash
node -e "const d=require('./outils/cotations/sources/index.json'); const ids=new Set(); for (const x of d){ if(ids.has(x.id)) throw 'double '+x.id; ids.add(x.id); if(![1,2,3,4].includes(x.rang)) throw x.id }; console.log(d.length,'documents', d.filter(x=>x.statut==='a-fournir').length,'à fournir')"
```

## L'accès aux sources (7 décembre 2026)

- **Légifrance** : ses pages web répondent par un défi Cloudflare (HTTP 403) aux lectures
  automatiques ; l'outil Légifrance de la session (API officielle) ne rend que des extraits de
  recherche, coupés (« [...] »), inutilisables pour un relevé mot pour mot. Les textes du Journal
  officiel ont donc été lus dans la **base ouverte de la DILA**, qui est la base de Légifrance :
  `https://echanges.dila.gouv.fr/OPENDATA/JORF/Freemium_jorf_global_20261108-140000.tar.gz`
  (sha256 `6e09df4105f15b62ff363c74c39637e1c9007a801aa8cca2f4bbeddb27edeb1a`) et les archives
  quotidiennes `JORF_20261108-210452` à `JORF_20261206-205548`. Chaque relevé cite la page
  Légifrance du texte. Les extraits ont été découpés par programme dans le texte de l'article (rien
  n'est retapé), puis retrouvés tels quels par une seconde lecture indépendante du XML.
- **La convention du 4 juin 2024 elle-même** n'existe pas en texte : l'annexe de l'arrêté du 20 juin
  2024 ne contient que « Vous pouvez consulter l'intégralité du texte avec ses images à partir de
  l'extrait du Journal officiel électronique authentifié accessible en bas de page » (relevé
  `jo-arrete-2024-06-20-convention-annexe`). Ses tarifs et son calendrier se liront dans le PDF
  authentifié du Journal officiel (`jo-convention-2024-06-04`) ; sa signature électronique se
  vérifie avec `pdfsig`. Fourni le 7 décembre 2026 (`sources/documents/`, 724 pages), il est
  `present` au registre (tâche 5).
- **ameli.fr** refuse les lectures automatiques (HTTP 403) : le propriétaire télécharge ses
  documents (liste et clics : rapport de la tâche 1,
  `.superpowers/sdd/2026-12-07-cotations-base/task-1-report.md`). Ceux qu'il a fournis le
  7 décembre 2026 (`sources/documents/LISEZMOI.md`) sont `present` au registre depuis la tâche 5,
  avec leur empreinte et la version imprimée sur chacun ; restent `a-fournir` les deux circulaires
  (CIR-32/2024, CIR-14/2025) et le cahier des charges régional de la permanence des soins (le lot 1
  couvre les actes datés à partir du 1er janvier 2026, et l'outil est national).
- **La CCAM** est demandée en un seul fichier (`ameli-ccam-complete` : la « CCAM à imprimer » en
  Excel de la page du codage des actes, ou, à défaut, le fichier de la version actuelle de la CCAM
  en ligne). Fournie le 7 décembre 2026 : version 85, applicable le 15 décembre 2026 (lecture :
  « La CCAM en Excel », plus bas). Une fiche d'acte ne se demandera que pour un code dont ce fichier
  n'a pas le tarif ou les règles. Les 30 codes du lot 1 sont listés plus bas ; ils sont nommés d'après le Journal
  officiel quand il les cite (décision du 29 octobre 2024, articles 1 et 5 : 12 codes) et, sinon,
  d'après la liste analytique de la CCAM descriptive 2026 de l'ATIH (`atih-ccam-descriptive-2026`,
  rang 4) : cette liste ne sert qu'à nommer les codes, jamais à fonder un tarif ou une règle ; le
  libellé se confirme dans la CCAM d'ameli.
- **OMNIPrat** (`omniprat.org`) refuse aussi (HTTP 403) : il ne sert qu'au recoupement, dans un
  navigateur.
- **Les cahiers des charges des ARS** sont lisibles d'ici (`ars.sante.fr` répond) : il suffit que le
  propriétaire nomme sa région.

## La CCAM en Excel (`ameli-ccam-complete`)

`sources/documents/ameli-ccam-v85-2026-12-15.xls` (Excel 97) : une seule feuille, « CCAM », de A1 à
Q30836. E1 porte le titre « CNAM - CCAM version 85 applicable 15/12/2026 », la ligne 2 les intitulés
de colonnes.

- **Le lire** : le convertir en CSV avec LibreOffice, puis le lire avec un lecteur de CSV (Python
  `csv`), jamais ligne de texte par ligne de texte (des cellules contiennent des retours à la ligne) :

  ```bash
  soffice --headless --convert-to 'csv:Text - txt - csv (StarCalc):44,34,76,1' --outdir <dossier> ameli-ccam-v85-2026-12-15.xls
  ```

  (séparateur virgule, guillemets doubles, UTF-8 ; LibreOffice 24.2). Le rang d'un enregistrement du
  CSV, compté depuis 1, est le numéro de ligne de la feuille (vérifié : QZJA002 en E27469, 27 469e
  enregistrement). La carte cite « V85 l. N » : ligne N de la feuille.
- **Les colonnes** (intitulés de la ligne 2) : E « Code » ; F vide ; G « Texte » ; H « Activité » ;
  I « Phase » ; J « Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) » ; K « Tarif Hors secteur 1
  / hors adhérent OPTAM/OPTAM-ACO (en euro) » ; L « Rembt. ss Cdtions » ; M « Accord Préalable » ;
  N « Exo. TM » ; O « Regroupement ». Un acte tient sur une ligne (code en E) ; les lignes qui le
  suivent sans code portent ses notes (« Avec ou sans : … », « À l'exclusion de : … »,
  « Facturation : … », un autre libellé). Une ligne dont E porte un numéro (« 16.03.03 ») ouvre une
  subdivision : son titre est en G, et ses notes valent pour les actes qu'elle contient (exemple :
  l'addition des longueurs de plaies, l. 27464). Une ligne « anesthésie » (activité 4) suit certains
  actes : elle n'est pas du médecin généraliste.
- **Les montants** : J et K sont des nombres au format « 0.00 » ; un tableur en français les affiche
  « 26,60 ». Un relevé les recopie ainsi (virgule, deux décimales), jamais « 26.6 », la valeur brute
  d'un CSV. Une cellule de tarif vide veut dire qu'aucun tarif n'est écrit (JKGD004, l. 18827) ;
  d'autres actes portent « Non pris en charge ».
- **Les lignes sans intitulé** : sous un acte, en E, une liste entre crochets (« [F, M, P, R, S, U] »)
  et, en G, des codes entre parenthèses (« (ZZLP025) »). La liste entre crochets donne, selon toute
  vraisemblance, les modificateurs que l'acte admet (« Les modificateurs autorisés sont mentionnés
  explicitement en regard de chacun des actes concernés », livre I de la CCAM, p. 12) ; la colonne n'a
  pas de titre : lecture à confirmer (carte, N5). Les codes entre parenthèses ne sont pas lus au
  lot 1.
- **Un relevé de ce fichier** : `localisation` = « feuille CCAM, ligne N, colonnes Code | Texte |
  Activité | Phase | Tarif Secteur 1 / adhérent OPTAM/OPTAM-ACO (en euro) | Tarif Hors secteur 1 /
  hors adhérent OPTAM/OPTAM-ACO (en euro) » ; `extrait` = les cellules de la ligne dans cet ordre,
  séparées par « | » (`consigne-releve.md`, règle 4) ; `adresse` = celle du registre (la page du
  codage des actes d'ameli) ; `version` = « version 85 applicable 15/12/2026 ».
- **Les dates** : la version 85 s'applique le 15 décembre 2026. Ses tarifs ne se datent pas d'avant :
  un tarif du lot 1 se date par l'annexe 24 (`ameli-ccam-annexe-24-tarifs.pdf`), qui donne les mêmes
  montants (carte, § 3) ; un montant que seule la version 85 écrirait vaudrait `depuis: 2026-12-15`,
  `statut: 'prevue'` jusqu'à cette date.

## Les textes du Journal officiel lus le 7 décembre 2026

Tous les textes de 2024 à 2026 dont le titre cite l'UNCAM, les médecins libéraux ou la permanence
des soins (sommaires de tous les Journaux officiels jusqu'au 6 décembre 2026) ont été lus. **Aucun
avenant à la convention du 4 juin 2024 n'est publié** à cette date.

Retenus (relevés dans `releves/`) : l'arrêté du 20 juin 2024 ; les décisions de l'UNCAM du 15 janvier
2024, du 28 juin 2024, du 29 octobre 2024 (le texte qui met la NGAP à l'heure de la convention :
G, VG, GL1 à GL3, COD, COB, COV, COA, MRT, régulation, MHP, MVR, MDM, TCG, cumuls des actes
techniques), du 19 mars 2025 (CRS ajouté à l'article 22-3) et du 7 novembre 2025 ; l'arrêté du 5 août
2026 sur la rémunération forfaitaire de la permanence des soins.

Lus et écartés (rien pour la médecine générale du lot 1) : les décisions de l'UNCAM du 2 janvier
2024 (deux), 22 mars 2024, 27 juin 2024, 21 août 2024, 11 septembre 2024 (deux), 27 novembre 2024
(téléexpertise TE2 : hors lot 1), 19 décembre 2024, 26 février 2025 (deux), 22 avril 2025, 13 mai 2025,
22 mai 2025, 28 juillet 2025, 14 octobre 2025, 14 novembre 2025, 20 novembre 2025, 21 janvier 2026
(orthophonistes, masseurs-kinésithérapeutes ; son article 2 touche le code prestation des
consultations complexes de l'article 15.8 A), 28 janvier 2026, 3 mars 2026, 11 mars 2026
(psychiatres, masseurs-kinésithérapeutes), 28 avril 2026, 29 avril 2026, 2 juin 2026 (infirmiers),
8 septembre 2026 (infirmiers), 1er octobre 2026, 7 octobre 2026 (CCAM de spécialité, cures
thermales), 3 novembre 2026 (biologie) ; l'arrêté du 2 février 2024 (forfaits techniques
d'imagerie de la convention de 2016) ; le décret du 19 février 2025 (infirmiers et sages-femmes dans
la permanence des soins ambulatoires, régulation dentaire) ; les décrets et arrêtés sur la
permanence des soins en établissement, la permanence dentaire, la régulation et les docteurs
juniors ; l'arrêté du 29 mars 2024 (stations thermales).

À relever ensuite : l'article R. 6315-1 du code de la santé publique (horaires de la permanence des
soins, pour la majoration MHP). L'outil Légifrance n'en rend que des extraits coupés : il entrera au
registre quand il aura été lu en entier (base LEGI de la DILA, ou Légifrance dans un navigateur).

## La couverture du lot 1, document par document

| Sujet (conception, § 5) | Déjà relevé au Journal officiel | À fournir ou à relever |
|---|---|---|
| G, VG, majoration de déplacement, indemnités kilométriques (médecin le plus proche, abattement), montagne | 29/10/2024 art. 6 II (G, VG), art. 8 II (MDM) ; 28/06/2024 art. 5 (IK, IKM, IKS) | NGAP (art. 13, 14.2) ; tarifs ; convention (valeurs) |
| Téléconsultation (patient connu, exceptions) | 29/10/2024 art. 8 III (TCG, non-cumuls) | NGAP (art. 14.9.3) ; mémo télémédecine ; convention |
| Consultations et visites longues (GL1 à GL3, VL, VSP) | 29/10/2024 art. 6 II, art. 7 VIII et IX ; 15/01/2024 art. 5 III | NGAP (art. 15.2, 15.2.3) ; tarifs |
| Consultation initiale du médecin traitant (IMT) | — | NGAP ; tarifs ; convention |
| Dossier MDPH (MPH) | 29/10/2024 art. 7 XIV ; 07/11/2025 art. 2 II | NGAP (art. 15.9) ; tarifs |
| Sorties d'hospitalisation (MSH, MIC) | 29/10/2024 art. 7 VIII a (une seule de GL1, MIC, MSH) | NGAP (art. 15.5) ; tarifs |
| Examens obligatoires de l'enfant (COE, COD, COB, COV, COA) | 29/10/2024 art. 6 II, art. 7 VII | NGAP (art. 14.9) ; tarifs |
| Majorations d'âge et de coordination (MEG, MCG) | 29/10/2024 art. 7 I et VII d | NGAP (art. 14.7) ; tarifs ; convention |
| Régimes horaires : garde régulée (CRx, VRx), SAS (SNP, SHE, MVR), horaires de garde sans régulation (MHP), urgence (art. 14), MRT | 29/10/2024 art. 7 II, III, XIX, art. 8 I ; 19/03/2025 art. 2 (CRS) | NGAP (art. 14, 14.1.3) ; tarifs ; CSP R. 6315-1 ; cahier des charges de l'ARS ; circulaire CIR-32/2024 (CRS avant l'entrée en vigueur de la décision du 19 mars 2025, au lendemain du JO du 8 avril 2025) |
| Actes techniques et cumuls (ECG, frottis, biopsie cutanée, ponction ou infiltration articulaire, DIU, implant, spirométrie, sutures, association de deux actes) | 29/10/2024 art. 5 (cumuls avec la consultation, à partir du 1er janvier 2026) ; 07/11/2025 art. 2 I | CCAM complète (30 codes, ci-dessous) ; CCAM livres I et III |
| Secteur 2 (tarif opposable) | — | mémo secteur 2 non OPTAM ; tarifs |
| Dates des revalorisations reportées (comité d'alerte de 2025) | — | circulaire CIR-14/2025 |

Les 30 codes CCAM du lot 1, à lire dans la CCAM complète : DEQP003 (ECG) ; JKHD001 (frottis) ;
QZHA001 (biopsie dermoépidermique) ; MZHB002, NZHB002 (ponction d'articulation), MZJB001, NZJB001
(évacuation de collection articulaire), MZLB001, NZLB001 (injection dans une articulation ou une
bourse séreuse), LHLB001 (infiltration d'articulation vertébrale postérieure), tous sans guidage ;
JKLD001, JKKD001, JKGD004, JKGD001 (pose, changement, ablations de DIU) ; QZLA004, QZGA002 (pose,
ablation ou changement d'implant pharmacologique sous-cutané) ; GLQP012 (spirométrie standard) ;
sutures superficielles QZJA002, QZJA017, QZJA015 (hors face) et QAJA013, QAJA005, QAJA002 (face),
profondes QZJA016, QZJA012, QZJA001 (hors face et main), QAJA004, QAJA006, QAJA012 (face) et QCJA001
(main).
