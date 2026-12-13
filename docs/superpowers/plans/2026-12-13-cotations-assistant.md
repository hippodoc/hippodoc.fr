# Cotations, plan 2 : l'assistant, le moyeu et les six pages d'actes — plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mettre devant le médecin ce que le plan 1 a construit : l'assistant « Ma consultation »
(îlot React sur le moteur), le moyeu `/outils/cotations` et les six pages d'actes du lot 1, construits
mais **publiés seulement après la validation des 56 cas courants par le propriétaire**.

**Architecture:** Le moteur et la base du plan 1 ne changent que là où ce plan le dit (tâche 1). Une
couche pure, testée par `node --test`, fait tout ce qui n'est pas du rendu : l'état des réponses et
l'adresse partageable (`etat.ts`), le passage du résultat du moteur à ce qu'on affiche
(`presentation.ts`), les signaux de date (`dates.ts`). L'îlot React ne fait que dessiner et écouter.
Les pages Astro calculent leurs exemples avec le moteur au build. Une seule fonction,
`cotationsPubliees()`, décide si les pages se construisent.

**Tech Stack:** Astro 7 statique, React (îlot `client:visible`), TypeScript pur pour le moteur et la
couche de présentation, `node --test`, Playwright (Chromium) et WebKitGTK pour les mesures.

**Spec:** `docs/superpowers/specs/2026-12-07-cotations-design.md` (§ 6 « Ce que voit le médecin », § 8,
§ 11) ; la trace du plan 1 : MIGRATION.md § 9.ir (« Pour le plan 2 ») ; les règles : CLAUDE.md, « Les
cotations (§ 9.ir) » et « Les outils gratuits ». Plan précédent :
`docs/superpowers/plans/2026-12-07-cotations-base.md`.

## Global Constraints

- **Aucune page n'importe ni n'affiche `src/data/cotations/` avant la validation des 56 cas courants**
  (arrêt B) : `cotationsPubliees()` (tâche 2) vaut `false` tant qu'un cas `courant` a
  `valideParMedecin: null`, sauf `COTATIONS_APERCU=1` dans l'environnement du build ; `verify-site.mjs`
  échoue si une page de `/outils/cotations` est dans le build sans que tous les cas courants soient
  validés et sans `COTATIONS_APERCU=1`.
- Base : aucune valeur écrite à la main ; tout changement de fiche passe par l'assembleur, les cas, le
  générateur des cas de chemin (diff lu), `npm run test:cotations` et `npm run test:cotations:lourd`.
- Moteur : TypeScript pur, aucune horloge ; la date du jour est une entrée que l'îlot lui passe.
- Les réglages par défaut n'ajoutent jamais d'argent ; jamais une majoration tirée de l'horloge (une
  suggestion d'un appui seulement) ; jamais le mieux payé de deux codes ; un point contesté montre ses
  deux lectures.
- Mots interdits partout : « optimiser », « optimisation », « manque à gagner », « pense à ajouter »,
  toute promesse de gain.
- Pas de jaune dans l'assistant ni dans le total (le seul bouton jaune d'une page est celui de l'essai,
  s'il y en a un ; aucun sur le moyeu ni sur les pages d'actes).
- PostHog : aucun âge, aucune relation au patient, aucun montant. La zone du résultat et tout portail
  qui montre un montant portent `ph-sensitive` ; aucun montant dans un `aria-label`, `title`, `data-*`
  ou `style` (règle de la calculette, CLAUDE.md).
- Nouvelle page dans la DA, sans classe utilitaire ; feuille `src/styles/cotations.css` (classes
  `co-*`) ; Lighthouse ≥ 95 (perf, SEO, a11y, BP) sur le moyeu et une page d'acte ; contraste
  `hippo-500` interdit en petit texte.
- Adresses figées dès la publication : `/outils/cotations`, `/outils/cotations/ecg`,
  `/outils/cotations/consultation-longue`, `/outils/cotations/frottis`,
  `/outils/cotations/visite-longue`, `/outils/cotations/dossier-mdph`,
  `/outils/cotations/visite-a-domicile`.
- Le menu (« Cotations » dans la liste « Outils gratuits » et le pied), les fils d'Ariane des outils
  existants et les liens des articles sont au **plan 3**, pas ici.
- Commits sur `claude/zealous-gates-bvac0b`, avec les deux lignes de fin de session ; tout texte nouveau
  se signale dans une nouvelle section de MIGRATION.md (premier numéro libre après la dernière de
  `main`, 9.is si rien n'a bougé).

## Review Focus

1. **Une réponse d'adresse invalide ou périmée** (`?age=99`, un acte retiré, une option renommée, une
   date mal écrite) : ignorée, la question garde son défaut, rien ne casse et rien n'ajoute d'argent.
   Test en tâche 3.
