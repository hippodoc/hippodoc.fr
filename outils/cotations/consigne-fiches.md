# Consigne des fiches : cotations de médecine générale

Pour qui écrit les fiches de la base des cotations (`outils/cotations/fiches/`). Une fiche met en
données ce que les relevés établissent (`releves/`, `consigne-releve.md`) : les questions de
l'assistant, les codes et leurs tarifs datés, les règles. L'assembleur (`assembler.mjs`) contrôle
tout, refuse ce qu'aucun relevé ne fonde, et écrit `src/data/cotations/base.ts`, que lit le moteur
(`src/lib/cotations/moteur.ts` ; les types, mot pour mot, dans `src/lib/cotations/types.ts`).

## Le format

Un fichier JSON par famille (`questions.json`, `consultations.json`, `majorations.json`…) :

```json
{ "questions": [], "codes": [], "regles": [] }
```

- Les trois listes sont facultatives ; les fiches se lisent par ordre de nom de fichier.
- **Un champ inconnu est refusé** : une coquille (`jusqu_au` pour `jusquAu`, `priorité` pour
  `priorite`) passerait sinon pour un champ absent. Un champ facultatif s'omet, jamais `null`.
- `sources` : des identifiants de relevés (`jo-decision-uncam-2024-10-29-art-6-ii`…).

## Les questions

| Champ | Contenu |
|---|---|
| `id` | lettres et chiffres, une minuscule d'abord (`lieu`, `dateActe`) ; il va dans l'adresse de la page |
| `libelle` | la question |
| `type` | `choix`, `oui-non`, `date`, `actes` (une liste de cases) ou `nombre` (un nombre entier) |
| `options` | pour `choix` et `actes` seulement : `{ valeur, libelle }`, `valeur` en minuscules, chiffres et tirets, sans doublon |
| `min`, `max` | pour `nombre` seulement, et alors tous deux : des nombres entiers, bornes comprises |
| `defaut` | une réponse que la question accepte : celle qui **n'ajoute jamais d'argent** (0 pour une distance ; pour une question `nombre`, au plus le plus grand de son `min` et de l'abattement de chaque règle à quantité qui la lit, ou de chaque seuil `plusDe` posé sur elle dans une règle qui met un code sur la ligne ; voir plus bas) |
| `aide` | facultatif |
| `sources` | les relevés qui fondent la question ; la liste peut être vide (la date de l'acte, la liste des actes ne sont pas des valeurs) |

- **L'ordre compte** : l'ordre des questions dans la base est l'ordre d'affichage, et une question
  ne dépend que des réponses au-dessus d'elle (contexte, patient, actes, puis la sous-question de
  chaque acte, puis ce qui dépend des actes : le choix de la majoration et les questions des IK, et
  enfin le secteur). Toutes les questions s'écrivent donc dans `questions.json`, dans cet ordre.
  Le moteur affiche une question dès qu'une règle encore indécise la lit, même si elle ne peut plus
  changer cette règle : une règle qui lit une question et une autre placée plus bas la fait afficher
  tant que la seconde n'est pas répondue. Une telle règle se scinde par chemin (`carte.md`, § 2,
  « Apparaît quand » ; tâche 5, familles 2 et 3).
- Deux identifiants sont réservés, lus par le moteur lui-même : `dateActe` (type `date`, défaut `""`
  ou une date) et `secteur` (`choix`, options `s1` et `s2`).
- Une question `nombre` n'accepte qu'un **nombre entier** de `min` à `max` : 2,5, -1, 301 (pour un
  maximum de 300) ou « 12 » écrit en texte valent le défaut. Le médecin arrondit, et à l'unité
  inférieure (ce qui n'ajoute jamais d'argent) : l'`aide` le dit (« En kilomètres entiers, arrondis à
  l'unité inférieure. »).
