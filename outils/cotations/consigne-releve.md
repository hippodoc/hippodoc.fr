# Consigne de relevé : cotations de médecine générale

Pour qui relève un texte pour la base des cotations (`outils/cotations/`). Un relevé est la preuve
d'une valeur ou d'une règle : un passage recopié **mot pour mot** d'un document du registre
(`sources/index.json`), avec l'endroit exact où il se trouve. Les fiches (tâche 5) ne citent que des
relevés, et l'assembleur refuse toute valeur qui n'en a pas.

## Ce qu'on relève

- Tout passage qui fixe un **code**, un **libellé**, un **tarif**, une **date d'effet**, une
  **condition** (âge, lieu, horaire, patient, régulation, prescription), un **cumul permis ou
  interdit**, un **modificateur**, une **exception**. Un passage par règle : si un article fixe à la
  fois un tarif et une condition, deux relevés valent mieux qu'un long.
- Le calendrier : une valeur annoncée pour une date future se relève avec la phrase qui donne sa
  date. Elle sera « prévue » tant que la date n'est pas atteinte (le comité d'alerte peut la
  suspendre : il l'a fait en 2025).
- Ce qui abroge ou remplace : l'article qui remplace un code ou un tarif se relève aussi, pour dater
  la fin de l'ancien (`jusquAu`).

## Les règles

1. **Mot pour mot.** L'extrait est le texte du document, signe pour signe : mêmes mots, même
   ponctuation, mêmes majuscules, mêmes guillemets, même apostrophe (’ ou '), mêmes montants (« 30 €
   », « 30 euros », « 30,00 € » ne s'échangent pas). Seule retouche permise : les **espaces
   normalisées** (suite d'espaces, de tabulations ou de retours à la ligne ramenée à une seule
   espace ; espaces de début et de fin retirées). Un mot coupé en fin de ligne par un trait d'union
   de césure se recolle ; un trait d'union qui fait partie du mot reste. **Aucun caractère de
   contrôle** (U+0000 à U+001F, tabulation et retour à la ligne compris) : la couche de texte d'un
   PDF en met parfois là où la page montre une espace ou un signe (U+0003 au Journal officiel, plus
   bas ; U+0007, « BEL », entre « a) » et « Consultation » dans le mémo des visites longues, constaté
   le 7 décembre 2026, tâche 5, famille 2). On le remplace par ce que montre la page relue en image
   (là, une espace), et l'assembleur refuse un extrait qui en garde un.
2. **Rien de déduit.** Jamais une valeur tirée d'un autre document, d'un calcul, d'une habitude ou
   de la mémoire. Un montant qui n'est pas écrit dans l'extrait n'existe pas pour la base, même s'il
   « se déduit » d'un coefficient et de la valeur d'une lettre clé. Un acte coté par coefficient
   (« K 4 ») n'entre dans la base que si **le montant lui-même** est écrit dans un document de rang 1
   à 3 (mémo de facturation, tableau des tarifs, annexe 24 de la CCAM) : on relève ce montant là où
   il est écrit (le coefficient peut se relever aussi, pour la fiche). Sinon, l'acte reste hors de la
   base. L'assembleur refuse un montant qu'aucun extrait n'écrit (décidé le 7 décembre 2026).
3. **Extrait entier.** Ne pas couper une phrase au milieu d'une condition (« sauf… », « à
   l'exception de… », « dans la limite de… »). S'il faut abréger un long article, faire plusieurs
   relevés de phrases entières plutôt qu'un extrait troué. Jamais de « […] » dans un extrait.
4. **Tableaux.** Une ligne de tableau se recopie dans l'ordre des colonnes, cellules séparées par
   « | », avec dans `localisation` le titre du tableau et les intitulés de colonnes. Exemple de
   `localisation` : « Annexe 2, tableau « Tarifs », colonnes Code | Libellé | Tarif ». Un montant
   rond écrit sans décimales ni « € » (« 10 ») ne fonde un tarif que s'il forme à lui seul une
   cellule de la ligne **et** que la `localisation` dit « en euros », recopié du titre du tableau ou
   de l'intitulé de la colonne (« tableau « Article 1 Tarifs en vigueur en euros » ») ; un tableau
   sans unité écrite ne fonde pas un montant rond (`consigne-fiches.md`, « Les codes »). Un tableau
   « en euros » peut avoir d'autres colonnes de nombres (un coefficient, un code association, un
   numéro) : l'assembleur ne sait pas lire les colonnes, donc la fiche ne cite un tel relevé comme
   montant que pour la cellule de la colonne des tarifs, celle que nomme la localisation.