2. **Un acte daté d'un jour férié ou d'un dimanche** : `jour` se pré-remplit d'après la date, reste
   modifiable (Alsace-Moselle, pont), et une réponse « du lundi au vendredi » pour un dimanche est
   signalée. Test en tâche 3.
3. **Un résultat non couvert ou hors champ** : le médecin lit pourquoi et quoi répondre, jamais une
   zone vide ; « coche l'un des deux » et « rien de plus à facturer » ne se disent pas « l'outil ne
   couvre pas ». Test en tâche 4.
4. **Le temps entre l'affichage et l'hydratation** : le HTML montre G et son montant, les contrôles
   sont inertes au pointeur et le disent (bloc `ssr` de la feuille), rien ne saute à l'hydratation
   (CLS 0). Mesure en tâche 5.
5. **Une page d'acte dont un exemple ne serait plus ce que rend le moteur** (après un changement de
   fiche) : la construction ou `verify-site.mjs` échoue. Test en tâche 7.

---

## Fichiers

| Fichier | Rôle | Tâche |
|---|---|---|
| `outils/cotations/fiches/questions.json` (+ cas, cas de chemin) | `tcRegulee` sans réponse qui paie | 1 |
| `src/lib/cotations/test/controles.ts`, `outils/cotations/cas-chemin.mjs`, `outils/cotations/assembler.mjs` | essais tirés des périodes de la base, oracles par `tarifDe`, mineurs reportés | 1 |
| `src/lib/cotations/publication.ts` | `cotationsPubliees()` | 2 |
| `scripts/verify-site.mjs` | garde de publication, exemples recalculés, contrôles des pages | 2, 7 |
| `outils/cotations/assembler.mjs` → `src/data/cotations/moteur.json`, `src/data/cotations/releves.json` | base coupée en deux, minifiée | 2 |
| `src/lib/cotations/etat.ts` | réponses ↔ adresse, défauts, « Patient suivant », jour tiré de la date | 3 |
| `src/lib/cotations/dates.ts` | jours fériés, signaux de date | 3 |
| `src/lib/cotations/presentation.ts` | résultat du moteur → modèle affiché, texte copié, annonce | 4 |
| `src/components/cotations/*.tsx`, `src/styles/cotations.css` | l'îlot | 5 |
| `src/pages/outils/cotations/[...moyeu].astro`, `src/pages/outils/cotations/releves.json.ts` | le moyeu et les relevés à la demande | 6 |
| `src/data/cotations/pages.ts`, `src/pages/outils/cotations/[acte].astro` | les six pages d'actes | 7 |
| `src/data/outils.ts`, `src/lib/partage-pages.ts`, `src/lib/pages-lastmod.ts`, `src/pages/llms.txt.ts` | registre, partage, dates, llms | 6, 7 |
| MIGRATION.md, CLAUDE.md | trace | 8 |

---

### Task 1 : La base et ses contrôles, prêts pour le temps qui passe

Ce que la relecture finale du plan 1 a renvoyé au début du plan 2 (I6 et mineurs triés « plan 2 »).

**Files :** Modify `outils/cotations/fiches/questions.json` (et la fiche qui lit `tcRegulee`),
`outils/cotations/cas/*.json`, `src/lib/cotations/test/controles.ts`, `outils/cotations/cas-chemin.mjs`,
`outils/cotations/assembler.mjs`, `outils/cotations/controles-lourds.mjs`, `package.json` ;
régénérer `outils/cotations/cas-chemin/`, `src/data/cotations/base.ts`.

**Interfaces :**
- Produces : `periodesDeLaBase(base: Base): Iso[]` (dans `controles.ts`, exportée) — chaque `depuis`
  et chaque `jusquAu` de la base, triés, sans doublon, plus le lendemain de chacun ; les tirages et le
  générateur prennent leurs dates dans ces périodes (au moins une date dans chaque période, et le jour
  même de chaque borne).

- [ ] **Step 1 : `tcRegulee` sans réponse qui paie.** Passer la question en `choix` : `a-preciser`
  (défaut), `oui`, `non` ; les règles qui lisaient `false` lisent `non` ; tant que `a-preciser`, la MHP
  de la téléconsultation n'est pas sur la ligne et une vérification demande la réponse (même forme que
  `relation` = `a-preciser`). Cas d'école : un pour chaque réponse. Carte, ligne de `tcRegulee`.
