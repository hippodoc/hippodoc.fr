# Consigne des cas d'école : cotations de médecine générale

Pour qui écrit ou relit les cas de `outils/cotations/cas/` (plan 1, tâche 6). Un cas d'école est une
situation de consultation décrite comme un médecin la dirait, avec la cotation que la carte et les
textes attendent. Il sert trois fois : il vérifie le moteur et la base (on rejoue le cas, on compare),
il exerce les règles (l'assembleur exige, sans `--sans-cas`, qu'une règle ait un cas positif et un cas
négatif : `consigne-fiches.md`, « Les cas, et la règle exercée »), et les cas « courants » vont, mot
pour mot, dans la feuille que le propriétaire valide (`docs/cotations/validation-cas-courants.html`).

**L'attendu s'écrit d'après la carte (`carte.md`) et les relevés, jamais d'après la sortie du moteur.**
On écrit d'abord l'attendu, on rejoue ensuite. Un écart se tranche sur le texte, jamais en recopiant le
moteur (plus bas, « Rejouer et trancher »).

Les cas de chemin (tâche 7) sont autre chose : cherchés par programme pour les règles que les cas
d'école n'exercent pas, leur attendu est la sortie du moteur, et ils le disent. Ils ne vont ni dans la
feuille de validation ni dans le compte des négatifs (plus bas, « Les cas de chemin »).

## Les fichiers

Un fichier par famille de la carte (§ 4), une liste de cas chacun :

| Fichier | Carte | Ce qu'il range |
|---|---|---|
| `a-cabinet.json` | A | au cabinet, jour ouvré, hors permanence des soins |
| `b-domicile.json` | B, I bis | à domicile, jour ouvré ; IK ; gestes articulaires avec la visite |
| `c-teleconsultation.json` | C | téléconsultation, parcours de soins |
| `d-sas-15.json` | D, D bis | adressé par le SAS ou par le 15 |
| `e-garde-regulee.json` | E | garde régulée |
| `f-horaires-pdsa.json` | F | horaires de la permanence des soins, sans régulation |
| `g-examens-enfant.json` | G | examens obligatoires de l'enfant |
| `h-consultations-longues.json` | H | consultations longues, très complexes, MPH |
| `i-actes-techniques.json` | I | actes de la CCAM, téléexpertise, modificateur M, P27 |
| `k-actes-du-cabinet.json` | K | actes de la CCAM du cabinet ajoutés d'après les plaquettes de MG France (14 décembre 2026) |
| `j-hors-champ.json` | J | DROM, actes datés d'avant le 1er janvier 2026, messages hors champ |

## Un cas

```json
{ "id": "a2-enfant-moins-6-ans", "titre": "Consultation d’un enfant de 3 ans, au cabinet, en semaine",
  "courant": true, "negatif": false,
  "reponses": { "dateActe": "2026-03-02", "lieu": "cabinet", "jour": "ouvre", "heure": "jour", "age": "0-5" },
  "attendu": { "statut": "ok", "lignes": [{ "code": "G", "montant": 30 }, { "code": "MEG", "montant": 5 }],
               "total": 35, "nePasAjouter": [], "aVerifier": 0 },
  "sources": ["…"], "valideParMedecin": null }
```

Aucun autre champ : l'assembleur refuse un champ inconnu, dans le cas comme dans `attendu`.

Quand le moteur rend deux cotations possibles (G4, H2, H3, H9), `attendu` les écrit dans
`alternatives` (tâche 7), une par cotation, sans ordre : ses lignes et son total, et, si la carte les
donne, ses « Ne pas ajouter » et son nombre d'« À vérifier » :

```json
"attendu": { "statut": "non-couvert", "lignes": [], "total": 0, "nePasAjouter": [], "aVerifier": 1,
             "alternatives": [ { "lignes": [{ "code": "G", "montant": 30 }, { "code": "MSH", "montant": 23 }], "total": 53 },
                               { "lignes": [{ "code": "GL1", "montant": 60 }], "total": 60 } ] }
```

L'assembleur refuse une seule alternative (c'est le résultat lui-même), un autre statut que
`non-couvert` ou des lignes en propre à côté, une alternative sans lignes ou sans total, et un code
qu'aucune fiche n'écrit.