- Le défaut d'une question `nombre` ne dépasse pas le plus grand de son `min` et du `moins` d'une
  règle à quantité qui la lit, ni le plus grand de son `min` et d'un seuil `plusDe` posé sur elle
  dans une règle `ajout` ou `base`, hors d'un « non » (une feuille « positive » : sous un nombre pair
  de « non ») : sans réponse, la ligne sortirait (« le défaut de « distance » (3) dépasse
  l'abattement (moins 2) : un défaut n'ajoute jamais d'argent »). Égal, il passe : la quantité est
  nulle, la condition fausse ; égal au `min`, aussi (aucune réponse n'est plus basse). Un seuil sous
  un « non », ou dans une règle qui ne met pas de code sur la ligne (vérification, exclusion…), ne
  compte pas.

## Les codes

| Champ | Contenu |
|---|---|
| `code` | NGAP : une majuscule, puis jusqu'à six majuscules ou chiffres (`G`, `GL1`, `MEG`) ; CCAM : quatre majuscules et trois chiffres (`DEQP003`), ou, pour un modificateur de la CCAM (rubrique 19.03 : `M`, `F`, `R`, `7`…), un seul caractère, majuscule ou chiffre, et alors de nature `majoration` seulement (plus bas) |
| `nomenclature` | `NGAP` ou `CCAM` |
| `libelle` | le libellé du texte |
| `nature` | `acte`, `majoration`, `forfait` ou `indemnite` |
| `saisie` | ce qu'on saisit dans le logiciel : `activite`, `phase`, `modificateurs` (liste), `parcours`, `tiersPayantObligatoire` (oui ou non), `codePrestation` (le code prestation à transmettre quand ce n'est pas le code lui-même : « CCE » pour la MPH, « MTX » pour MIS et PIV ; écrit, en mot entier, dans l'extrait d'un relevé de rang 1 à 3 du code), tous facultatifs ; jamais `association`, que le moteur pose depuis la règle d'association |
| `tarifs` | au moins un tarif ; une liste vide seulement pour un code que la nomenclature écrit sans tarif, cité en « Ne pas ajouter » seulement (plus bas) |
| `sources` | les relevés où se lit le libellé (au moins un) |

- **Un modificateur de la CCAM est une ligne ordinaire** (décidé le 7 décembre 2026, tâche 5, famille
  5 ; carte, M10) : code d'un seul caractère (`M`), nomenclature `CCAM`, nature `majoration`, un tarif
  dans chaque grille, ajouté par une règle `ajout` sur la ligne de l'acte qui l'admet. Rangé après les
  actes de la CCAM (plus bas, « Ce que l'assembleur écrit »), sa ligne suit celle de l'acte. Un code
  d'un seul caractère de nature `acte` (ou forfait, indemnité), ou un code de deux caractères, est
  refusé ; un acte de la CCAM garde ses quatre majuscules et trois chiffres.
- **Le libellé est écrit dans l'extrait** d'au moins un des relevés de rang 1 à 3 du code (la ligne
  du tableau de la NGAP ou de la CCAM, l'article qui le crée) : à la casse, aux espaces (insécables
  et fines comprises), aux apostrophes (’ et ') et aux tirets (– — et -) près, en mots entiers ; les
  accents comptent. Un libellé se recopie, il ne se résume pas.

Un tarif : `secteur` (`tous`, `s1` ou `s2` ; celui du secteur répondu passe avant `tous`), `montant`
(en euros, positif, **deux décimales au plus**), `depuis`, `jusquAu` (facultatif), `statut`,
`sources` (au moins une).

- **Le montant est écrit dans l'extrait** d'au moins un de ses relevés de rang 1 à 3, en nombre
  entier : ni collé à une lettre ou à un chiffre (3 ne se lit pas dans « DEQP003 », ni 30 dans
  « C30 »), ni coupé d'une virgule (12,73 ne se lit pas dans 112,73, ni 30 dans 30,50) ; espaces
  ordinaires, insécables et fines confondues ; milliers séparés par une espace (« 1 250,00 »). Un
  montant à centimes (14,26) se lit tel quel ; un **montant rond** (30) seulement avec ses
  décimales (« 30,00 », « 30,0 ») ou suivi de « € » ou d'« euros » (« 30 € », « 30€ », « 30 euros ») :
  « 30 jours » ou « article 30 » ne le fondent pas. Un montant rond se lit aussi quand il forme **à
  lui seul une cellule** d'un extrait de ligne de tableau (cellules séparées par « | »,
  `consigne-releve.md`, règle 4) **et** que la `localisation` du relevé dit « en euros » (titre du
  tableau ou intitulé de colonne) : RQD, « 10 » dans le tableau « Tarifs en vigueur en euros » du
  Journal officiel (décidé le 7 décembre 2026, tâche 5). Une cellule « 10 jours », ou un tableau
  dont la localisation ne dit pas « en euros », ne le fondent pas. Les autres relevés de la liste peuvent dater le tarif (son
  entrée en vigueur, un report du comité d'alerte) sans écrire le montant : **au moins un** relevé
  de rang 1 à 3 l'écrit, pas forcément tous (décidé le 7 décembre 2026). Un montant qui « se
  déduit » (coefficient × valeur de la lettre clé) n'est écrit nulle part : il est refusé, et l'acte
  n'entre dans la base que si un document de rang 1 à 3 (mémo, tableau des tarifs, annexe 24) écrit
  le montant lui-même (`consigne-releve.md`, règle 2).
- **Un code sans tarif** (décidé le 7 décembre 2026, tâche 5, famille 5 ; carte, M9) : `"tarifs": []`,
  pour un code que la nomenclature écrit sans tarif (JKGD004, ablation simple de DIU : cellules de tarif
  vides de la CCAM version 85). Son libellé et ses sources restent dus. Il ne se cite que comme `code`
  d'une règle `ne-pas-ajouter` : une base, un ajout, une exclusion, une association ou une condition
  « ligne » qui le nomment sont refusés (il n'irait jamais sur la ligne qu'en y manquant de tarif).
- Deux tarifs d'un même code, d'un même secteur et d'un même statut ne se chevauchent pas dans le
  temps (`jusquAu` est exclu : l'ancien finit le jour où le nouveau commence). Un tarif `prevue` peut
  recouvrir le tarif en vigueur : il ne s'applique jamais, et le remplacera le jour où on le passe
  `en-vigueur` (en fermant l'ancien par `jusquAu`).

## Les règles

Champs communs : `id` (minuscules, chiffres et tirets ; **unique dans toute la base**), `type`, `si`
(la condition), `raison` (ce que l'écran dit de la ligne : huit mots au plus, conception § 6), `priorite` (entier, facultatif, 0 par
défaut), `depuis`, `jusquAu`, `statut`, `sources` (au moins une). Puis, selon le type :

| Type | Champs propres | Ce qu'elle fait (`types.ts`) |
|---|---|---|
| `base` | `code` | le code de la ligne ; deux bases vraies donnent deux cotations |
| `ajout` | `code`, `quantite` (facultatif) | un code de plus ; avec `quantite`, une ligne à quantité (plus bas) |
| `exclusion` | `garde`, `retire`, `plusEleve` (facultatif, `true`) | les deux sur la ligne : `retire` sort et va dans « Ne pas ajouter » ; `plusEleve` : « seul l'acte le plus élevé » (plus bas) |
| `ne-pas-ajouter` | `code` | le code va dans « Ne pas ajouter », qu'une règle l'ajoute ou non |
| `association` | `code`, `taux`, `codeAssociation` (facultatif) | le code, s'il est sur la ligne, compte au `taux` (de 0 exclu à 1, six décimales au plus) |
| `verification` | — | `raison` va dans « À vérifier » |
| `hors-champ` | — | le cas sort du périmètre, `raison` dit pourquoi |

- Un champ propre à un autre type est refusé ; un champ exigé qui manque aussi.
- **Le taux d'une association est écrit**, en pourcentage, dans l'extrait d'au moins un de ses
  relevés de rang 1 à 3 : 0,5 se lit « 50 % » (« 50% », « 50 pour cent »), 1 se lit « 100 % ». C'est
  lui qui fait le montant de la ligne.
- Les codes cités (`code`, `garde`, `retire`, condition `ligne`) sont écrits dans une fiche.
- **Deux lectures qui donnent des lignes différentes** (principe du contrôleur, relecture de la famille 5
  de la tâche 5 ; carte, M12) : la ligne porte ce que **toutes** les lectures facturent ; ce qu'une seule
  facture va dans « Ne pas ajouter » (une exclusion ou un `ne-pas-ajouter`, raison « Non ajoutée : voir
  « À vérifier » »), et une règle `verification` donne les lectures, chacune avec son relevé. Si ce
  commun est vide, ou ne se calcule pas proprement, le cas sort non couvert (`hors-champ`), avec les
  lectures. Jamais la lecture la mieux payée, jamais l'une des deux choisie en silence. Exemple : un geste
  articulaire avec la visite (lecture A, la visite n'est pas la consultation de référence des points 9
  à 11, et seul l'acte le plus élevé est noté ; lecture B, cumul) : la visite seule si elle vaut au moins
  l'acte, l'acte seul sinon (avec les IK quand la visite les ouvre : les deux lectures les facturent).
  Un code qu'**aucune** lecture ne facture ne dit pas « Non ajoutée : voir « À vérifier » » (ce serait
  laisser croire qu'une lecture le facture) : il a sa raison, « Due dans aucune lecture : la MDN
  l'exclut » (tâche 5, famille 6). Quand le code qui l'excluait sort lui-même de la ligne, le moteur ne le
  voit plus ; l'exclusion qui porte cette raison se pose donc sur les mêmes questions que la règle qui
  ajoute ce code (une par règle, pour qu'aucune question ne s'affiche hors de son chemin), avec
  `"priorite": 1` pour l'emporter sur l'exclusion « Non ajoutée ».
- Un `ne-pas-ajouter` peut viser un code qu'une règle `base` met sur la ligne (décidé en ronde 1 de la
  famille 1 : la téléconsultation hors parcours, C3 de la carte) : il dit que le code ne se facture
  pas dans cette situation, et il l'emporte. S'il ne reste aucune ligne, le moteur rend « non
  couvert » avec « Ne pas ajouter » et « Aucun code ne reste sur la ligne » ; une alternative vidée
  ainsi est écartée.

### Les conditions

`{ "q": "lieu", "egal": "cabinet" }`, `{ "q": …, "dans": [ … ] }`, `{ "q": …, "contient": … }`,
`{ "q": …, "plusDe": 2 }`, `{ "tous": [ … ] }`, `{ "un": [ … ] }`, `{ "non": … }`, `{ "toujours": true }`,
`{ "ligne": "CODE" }`.

- `q` est une question déclarée, et la valeur une réponse qu'elle accepte : une de ses options, oui
  ou non (`true`, `false`) pour une question `oui-non`, une date qui existe, un entier de `min` à
  `max` pour une question `nombre` ; `contient` seulement sur une question `actes`, `dans` sur une
  question `choix` ou `date`. Une valeur mal écrite (`cabinnet`) rendrait la règle morte : elle est
  refusée.
- `plusDe` : la réponse, un nombre, est **strictement supérieure** au seuil ; seulement sur une
  question `nombre`, et sous son `max` (sinon la règle serait morte). « Supérieure à 2 km » s'écrit
  `{ "q": "distanceAller", "plusDe": 2 }` ; une réponse cachée vaut le défaut, qui ne la vérifie pas.
- `{ "ligne": … }` : le code est sur la ligne, exclusions faites ; seulement dans une `association`
  ou une `verification` (les seules lues après les exclusions).
- `tous` et `un` : une liste non vide.

### Les exclusions

Jamais de cycle — A retire B et B retire A, ou A retire B, B retire C, C retire A — entre des
règles qui **peuvent être vraies ensemble** : leurs périodes se recoupent (statut compris : une
exclusion prévue compte déjà) et une même réponse à chaque question qu'elles lisent les rend toutes
vraies. Deux exclusions croisées à des conditions qui s'excluent (l'une au cabinet, l'autre à
domicile) passent. L'assembleur essaie toutes les réponses que les conditions distinguent (pour une
question `nombre`, un entier par plage que découpent les seuils et les valeurs citées) ; il
refuse par prudence, sans chercher, au-delà de 100 000 combinaisons, ou quand les conditions
citent plus de 12 actes d'une même question « actes ». Le refus nomme chaque règle du cycle et sa
fiche.

### Une ligne à quantité (les IK)

Une règle `ajout` peut compter son code plusieurs fois : `"quantite": { "q": …, "moins": …,
"allerRetour": … }`. La quantité vaut (réponse à `q` − `moins`), deux fois si `allerRetour` est `true` ;
le montant de la ligne est tarif × quantité (× le taux d'une association), arrondi au centime, demi
vers le haut, et la ligne porte sa quantité. **Une quantité nulle ou négative ne fait pas de ligne**,
et ne met rien dans « Ne pas ajouter » : le code n'est pas sur la ligne (il ne retire rien, une
condition « ligne » ne le voit pas). Une exclusion retire une ligne à quantité comme une autre.

- `q` : une question `nombre` déclarée. Ce que fait le moteur (`estUtile`, `moteur.ts`) : lue comme
  `quantite.q`, la question est utile tant que la règle n'est pas fausse, même déjà vraie (la quantité
  décide encore de la ligne) ; lue seulement dans un `si`, comme toute question, tant que la règle
  n'est pas décidée (ni vraie ni fausse par les réponses du dessus).
- `moins` (l'abattement) : un nombre entier, positif ou nul, **écrit en nombre entier** dans l'extrait
  d'un relevé de rang 1 à 3 de la règle (« sous déduction d'un nombre de kilomètres fixé à 2 » : 2) ;
  ni collé à une lettre ou à un chiffre, ni à décimales, comme un montant ; un nombre qui suit
  immédiatement « article », « articles », « art. » ou « p. », à la casse près (« Article », « ART. »,
  « P. » aussi ; une espace au plus entre les deux), est un renvoi, il ne compte pas (« Article 41 » ne fonde pas `moins: 41`). Le défaut de `q` ne le dépasse pas (plus haut, « Les questions »).
- Deux règles `ajout` d'un même code, à des quantités différentes (abattement, aller et retour, ou
  l'une sans quantité), ne peuvent pas être vraies ensemble : le moteur ne garde qu'une ligne par code,
  celle de la première règle, et la quantité dépendrait de l'ordre des règles. L'assembleur le
  vérifie comme les cycles (`peuventEtreVraiesEnsemble`).
- `allerRetour` : `true` ou `false` ; `true` seulement si un relevé de rang 1 à 3 de la règle écrit
  « aller » et « retour » (en mots entiers, dans le même extrait).

L'exemple de la carte (`carte.md`, § 3, « Les IK », lecture A de l'abattement) : la question
`distanceAller`, `nombre` de 0 à 300, défaut 0, et en plaine, au-delà de 2 km :

```json
{ "id": "ajout-ik-plaine", "type": "ajout",
  "si": { "tous": [ { "q": "memeAgglomeration", "egal": false }, { "q": "zoneMontagne", "dans": ["aucun", "un-seul"] },
                    { "q": "distanceAller", "plusDe": 2 }, … ] },
  "code": "IK", "quantite": { "q": "distanceAller", "moins": 2, "allerRetour": true },
  "raison": "…", "depuis": "2026-01-01", "statut": "en-vigueur", "sources": ["…"] }
```

Les « … » de `si` : les autres conditions de la carte (le premier patient du déplacement, une visite
qui ouvre MD ou ses formes, MU, ou une majoration de garde régulée). La source est le relevé de la
NGAP, p. 19, qui écrit « fixé à 2 sur le trajet tant aller que retour ». En montagne : `IKM`,
`"zoneMontagne"` à `"les-deux"`, `"plusDe": 1`, `"moins": 1`, et l'extrait cité écrit « réduit à 1 km »
**et** « tant aller que retour ». Un seul des deux en zone (`"un-seul"`) : les IK de plaine sur la ligne, et l'IKM en « Ne pas ajouter », « Non ajoutée :
voir « À vérifier » », sur le même chemin (M12 ; relecture de la famille 6). Pour 7 km à l'aller en plaine : 2 × (7 − 2) = 10, et 10 × 0,61 € =
6,10 € ; en montagne, 2 × (7 − 1) = 12, soit 12,00 €.

### Seul l'acte le plus élevé

Une exclusion qui dit « seul l'acte le plus élevé » (carte, M6) porte `"plusEleve": true` (sinon,
ne pas écrire le champ). Elle se calcule comme toute exclusion ; l'assembleur vérifie en plus que le
tarif de `garde` n'est **jamais plus bas** que celui de `retire`, tels que le moteur les lit (celui du
secteur, sinon « tous »), parmi les tarifs **en vigueur** (un tarif `prevue` ne s'applique jamais : il
se contrôle le jour où on le passe `en-vigueur`) :

