# Le contrôle mensuel de la base des cotations

La procédure qu'une session suit seule, **le 3 de chaque mois** (une tâche programmée la lit et rend
compte au propriétaire). Elle dit si quelque chose a changé dans les textes depuis le dernier contrôle,
et, s'il n'y a rien, relève la date de vérification de la base. Elle ne change jamais une valeur.
Méthode de la base : `README.md` ; MIGRATION.md § 9.ir ; CLAUDE.md, « Les cotations ».

Le journal des contrôles est `sources/controles.json` (une entrée par session, dans l'ordre :
`{ "le": "AAAA-MM-JJ", "journalOfficielJusquAu": "AAAA-MM-JJ", "resultat": "…", "baseAJour": true }`).
`baseAJour` est exigé : `true` quand le contrôle n'a rien trouvé et que la base est réassemblée (§ 4),
`false` quand il a trouvé du nouveau ou un écart (§ 3 bis, § 5 : la base ne reflète pas encore ce qu'il a
vu). L'assembleur le lit : la date de vérification de la base (`verifieLe`) est la plus récente des dates
des relevés et des contrôles à `baseAJour: true` ; un contrôle à `false` ne la bouge pas, et la base n'a
pas à être réassemblée (elle reste celle que donnent les fiches : pas de fausse alerte le mois suivant).
Il refuse une entrée mal formée (dont `baseAJour` absent ou qui n'est ni `true` ni `false`), datée
d'avance, un Journal officiel lu au-delà du jour du contrôle, des entrées hors de l'ordre.

## 1. Lire le Journal officiel depuis le dernier contrôle

Le point de départ : `journalOfficielJusquAu` de la dernière entrée du journal, la plus haute date de
publication déjà lue ; les textes à lire sont ceux publiés après elle. Ce qu'on cherche :

- les **décisions de l'UNCAM** « relative à la liste des actes et prestations pris en charge par
  l'assurance maladie » (elles modifient la NGAP ou la CCAM) : les lire toutes, et ne garder que celles
  qui touchent la médecine générale (les autres : infirmiers, kinésithérapeutes, biologie, CCAM de
  spécialité… se notent « lues et écartées », comme au README) ;
- les **avenants à la convention médicale du 4 juin 2024** et leurs **arrêtés d'approbation**
  (« portant approbation de l'avenant n° … à la convention nationale organisant les rapports entre les
  médecins libéraux et l'assurance maladie ») ;
- les textes sur la **permanence des soins** (arrêté du 20 avril 2011 « relatif à la rémunération des
  médecins participant à la permanence des soins en médecine ambulatoire » et ses modifications ; décrets
  sur la permanence des soins ambulatoires, articles R. 6315-1 et suivants du code de la santé publique) ;
- l'**avis du comité d'alerte** sur l'objectif national de dépenses d'assurance maladie (voir § 2).

### La voie qui marche : les archives de la DILA

La DILA publie chaque jour le Journal officiel en données ouvertes (la base de Légifrance). Les pages de
Légifrance, elles, répondent aux programmes par un défi Cloudflare (HTTP 403). Dans le dossier de travail
de la session (pas dans le dépôt), un dossier vide par session :

```bash
D=<dossier de travail>/dila && mkdir -p "$D" && cd "$D"
# La liste des archives quotidiennes ; garder celles dont la date du nom est ÉGALE OU POSTÉRIEURE à
# journalOfficielJusquAu : le nom dit l'heure où l'archive a été faite, pas la date du Journal qu'elle porte
# (JORF_20261207-212957 portait le Journal du 7 décembre ; une archive du soir peut porter celui du lendemain).
curl -s https://echanges.dila.gouv.fr/OPENDATA/JORF/ | grep -o 'JORF_[0-9]\{8\}-[0-9]\{6\}\.tar\.gz' | sort -u
# Chacune (plusieurs par jour, de 0,01 à 7 Mo) :
curl -s -O https://echanges.dila.gouv.fr/OPENDATA/JORF/JORF_<date>-<heure>.tar.gz
for f in JORF_*.tar.gz; do mkdir -p "x/${f%.tar.gz}" && tar -xzf "$f" -C "x/${f%.tar.gz}"; done
```

Puis les titres des textes publiés, filtrés (un script écrit dans un autre dossier que les archives, lancé
avec `python3 -I script.py "$D/x"`) :

```python
import os, re, sys
vus = {}
for d, _, fs in os.walk(sys.argv[1]):
    for f in fs:
        if not (f.startswith('JORFTEXT') and f.endswith('.xml')): continue
        t = open(os.path.join(d, f), encoding='utf-8', errors='replace').read()
        titre = re.search(r'<TITREFULL[^>]*>(.*?)</TITREFULL>', t, re.S)
        publie = re.search(r'<DATE_PUBLI>(.*?)</DATE_PUBLI>', t)
        if titre: vus[f[:-4]] = (publie.group(1) if publie else '?', ' '.join(titre.group(1).split()))
mots = re.compile(r"médecin|sécurité sociale|santé publique|assurance maladie|caisses d'assurance maladie|"
                  r"UNCAM|permanence des soins|actes et prestations|nomenclature|convention nationale|"
                  r"comité d'alerte|objectif national de dépenses", re.I)
for k, (date, titre) in sorted(vus.items(), key=lambda kv: kv[1][0]):
    if mots.search(titre): print(date, k, '|', titre)
```

Les archives contiennent aussi des textes anciens remis à jour : ne lire que les textes dont la date de
publication (`DATE_PUBLI`) suit `journalOfficielJusquAu`. Le prochain `journalOfficielJusquAu` est la plus
haute `DATE_PUBLI` effectivement lue (pas la date du contrôle, ni celle du nom d'une archive). Un texte retenu se lit en entier dans son XML (même dossier), et sa
page Légifrance se cite : `https://www.legifrance.gouv.fr/jorf/id/<JORFTEXT…>`. Le 13 décembre 2026, cette
lecture (archives `JORF_20261207-212957` à `JORF_20261213-013704`, à la suite de la tâche 1, arrêtée à
`JORF_20261206-205548`) a rendu tous les textes publiés du 7 au 13 décembre (plus haute `DATE_PUBLI` : le
13 décembre), dont deux avis sur des décisions de l'UNCAM (participation de l'assuré à des médicaments,
hors du champ).

### L'outil Légifrance de la session, en appoint

Essayé le 13 décembre 2026, requête par requête (ce qu'il rendait ce jour-là) :

| Outil | Requête | Ce qu'il rend |
|---|---|---|
| `rechercher_texte_legal` | « convention nationale organisant les rapports entre les médecins libéraux et l'assurance maladie conclue le 4 juin 2024 » | l'arrêté du 20 juin 2024 (au registre : la requête marche) ; un arrêté d'approbation d'avenant à cette convention sortirait ici |
| `rechercher_texte_legal` | « approbation avenant convention médecins libéraux 4 juin 2024 » | les avenants de la convention de 2016 seulement : aucun avenant à celle de 2024 |
| `rechercher_texte_legal` | « rémunération des médecins participant à la permanence des soins en médecine ambulatoire » | l'arrêté du 5 août 2026 (au registre) et les plus anciens : rien de plus récent |
| `rechercher_texte_legal` | le titre exact de la décision de l'UNCAM du 7 novembre 2025, champ `TITLE` | **rien** : les décisions de l'UNCAM n'y sortent pas, même au registre |
| `consulter_journal_officiel` | le même titre ; ou « Union nationale des caisses d'assurance maladie », type `DECISION`, du 16 novembre au 13 décembre 2026 | des numéros NOR **sans titre ni date**, et le filtre de dates ignoré (des textes de 2007 à 2023 sortent pour décembre 2026) : inutilisable seul |
| `rechercher_code_juridique` | code « Code de la sécurité sociale », « comité d'alerte avis au plus tard le 15 juin » ; « risque sérieux de dépassement entrée en vigueur revalorisation … 1er janvier » | des extraits de L114-4-1 et L162-14-1-1 (§ 2) |

Ses extraits sont coupés (« [...] ») : jamais un relevé mot pour mot (README, « L'accès aux sources »).
Il sert à vérifier qu'un avenant ou un arrêté connu sort, pas à lire les décisions de l'UNCAM : pour
elles, la DILA. Si les deux voies échouent, le contrôle ne peut pas être fait : le dire au propriétaire,
n'écrire aucune entrée au journal.

## 2. Ce qui se surveille (conception, § 6)

- **L'avenant 1** à la convention du 4 juin 2024 (consultation de la ménopause, permanence des soins) :
  aucun n'est publié au 13 décembre 2026.
- **La refonte de la CCAM** (des codes changeront) et **les nouvelles versions** de la CCAM (version 85,
  applicable le 15 décembre 2026, au registre) et de la NGAP (version du 16 novembre 2026) : une nouvelle
  version suit une décision de l'UNCAM ; ameli la publie ensuite.
- **Le comité d'alerte.** « Chaque année, au plus tard le 1er juin, et en tant que de besoin, le comité
  rend un avis sur le respect de l'objectif national de dépenses d'assurance maladie pour l'exercice en
  cours » (code de la sécurité sociale, L114-4-1, extrait rendu par l'outil Légifrance le 13 décembre
  2026). L162-14-1-1, II commence par « Lorsque le comité d'alerte sur l'évolution des dépenses de
  l'assurance maladie émet un avis considérant qu'il existe un risque sérieux de dépassement de l'objectif
  national des dépenses d'assurance » (l'extrait s'arrête là) et dit plus loin : « A défaut d'un avenant
  fixant à nouveau une date d'entrée en vigueur des revalorisations compatible avec les mesures de
  redressement mentionnées à l'article L. 114-4-1, l'entrée en vigueur est reportée au 1er janvier de
  l'année suivante » (extraits). C'est ce qui a reporté à janvier 2026 des mesures
  prévues en juillet 2025. En mai et en juin, `controle-sources.mjs` le rappelle : chercher l'avis et relire les dates des valeurs « prévues ».
  L'outil ne rend que des extraits : relire les deux articles en entier (DILA, base LEGI) avant d'écrire
  la règle ailleurs que dans ce rappel.
- **Les documents encore à fournir** (`a-fournir` au registre ; `controle-sources.mjs` les liste) : les
  circulaires CIR-32/2024 et CIR-14/2025, le cahier des charges régional de la permanence des soins.

## 3. Le contrôle local

```bash
node outils/cotations/controle-sources.mjs
```

Sans réseau. Il échoue (code 1) si un document présent du registre a disparu ou changé d'empreinte, si
une valeur « prévue » a atteint sa date (à confirmer au Journal officiel), si la base a été vérifiée il y
a plus de 35 jours, ou si la base écrite n'est plus celle que donnent les fiches. Il liste aussi les
documents à fournir et en ligne, le dernier contrôle, et le rappel du comité d'alerte en mai et en juin.
Le 3 du mois, avant l'entrée du jour, la date de plus de 35 jours ne sonne que si un mois a été manqué.
Un écart : § 3 bis.

## 3 bis. Quand `controle-sources.mjs` signale un écart (code 1)

Tout écart compte comme « du nouveau » (§ 5), même si le Journal officiel n'a rien publié, sauf le
dernier cas ci-dessous. La session n'écrit rien d'autre qu'une entrée au journal qui dit l'écart, avec
`"baseAJour": false` (la base n'est pas touchée ni réassemblée, la date affichée ne bouge pas), et le
compte rendu au propriétaire :

- **une valeur « prévue » dont la date est passée** : elle ne passe « en vigueur » (ou à une autre date)
  que par le relevé du texte qui la confirme (une décision de l'UNCAM, un avenant, la NGAP ou la page des
  tarifs d'ameli à jour), jamais parce que la date est atteinte ; le compte rendu dit laquelle et ce qu'il
  faut lire ;
- **un document présent absent ou d'empreinte différente** : la session ne recalcule jamais une empreinte
  et ne remet aucun fichier ; le propriétaire dit si le document a changé (il faut alors le relire en
  entier) ou s'il a été abîmé ;
- **la base écrite n'est plus celle des fiches, ou l'assembleur refuse les fiches** : quelqu'un a changé
  la base ou les fiches à la main ; le dire, ne rien réassembler ;
- **« plus de 35 jours » seul** (un contrôle manqué) : continuer au § 4 (entrée au journal à
  `"baseAJour": true`, réassembler), puis relancer `controle-sources.mjs`, qui doit alors passer ; s'il
  signale encore quelque chose, c'est l'un des cas ci-dessus. Il n'est pas « seul » quand la dernière
  entrée du journal est à `"baseAJour": false` (le script l'affiche : « en attente : … ») : voir plus bas.

**Une entrée à `"baseAJour": false` en attente.** Tant que la dernière entrée à `false` n'est pas résolue
(documents relevés, base réassemblée, § 5), **toute nouvelle entrée est à `false`**, même un mois sans
rien de nouveau au Journal officiel : sinon un mois calme ferait avancer la date de vérification au-delà
d'une nouveauté que la base n'applique pas encore. Le compte rendu rappelle ce qui reste en attente.
Seule l'entrée qui accompagne la résolution (§ 5, point 7) repasse à `true`.

## 3 ter. La page des tarifs : chaque code a son verdict

`controle-sources.mjs` vérifie aussi la couverture (`couverture.md`, plan 3, tâche 2) : la liste des codes de la
page des tarifs d'ameli (`couverture-codes.json`) doit être tirée du PDF rangé au registre (`ameli-tarifs-mg`,
même empreinte), et chaque code de la liste doit avoir son verdict (« dans la base », « à ajouter », « hors
champ ») ; un code « dans la base » doit y être. ameli refuse les téléchargements automatiques : la page se relit
quand le propriétaire en fournit une nouvelle version (d'habitude avec la NGAP, § 5), et au moins une fois par
trimestre, lui demander la page du jour pour la comparer à celle du registre.

Quand une nouvelle page des tarifs arrive :

1. la ranger au registre (`sources/documents/`, empreinte, version imprimée), comme au § 5 ;
2. `node outils/cotations/couverture-codes.mjs` (il faut `pdftotext`, de poppler) : la liste est réécrite ; son
   diff montre les codes apparus ou disparus ;
3. `node outils/cotations/controle-sources.mjs` : chaque code nouveau sans verdict sort en écart
   (« couverture.md : le code … de la page des tarifs n'a pas de verdict ») ;
4. **ne rien trancher seul** : inscrire au journal, entrée à `"baseAJour": false`, chaque code nouveau (« codes
   nouveaux sur la page des tarifs du … : … ; verdict à donner ») et le dire dans le compte rendu au
   propriétaire ; le verdict se donne ensuite d'après le texte (NGAP, Journal officiel), avec la phrase qui le
   dit, et un code « à ajouter » suit la chaîne habituelle (relevé, fiche, cas, `couverture.md`).

Un code qui disparaît de la page sort aussi en écart (« … n'est pas un code de la page des tarifs ») : sa ligne
de `couverture.md` se retire, et s'il est dans la base, son tarif se relit (une fin, `jusquAu`).

## 4. Rien de nouveau

0. **La branche** : partir de `main` à jour. Si une pull request « Cotations : contrôle du … » est encore
   ouverte, partir de sa branche (le travail du mois précédent n'est pas encore sur `main`) et le dire dans
   le compte rendu :

   ```bash
   gh api 'repos/hippodoc/hippodoc.fr/pulls?state=open' --jq '.[] | select(.title | startswith("Cotations : contrôle du")) | "\(.number) \(.head.ref) \(.base.ref)"'
   ```

   Si cette procédure (`outils/cotations/controle-mensuel.md`) n'est pas encore sur `main`, partir de
   `claude/zealous-gates-bvac0b` : la pull request vise alors cette branche, **jamais `main`**.
1. Une entrée au journal : `le` = la date du jour, `journalOfficielJusquAu` = la plus haute date de
   publication (`DATE_PUBLI`) lue (pas plus tard que `le`), `resultat` = « rien de nouveau : » puis ce qui a été lu (les archives, du
   … au …), et les textes du champ vus et écartés, `baseAJour` = `true` (`false` si une entrée à `false`
   est encore en attente, § 3 bis : dans ce cas, ne pas réassembler, la date ne bouge pas).
2. `node outils/cotations/assembler.mjs` (la date de vérification suit ; sans ce passage, la base écrite
   ne serait plus celle que donne le journal, et le contrôle du mois suivant le signalerait) puis
   `node outils/cotations/controle-sources.mjs` et `npm run test:cotations`.
3. Commit sur une branche `claude/…` (les deux lignes de fin de session), poussée, puis la pull request au
   titre « Cotations : contrôle du <date> », vers la branche de départ du point 0 (`main`, ou
   `claude/zealous-gates-bvac0b` tant que la procédure n'est pas sur `main`) :

   ```bash
   gh api repos/hippodoc/hippodoc.fr/pulls -f title='Cotations : contrôle du <date>' \
     -f head='claude/<branche>' -f base='main' -f body='<le compte rendu>'
   ```

   Le propriétaire la fusionne.
4. Le compte rendu au propriétaire, en deux lignes : « Contrôle des cotations du <date> : rien de nouveau
   au Journal officiel du … au …. Pull request : <lien>. »

## 5. Du nouveau

Ne rien changer seul. Le compte rendu dit quoi (le texte, sa date, son lien Légifrance), depuis quand il
s'applique, ce qu'il touche dans la base (codes, règles, cas), et quels documents d'ameli demander au
propriétaire (ameli refuse les téléchargements automatiques : c'est lui qui les fournit ; d'habitude la
NGAP et la « CCAM à imprimer » à jour, la page des tarifs, un mémo de facturation). Une entrée au journal
dit ce qui a été trouvé et ce qui en a été fait (« demandé au propriétaire le … »), avec
`"baseAJour": false` : la base n'est pas réassemblée, sa date ne bouge pas (elle ne reflète pas encore ce
texte). Toute entrée suivante reste à `false` jusqu'à la résolution (§ 3 bis). Branche, commit et pull
request comme au § 4 (points 0 et 3).

Quand les documents arrivent :

1. le registre (`sources/index.json` : version, empreinte, `present`), les relevés (`releves/`,
   `consigne-releve.md`), les fiches (`fiches/`, `consigne-fiches.md`) ;
1 bis. **une nouvelle NGAP : les codes qui ne sont pas sur la page des tarifs** (à la main ; aucun essai ne le
   garde, `couverture.md`, « La NGAP au-delà de la page des tarifs ») : parcourir l'annexe 2 (lettres clés et codes
   prestations, p. 226 et suivantes) et le sommaire des articles modifiés par la décision de l'UNCAM ; pour chaque
   code qui n'est ni dans `couverture-codes.json` ni dans la base, chercher dans le texte qui peut le coter ; un code
   qu'un généraliste cote s'écrit dans la section « La NGAP au-delà de la page des tarifs » de `couverture.md`, avec
   la phrase qui le dit et sa page, et se signale au propriétaire (à ajouter, ou hors champ, avec la raison) ;
2. `node outils/cotations/assembler.mjs` ;
3. `node outils/cotations/cas-chemin.mjs`, puis **lire le diff de `cas-chemin/`** : un cas de chemin fige
   la sortie du moteur ; le régénérer sans le lire, c'est accepter un défaut ;
4. rejouer les cas d'école (`npm run test:cotations`) : un écart se règle sur le texte, jamais en
   recopiant le moteur dans le cas ;
5. `npm run test:cotations:lourd` (22 minutes) ;
6. relire `LECTURES_RELUES` (`src/lib/cotations/test/controles.ts`) : chaque entrée vaut-elle encore ?
7. l'entrée au journal (`"baseAJour": true` : la base reflète maintenant les textes lus ; c'est elle qui
   résout l'attente), réassembler, puis la pull request, comme au § 4.

## 6. Ce que la session n'a pas le droit de faire

- modifier une valeur (tarif, règle, libellé, date) sans relevé d'un document du registre ;
- pousser sur `main` ;
- toucher au dépôt de l'application (`roshangbd/hippodocfinary`).