- **`id`** : minuscules, chiffres et tirets ; il commence par le numéro de la ligne de la carte
  (`a2-…`, `i29-…`, `h8bis-…`, `bbis-…` pour I bis à domicile, `dbis-…`, `p27-…` pour un point du § 6,
  `j2-…` pour un acte daté d'avant 2026). Unique dans tous les fichiers ; un identifiant retiré ne se
  réutilise pas (le propriétaire le cite dans ses réponses).
- **`titre`** : la situation en français simple, comme un médecin la raconte (« Visite justifiée un
  samedi à 15 h, hors garde »), avec l'âge, le lieu, le moment et ce qui décide de la cotation. Un cas
  négatif dit ce qui manque (« : pas de MOP », « : non couvert »). Pas de code dans le titre, sauf
  pour nommer deux cotations possibles. La feuille de validation reprend le titre tel quel.
- **`courant`** : `true` pour la cinquantaine de situations de la pratique quotidienne d'un
  généraliste (les douze du § 5, les « aussi » du § 5, et ce qu'un remplaçant voit chaque semaine) ;
  ce sont celles de la feuille de validation. Un cas courant n'est pas un cas daté « pour la date »
  (plus bas) : sa date est une date ordinaire de 2026.
- **`negatif`** : `true` quand le cas montre ce qui ne se facture pas : un « ⊘ » de la carte, un « non
  couvert », un hors champ, une condition non remplie (âge, secteur, relation, délai, heure), une
  majoration retirée par une autre, un acte daté d'avant le 1er janvier 2026. Au moins 40 % des cas.
- **`reponses`** : `dateActe` toujours (sans elle, le cas n'exerce rien) ; puis les réponses de la
  situation, sous leurs identifiants et valeurs de `questions.json`. Écrire aussi, explicitement, les
  réponses par défaut qui font la situation (`justifiee: false`, `garde: false`, `urgence: false`) :
  un cas négatif n'exerce une règle que s'il répond lui-même à chaque question qu'elle lit. Le jour
  de la semaine de la date et la réponse `jour` concordent (2026-03-02, un lundi ; 2026-03-07, un
  samedi ; 2026-03-08, un dimanche ; 2026-05-14, jeudi de l'Ascension ; 2026-05-15, vendredi de pont),
  sans exception : un jour férié se répond `dimanche-ferie`, le lundi qui le précède ou le vendredi qui
  le suit `pont` (le 2 janvier 2026, lendemain du 1er janvier, est un pont ; le premier jour ouvré de 2026
  est le lundi 5 janvier) (relecture de la tâche 6, point 6).
- **`attendu`** : ce que la carte et les textes donnent, et rien d'autre (plus bas).
- **`sources`** : les relevés (`releves/`) où se lisent les montants de la ligne (ceux du tarif de
  chaque code) et la règle qui décide du cas (la condition, l'exclusion, le point contesté). Jamais la
  carte, qui n'est pas un relevé. Un relevé de rang 4 n'est jamais seul (l'assembleur le refuse).
  **Le premier relevé de la liste est celui qui décide du cas** : la feuille de validation le montre en
  clair, les autres repliés. Un relevé ne se cite que si le résultat en parle (l'indemnité forfaitaire
  de déplacement seulement quand « Ne pas ajouter » porte ID) et dit ce que le cas montre : G par la NGAP
  et la convention, jamais par la ligne « Consultation du médecin traitant » du mémo pour un patient qui
  n'est pas le sien ; l'acte écarté par « seul l'acte le plus élevé » avec son tarif (relecture de la
  tâche 6, point 11).
- **`valideParMedecin`** : `null` ; `{ "le": "AAAA-MM-JJ" }` quand le propriétaire a validé le cas sur
  la feuille (arrêt B du plan). Un désaccord avec un texte se tranche sur le texte, avec lui.

## L'attendu

| Champ | Comment l'écrire |
|---|---|
| `statut` | `ok` : une cotation. `hors-champ` : ce que la carte dit « non couvert » ou « hors champ » et que les fiches écrivent en règle `hors-champ` (P4, P8, P13, P14, P25, I41 à I43, I52, I53, E15, F14 à F16, F20, G6, H13 à H15, J1, les messages du samedi et du « sans le patient ») ; `aVerifier` compte alors les raisons (une par règle vraie). `non-couvert` : tout a été retiré (B8, C3 : la ligne vide, « Ne pas ajouter » et le « ? » « Aucun code ne reste sur la ligne ») ; deux cotations possibles (G4, H2, H3, H9 : une seule question, « Laquelle décrit l'acte ? » ; les deux cotations dans `alternatives`, que le titre nomme aussi) ; une question qui décide de la base laissée à préciser (C4 : elle va dans `manque`, que le format ne porte pas, et `aVerifier` vaut 0) ; un acte daté d'avant 2026 (J2 : rien, 0) |
| `lignes` | chaque code avec son montant tel que le moteur doit le rendre : le tarif du § 3 (celui du secteur répondu, S2 par défaut), × 50 % pour le second acte d'une association (arrondi au centime, demi vers le haut, P15), × la quantité pour les IK (plaine : 2 × (distance − 2) × 0,61 € ; montagne : 2 × (distance − 1) × 1,00 € ; § 3, « Les IK »). L'ordre ne compte pas |
| `total` | la somme des montants de la ligne (0 sans ligne) |
| `nePasAjouter` | les codes, sans ordre : les « ⊘ » de la ligne de la carte, ceux de l'introduction de sa famille (« Toujours : ⊘ MD (et MDN, MDI, MDD), MHP, F (ou MN, MM) » en garde régulée, E), ceux des précisions (E16, I bis, D bis), et ceux de la ligne de § 3 du code mis sur la ligne (« pas avec MCG », « pas avec MEG ») ; le code que remplace la consultation particulière (G pour COE, CCP, IMT, GL, MPH ; VG pour VL, VSP) ; un code qu'une seule lecture facture, quand la carte l'écrit en « Non ajoutée : voir « À vérifier » » (M12) |
| `alternatives` | seulement quand le moteur rend deux cotations : une par cotation, ses lignes et son total (et ses « Ne pas ajouter », son nombre d'« À vérifier », si la carte les donne) ; comparées sans ordre |
| `aVerifier` | le nombre : les « ? » de la ligne de la carte et de sa famille, plus les « ? » généraux qu'elle donne ailleurs : précise la relation, le rang, le geste (M5) ; codes du médecin traitant pour `mt` (P22) ; MOP pour `mt`, `autre-mt`, `associe`, `choisit` à 80 ans et plus (P2, P3) ; distance des IK (§ 3, « Les IK », point 4) ; motif de la MD (B3) ; territorialité et plafond de 20 % en téléconsultation (C1, C2) ; dispense d'avance quand une majoration de garde est sur la ligne (E16) ; arrondi d'un acte à 50 % (P15). Deux lectures (M12) : la ligne porte ce que toutes facturent, et le « ? » les donne |

Un « ? » n'est pas un « ⊘ » : la carte écrit en « ? » seulement les points contestés qui n'ont rien à
retirer de la ligne (A5 à A9, D5 avec P7, F11 avec les IK) ; ne pas ajouter de « ⊘ » qu'elle n'écrit pas.

## Ce que les cas couvrent

- **Chaque ligne du § 4** (A1 à J4) a au moins un cas, sauf celles qu'aucune réponse ne peut dire :
  I21 (le même acte deux fois : une liste d'actes n'a pas de quantité, M3), J3 (le dépassement
  d'honoraires n'a pas de question, M4), J4 (les actes absents de la liste ne se cochent pas). E16 n'est
  pas une situation : ses « ⊘ » et ses « ? » sont dans les cas E.
- **Les douze situations du § 5** et ses « aussi », chacune en cas courant.
- **Chaque point du § 6** : tranché (la ligne qu'il fixe), contesté ou muet (la ligne commune M12, le
  nombre de « ? », ou le hors champ).
- **Les négatifs** : chaque « ⊘ » courant, chaque « non couvert », J1, J2 ; chaque relation au patient
  (`mt`, `associe`, `autre-mt`, `sans-mt`, `choisit`, `a-preciser`) ; les deux secteurs là où ils
  comptent ; les heures charnières (19 h, 20 h, 21 h, minuit, 6 h, 8 h) ; les seuils des IK (2 et 3 km en
  plaine, 1 et 2 km en montagne) ; les bornes des sutures (moins de 3 cm, 3 à 10 cm, plus de 10 cm ;
  face, main, ailleurs) ; le modificateur M de part et d'autre de son contexte (19 h-20 h et 20 h-21 h,
  samedi matin et samedi après-midi).
- **Les deux côtés du 1er janvier 2026** : pour MDM et IKM, MVR, GL1, VRM, MDI, MDD, MUT, MCU, TE2,
  CRS, un cas daté de 2026 dans sa famille et son pendant daté de la fin de 2025 dans `j-hors-champ.json`,
  réponse pour réponse (le titre nomme le pendant ; seule la date change) : le lundi 5 janvier 2026 et le
  mercredi 31 décembre 2025 pour un jour ouvré, le 1er janvier 2026 et le 25 décembre 2025 pour un jour
  férié, le vendredi 2 janvier 2026 et le vendredi 26 décembre 2025 pour un pont (relecture de la tâche 6,
  point 6). Toutes les règles et tous les tarifs du lot partent du 1er janvier 2026, sans fin.

## Rejouer et trancher

Un script rejoue chaque cas sur la base (`coter(BASE, reponses)`) et compare le statut, les lignes
(code, montant), le total, les codes de « Ne pas ajouter », le nombre d'« À vérifier » et les
alternatives. Chaque écart
se lit sur la carte et le relevé :

- **le cas est faux** (l'attendu oublie un « ⊘ » ou un « ? » que la carte écrit, ou lit mal une ligne) :
  on corrige le cas, et on dit quelle ligne ou quelle page le fonde ;
- **la base est fausse** (elle facture, retire ou signale ce que la carte et le texte ne disent pas) :
  on corrige la fiche, avec la page qui fonde la correction, dans un commit à part
  (`Cotations : fiches, écarts révélés par les cas`), puis `node outils/cotations/assembler.mjs
  --sans-cas` et `npm run test:cotations` ;
- **la carte se tait ou se contredit** : on le signale au contrôleur, on ne tranche pas.

Jamais on n'adopte la réponse du moteur parce qu'elle est celle du moteur. Chaque écart et sa
résolution vont dans le rapport de la tâche.

## Les cas de chemin

`cas-chemin/<fiche>.json` : écrits par `node outils/cotations/cas-chemin.mjs`, jamais à la main. Pour
chaque règle en vigueur que les cas d'école n'exercent pas (au sens de l'assembleur), le générateur
cherche le cas positif ou négatif qui manque, en partant de la condition de la règle (ses termes, la
valeur par défaut quand elle convient), puis, pour un négatif, d'un cas où elle est vraie dont une réponse
qu'elle lit change. Déterministe : relancé sans changement, il réécrit les mêmes fichiers.

```json
{ "id": "p-ajout-m-qaja005", "regle": "ajout-m-qaja005", "sens": "positif", "attenduDe": "moteur",
  "reponses": { "dateActe": "2026-03-02", "actes": ["suture"], "plaie": "superficielle-face", "plaieLongueur": "3-10", "soinsUrgence": true },
  "attendu": { "statut": "ok", "lignes": [{ "code": "QAJA005", "montant": 58.18 }, { "code": "M", "montant": 26.88 }], "total": 85.06,
               "nePasAjouter": ["G"], "aVerifier": 1 } }
```

- **`id`** : `p-` (positif) ou `n-` (négatif), puis l'identifiant de la règle pour laquelle il a été écrit
  (`regle`, `sens`) ; il en exerce souvent d'autres.
- **`attenduDe`** : `moteur`, toujours : l'attendu est un instantané (statut, lignes, total, « Ne pas
  ajouter », nombre d'« À vérifier », alternatives complètes). Il fige le comportement : `npm run
  test:cotations` rejoue les cas de chemin comme les cas d'école. Un écart après un changement de fiche
  se relit (le changement voulu le produit-il ?), puis le générateur se relance ; le diff de
  `cas-chemin/` montre ce qui a changé.
- Pas de titre, de sources ni de validation : un cas de chemin ne dit pas ce qui est juste, seulement que
  la règle se lit, et comment le moteur répond. Il ne remplace jamais un cas d'école, n'est jamais
  « courant », et ne compte pas dans les 40 % de négatifs.
- L'assembleur le contrôle comme un cas (réponses, attendu, codes, identifiant unique parmi tous les
  cas), refuse un cas de chemin dont la règle n'existe plus ou qu'il n'exerce plus dans son sens
  (relancer le générateur), et le compte dans la couverture.
- Une règle qu'aucun jeu de réponses ne rend vraie (morte), ou qu'aucun ne rend fausse en répondant à ce
  qu'elle lit : le générateur la signale (sortie 1) ; elle se corrige dans sa fiche, page à l'appui, ou se
  retire. Jamais un cas qui la cache.

## Les mots interdits

Dans un titre comme ailleurs : « optimiser » et sa famille, « maximiser », « rentabiliser », « manque à
gagner », « pense à ajouter », « n'oublie pas d'ajouter », et toute promesse de gain. Un cas dit ce qui
se facture et ce qui ne se facture pas, jamais ce qui « rapporte ».