- à chaque date où la règle, ou un tarif de l'un des deux codes, commence ou finit, pendant la
  période de la règle (une règle prévue comprise) ;
- pour chaque secteur que la condition n'écarte pas (la condition lue en ne connaissant que
  `secteur` : une règle sans `secteur` vaut pour les deux).

Un nouveau tarif qui inverserait l'ordre arrête donc la construction. Quand l'ordre dépend du secteur,
une règle par secteur, conditionnée sur `secteur`, chacune avec le bon code gardé. Un code retiré sans
tarif à une date ne vaut rien de plus : la date passe ; un code gardé sans tarif, face à un retiré qui
en a un, est refusé.

### Une règle qui change à une date

Une règle par version, chacune son identifiant, suffixé de sa date de début :
`verification-age-2026-01-01` (avec `"jusquAu": "2026-07-01"`), puis `verification-age-2026-07-01`
(`"depuis": "2026-07-01"`). L'assembleur ne fabrique pas ces versions, et refuse deux identifiants
égaux. Un tarif qui change n'est pas une règle nouvelle : c'est un tarif de plus dans `tarifs`.

## Les dates

- `depuis` : **le 1er janvier 2026 au plus tôt**. Le lot 1 couvre les actes datés à partir de ce
  jour ; une valeur en vigueur avant (un tarif fixé en décembre 2024) s'écrit
  `"depuis": "2026-01-01"`, et le relevé cité dit depuis quand elle vaut. Un acte daté de 2025 sort
  « non couvert ».