- [ ] **Step 2 : essais qui échouent.** Dans `controles.test.ts` : (a) sur une copie de `BASE` où le
  tarif de G a une seconde période (`jusquAu: '2027-01-01'` puis 31,00 € `depuis: '2027-01-01'`),
  `controlerInvariants` tire des dates de 2027 et y lit 31,00 € (aujourd'hui il ne tire que 2026) ;
  (b) même copie avec la seconde période `statut: 'prevue'` : aucune ligne n'est à 31,00 €, et
  l'invariant « jamais une valeur prévue » échoue sur un résultat faussé qui la porte ; (c) une ligne
  d'IK dont la quantité est faussée (+1) fait échouer l'invariant de quantité (comparer
  `l.quantite` à `quantiteDe(regle, reponses)`) ; (d) le contrôle de silence ne prend pas « mic » dans
  « domicile » (codes en mots entiers, sensibles à la casse).
- [ ] **Step 3 : lancer, voir échouer** — `npm run test:cotations`.
- [ ] **Step 4 : corriger.** `tirer` et `controlerP27` prennent leurs dates dans
  `periodesDeLaBase` ; les montants attendus se lisent par `tarifDe(code, secteur, date)` (plus de
  `30`, `MAJ_ANALOGIE` ni montants écrits dans `CTX`) ; l'invariant « en vigueur » décide lui-même,
  depuis `r.dateActe`, sans `enVigueur` du moteur ; quantité contrôlée ; silence en mots entiers ;
  `cas-chemin.mjs` : `DATES_DU_JOUR` tirées des périodes, `sansNegatifRequis` importée de l'assembleur
  (exportée là-bas), cas d'école lus après leur contrôle par l'assembleur ; l'assembleur refuse une
  alternative à `lignes: []` (consigne-cas.md:59) ; `controles-lourds.mjs` vérifie en plus que
  `cas-chemin/` est égal à ce qu'écrit `cas-chemin.mjs --sec` ; `package.json` : `"engines": { "node":
  ">=22.18" }`.
- [ ] **Step 5 : vérifier** — `npm run test:cotations`, `node outils/cotations/cas-chemin.mjs` puis lire
  le diff de `cas-chemin/` (dire au commit les cas qui changent et pourquoi), `node
  outils/cotations/assembler.mjs`, `npm run test:cotations:lourd`. Expected : tout vert ; aucun cas
  `courant` ne change (le dire s'il en change un).
- [ ] **Step 6 : relecture de facturation** de `tcRegulee` (contrôleur), puis commit `Cotations :
  téléconsultation régulée à préciser, contrôles tirés des périodes de la base`.

### Task 2 : La garde de publication et la base coupée en deux

**Files :** Create `src/lib/cotations/publication.ts`, `src/lib/cotations/test/publication.test.ts` ;
Modify `scripts/verify-site.mjs`, `outils/cotations/assembler.mjs` (+ ses essais), `CLAUDE.md`.

**Interfaces :**
- Produces : `cotationsPubliees(env = process.env): boolean` — lit `outils/cotations/cas/*.json` au
  build ; vrai si chaque cas `courant: true` a `valideParMedecin.le`, ou si `env.COTATIONS_APERCU ===
  '1'`. Seules les pages (`getStaticPaths`) l'appellent ; jamais l'îlot.
- Produces : `src/data/cotations/moteur.json` (questions, codes, règles, `verifieLe` ; JSON minifié,
  sans les relevés) et `src/data/cotations/releves.json` (les relevés, par identifiant), écrits par
  l'assembleur à côté de `base.ts`, qui reste pour les tests et les pages. `import moteur from
  '../../data/cotations/moteur.json'` : type `Omit<Base, 'releves'>`.

- [ ] **Step 1 : essais qui échouent** — `publication.test.ts` : un dossier de cas avec un courant
  non validé → `false` ; tous validés → `true` ; non validé avec `COTATIONS_APERCU=1` → `true`. Dans
  `assembler.test.mjs` : `bon/` écrit aussi `moteur.json` et `releves.json`, et `JSON.parse` de
  `moteur.json` + `releves.json` redonne exactement `BASE`.
- [ ] **Step 2 : lancer, voir échouer.**
- [ ] **Step 3 : écrire `publication.ts` et la sortie de l'assembleur** (deux passages identiques à
  l'octet).
- [ ] **Step 4 : garde de `verify-site.mjs`** (contrôle « cotations : publication ») : échoue si une
  adresse `/outils/cotations…` est dans le sitemap ou dans `dist/` alors que la garde dit non ; sinon
  (pages présentes) vérifie qu'elles sont dans le sitemap. Message : « les pages des cotations ne se
  publient qu'après la validation des 56 cas courants (CLAUDE.md, « Les cotations ») ».
- [ ] **Step 5 : vérifier** — `npm run test:cotations && npm run build && node scripts/verify-site.mjs` :
  vert, 116 pages, feuille commune inchangée. CLAUDE.md : la variable `COTATIONS_APERCU` et la garde.
- [ ] **Step 6 : commit** `Cotations : garde de publication, base coupée pour l'îlot`.

### Task 3 : L'état de l'assistant, l'adresse et les dates

**Files :** Create `src/lib/cotations/etat.ts`, `src/lib/cotations/dates.ts`,
`src/lib/cotations/test/etat.test.ts`, `src/lib/cotations/test/dates.test.ts`.

**Interfaces :**
- Consumes : `reponseValide`, `questionsUtiles`, `reponsesEffectives`, `Q_DATE_ACTE`, `Q_SECTEUR`
  (moteur) ; `moteur.json` (tâche 2).
- Produces (`etat.ts`) :
  - `depuisAdresse(base: Pick<Base,'questions'>, recherche: string): Reponses` — seulement des
    réponses valides (`reponseValide`), le reste ignoré ; `actes` en liste séparée par des virgules.
  - `versAdresse(base, reponses: Reponses): string` — seulement les réponses qui diffèrent du défaut,
    dans l'ordre des questions ; `depuisAdresse(versAdresse(r))` redonne `r` sans les défauts.
  - `patientSuivant(reponses: Reponses): Reponses` — garde `dateActe`, `territoire`, `lieu`, `jour`,
    `heure`, `garde`, `secteur`, `zoneMontagne` ; efface tout le reste (patient et actes).
  - `CONTEXTE: readonly string[]` (ces huit identifiants) et `SECTEUR_RETENU = 'hippodoc.cotations.secteur'`
    (clé de `localStorage`, lue et écrite par l'îlot seulement, après le montage).
  - `appuisDepuisLesDefauts(base, reponses): number` — le nombre de réponses qui diffèrent du défaut
    parmi les questions utiles, plus le nombre d'actes cochés.
- Produces (`dates.ts`) :
  - `joursFeries(annee: number): Iso[]` — les onze jours fériés nationaux (1er janvier, lundi de
    Pâques, 1er et 8 mai, Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er et 11 novembre,
    25 décembre), Pâques par l'algorithme anonyme grégorien.
  - `jourSuggere(date: Iso): 'ouvre' | 'samedi' | 'dimanche-ferie'` — `samedi` laisse au médecin le
    choix matin / après-midi ; le pont et l'Alsace-Moselle ne se devinent pas.
  - `signauxDeDate(base: Pick<Base,'verifieLe'|'codes'|'regles'>, dateActe: Iso, aujourdhui: Iso):
    { code: 'apres-verification' | 'prevue-echue' | 'avant-2026'; texte: string }[]` —
    `apres-verification` si `dateActe > verifieLe` ; `prevue-echue` si une valeur `prevue` a un
    `depuis` ≤ `aujourdhui` ; `avant-2026` si `dateActe < '2026-01-01'` (J2).

- [ ] **Step 1 : essais qui échouent.** `etat.test.ts` : aller-retour de l'adresse ; `?age=99&actes=ecg,inconnu&dateActe=2026-02-30`
  → `{ actes: ['ecg'] }` seulement ; une adresse vide → `{}` ; `patientSuivant` garde les huit et
  efface `age`, `relation`, `actes`, `plaie` ; **les douze situations « trois appuis au plus » de la
  carte (§ 5)** : pour chacune, les réponses de la carte donnent la cotation de la carte par `coter`,
  et `appuisDepuisLesDefauts` ≤ 3 (n° 5 : 3 ; n° 1 : 0). `dates.test.ts` : `joursFeries(2026)` (lundi
  de Pâques 6 avril, Ascension 14 mai, Pentecôte 25 mai) et `joursFeries(2027)` (29 mars, 6 mai, 17 mai) ;
  `jourSuggere('2026-03-08')` → `dimanche-ferie`, `('2026-07-14')` → `dimanche-ferie`,
  `('2026-03-07')` → `samedi`, `('2026-03-09')` → `ouvre` ; `signauxDeDate` : chacun des trois codes,
  et aucun pour un acte du 2026-03-02 vérifié le 2026-12-13.
- [ ] **Step 2 : lancer, voir échouer.**
- [ ] **Step 3 : écrire `etat.ts` et `dates.ts`** (textes des signaux : « Cette date est après la
  dernière vérification des textes (le {date}) : un tarif ou une règle a pu changer depuis. » ; « Une
  valeur annoncée est entrée en vigueur le {date} et n'est pas encore confirmée ici : vérifie le
  montant. » ; « L'outil couvre les actes depuis le 1er janvier 2026. »).
- [ ] **Step 4 : vérifier** — `npm run test:cotations`.
- [ ] **Step 5 : commit** `Cotations : état de l'assistant, adresse partageable, jours et signaux de date`.

### Task 4 : Du résultat du moteur à ce qu'on affiche

**Files :** Create `src/lib/cotations/presentation.ts`, `src/lib/cotations/test/presentation.test.ts`.

**Interfaces :**
- Consumes : `Resultat`, `Ligne`, `Base` (types) ; `Releve` pour les sources.
- Produces : `presenter(base: Omit<Base,'releves'>, resultat: Resultat): Affichage` avec
  ```ts
  interface LigneAffichee { code: string; nomAccessible: string; raison: string; montant: number; quantite?: number;
    saisie: string; sources: string[]; rattacheeA?: string }   // rattacheeA : la ligne M sous son acte
  interface Affichage {
    etat: 'cotation' | 'alternatives' | 'a-completer' | 'coche-un-seul' | 'rien-de-plus' | 'hors-champ';
    lignes: LigneAffichee[]; total: number;
    nePasAjouter: { code: string; raison: string; sources: string[] }[];   // trois au plus
    rappels: { texte: string; sources: string[] }[];                      // regroupés
    questions: { texte: string; sources: string[] }[];                    // les vraies questions ouvertes
    alternatives: Affichage[]; manque: string[]; annonce: string; texteCopie: string }
  ```
  `etatDe` : `coche-un-seul` pour un hors champ dont la raison demande de choisir un acte, `rien-de-plus`
  pour un non couvert sans `manque` ni `alternatives` où l'acte est déjà dans la consultation, `a-completer`
  quand `manque` n'est pas vide. La liste des raisons qui font un rappel (motif de la MD, de la MDN, IK…)
  et celles qui font `coche-un-seul` se tire des identifiants de règles de la base (préfixes nommés dans
  le fichier, un essai par préfixe), jamais du texte.
  `nomAccessible` : le code épelé (« G », « M E G », « D E Q P zéro zéro trois ») ; `annonce` :
  « Cotation : G plus M E G, 35 euros » ; `saisie` et `texteCopie` : ce que prend le logiciel (code,
  activité, phase, modificateurs, code d'association, code de prestation CCE/MTX, parcours, tiers payant
  obligatoire), une ligne par code, montant en `nombreFr` du simulateur (espace insécable).

- [ ] **Step 1 : essais qui échouent**, sur des résultats réels du moteur (réponses écrites dans
  l'essai) : n° 2 de la carte (G + MEG, 35 €, annonce exacte) ; une suture avec M (la ligne M porte
  `rattacheeA` de son acte) ; la MPH (saisie avec CCE) ; deux actes incompatibles (`coche-un-seul`) ;
  G + MSH ou GL1 (`alternatives`, deux, sans total commun) ; un hors champ DROM (`hors-champ`, sa
  raison) ; « Ne pas ajouter » de cinq codes → trois ; une visite justifiée de nuit (motif de la MDN
  dans `rappels`, pas dans `questions`) ; les IK : un seul rappel ; un `a-completer` (`manque` non
  vide) ; aucun mot interdit dans aucun texte produit (parcours des 861 cas : `presenter` ne jette
  jamais et ne rend jamais un `etat` vide).
- [ ] **Step 2 : lancer, voir échouer.**
- [ ] **Step 3 : écrire `presentation.ts`.**
- [ ] **Step 4 : vérifier** — `npm run test:cotations`.
- [ ] **Step 5 : commit** `Cotations : ce que l'assistant affiche, copie et annonce`.

### Task 5 : L'îlot « Ma consultation »

**Files :** Create `src/components/cotations/Assistant.tsx`, `Questions.tsx`, `Actes.tsx`,
`Resultat.tsx`, `BarreResultat.tsx`, `src/styles/cotations.css` ; une page de travail
`src/pages/outils/cotations/[...moyeu].astro` réduite à l'îlot (tâche 6 la complète), construite
seulement si `cotationsPubliees()`.

**Interfaces :**
- Consumes : tâches 2 à 4 ; `coter`, `questionsUtiles` ; `trackEvent` (`src/lib/analytics.ts`).
- Produces : `<Assistant client:visible preRempli?: Reponses titreNiveau?: 2 | 3 />` — `preRempli`
  s'applique avant le premier rendu (aucun saut) ; l'adresse l'emporte sur `preRempli` sur le moyeu,
  jamais sur une page d'acte (qui n'écrit pas l'adresse).

- [ ] **Step 1 : le rendu serveur.** Sans script, la page montre les questions par défaut et G,
  30,00 €, avec la ligne d'honnêteté (« Établi d'après la NGAP et la CCAM en vigueur le {date de
  l'acte}, vérifiées le {date}. Les textes font foi ; chaque ligne renvoie au sien. ») ; la date de
  l'acte au rendu serveur est celle du build, remplacée par aujourd'hui au montage sans changer la mise
  en page. Sur le moyeu, quand l'adresse porte des réponses, le rendu serveur ne montre pas G mais un état d'attente (« Lecture de ton lien… »), remplacé au montage par le résultat de ces réponses : jamais une mauvaise réponse le temps du chargement (conception § 6). Bloc `ssr` de la feuille comme `simulateur.css` (contrôles sans clic, curseur d'attente,
  trait après 0,8 s, jamais `inert`).
- [ ] **Step 2 : les questions.** Ordre du moteur (contexte, patient, actes) ; radios natives dans
  `fieldset` + `legend`, cases pour les actes ; une question n'apparaît que si `questionsUtiles` la
  rend, sous l'appui qui la rend utile, sans rien déplacer au-dessus ; « où » en contrôle segmenté
  (« Téléconsultation » tient à 320 px) ; âges en grille ; « quand » en deux colonnes ; aucun menu
  déroulant ; cibles de 44 px ; aide d'une question par `Tooltip` de `src/components/ui/tooltip.tsx`
  (CLAUDE.md, « Poser une aide ») ; `jour` pré-rempli par `jourSuggere` (modifiable) ; suggestion
  « Il est {heure} : nuit ? » d'un appui si l'heure locale est de nuit, jamais appliquée seule ;
  secteur demandé la première fois qu'il apparaît, retenu (`SECTEUR_RETENU`).
- [ ] **Step 3 : les actes.** Les huit plus fréquents en pastilles (ECG, frottis, stérilet, suture,
  infiltration, examen de l'enfant, dossier, visite longue), puis un champ de recherche (libellés,
  synonymes écrits dans `src/data/cotations/synonymes.ts`, codes) ; cocher un acte ouvre sa
  sous-question.
- [ ] **Step 4 : le résultat** (`Affichage` de la tâche 4). Une ligne par code : jeton du code (ne se
  coupe pas, chiffres tabulaires), raison, montant ; source en petit, un appui ouvre l'extrait (chargé à
  la demande depuis `/outils/cotations/releves.json`), sa version et son lien ; ligne M sous son acte ;
  total à l'encre ; « Ne pas ajouter » barré avec la règle ; rappels puis questions ; deux cotations
  côte à côte, sans choisir ; messages propres à `a-completer`, `coche-un-seul`, `rien-de-plus`,
  `hors-champ` ; signaux de date ; « Copier » (tout) et copie par code, « Copié » annoncé ; « Patient
  suivant » ; lien « Signaler une erreur » (`data-ouvre-chat`, `href` mailto) ; `role="status"` caché,
  différé de 600 ms, qui lit `annonce` ; région titrée et lien d'évitement ; `ph-sensitive` sur le
  résultat.
- [ ] **Step 5 : téléphone et ordinateur.** Ordinateur (≥ 960 px) : deux colonnes, résultat collant à
  droite (règles de CLAUDE.md sur les barres collantes : `scroll-padding`, focus dans la barre).
  Téléphone : barre collante en bas (codes, total, « Détail ») tant que le résultat complet est hors
  écran, à 72 px au moins du bord droit, jamais sur la bannière cookies, `scroll-padding-bottom` ; ciel
  court, pas de mascotte sous 1 024 px.
- [ ] **Step 6 : mesure.** `data-ph="cotations_*"` sur chaque contrôle ; événements `trackEvent` :
  `cotations_contexte` (lieu, jour, heure, garde), `cotations_acte` (identifiant de l'acte),
  `cotations_copie`, `cotations_patient_suivant`, `cotations_depuis_page` (page d'acte d'origine) —
  jamais âge, relation, montant.
- [ ] **Step 7 : mesurer** (page de travail, `COTATIONS_APERCU=1`) : poids de l'îlot (le dire au
  rapport ; si `moteur.json` compressé dépasse 100 Ko, regrouper les exclusions avant d'aller plus
  loin) ; durée de `coter` et INP au doigt (Chromium bridé 4×, Moto G4 de Lighthouse) : un appui < 200 ms ;
  CLS 0 à l'hydratation ; 320, 360, 390, 600, 960, 1 024, 1 180 px ; WebKitGTK ; contrastes forcés ;
  lecteur d'écran (noms des codes, annonce) ; Playwright `hasTouch` pour les aides.
- [ ] **Step 8 : commit** `Cotations : l'assistant Ma consultation`.

### Task 6 : Le moyeu `/outils/cotations`

**Files :** Modify `src/pages/outils/cotations/[...moyeu].astro` (page entière), `src/data/outils.ts`
(+ icône dans `src/pages/outils/index.astro`), `src/lib/partage-pages.ts`, `src/lib/pages-lastmod.ts`,
`src/pages/llms.txt.ts`, `astro.config.mjs` si le sitemap filtre ; Create
`src/pages/outils/cotations/releves.json.ts`, `src/data/cotations/moyeu.ts` (textes).

- [ ] **Step 1 : la page.** `<title>` « Cotations en médecine générale : codes et tarifs 2026 » ; ciel
  court, fil d'Ariane Accueil › Outils gratuits › Cotations, `<h1>`, l'assistant dans la première
  feuille (premier écran au téléphone : mesuré à 390 × 844, bannière cookies affichée) ; **le tableau
  des actes**, statique, construit depuis la base : code, libellé, tarif (S1 et S2 quand ils diffèrent),
  date d'effet, une condition en une ligne (texte dans `moyeu.ts`, chacune avec l'identifiant d'un
  relevé qui la dit, vérifié à la construction), une ancre par ligne, lien vers la page de l'acte
  quand elle existe (code dans le texte du lien) ; « Ce qui a changé » (journal daté : les entrées de
  `controles.json` à `baseAJour: true` et les changements de tarifs ou de règles, premier : « Première
  version : NGAP et CCAM en vigueur au 1er janvier 2026 ») ; « Comment on vérifie » (rang des sources,
  date, ce qui n'est pas couvert : DROM, secteur 2 au tarif opposable seulement) ; « Relu par » le
  médecin nommé et la date seulement s'il a validé (accord écrit du propriétaire, § 10 de la
  conception) ; FAQ de trois à cinq vraies questions au gabarit `.qa` (contrôle « 4 septies »).
- [ ] **Step 2 : JSON-LD** : `WebApplication` avec `@id`, offre gratuite (0 €), sans note ;
  `BreadcrumbList` (règle § 9.in) ; `FAQPage`. Jamais `Product` ni `Offer` pour un tarif.
- [ ] **Step 3 : registre et satellites** : l'entrée `cotations` passe `en-ligne`, `adresse`,
  `requete: 'cotation médecine générale'`, preuve calculée (« {n} codes, vérifiés le {date} ») ;
  icône ; `PARTAGE_PAGES` ; `lastmod` = date du dernier changement de valeur ou de texte de la page
  (`COTATIONS_LAST_UPDATED_ISO`), `dateModified` idem ; `llms.txt` ; `PLANCHER_FAQ` relevé. Tout cela ne
  se construit que si `cotationsPubliees()` (sinon `/outils` garde « En préparation » : la page `/outils`
  lit la même garde).
- [ ] **Step 4 : `releves.json.ts`** : point d'entrée statique qui sert `releves.json` (construit
  seulement si publié).
- [ ] **Step 5 : vérifier** — `COTATIONS_APERCU=1 npm run build && COTATIONS_APERCU=1 node
  scripts/verify-site.mjs` (contrôles « 4 novodecies » d'`/outils`, FAQ, partage, fil d'Ariane), puis
  `npm run build && node scripts/verify-site.mjs` sans la variable (aucune page des cotations,
  `/outils` inchangée). Lighthouse ≥ 95.
- [ ] **Step 6 : commit** `Cotations : le moyeu`.

### Task 7 : Les six pages d'actes

**Files :** Create `src/data/cotations/pages.ts`, `src/pages/outils/cotations/[acte].astro` ;
Modify `scripts/verify-site.mjs`, `src/lib/partage-pages.ts`, `src/lib/pages-lastmod.ts`.

**Interfaces :**
- Produces : `PAGES_ACTES: PageActe[]`, avec
  ```ts
  interface PageActe { slug: 'ecg' | 'consultation-longue' | 'frottis' | 'visite-longue' | 'dossier-mdph' | 'visite-a-domicile';
    codes: string[]; titre: string; h1: string; description: string;
    reponse: Reponses;                          // la situation de la phrase-réponse
    associations: { libelle: string; reponses: Reponses }[];   // le petit tableau, calculé par le moteur
    conditions: Bloc[]; pieges: Bloc[]; caisse: Bloc[];        // Bloc = { texte: string; releves: string[] }
    faq: { q: string; r: string; releves: string[] }[];        // trois à cinq
    voisines: string[]; preRempli: Reponses }
  ```

- [ ] **Step 1 : les textes**, page par page, depuis les relevés et la carte (jamais de mémoire) :
  ECG (DEQP003), consultation longue (GL1 à GL3), frottis (JKHD001), visite longue (VL, VSP), dossier
  MDPH (MPH, code de prestation CCE), visite à domicile (VG, MD, IK, IKM). `<title>` et `<h1>` avec le
  code (« Cotation ECG (DEQP003) : tarif et cumul avec G »). Chaque `Bloc` et chaque réponse de FAQ
  cite au moins un relevé ; la construction échoue sinon. Une page n'existe que si l'acte a ses
  propres règles, pièges et exemples.
- [ ] **Step 2 : le gabarit.** Premier écran : la phrase-réponse (code, tarif, cumul avec la
  consultation, total) calculée par `coter` sur `reponse` ; le petit tableau des associations calculé ;
  « En vigueur depuis … · vérifié le … » ; le bouton vers l'assistant. Puis conditions, pièges, ce que
  la caisse peut demander, sources (extraits dépliables), FAQ, deux ou trois actes voisins ; l'assistant
  `preRempli` plus bas (`client:visible`). JSON-LD : `WebPage` (`about` → `DefinedTerm` du code,
  `lastReviewed`, `reviewedBy` seulement après validation nommée, `citation`), `BreadcrumbList`
  (Accueil › Outils gratuits › Cotations › page), `FAQPage`. `lastmod` tiré des règles et codes que la
  page utilise (la plus récente de leurs `depuis` et de la date du texte de la page).
- [ ] **Step 3 : exemples prouvés.** Chaque montant d'exemple porte `data-cotations-exemple` avec ses
  réponses encodées par `versAdresse` ; `verify-site.mjs` (contrôle « cotations : exemples ») recalcule
  chacun avec le moteur et échoue au moindre écart ; un essai sur une page faussée le prouve.
- [ ] **Step 4 : relecture de facturation** des six pages (contrôleur : spécialiste neuf, texte par
  texte contre les relevés).
- [ ] **Step 5 : vérifier** — build avec et sans `COTATIONS_APERCU=1`, `verify-site.mjs`, Lighthouse
  ≥ 95 sur la page ECG, WebKitGTK, 390 × 844 (la phrase-réponse dans le premier écran).
- [ ] **Step 6 : commit** `Cotations : les six pages d'actes`.

### Task 8 : La trace, et ce que le propriétaire valide

**Files :** Modify MIGRATION.md (nouvelle section), CLAUDE.md (« Les cotations », « Les outils
gratuits »), `docs/cotations/` (une feuille de validation de l'affichage si utile).

- [ ] **Step 1 : MIGRATION** : tout texte nouveau (questions et aides affichées, raisons relues à
  l'affichage, pages), les décisions de ce plan, les mesures (poids, INP, Lighthouse, premier écran),
  ce qui attend le propriétaire.
- [ ] **Step 2 : CLAUDE.md** : l'îlot, `etat.ts` / `presentation.ts`, la garde de publication et
  `COTATIONS_APERCU`, les contrôles de `verify-site.mjs`, les règles de mise en page mesurées.
- [ ] **Step 3 : ce qui reste au propriétaire avant la publication** (listé, pas fait ici) : la
  validation des 56 cas (arrêt B) et P22 ; vérifier dans trois logiciels ce que donne le collage de
  « Copier » ; l'accord pour son nom en « Relu par » ; l'export Search Console de 28 jours ; regarder
  l'aperçu.
- [ ] **Step 4 : vérifier** — `npm run test:cotations`, `npm run test:cotations:lourd`, build et
  `verify-site.mjs` avec et sans `COTATIONS_APERCU=1` ; commit et push `Cotations : trace du plan 2`.
