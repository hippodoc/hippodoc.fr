# Cotations, plan 3 : relier l'outil au site, et les finitions — plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Relier l'outil de cotations, publié le 13 décembre 2026, au reste du site (articles, fils d'Ariane,
menu), aux dates que la conception fixe, et faire les finitions que la relecture finale du plan 2 a renvoyées ici.

**Architecture:** Ce qui ne doit paraître qu'à une date se construit dès maintenant derrière une date écrite dans le
code (`depuis(date)`, date de construction) ; une tâche programmée, ce jour-là, relance une construction par une
pull request d'une ligne (journal du chantier), pour que le changement soit en ligne le jour dit.

**Spec:** `docs/superpowers/specs/2026-12-07-cotations-design.md` § 8 et § 9 ; CLAUDE.md (« Un seul en-tête, un seul
pied », « Les outils gratuits », « Les cotations », « Blog ») ; MIGRATION.md § 9.iv ; triage de la relecture finale
du plan 2 (`docs/cotations/decisions-plan-2.md`).

## Global Constraints

- Adresses figées ; aucune page retirée ; le contenu des articles ne se réécrit pas : une phrase ajoutée par
  article, signalée dans MIGRATION.md.
- Le menu (« Cotations » dans la liste « Outils gratuits » de l'en-tête, le tiroir et le pied) n'apparaît pas avant
  le **6 janvier 2027** (bilan à 30 jours du simulateur, conception § 8) ; mesuré aux sept largeurs, police chargée
  et bloquée, espacement de texte agrandi ; le tiroir tient à 390 × 844 sans défiler ; `MESURE_ENTETE_PIED` et
  `data-ph` à jour. Si le bilan du simulateur déclenche le repli décidé (CLAUDE.md, § 9.il), le propriétaire
  tranche avant.
- Fils d'Ariane des outils existants (simulateur, guide des déclarations et ses pages, calculette, licence et ses
  fiches, guide) : Accueil › Outils gratuits › outil, **une semaine après le lancement, le 20 décembre 2026** ;
  preuve par script que seuls le fil (écran) et le `BreadcrumbList` changent.
- `npm run test:cotations`, build + `verify-site.mjs` à chaque tâche ; feuille commune inchangée sauf raison dite.

---

### Task 1 : Les finitions renvoyées au plan 3

Triées « plan 3 » par la relecture finale du plan 2 ; une ligne de test par point.
- [ ] Contrôles : tirer aussi le dernier jour d'une période qui se ferme ; silence, ordre, paires et M12 prennent
  leurs dates dans `periodesDeLaBase` ; un essai qui fausse l'ancien tarif dans la nouvelle période ; `pas-un-samedi`
  un jour férié.
- [ ] `presentation.ts` : un essai qui liste les règles que chaque préfixe large attrape (`hors-champ-gl1-et-`…) ;
  dans « Ne pas ajouter », après les actes, l'ordre suit la priorité de la base (une MHP « due dans aucune lecture »
  ne passe plus devant une majoration de nuit).
- [ ] Îlot : la barre du téléphone montre « × n » ; une heure de nuit répondue reste au plus 6 heures (au-delà, remise
  à zéro avec le même message que le changement de jour) ; le test du build après un aperçu dit clairement quoi faire.
- [ ] Pages : un avertissement de `verify-site.mjs` quand un tarif affiché a un `depuis` postérieur à
  `COTATIONS_LAST_UPDATED_ISO` ; le tableau du moyeu au téléphone (~10 000 px) se replie par groupe (`<details>`
  ouverts sur ordinateur, ancres qui ouvrent leur groupe), mesuré, aucun texte perdu pour les robots.
- [ ] Coupures : espaces insécables là où un nombre et son unité se séparent (« 6 h », « 48 heures ») et devant « ? »,
  au rendu (`nouer()` de `src/lib/typo.ts`), sans changer un caractère des données.
- [ ] Base : `zoneMontagne` ne s'affiche plus où elle ne change rien (garde, MU, SAS après 24 h hors `mt`), et le
  « ? » nomme la MDM quand la zone est de montagne ; relecture de facturation, cas de chemin relus, contrôles lourds.

### Task 2 : Compléter la base (RDV, et l'audit de tout ce qu'un généraliste cote)

Demande du propriétaire, 13 décembre 2026 : « c'est justement ce type de cotation qu'on doit pas oublier ». RDV
(rendez-vous prévention, 30,00 €, page des tarifs d'ameli du 3 décembre 2026) manquait : la liste du lot 1 avait été
tirée de la carte, jamais rapprochée de la liste entière des codes. Cette tâche fait ce rapprochement une fois pour
toutes et le garde.
- [ ] Audit : chaque code de la page des tarifs des généralistes d'ameli (`ameli-tarifs-mg`, 126 codes au
  3 décembre 2026) et de la NGAP reçoit un verdict écrit dans `outils/cotations/couverture.md` : « dans la base »,
  « à ajouter » (un généraliste le cote, avec la phrase du texte qui le dit), « hors champ » (réservé à une autre
  spécialité ou hors du lot, avec la phrase qui le dit). Candidats à trancher d'abord : RDV, EPG (examen du futur
  coparent « réalisé par le médecin généraliste »), CSO, CTE, IC, ICS, FHV, FMV (IVG médicamenteuse en ville), APC et
  APV (avis de consultant : le texte dit « médecin spécialiste » ; verdict sourcé, et s'il est hors champ pour le
  généraliste, une ligne « Ne pas ajouter » où il serait coté de bonne foi).