5. **Localisation précise** : article (et alinéa ou point s'il y en a), annexe, titre et chapitre de
   la NGAP, page du PDF (numéro imprimé, sinon rang de la page dans le fichier, à dire lequel).
6. **Version** : celle du document lu — pour le Journal officiel, la date du texte (ex.
   `2024-06-20`) ; pour un document d'ameli, la date de version imprimée dessus (« Version du … ») ;
   à défaut, la date de mise en ligne affichée sur la page de téléchargement. `releveLe` : le jour
   où le passage a été lu.
7. **Rang des sources** (voir README) : un relevé de rang 4 (présentation syndicale, OMNIPrat,
   SESAM-Vitale) ne fonde jamais une valeur seul ; il sert à comparer. Quand un texte de rang 1 et
   un document de rang 2 ou 3 divergent, on relève les deux et la fiche dira le conflit.
8. **Texte muet ou ambigu** : ne rien combler. On relève ce que dit le texte, et la question restée
   ouverte va dans la fiche comme règle `verification` (les deux lectures, chacune avec son relevé).
9. **Document illisible** (image sans texte, page refusée, fichier absent) : pas de relevé. On le dit
   dans le rapport, avec ce qui a été essayé. Le document passe ou reste `a-fournir`.

## Le format

Un fichier par document : `releves/<id du document>.json`.

```json
{
  "document": "jo-decision-uncam-2024-10-29",
  "releveLe": "2026-12-07",
  "releves": [
    {
      "id": "jo-decision-uncam-2024-10-29-art-1-1",
      "document": "jo-decision-uncam-2024-10-29",
      "localisation": "Article 1er, 1°",
      "adresse": "https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI…",
      "extrait": "…le texte, mot pour mot…",
      "version": "2024-10-29",
      "releveLe": "2026-12-07"
    }
  ]
}
```

- `id` : l'id du document, puis la localisation en minuscules sans accents (`-art-2-3-b`,
  `-annexe-1-p-12`) ; unique dans toute la base, jamais réutilisé pour un autre passage.
- `document` : l'id du registre ; il doit exister dans `sources/index.json`.
- `localisation` : l'endroit dans le document, en mots (article, alinéa, annexe, page), sans adresse.
- `adresse` : la page où lire le passage. Pour le Journal officiel, la page Légifrance de l'article
  (`https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI…`) ; pour un document fourni, l'adresse
  du document au registre, suivie de `#page=N` pour un PDF.
- Les fichiers sont en UTF-8 ; l'extrait garde ses caractères (espaces insécables comprises : la
  normalisation ne touche que la suite d'espaces, pas leur nature).

## Pour le Journal officiel

Adresses à citer : la page Légifrance du texte (`https://www.legifrance.gouv.fr/jorf/id/JORFTEXT…`),
celle que tout le monde peut ouvrir, dans l'entrée du registre ; la page Légifrance de l'article
(`https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI…`) dans le champ `adresse` du relevé.
Lecture : par l'outil Légifrance de la session, ou par la base ouverte de la DILA
(`https://echanges.dila.gouv.fr/OPENDATA/JORF/`), qui est la même base de textes.
Un texte publié seulement en image au Journal officiel (une annexe en fac-similé) se lit dans le PDF
du Journal officiel authentifié ; s'il n'est pas lisible d'ici, il n'a pas de relevé.

La convention du 4 juin 2024 (`jo-convention-2024-06-04`, PDF du JORF du 21 juin 2024, 724 pages) a
une couche de texte qui paraît sans espaces : elles y sont codées par le caractère U+0003 (constaté
le 7 décembre 2026, tâche 5). Lue avec `pdftotext -layout`, puis U+0003 remplacé par une espace,
« Ͳ » (U+0372) par le trait d'union et « ɉ » (U+0249) par l'apostrophe droite « ' » (glyphe vu à
400 points par pouce, page 128), elle redonne le texte, à découper par programme comme ailleurs. Les
puces des listes (« x » dans cette couche, « • » à l'écran) ne sont pas du texte : l'extrait ne les
garde pas. Chaque extrait se relit ensuite sur la page affichée (`pdftoppm -r 150 -f N -l N -png`).
`adresse` : l'adresse du registre suivie de `#page=N` (rang de la page dans le fichier) ;
`localisation` : l'article et la page du fichier (le Journal officiel imprime « Texte 22 sur 110 »,
sans numéro de page).

## Pour un document d'ameli

Le fichier est fourni par le propriétaire (ameli refuse les lectures automatiques). Avant de
relever : ranger le fichier dans `sources/`, calculer son empreinte (`sha256sum`), mettre à jour son
entrée du registre (`fichier`, `empreinte`, `version` lue sur le document, `statut: "present"`).
Un relevé cite la page du PDF (`localisation` en mots, `adresse` avec `#page=N`). Avant d'écrire un
extrait, chercher les caractères de contrôle de la couche de texte (règle 1) : le mémo des visites
longues (`ameli-memo-visites-longues-vsp`) code par U+0007 l'espace qui suit « a) », « b) », « c) »,
« d) » dans la première colonne de son tableau.