- `jusquAu` : exclu, et après `depuis`.
- `statut: "prevue"` : publiée, pas encore en vigueur ; le moteur ne l'applique jamais.

## Les sources

- Chaque code (son libellé), chaque tarif, chaque règle et chaque cas cite au moins un relevé ; une
  question peut n'en citer aucun.
- Chaque relevé cité existe ; son document est au registre (`sources/index.json`) ; un document
  `a-fournir` n'est jamais cité (on le fournit, on le relève, on le passe `present`).
- Rang 4 (recoupement) : jamais seul. À côté d'un relevé de rang 1 à 3, il peut figurer.
- Le registre : la version `a-preciser` seulement pour un document `a-fournir` ; le relevé d'un
  document `texte-en-ligne` porte son `adresse` ; la version d'un relevé est celle de son document
  au registre (un relevé d'une version ancienne est refusé : on le relève de nouveau).
- Registre et relevés refusent aussi tout champ inconnu : une coquille (`adress`) ne devient pas une
  adresse absente.

## Les mots interdits

Dans tout `libelle` (question, option, code), `aide` et `raison` : « optimiser » et sa famille,
« maximiser », « rentabiliser », « manque à gagner », « pense à ajouter », « n'oublie pas d'ajouter »,
« gagner plus », « rapporter plus », « augmenter tes revenus » (honoraires, gains). La liste est
mécanique (`MOTS_INTERDITS`) et se lit aux espaces normalisées (« manque à gagner » écrit avec une
espace insécable est trouvé) ; toute autre promesse de gain reste interdite, à la relecture.

## Les cas, et la règle exercée

Les cas d'école (`cas/*.json`, tâche 6) sont des listes de :

```json
{ "id": "…", "titre": "…", "courant": true, "negatif": false,
  "reponses": { "dateActe": "2026-03-02", "lieu": "cabinet" },
  "attendu": { "statut": "ok", "lignes": [{ "code": "G", "montant": 30 }], "total": 30, "nePasAjouter": [], "aVerifier": 0 },
  "sources": ["…"], "valideParMedecin": null }
```

Sans `--sans-cas`, chaque règle **en vigueur** est exercée par (définition décidée le 7 décembre
2026) :

- un **cas positif** : un cas daté dans la période de la règle, dont les réponses effectives (celles
  que lit le moteur, `reponsesEffectives`) rendent sa condition vraie ;
- un **cas négatif** : un cas daté dans sa période, qui **répond lui-même** à chaque question que la
  règle lit (la clé est dans `reponses`, et le moteur garde cette réponse telle quelle : ni cachée
  parce que la question est inutile, ni écartée parce qu'elle est mal écrite), et dont les réponses
  effectives la rendent fausse. Une condition qui ne lit rien (`toujours`) ne peut être fausse : elle
  ne demande pas de cas négatif.

Les cas de chemin (`cas-chemin/*.json`, tâche 7 ; `consigne-cas.md`, « Les cas de chemin ») comptent
comme les cas d'école : le générateur (`node outils/cotations/cas-chemin.mjs`) les écrit pour les
règles que les cas d'école n'exercent pas.

Pour une association ou une vérification, les lignes lues sont celles de `attendu.lignes` ; quand le
cas attend deux cotations (`attendu.alternatives`, tâche 7), celles de chacune : la règle est vraie si
elle l'est sur l'une, fausse si elle l'est sur toutes. Une règle prévue n'est pas contrôlée.

Une **règle à quantité** : son cas positif fait sortir sa ligne (condition vraie et quantité positive :
7 km pour un abattement de 2) ; son cas négatif ne la fait pas sortir, soit sa condition est fausse
(il répond aux questions qu'elle lit), soit elle est vraie avec une quantité nulle ou négative, et il
répond alors aussi à la question de la quantité (2 km) : un défaut ne compte pas. Elle demande un cas
négatif même si sa condition ne lit rien.

Un cas est contrôlé comme une règle : il donne la date de l'acte (`dateActe`, une date qui existe :
sans elle, il n'exercerait aucune règle) ; ses réponses vont à des questions déclarées (la date de
l'acte se lit même sans question) et chacune est une réponse que la question accepte telle quelle (option
existante, oui ou non, date qui existe, actes connus sans doublon) ; les codes de `attendu.lignes`
et de `attendu.nePasAjouter` (et ceux de chaque alternative) sont écrits dans une fiche ; il cite au moins un relevé, ses relevés
existent, et le rang 4 ne suffit jamais seul. Une réponse à une question `nombre` est un entier de
`min` à `max` (2,5 ou 301 sont refusés).

## Ce que l'assembleur écrit

`src/data/cotations/base.ts` : l'en-tête « fichier généré par outils/cotations/assembler.mjs — ne
pas modifier à la main », `import type { Base }`, puis `export const BASE: Base = {…}`. La base est
rangée, pour qu'elle ne dépende ni de l'ordre des fichiers ni de celui des champs :

- les questions dans l'ordre des fiches (l'ordre d'affichage) ;
- les codes par nomenclature (NGAP, puis CCAM), par nature (acte, majoration, forfait, indemnité),
  puis par code : c'est l'ordre des lignes du résultat, après le code de base ;
- les tarifs par secteur (`tous`, `s1`, `s2`), date, puis statut ; les règles par identifiant ;
- les champs dans l'ordre des types ;
- `releves` : exactement les relevés que citent ses questions, codes, tarifs et règles (pas ceux que
  seuls les cas citent), par identifiant, chacun avec `document`, `titreDocument` (le titre au
  registre), `localisation`, `adresse` (`null` s'il n'en a pas), `extrait` et `version` : ce que
  l'assistant montre d'un appui sur une ligne.

Elle ne porte aucune date d'assemblage : relancé sans changement, l'assembleur réécrit le même
fichier, à l'octet près. `verifieLe` est la plus récente des dates de relevé (`releveLe`) des
relevés que la base cite et des dates (`le`) des contrôles du journal `sources/controles.json`
(tâche 8, 13 décembre 2026 ; avant, les relevés seuls) : un contrôle mensuel qui ne trouve rien la
relève sans écrire de relevé. Le journal est facultatif (un dossier d'essai peut ne pas en avoir) ;
une entrée par session de contrôle, `{ le, journalOfficielJusquAu, resultat, baseAJour }`, dans l'ordre
chronologique (voir `controle-mensuel.md`) ; seules les entrées à `baseAJour: true` (contrôle sans
nouvelle, base réassemblée) relèvent la date, une entrée à `false` (du nouveau, un écart) ne la bouge pas.

## Les commandes

```bash
node outils/cotations/assembler.mjs --sans-cas --sec   # contrôle, sans les cas ; n'écrit rien
node outils/cotations/assembler.mjs --sans-cas         # tâche 5 : écrit la base avant les cas
node outils/cotations/assembler.mjs                    # dès la tâche 7 : cas d'école et cas de chemin compris
node outils/cotations/cas-chemin.mjs                   # tâche 7 : réécrit cas-chemin/ (après un changement de fiche)
node outils/cotations/cas-chemin.mjs --sec             # n'écrit rien ; sortie 1 si cas-chemin/ n'est pas ce qu'il écrirait
npm run test:cotations                                 # moteur, assembleur, générateur, cas rejoués, contrôles (échantillon)
npm run test:cotations:lourd                           # les mêmes contrôles en grand (22 minutes sur 4 processeurs)
node outils/cotations/controle-sources.mjs             # tâche 8 : le contrôle mensuel local (controle-mensuel.md)
```

Sortie : **0**, tout est accepté (la base est écrite, sauf avec `--sec`) ; **1**, un refus au moins
(tous sont listés, rien n'est écrit), et aussi quand `fiches/` est vide ou absent, ou que les fiches
n'ont aucune question, aucun code ou aucune règle : l'assembleur n'écrit jamais une base vide ; **2**, une option inconnue. Le registre et les relevés se contrôlent
même sans fiche.

## Les refus

Chaque message commence par « cotations : », puis l'endroit (« règle « id » (fiches/f.json) »,
« code « X », tarif 2 (fiches/f.json) », « relevé « id » (releves/f.json) »…). Chaque refus du
tableau a son dossier d'essai, `test/fixtures/mauvais-…` : le dossier `bon/` à un fichier près, qui
produit ce refus et lui seul (`test/assembler.test.mjs`).

| Refus | Message (après l'endroit) | Essai |
|---|---|---|
| JSON illisible | `JSON illisible (…)` | `mauvais-json` |
| Champ manquant | `raison manque` | `mauvais-champ-manquant` |
| Champ mal typé | `priorite doit être un nombre entier` | `mauvais-champ-mal-type` |
| Champ inconnu (fiches, cas, registre, relevés) | `champ inconnu « jusqu_au »` | `mauvais-champ-inconnu`, `mauvais-releve-champ-inconnu` |
| Caractère de contrôle (U+0000 à U+001F) dans l'extrait d'un relevé | `caractère de contrôle U+0007 dans l'extrait (signe 4) : la couche de texte du PDF code ainsi une espace ou un signe de la page ; écrire ce que montre la page (consigne-releve.md, règle 1)` | `mauvais-releve-caractere-controle` (retour à la ligne, tabulation : `VARIANTES`) |
| Période à l'envers | `jusquAu (…) doit suivre depuis (…)` | `mauvais-dates-inversees` |
| Avant le lot 1 | `depuis 2025-12-22 avant le 2026-01-01 (…)` | `mauvais-depuis-avant-2026` |
| Code mal écrit | `code mal écrit (CCAM : quatre majuscules et trois chiffres)` ; un modificateur : `code mal écrit (CCAM : un code d'un seul caractère est un modificateur, de nature « majoration » ; un acte : quatre majuscules et trois chiffres)` (nature `acte`), `code mal écrit (CCAM : quatre majuscules et trois chiffres, ou, pour un modificateur, une majuscule ou un chiffre)` (nature `majoration`) | `mauvais-code-mal-ecrit`, `mauvais-modificateur-acte`, `mauvais-modificateur-deux-caracteres` (et `bon-modificateur`, accepté) |
| En double (code, identifiant de règle, relevé, question, cas, document) | `code en double « A1 » (fichier, fichier)` | `mauvais-code-double`, `mauvais-regle-double`, `mauvais-releve-double`, `mauvais-question-double`, `mauvais-cas-double`, `mauvais-document-double` |
| Aucune source (tarif, code, règle, cas) | `aucune source` | `mauvais-aucune-source`, `mauvais-code-sans-source` |
| Source inconnue | `source inconnue « … »` | `mauvais-source-inconnue`, `mauvais-cas-source-inconnue` |
| Relevé sans document du registre | `document « … » absent du registre` | `mauvais-releve-sans-document` |
| Document à fournir cité | `la source « … » vient d'un document à fournir (« … »)` | `mauvais-a-fournir-cite` |
| Rang 4 seul (règle, tarif, code, question, cas) | `sources de rang 4 seulement (…) : le recoupement ne fonde jamais seul une valeur` | `mauvais-rang-4-seul`, `mauvais-cas-rang-4-seul` |
| Version à préciser hors « à fournir » | `version « a-preciser » réservée à un document à fournir (statut « … »)` | `mauvais-version-a-preciser` |
| Relevé en ligne sans adresse | `adresse manque (document en ligne « … »)` | `mauvais-adresse-manque` |
| Relevé d'une autre version que son document | `version « 2026-06-01 » différente de celle du document au registre (« 2025-12-01 »)` | `mauvais-releve-version` |
| Montant hors de l'extrait, dont le montant calculé d'un coefficient, le montant rond écrit nu (« 30 jours ») et la cellule ronde d'un tableau sans « en euros » ou qui n'est pas le nombre seul | `montant 12,73 absent des extraits de ses relevés de rang 1 à 3 (« … ») : un montant se relève là où il est écrit, jamais calculé d'un coefficient (consigne-releve.md, règle 2)` | `mauvais-montant-hors-extrait`, `mauvais-montant-coefficient`, `mauvais-montant-nombre-nu`, `mauvais-montant-cellule-sans-euros`, `mauvais-montant-hors-cellule` |
| Taux hors de l'extrait | `taux 0,75 (75 %) absent des extraits de ses relevés de rang 1 à 3 (« … »)` | `mauvais-taux-hors-extrait` |
| Libellé hors de l'extrait | `libellé « … » absent des extraits de ses relevés de rang 1 à 3 (« … »)` | `mauvais-libelle-hors-extrait` |
| Code prestation hors de l'extrait | `codePrestation « CCX » absent des extraits de ses relevés de rang 1 à 3 (« … »)` | `mauvais-code-prestation-hors-extrait` |
| Trop de décimales | `montant 47,735 : plus de deux décimales` ; `taux 0,3333333 : plus de six décimales` | `mauvais-decimales-montant`, `mauvais-decimales-taux` |
| Tarifs qui se chevauchent | `deux tarifs « tous » en vigueur se chevauchent (…)` | `mauvais-tarifs-chevauches` |
| Code inconnu (règle ; lignes et « Ne pas ajouter » d'un cas, de ses alternatives) | `code inconnu « Q9 » (code)` ; `code inconnu « Q9 » (lignes)` ; `code inconnu « Q9 » (alternatives)` | `mauvais-code-inconnu`, `mauvais-cas-code-inconnu`, `mauvais-cas-alternative-code-inconnu` |
| Alternatives d'un cas mal écrites | `alternatives doit être une liste de { lignes, total, nePasAjouter, aVerifier } (lignes et total exigés)` ; `alternatives : au moins deux cotations (une seule, c'est le résultat lui-même)` ; `alternatives : le statut est « non-couvert » (deux cotations possibles, aucune ligne en propre)` ; `alternatives : la cotation 2 n'a aucune ligne (une alternative vidée n'est pas une cotation possible)` (endroit : `cas « … », attendu`) | `mauvais-cas-alternative-mal-ecrite`, `mauvais-cas-alternative-une-seule`, `mauvais-cas-alternatives-statut-ok`, `mauvais-cas-alternative-vide` (et `bon-alternatives`, accepté) |
| Question non déclarée | `question non déclarée « urgence »` | `mauvais-question-non-declaree` |
| Condition mal écrite | `condition mal écrite : {…}` | `mauvais-condition` |
| Valeur impossible (condition, réponse d'un cas) | `valeur impossible pour la question « lieu » : {…}` ; `… : "domicil"` ; `… « distance » : 301` | `mauvais-valeur-condition`, `mauvais-cas-valeur-impossible`, `mauvais-cas-nombre-hors-bornes` |
| Question `nombre` sans bornes entières | `max manque` (ou `min doit être un nombre entier`) | `mauvais-nombre-sans-bornes` |
| Défaut hors des bornes | `defaut doit être un nombre entier de 0 à 300` | `mauvais-nombre-defaut-hors-bornes` |
| `plusDe` sur une question qui n'est pas `nombre` | `plusDe sur « lieu », une question « choix » : il faut une question « nombre »` | `mauvais-plus-de-pas-nombre` |
| Quantité sur une question qui n'est pas `nombre` | `quantite lit « age », une question « choix » : il faut une question « nombre »` | `mauvais-quantite-pas-nombre` |
| Abattement hors de l'extrait | `moins 3 (quantite) absent des extraits de ses relevés de rang 1 à 3 (« … ») : l'abattement s'y lit en nombre entier` | `mauvais-quantite-moins-hors-extrait` |
| Aller et retour hors de l'extrait | `allerRetour (quantite) : aucun extrait de ses relevés de rang 1 à 3 (« … ») n'écrit « aller » et « retour »` | `mauvais-quantite-aller-retour` |
| Défaut d'une question `nombre` qui ouvrirait une ligne | `le défaut de « distance » (3) dépasse l'abattement (moins 2) : un défaut n'ajoute jamais d'argent` ; `… dépasse le seuil (plusDe 2) : …` | `mauvais-nombre-defaut-au-dela-moins` (le seuil : `VARIANTES`) |
| Deux ajouts d'un même code à des quantités différentes, vrais ensemble | `ajouts du code IKX à des quantités différentes, qui peuvent être vrais ensemble (une seule ligne : laquelle ?) : règle « … » (…), règle « … » (…)` (sans autre endroit) | `mauvais-quantites-differentes` |
| « Seul l'acte le plus élevé » démenti par les tarifs | `plusEleve : « V1 » (gardé, 35,00 €) vaut moins que « Q15 » (retiré, 36,00 €) le 2026-01-01 en secteur 2` ; `plusEleve : « Q14 » (gardé) n'a pas de tarif le 2026-04-01 en secteur 1, et « M1 » (retiré) en a un (5,00 €)` | `mauvais-plus-eleve-secteur`, `mauvais-plus-eleve-tarif-futur` (un tarif à venir), `mauvais-plus-eleve-garde-sans-tarif` |
| Cas sans date de l'acte | `dateActe manque (sans date de l'acte, un cas n'exerce aucune règle)` (endroit : `cas « … », reponses`) | `mauvais-cas-sans-date` |
| Réponse d'un cas à une question non déclarée | `champ inconnu « urgence »` (endroit : `cas « … », reponses`) | `mauvais-cas-reponse-inconnue` |
| « ligne » hors association et vérification | `condition « ligne » hors d'une association ou d'une vérification` | `mauvais-ligne-hors-association` |
| Champ d'un autre type | `« codeAssociation » ne sert pas à une règle « ajout »` ; `« quantite » ne sert pas à une règle « verification »` | `mauvais-champ-hors-type`, `mauvais-quantite-hors-ajout` |
| Champ exigé par le type | `une règle « association » demande « taux »` | `mauvais-regle-incomplete` |
| Exclusions en cycle | `exclusions en cycle (contradictoires) : M1 retire ZZZZ901 (règle « … », fiches/…), ZZZZ901 retire M1 (règle « … », fiches/…)` (sans autre endroit) | `mauvais-exclusion-contradictoire`, `mauvais-exclusions-en-cycle` |
| Mot interdit | `mot interdit « Pense à ajouter » dans raison` | `mauvais-mot-interdit` |
| Code sans tarif cité ailleurs qu'en « Ne pas ajouter » | `code sans tarif « ZZZZ903 » (code) : il ne se cite que dans une règle « ne-pas-ajouter »` (aussi `garde`, `retire`, `condition « ligne »`) | `mauvais-sans-tarif-ajoute` (les autres : dans le test de `bon-sans-tarif`, accepté) |
| Règle non exercée | `aucun cas ne la rend vraie (cas positif)` ; `aucun cas ne la rend fausse en répondant à « … » (cas négatif)` ; `aucun cas ne l'exerce (ni positif ni négatif)` ; règle à quantité : `aucun cas ne fait sortir sa ligne, avec une quantité positive (cas positif)`, `aucun cas ne la laisse sans ligne (cas négatif) : … quantité nulle ou négative en répondant à « distance »` | `mauvais-sans-cas-positif`, `mauvais-sans-cas-negatif`, `mauvais-negatif-cache` (la seule réponse qui la rendrait fausse est cachée par le moteur), `mauvais-non-exercee`, `mauvais-quantite-sans-cas-positif` (2 km : condition vraie, quantité nulle), `mauvais-quantite-sans-cas-negatif` |
| Journal des contrôles (`sources/controles.json`) mal formé | `le journal des contrôles doit être une liste de { le, journalOfficielJusquAu, resultat, baseAJour }` (sans autre endroit) ; `resultat manque`, `baseAJour manque`, `baseAJour doit être true ou false`, `le doit être une date AAAA-MM-JJ`, `champ inconnu « note »`, `doit être un objet` (endroit : `contrôle « 2026-12-10 » (sources/controles.json)`, ou son rang) | `mauvais-controle-mal-forme` (les autres : `VARIANTES`) |
| Contrôle daté d'avance | `le 2026-12-20 est après aujourd'hui (2026-12-13) : un contrôle ne se date pas d'avance` (« aujourd'hui » : la date du jour à Paris, ou l'option `aujourdhui` de `assembler()`, que `controle-sources.mjs` fixe à sa date `--le`) | `mauvais-controle-futur` |
| Journal officiel lu au-delà du jour du contrôle | `journalOfficielJusquAu (2026-12-11) après le jour du contrôle (2026-12-10) : le Journal officiel ne se lit pas d'avance` | `mauvais-controle-jo-apres` |
| Contrôles hors de l'ordre chronologique | `hors de l'ordre chronologique (il suit le contrôle du 2026-12-10)` (deux contrôles le même jour passent) | `mauvais-controle-ordre` |
| Aucune fiche | `aucune fiche dans fiches/ : rien à assembler` (sans endroit) | `mauvais-sans-fiche` |
| Base incomplète | `base incomplète : aucune question, aucun code, aucune règle dans les fiches (…)` (sans endroit) | `mauvais-fiche-vide` |
| Aucun cas | `aucun cas dans cas/ : rien n'exerce les règles (…)` (sans endroit) | `mauvais-sans-cas-du-tout` |
| Cas de chemin périmé ou écrit à la main | `règle inconnue « … » (relancer node outils/cotations/cas-chemin.mjs)` ; `n'exerce pas sa règle « … » en positif (relancer …)` ; `attenduDe doit être « moteur » (l'attendu d'un cas de chemin est la sortie du moteur)` (endroit : `cas de chemin « … » (cas-chemin/…)`) ; un identifiant déjà pris par un cas d'école : `cas en double « … » (cas/…, cas-chemin/…)` | `mauvais-cas-chemin-regle-inconnue`, `mauvais-cas-chemin-n-exerce-pas`, `mauvais-cas-chemin-attendu-ecrit`, `mauvais-cas-chemin-double` (et `bon-chemin`, accepté) |

Les mêmes gabarits servent au registre, aux relevés et aux cas (« manque », « doit être… »,
« champ inconnu ») ; leurs variantes (registre absent, options d'une question, identifiants réservés,
valeur par défaut, taux hors de 0 à 1, date ou type d'une réponse de cas, mot interdit à espace
insécable, bornes d'une question, `plusDe` au-delà du maximum, quantité mal écrite ou sur une
question non déclarée, `plusEleve` à `false` ou hors d'une exclusion, défaut au-delà d'un seuil
`plusDe`, abattement lu dans un numéro d'article…) sont essayées une à une dans le même test
(`VARIANTES`).
Un élément refusé ne fait pas refuser ce qui le cite : un défaut, un message. Le contrôle des cas
ne tourne que lorsque tout le reste est accepté : une base mal formée ne se rejoue pas.