- [ ] Les codes « à ajouter » entrent dans la base par la chaîne habituelle : relevé mot pour mot (rang 1 cherché sur
  Légifrance pour les conditions de RDV : tranches d'âge et fréquence ; un document qui manque se demande au
  propriétaire), fiche, cas d'école positifs et négatifs (40 % de négatifs au moins), cas de chemin relus, oracle relu,
  relecture de facturation. Les nouveaux cas ne sont pas `courant` tant que le propriétaire ne les a pas validés
  (sinon la garde referme tout) : une feuille de validation complémentaire lui est préparée.
- [ ] Garde : un essai lit `couverture.md` et échoue si un code de la page des tarifs n'a pas de verdict, ou si un
  code « dans la base » n'y est pas ; le contrôle mensuel relit la page des tarifs et ajoute au journal tout code
  nouveau sans verdict.

### Task 3 : L'aide-mémoire « Les situations à repérer »

- [ ] En tête de l'assistant (moyeu et pages d'actes), une liste courte de situations dites avec les mots de la
  consultation, pas de l'argent : sorti de l'hôpital il y a moins de deux mois ; adressé par le SAS ou le 15 ; 80 ans
  et plus ; première fois médecin traitant d'un patient en ALD ; moins de 26 ans, contraception ou prévention ; âge
  d'un rendez-vous prévention ; dossier MDPH ou APA ; et celles qu'ajoute la tâche 2. Un appui pré-remplit l'assistant
  (mêmes réponses que `versAdresse`) et amène le résultat ; rien ne se coche seul, aucun montant dans la liste.
- [ ] Liste tirée de la base (une situation n'y entre que si ses codes y sont), ordre fixé dans
  `src/data/cotations/situations.ts` ; mots interdits refusés (`MOTS_INTERDITS`) ; `data-ph="cotations_situation_<id>"` ;
  espacements de la loupe ; mesuré de 320 à 1 440 px, Chromium et WebKit ; CLS 0.

### Task 4 : La recherche rapide

- [ ] Un champ en tête du moyeu : un code (« MSH »), un mot (« sortie », « prévention »), une situation (« SAS »)
  donnent en direct les situations de la tâche 3, les actes et les lignes du tableau qui y répondent (libellés,
  synonymes, codes de la base ; insensible aux accents et à la casse) ; un appui pré-remplit l'assistant ou ouvre la
  ligne du tableau (`#code-…`). Sans script, le champ ne s'affiche pas et le tableau reste entier.
- [ ] Essais sur la recherche (`node --test`) : chaque code de la base se trouve par son code ; « MSH »,
  « sortie d'hospit », « bilan prévention », « SAS » rendent la bonne situation ; aucun montant ni texte tapé dans un
  événement (`cotations_recherche_rapide` n'envoie que le nombre de résultats).

### Task 5 : Les liens des articles

- [ ] Une phrase avec un lien vers `/outils/cotations` (ou la page d'acte la plus proche) dans
  `checklist-ultime-medecin-remplacant`, `pdsa-exoneration-gardes-regulees`, `maitrise-ton-logiciel-metier-en-30-min`,
  `outils-numeriques-indispensables-cabinet` (conception § 8), là où elle sert le lecteur ; ancre descriptive ;
  MIGRATION « Contenu modifié » ; `updatedDate` et `blog-meta.json` seulement si le texte change au sens de CLAUDE.md.
- [ ] Registre `/outils` : `articlesVoisins` de l'entrée `cotations` ; relecture de l'explication de « Tous les
  outils ».

### Task 6 : Les fils d'Ariane des outils (le 20 décembre 2026)

- [ ] Fil Accueil › Outils gratuits › outil (écran et `BreadcrumbList`) pour chaque outil existant de `/outils`,
  derrière `depuis('2026-12-20')` ; avant cette date, rien ne change (preuve : build d'aujourd'hui identique) ; à
  partir de cette date (build forcé à la date), seuls le fil et son JSON-LD changent (preuve par script) ;
  `verify-site.mjs` le vérifie.

### Task 7 : Le menu (le 6 janvier 2027)

- [ ] « Cotations » dans `outilsItems` (en-tête, tiroir) et dans la colonne « Outils gratuits » du pied, derrière
  `depuis('2027-01-06')` ; mesures aux sept largeurs (CLAUDE.md), tiroir à 390 × 844, `MESURE_ENTETE_PIED`, contrôle
  « 4 novodecies ».

### Task 8 : Les dates qui tombent, et la trace

- [ ] Deux tâches programmées (contrôleur) : le 20 décembre 2026 et le 6 janvier 2027, une session neuve vérifie le
  build à la date, ouvre et fusionne une pull request qui relève la date du journal (`docs/cotations/journal.md`)
  pour déclencher la construction, contrôle en ligne et rend compte ; le 6 janvier, elle relit d'abord le bilan du
  simulateur (§ 9.il) et ne met pas le menu si le repli est déclenché.
- [ ] MIGRATION.md (nouvelle section) et CLAUDE.md.
