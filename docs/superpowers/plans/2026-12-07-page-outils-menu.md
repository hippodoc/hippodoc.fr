# Page « Outils gratuits » et nouveau menu — plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** publier `/outils` (les outils gratuits, rangés par besoin) et remplacer le menu
« Ressources » par « Outils gratuits ▾ » + « Blog », dans l'en-tête, le tiroir et le pied.

**Architecture :** une page Astro statique lit un registre `src/data/outils.ts` (une entrée par
outil, preuves calculées depuis les constantes du site). L'en-tête et le pied gardent leurs
listes courtes, dans leurs composants (écart à la spec § 4, qui les faisait lire le registre :
leurs libellés sont plus courts et mesurés, un contrôle suffit à les tenir alignés) ; `scripts/verify-site.mjs` fige leur mesure et vérifie que
la page, son JSON-LD et la liste du menu disent la même chose. Aucun JavaScript client.

**Tech Stack :** Astro 7 statique, CSS de la DA 2026 (`da.css`, une feuille de page),
`scripts/verify-site.mjs` comme banc d'essai, Playwright (Chromium préinstallé) et WebKitGTK pour
les mesures.

**Spec :** `docs/superpowers/specs/2026-12-07-page-outils-menu-design.md` (à lire en entier
avant la première tâche ; ses § 5 et § 6 décrivent la page et le menu). `CLAUDE.md` à la racine
est la loi du dépôt.

## Global Constraints

- Adresses figées, sans barre finale ; la page vit sur `/outils`, fichier `src/pages/outils/index.astro` (les futurs outils iront dans `src/pages/outils/`).
- Zéro JS client : ni îlot, ni script de page, ni `client:*`.
- DA 2026 sans classe Tailwind ; mots de propriétés CSS jamais écrits seuls dans un commentaire ou une chaîne de `.astro` (Tailwind les lit) ; feuille de page `src/styles/outils.css`, classes préfixées `ou-`.
- `title` < 60 caractères affichés, `description` 140 à 160 caractères, un seul `<h1>`, ≥ 150 mots dans le HTML brut, JSON-LD lisible.
- Aucun nombre écrit à la main dans la page : il vient d'une constante ou des données.
- Tutoiement ; « : », « ? », « ! » précédés d'une espace insécable (` ` dans le code, `&nbsp;` dans le gabarit) ; apostrophe typographique (’).
- Un seul bouton jaune (`btn-brand`) dans le `<main>` de `/outils` : celui du simulateur.
- Tout élément cliquable de la page porte un `data-ph` (préfixe `outils_`), sauf le bouton d'essai, qui porte `data-track="cta_signup_outils"`.
- L'en-tête se mesure à 320, 360, 390, 600, 960, 1 024 et 1 180 px, police chargée et bloquée, et avec l'espacement de texte agrandi ; le tiroir tient à 390 × 844 sans défiler.
- Tout texte nouveau ou modifié se signale dans `MIGRATION.md`, nouvelle sous-section **§ 9.il**.
- Après chaque tâche : `npm run build` puis `node scripts/verify-site.mjs` verts.

## Review Focus

1. **Tablette tactile (1 024 px, au doigt)** : un appui sur « Outils gratuits » ouvre la liste, un second appui sur un lien y mène. Essai dans la tâche 3.
2. **Police bloquée et espacement de texte agrandi à 960 px** : la barre reste sur une ligne, sans chevauchement avec « Connexion ». Essai dans la tâche 3.
3. **Première visite au téléphone (390 × 844, bannière cookies affichée)** : le bouton « Lancer le simulateur » est visible au-dessus de la bannière. Essai dans la tâche 2.
4. **Ligne d'outil** : son nom accessible est le titre seul, et un appui n'importe où sur la ligne (preuve comprise) mène à l'outil. Essai dans la tâche 2.
5. **Contrastes forcés** : la page en cours reste repérable (soulignement) sur le bouton « Outils gratuits » d'une page d'outil et sur « Blog » d'un article. Essai dans la tâche 3.

---

## Fichiers

| Fichier | Rôle | Tâche |
|---|---|---|
| `src/data/outils.ts` (créé) | registre des outils, groupes, preuves | 1 |
| `src/pages/outils/index.astro` (créé) | la page, son JSON-LD, sa FAQ | 1, 2 |
| `src/styles/outils.css` (créé) | habillage de la page | 2 |
| `src/assets/outils/mascotte-f-par-ici.webp` (copié de `src/assets/partage/`, qui ne s'importe jamais) | mascotte du ciel | 2 |
| `src/lib/partage-pages.ts`, `src/lib/pages-lastmod.ts`, `src/pages/llms.txt.ts` | partage, `lastmod`, `llms.txt` | 1 |
| `scripts/verify-site.mjs` | contrôle « 4 novodecies », `PLANCHER_FAQ`, `MESURE_ENTETE_PIED` | 1, 3 |
| `src/components/Header.astro`, `src/components/Footer.astro`, `src/styles/da.css` | menu, tiroir, pied, liste déroulante | 3 |
| `src/content/blog/outils-numeriques-indispensables-cabinet.md` | une phrase vers `/outils` | 4 |
| `MIGRATION.md`, `CLAUDE.md` | trace et règles | 5 |

Essais Playwright et WebKit : scripts jetables dans le dossier de travail de la session (pas dans
le dépôt), servis par `npx serve dist -l 4321`. Chromium : `require('playwright').chromium.launch()`.

---

### Task 1 : Le registre, la page et son contrat SEO

Livrable : `/outils` construite, complète en texte, JSON-LD et mesure, sans habillage ;
`verify-site` vert avec son nouveau contrôle.

**Files :**
- Create : `src/data/outils.ts`, `src/pages/outils/index.astro`
- Modify : `scripts/verify-site.mjs` (`PLANCHER_FAQ` l. 1100 ; nouveau bloc « 4 novodecies » juste avant « 4 octodecies », l. ~1921), `src/lib/partage-pages.ts`, `src/lib/pages-lastmod.ts`, `src/pages/llms.txt.ts`

**Interfaces :**
- Produces (`src/data/outils.ts`) :
  ```ts
  export type GroupeOutil = 'coter' | 'demarches' | 'impots' | 'carriere';
  export type EtatOutil = 'en-ligne' | 'en-preparation';
  export type ProfilOutil = 'interne' | 'remplacant' | 'installe' | 'retraite';
  export interface Outil {
    id: string;              // stable : sert au data-ph outils_outil_<id> et au data-outil
    titre: string;
    phrase: string;
    groupe: GroupeOutil;
    etat: EtatOutil;
    href?: string;           // présent si et seulement si etat === 'en-ligne'
    profils: ProfilOutil[];  // gardé pour le futur filtre « Je suis » (non rendu)
    requete: string;         // requête Google visée (spec § 7)
    articlesVoisins: string[]; // slugs d'articles qui touchent la même requête
    preuve?: string;         // calculée ici depuis les constantes ; absente en préparation
  }
  export const GROUPES: { id: GroupeOutil; titre: string; ligne: string }[];
  export const OUTILS: Outil[];
  export const SIMULATEUR: Outil;                 // l'entrée 'simulateur'
  export const OUTILS_EN_LIGNE: Outil[];          // dans l'ordre d'affichage : simulateur, puis groupes
  export function outilsDuGroupe(g: GroupeOutil): Outil[]; // en ligne, sans le simulateur
  export const OUTILS_EN_PREPARATION: Outil[];
  export const OUTILS_LAST_UPDATED_ISO: string;   // ré-exporté de pages-lastmod.ts
  ```
- Produces (page) : chaque ligne d'outil est un `<li data-outil="<id>" data-etat="en-ligne|en-preparation">` ; la carte du simulateur porte `data-outil="simulateur" data-etat="en-ligne"`.

**Contenu du registre (mot pour mot).** `GROUPES` dans cet ordre :
`coter` « Coter et facturer » / « Le bon code, le bon montant. » ; `demarches` « Contrats et
démarches » / « Ce qu’il faut avant le premier jour. » ; `impots` « Cotisations et impôts » /
« Ce que tu paies, et quand. » ; `carriere` « Revenus et carrière » / « Ce que tu gagnes, et ce
qui change. »

| id | titre | phrase | groupe | état, href | requête | articlesVoisins | preuve |
|---|---|---|---|---|---|---|---|
| `simulateur` | Simulateur Super-Net | Ce qu’il te reste vraiment après URSSAF, CARMF et impôts, au RSPM ou en PAMC. Gratuit, en 2 minutes. | impots | en ligne, `/simulateur` | simulateur urssaf médecin | `tout-comprendre-urssaf`, `simulateur-super-net-combien-reste` | `Vérifié le ${dateLongue(SIMULATEUR_LAST_UPDATED_ISO)} sur les sources officielles` |
| `licence` | Licence de remplacement | Ta fac, ton conseil de l’Ordre, les pièces et un e-mail prêt à envoyer. | demarches | en ligne, `/licence-remplacement` | licence de remplacement | `obtenir-sa-licence-de-remplacement` | `${nbFacs} facultés · ${CONSEILS_LICENCE.length} conseils de l’Ordre` (`nbFacs` = somme des `facs.length`, comme la page de la licence) |
| `guide-remplacant` | Guide du remplaçant | Licence, contrat, cotisations : l’essentiel en PDF. | demarches | en ligne, `/guide` | guide médecin remplaçant | — | `PDF de ${GUIDE_REMPLACANT.pages} pages · édition ${GUIDE_REMPLACANT.edition}` |
| `guide-declarations` | Guide des déclarations | Pose ta question, il te donne la case : 2035, 2042-C PRO, DSFU. | impots | en ligne, `/guide-declarations` | déclaration 2035 médecin | — | `${questionsFAQ.length} questions · ${caseopedia.length} cases expliquées` (`src/data/boussoleData.ts`) |
| `calculette` | Calculette fiscale | Ta 2035 reportée case par case en 2042-C PRO et DSFU. | impots | en ligne, `/guide-declarations/calculette` | 2042 c pro médecin | — | `Tes montants restent dans ton navigateur` (voir étape 4) |
| `cotations` | Cotations | Ce que tu as fait, la bonne cotation et son montant. | coter | en préparation | cotation médecin | — | — |
| `contrat` | Contrat de remplacement | Rempli avec tes informations, prêt à signer. | demarches | en préparation | contrat de remplacement médecin | `signer-contrat-remplacement` | — |

Profils : simulateur `interne, remplacant, installe` ; licence `interne` ; guide-remplacant
`interne, remplacant` ; guide-declarations et calculette `remplacant, installe` ; cotations
`remplacant, installe` ; contrat `interne, remplacant, installe`. Chaque slug d'`articlesVoisins`
doit exister dans `src/content/blog/`.

**Texte de la page (mot pour mot ; les nombres viennent du registre).**
- `title` : `Outils gratuits du médecin : impôts, cotisations, licence` (57).
- `description` : `Simulateur Super-Net, calculette 2035, guide des déclarations, licence de remplacement fac par fac : les outils gratuits d’Hippodoc, sans compte.` (vérifier 140 à 160 ; ajuster sans changer le sens si besoin).
- Fil d'Ariane visible (comme `/licence-remplacement`, l. 104-110) : Accueil › Outils gratuits ; le lien « Accueil » porte `data-ph="outils_fil_accueil"`.
- Pastille : `Gratuits · sans compte · sources officielles`.
- `<h1>` : `Tes outils de médecin, gratuits et au même endroit`.
- Chapô : `Cotisations, impôts, déclarations, licence de remplacement : des outils faits par des médecins, pour les internes, les remplaçants et les installés.`
- Carte du simulateur : surtitre `Le plus utilisé`, titre et phrase du registre, preuve, bouton `btn btn-brand` `Lancer le simulateur` (`href="/simulateur"`, `data-ph="outils_simulateur"`), puis l'aperçu `aria-hidden="true"` : `Encaissé en ${DEMO_ANNEE.an}`, `euros(DEMO_ANNEE.encaisse)`, les trois parts URSSAF, CARMF, Impôts (`DEMO_ANNEE.urssaf`, `.carmf`, `.impots`), `Super-Net` et `euros(DEMO_SUPER_NET)` (`src/data/demoAccueil.ts`).
- Groupes : seulement ceux dont `outilsDuGroupe(g)` n'est pas vide, dans l'ordre de `GROUPES` ; `<h2>` = `titre`, ligne = `ligne`. Ligne d'outil : icône SVG `aria-hidden`, titre dans `<a href data-ph="outils_outil_<id>">`, phrase, preuve, chevron SVG `aria-hidden`.
- Feuille de fin de liste : `<h2>` `En préparation` ; une ligne par `OUTILS_EN_PREPARATION` (titre, phrase, **aucun `<a>`**) ; puis `Il te manque un outil ?` et `Dis-nous lequel : on construit les suivants d’après ce que les médecins nous demandent.` avec le lien `Dis-le-nous` (`href="mailto:contact@hippodoc.fr" data-ouvre-chat data-ph="outils_suggestion_chat"`) ; puis `Tu cherches des outils pour tes consultations ?` et le lien `Les 15 outils numériques du médecin généraliste` (`href="/blog/outils-numeriques-indispensables-cabinet" data-ph="outils_article_outils_numeriques"`).
- Questions (balisage de la FAQ de `/licence-remplacement`, l. 157-174 : `details.qa`, `.qa-t`, `.qa-in`), titre `Questions fréquentes` :
  1. `Ces outils sont-ils vraiment gratuits ?` — `Oui, et sans compte : rien à créer, rien à installer. Le logiciel Hippodoc t’est proposé après le résultat, jamais avant.`
  2. `D’où viennent les chiffres ?` — `Des sources officielles : URSSAF, CARMF, impots.gouv.fr, BOFiP, Légifrance et les conseils de l’Ordre. Le simulateur, le guide des déclarations, les fiches de licence et le guide du remplaçant disent quand ils ont été vérifiés pour la dernière fois.`
  3. `Qui fait ces outils ?` — à l'écran : `<a href="/qui-sommes-nous" data-ph="outils_faq_equipe">L’équipe d’Hippodoc</a>, fondée par un médecin remplaçant. Les outils partent des questions que les médecins nous posent.` ; dans le schéma, le même texte sans la balise.
- Scène de fin (balisage de `/tarifs`, l. 297-318, sans la ligne `aide`) : `<h2>` `Et pour tout le reste, il y a Hippodoc`, chapô `Tes journées, tes rétrocessions, tes factures : Hippodoc calcule URSSAF, CARMF et impôts au fil de l’année, et te montre ce qu’il te reste.`, bouton `btn btn-line` `Essayer 30 jours gratuits` (`href={`${APP_URL}/auth?tab=signup`}`, `data-track="cta_signup_outils"`).

**JSON-LD** (forme de `/licence-remplacement`, l. 58-91) : `CollectionPage` (`@id` `${SITE_URL}/outils`,
`dateModified` = `OUTILS_LAST_UPDATED_ISO`, `mainEntity` = `ItemList` de `OUTILS_EN_LIGNE`,
`url` et `name` de chaque outil, dans l'ordre de la page), `BreadcrumbList` (Accueil = `SITE_URL`
sans barre, puis `Outils gratuits` = `${SITE_URL}/outils`), `FAQPage` des trois questions. Aucun
`WebApplication`.

- [ ] **Step 1 : écrire le contrôle « 4 novodecies » dans `verify-site.mjs` et monter `PLANCHER_FAQ` à `{ pages: 101, questions: 604 }`**

  Le contrôle lit `dist/outils/index.html`, son JSON-LD, le `<header>` de l'accueil, `dist/llms.txt` et
  l'article. Il échoue (message qui commence par `outils :`) si :
  - `/outils` n'est pas dans le sitemap ;
  - une ligne `data-etat="en-ligne"` n'a pas exactement un `<a href>`, ou son `href` n'est pas une page du sitemap ;
  - une ligne `data-etat="en-preparation"` contient un `<a` ;
  - l'`ItemList` du `CollectionPage` ne liste pas, dans l'ordre, exactement les `href` (en adresses absolues) des lignes et de la carte `data-etat="en-ligne"` ;
  - un lien de la liste « Outils gratuits » de l'en-tête (`.hd-res-menu a`) autre que `/outils` n'est l'adresse d'aucune ligne en ligne de `/outils` ;
  - le `<main>` contient un nombre de `btn-brand` différent de 1 ;
  - un `<a>` ou un `<button>` du `<main>` n'a ni `data-ph`, ni `data-track` ;
  - `llms.txt` ne contient pas `(https://www.hippodoc.fr/outils)`.
  Il imprime `Outils : N en ligne, M en préparation, mêmes adresses dans la page, le JSON-LD et le menu`.
  (Le lien de l'article vers `/outils` s'y ajoute à la tâche 4.)

- [ ] **Step 2 : lancer et voir échouer**

  Run : `npm run build && node scripts/verify-site.mjs`
  Expected : FAIL, `outils : /outils absente du sitemap` (et le plancher FAQ sous 101 pages).

- [ ] **Step 3 : écrire `src/data/outils.ts` et `src/pages/outils/index.astro`**

  Page : `BaseLayout` (`path="/outils"`, `bodyClass="da-fond"`, `jsonLd` = les trois schémas),
  `<Header />`, `<main class="ou">`, sections dans l'ordre ciel, sable, questions, fin,
  `<Footer />`. Commentaire d'en-tête du fichier comme `/licence-remplacement` (rôle, mesure,
  § 9.il). Classes sans habillage pour l'instant (`ou-*`), habillage à la tâche 2.
  `OUTILS_LAST_UPDATED_ISO` dans `pages-lastmod.ts` = la date du jour de la tâche (date du
  dernier changement de la liste ou du texte, jamais une date de build), ajouté à
  `STATIC_LASTMOD['/outils']`. `PARTAGE_PAGES['/outils'] = { libelle: 'Outils gratuits', titre:
  'Tes outils de médecin, gratuits et au même endroit', fond: 'ciel', pose: 'f-par-ici' }`.
  `llms.txt.ts`, section Pages, après la ligne de la licence : `- [Outils gratuits](https://www.hippodoc.fr/outils): Les outils gratuits d'Hippodoc pour les médecins, rangés par besoin : simulateur Super-Net, calculette fiscale, guide des déclarations, licence de remplacement, guide du remplaçant.` ; et dans la ligne du guide, `26 pages` devient `${GUIDE_REMPLACANT.pages} pages` (importé de `@/lib/guide-remplacant`).

- [ ] **Step 4 : établir la preuve de la calculette**

  Run : `grep -rn "trackEvent(" src/components/calculette`
  Expected : aucun appel ne transmet un montant (aujourd'hui : `code`, `choix`, `annee`, `id`, `context`). Si l'un en transmet, remplacer la preuve par `13 formules officielles 2042-C PRO et DSFU` (texte que la page de la calculette affiche déjà) et le noter au § 9.il.

- [ ] **Step 5 : construire, vérifier, regarder la planche de partage**

  Run : `npm run build && node scripts/verify-site.mjs && node scripts/apercu-partage.mjs`
  Expected : PASS ; `Outils : 5 en ligne, 2 en préparation, …` ; `Sitemap : 113 URLs` ; aucune erreur FAQ (« 4 septies ») sur `/outils` ; l'image de `/outils` sur la planche, pose « par ici », fond ciel.

- [ ] **Step 6 : commit**

  ```bash
  git add src/data/outils.ts src/pages/outils/index.astro scripts/verify-site.mjs src/lib/partage-pages.ts src/lib/pages-lastmod.ts src/pages/llms.txt.ts
  git commit -m "Outils : la page /outils, son registre et son contrôle"
  ```

---

### Task 2 : L'habillage de `/outils`

Livrable : la page dans la DA, mesurée du téléphone à l'ordinateur, dans Chromium et WebKit.

**Files :**
- Create : `src/styles/outils.css` (importée par la page), `src/assets/outils/mascotte-f-par-ici.webp` (`cp src/assets/partage/mascotte-f-par-ici.webp src/assets/outils/`)
- Modify : `src/pages/outils/index.astro`

**Interfaces :**
- Consumes : le balisage et les classes `ou-*` de la tâche 1.

**Ce que fixe la spec (§ 5), et d'où le reprendre.**
- Ciel : `.ou-tete` reprend `.li .li-tete` de `src/styles/licence.css` (l. 14, 117, 126 : 100/92, 76 en bas sous son palier, 148/124 au-dessus). Titre `.aff` avec `--corps: var(--h1-page)`, `text-wrap-style: balance` (jamais le raccourci, piège Tailwind). Corps de texte en rem, reposés en tête de la feuille comme les autres pages intérieures.
- Mascotte : `getImage` comme `/tarifs` (l. 157-161 : AVIF et WebP, largeurs 250, 375, 500), `alt=""`, `loading="lazy"`, rognée par le bas du ciel ; affichée à partir de 1 024 px (règle de `/tarifs`) ; cadre `aspect-ratio` hors du flux avec `min-height: 0` (WebKit).
- Carte du simulateur : fond ciel arrondi dans la feuille sable ; texte à gauche, aperçu à droite à partir de 760 px (barre en trois parts aux jetons de charges ; carte jaune du Super-Net sur l'horizon et le soleil, le seul jaune avec le bouton) ; sous 640 px, l'aperçu se réduit au Super-Net ou disparaît, selon la mesure de l'étape 3.
- Feuilles à lignes (groupes, fin de liste) : la recette de `src/components/accueil/Questions.astro` — feuille blanche qui rogne, filet entre deux lignes, ligne teintée au survol, anneau de focus à l'intérieur (`outline-offset` négatif). Lien étendu : `.ou-ligne { position: relative }`, `.ou-ligne a::after { content: ""; position: absolute; inset: 0 }`, anneau sur `.ou-ligne:has(a:focus-visible)`. Groupes sur deux colonnes à partir de 900 px.
- Lignes « En préparation » : pas de chevron, pas de teinte au survol, curseur par défaut, texte `--ink-2` (jamais `opacity`).
- Questions : feuille ciel, plis `.qa` (règles de la feuille des questions recopiées de `Questions.astro`, comme `/tarifs`).
- Scène de fin : règles `.fin`, `.fin-copy`, `.horizon`, `.sun`, `.wave`, `.w3`, `.w4` de `/tarifs` (l. 436-455), et leurs paliers (l. 538-539, 590). Écrire la marge d'un titre avec deux classes (`.fin .fin-copy > h2`) si une remise à zéro la bat.

- [ ] **Step 1 : écrire le script de mesure (jetable) avec ses assertions**

  Pour chaque largeur 320, 360, 390, 600, 768, 960, 1 024, 1 180, 1 440 (hauteur 900) :
  `document.documentElement.scrollWidth <= innerWidth`. À 390 × 844, première visite
  (`localStorage` vide, bannière cookies affichée) : le bas du bouton `[data-ph="outils_simulateur"]`
  est au-dessus du haut de la bannière et de `innerHeight`. Pour chaque `li[data-etat="en-ligne"]` :
  le nom accessible de son lien (`getByRole('link')` dans la ligne) est égal au titre ; un clic au
  point le plus à droite de la preuve navigue vers son `href`. `main .btn-brand` compte 1.
  Captures à 390 et 1 280 px (densité 1) pour l'œil.

- [ ] **Step 2 : lancer et voir échouer**

  Run : `npm run build && npx serve dist -l 4321 & node <script>`
  Expected : FAIL (page sans habillage : le bouton du simulateur est sous la ligne de flottaison, les lignes ne sont pas cliquables sur toute leur largeur).

- [ ] **Step 3 : écrire `src/styles/outils.css` et poser la mascotte**

- [ ] **Step 4 : relancer**

  Run : `npm run build && node <script>`
  Expected : PASS à toutes les largeurs ; captures relues à l'œil (rien ne se touche, aucun mot seul en fin de ligne dans le `<h1>`, le chapô et les phrases des lignes).

- [ ] **Step 5 : WebKit et Lighthouse**

  WebKit (procédure « Vérification avant push » de `CLAUDE.md`, étape 4) : `/outils` à 1 280 px et, par un `<iframe>` de même origine, à 390 px ; comparer aux captures Chromium (mascotte, carte du simulateur, chiffres de l'aperçu).
  Run : `npx lighthouse http://localhost:4321/outils --chrome-flags="--headless --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --quiet --output=json --output-path=./lh-outils.json`
  Expected : les quatre notes ≥ 95 (sortie à lire dans `lh-outils.json`, fichier hors du dépôt).

- [ ] **Step 6 : vérifier la feuille commune, puis commit**

  Run : `npm run build && node scripts/verify-site.mjs && ls dist/_astro/ | grep _astro_assets`
  Expected : PASS ; le nom de la feuille commune est celui d'avant la tâche (la page n'ajoute rien à `global.css` ni à `da.css`).
  ```bash
  git add src/styles/outils.css src/assets/outils src/pages/outils/index.astro
  git commit -m "Outils : habillage de la page dans la DA"
  ```

---

### Task 3 : Le menu, le tiroir et le pied

Livrable : « Outils gratuits ▾ » + « Blog » sur toutes les pages, liste lisible par les
lecteurs d'écran, tiroir et pied rangés, mesure figée.

**Files :**
- Modify : `src/components/Header.astro` (listes l. 50-75, barre l. 95-118, tiroir l. 155-170, commentaire l. 5-48), `src/components/Footer.astro` (`colonnes` l. 42-71, commentaire d'en-tête), `src/styles/da.css` (l. 349, 352, 356-357, 488), `scripts/verify-site.mjs` (`MESURE_ENTETE_PIED` l. 613-662 et le commentaire au-dessus)

**Interfaces :**
- Consumes : `/outils` (tâche 1) ; le contrôle « 4 novodecies » vérifie que chaque lien de la liste est un outil en ligne de `/outils`.

**Décisions de la spec (§ 6), à reprendre telles quelles.**
- Barre : `Comment ça marche`, `Pour qui`, `Tarifs` (liens, `navItems` sans le simulateur), puis la liste `Outils gratuits` (`<button class="hd-res-btn" data-ph="landing_nav_outils">`), puis le lien `Blog` (`href="/blog"`, `data-ph="landing_resource_blog"`, classe `hd-mot`).
- Liste, dans cet ordre (titre, explication, `data-ph`) :
  - `Simulateur Super-Net`, `Ce qu’il te reste vraiment, en 2 minutes`, `landing_nav_simulateur`
  - `Guide des déclarations`, `2035, 2042-C PRO, DSFU : la bonne case`, `landing_resource_guide-declarations`
  - `Licence de remplacement`, `Ton conseil de l’Ordre, fac par fac`, `landing_resource_licence-remplacement`
  - `Guide du remplaçant`, `PDF offert : licence, contrat, cotisations`, `landing_resource_guide-remplacant`
  - `Tous les outils` (+ chevron SVG `aria-hidden`), `La calculette fiscale, et ceux qui arrivent`, `href="/outils"`, `landing_resource_outils`
- Tiroir : carte du simulateur inchangée (`SIMULATEUR` devient une constante à part, même `href`, même `data-ph`, même `SIMULATEUR_DESC`) ; feuille 1 = `Comment ça marche`, `Pour qui`, `Tarifs`, `Blog` ; étiquette `Outils gratuits` ; feuille 2 = la liste sans le simulateur, même ordre (`Tous les outils` en dernier) ; `data-ph` par `phMobile`.
- Page en cours : `aria-current="page"` sur le lien exact (inchangé) ; le bouton prend `is-current` quand `currentPath` vaut ou commence par `<préfixe>/` pour `/outils`, `/simulateur`, `/guide-declarations`, `/licence-remplacement`, `/guide` ; le lien `Blog` de la barre prend `is-current` sur `/blog/…`.
- `da.css` : `.hd-res-pop` se cache par `opacity: 0; pointer-events: none` (plus de `visibility`, plus de transition de `visibility`) et s'ouvre par `opacity: 1; pointer-events: auto` ; `.hd-links > a.is-current` reçoit la couleur de marque (avec la règle `[aria-current="page"]`, l. 349) et le soulignement en contrastes forcés (l. 488).
- Pied : colonnes `Produit` (Comment ça marche, Pour qui, Tarifs, FAQ, Comparatif des logiciels), `Outils gratuits` (Simulateur Super-Net, Guide des déclarations, Calculette fiscale, Licence de remplacement, Guide du remplaçant (PDF), Tous les outils), `À propos` (Qui sommes-nous ?, Blog, e-mail, téléphone). Nouveaux `data-ph` : `landing_footer_licence-remplacement`, `landing_footer_outils` ; les autres inchangés.

- [ ] **Step 1 : écrire la nouvelle `MESURE_ENTETE_PIED`**

  En-tête, dans l'ordre du DOM : logo ; `/#sous-la-surface` `landing_nav_comment_ca_marche` ;
  `/#parcours` `landing_nav_pour_qui` ; `/tarifs` `landing_nav_pricing` ;
  `header : button |  | landing_nav_outils |  |  | Outils gratuits` ; les cinq liens de la liste
  (libellé = titre + espace + explication, ex. `Simulateur Super-Net Ce qu’il te reste vraiment, en 2 minutes`) ;
  `header : a | /blog | landing_resource_blog |  |  | Blog` ; puis, inchangés, les deux connexions,
  les deux essais et le `<label>` du menu ; puis le tiroir : la carte du simulateur (inchangée),
  `landing_mobile_nav_comment_ca_marche`, `landing_mobile_nav_pour_qui`, `landing_mobile_nav_pricing`,
  `landing_mobile_resource_blog`, puis `landing_mobile_resource_guide-declarations`,
  `landing_mobile_resource_licence-remplacement`, `landing_mobile_resource_guide-remplacant`,
  `landing_mobile_resource_outils` ; puis, inchangés, l'essai et « Se connecter ».
  Pied : les quatre premiers repères inchangés, puis les trois colonnes ci-dessus dans l'ordre,
  puis la bande légale et « Préférences cookies », inchangées.
  Retirés : `landing_nav_simulateur` en lien de barre (il passe dans la liste), `landing_nav_resources`,
  `landing_resource_calculette`, `landing_resource_faq` et leurs `landing_mobile_…`.
  Commentaire au-dessus de la liste : une ligne « § 9.il (7 décembre 2026) : Ressources remplacé par
  Outils gratuits et Blog ».

- [ ] **Step 2 : lancer et voir échouer**

  Run : `npm run build && node scripts/verify-site.mjs`
  Expected : FAIL, `en-tête et pied : la mesure diverge de MESURE_ENTETE_PIED au repère 4`.

- [ ] **Step 3 : modifier `Header.astro`, `Footer.astro`, `da.css` et leurs commentaires**

- [ ] **Step 4 : relancer**

  Run : `npm run build && node scripts/verify-site.mjs`
  Expected : PASS ; `En-tête et pied : 114 pages…` ; `Outils : …` ; seul écart possible au premier passage : les espaces insécables des libellés, à recopier du message d'échec dans la liste.

- [ ] **Step 5 : mesurer l'en-tête et le tiroir (script jetable, Chromium)**

  Assertions :
  - À 960, 1 024 et 1 180 px, police chargée puis bloquée (`page.route('**/*.woff2', r => r.abort())`), puis avec l'espacement de texte agrandi (`line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important` injectés) : chaque enfant de `.hd-links` tient sur une ligne (hauteur ≤ celle de « Tarifs ») et le bord droit de `.hd-links` reste à gauche de celui de `.hd-end` moins 8 px. Relever l'air de chaque côté de la barre à 960 px et le comparer à celui d'avant (`git stash` ou build de `main`).
  - Même mesure avec « Simulateur » à la place de « Pour qui » (DOM modifié dans le script) : noter si elle passe (le repli de la spec § 6).
  - Liste fermée : `page.getByRole('navigation', { name: 'Navigation principale' }).ariaSnapshot()` contient `Simulateur Super-Net` ; un clic à 40 px sous le bouton ne navigue pas ; Tab depuis « Tarifs » focalise le bouton, puis le premier lien, et `.hd-res-pop` a alors `opacity` 1.
  - Tablette tactile : contexte `hasTouch: true`, 1 024 × 768, `page.touchscreen.tap()` sur le bouton → `.hd-res-pop` à `opacity` 1 ; tap sur « Licence de remplacement » → `/licence-remplacement`.
  - Tiroir ouvert à 390 × 844 : le milieu ne défile pas (`scrollHeight <= clientHeight` du conteneur défilant) ; à 320 et 360 × 640, rien n'est coupé à droite.
  - `is-current` : sur `/simulateur` et `/licence-remplacement/<une fiche>`, le bouton a la classe ; sur un article du blog, le lien `Blog` l'a ; avec `forcedColors: 'active'`, ces deux éléments ont `text-decoration-line: underline`.
  - Pied à 1 024 et 1 180 px : aucune colonne ne déborde ni ne passe sous la plaque des soutiens.
  Expected : toutes les assertions passent.

- [ ] **Step 6 : WebKit et Lighthouse de l'accueil**

  WebKit : barre ouverte au survol et au focus à 1 280 px, sans flou cassé ; tiroir à 447 px et par `<iframe>` à 390 px.
  Run : `npx lighthouse http://localhost:4321/ --chrome-flags="--headless --no-sandbox" --quiet --output=json --output-path=./lh-accueil.json`
  Expected : quatre notes ≥ 95.

- [ ] **Step 7 : commit**

  ```bash
  git add src/components/Header.astro src/components/Footer.astro src/styles/da.css scripts/verify-site.mjs
  git commit -m "Menu : Outils gratuits et Blog remplacent Ressources"
  ```

---

### Task 4 : Le lien de l'article vers `/outils`

Livrable : l'article sur les outils cliniques renvoie à `/outils` (et `/outils` à lui, déjà fait).

**Files :**
- Modify : `src/content/blog/outils-numeriques-indispensables-cabinet.md`, `scripts/verify-site.mjs` (bloc « 4 novodecies »)

- [ ] **Step 1 : ajouter au contrôle « 4 novodecies »** : `outils : l'article outils-numeriques-indispensables-cabinet ne renvoie pas à /outils` si `dist/blog/outils-numeriques-indispensables-cabinet/index.html` n'a pas de `href="/outils"` dans `[data-blog-zone="corps"]`.

- [ ] **Step 2 : lancer et voir échouer** — Run : `node scripts/verify-site.mjs` ; Expected : FAIL avec ce message.

- [ ] **Step 3 : ajouter le paragraphe** juste après celui qui commence par `🔥 **Liste non exhaustive !**`, séparé par des lignes vides :
  `Pour la gestion de ton activité (cotisations, impôts, licence de remplacement), retrouve [les outils gratuits d’Hippodoc](/outils).`
  Ne pas toucher `updatedDate` ni `src/generated/blog-meta.json` (un lien n'est pas une mise à jour du contenu).

- [ ] **Step 4 : relancer** — Run : `npm run build && node scripts/verify-site.mjs` ; Expected : PASS.

- [ ] **Step 5 : commit**
  ```bash
  git add src/content/blog/outils-numeriques-indispensables-cabinet.md scripts/verify-site.mjs
  git commit -m "Blog : l'article des outils numériques renvoie à /outils"
  ```

---

### Task 5 : Trace, règles et base de mesure

Livrable : `MIGRATION.md` § 9.il et `CLAUDE.md` à jour, base de mesure relevée, branche poussée.

**Files :**
- Modify : `MIGRATION.md` (après § 9.ik), `CLAUDE.md`

- [ ] **Step 1 : relever la base PostHog (30 jours)** par l'outil PostHog (`execute-sql`, projet de hippodoc.fr) :
  - clics : `SELECT extract(elements_chain, 'data-ph="((landing_nav|landing_resource|landing_mobile)[^"]*)"') AS ph, countIf(properties.$device_type = 'Desktop') AS ordi, countIf(properties.$device_type != 'Desktop') AS tel FROM events WHERE event = '$autocapture' AND timestamp > now() - INTERVAL 30 DAY AND properties.$host = 'www.hippodoc.fr' AND ph != '' GROUP BY ph ORDER BY ordi + tel DESC` ;
  - arrivées internes sur le simulateur : `$pageview` de `properties.$pathname = '/simulateur'` dont `properties.$referrer` commence par `https://www.hippodoc.fr`, comptées par `$device_type` ;
  - simulations : `public_simulator_used`, par `$device_type`.
  Si la mise en ligne a lieu plus tard, relancer ces requêtes le jour même.

- [ ] **Step 2 : écrire `MIGRATION.md` § 9.il « Page Outils gratuits et nouveau menu (7 décembre 2026) »** : décisions (renvoi à la spec), contenu nouveau (tous les textes de la tâche 1, les libellés du menu et du pied, la phrase de l'article : « Contenu modifié »), séries PostHog arrêtées (`landing_nav_resources`, `landing_resource_calculette`, `landing_resource_faq` et leurs `landing_mobile_…`) et créées, base de mesure de l'étape 1, seuil et repli (− 20 % des arrivées internes sur `/simulateur` sur ordinateur en 30 jours, simulations en baisse aussi → « Simulateur » à la place de « Pour qui »), défauts relevés hors chantier (fil d'Ariane « Accueil » avec ou sans barre finale selon les pages, « HippoCalc » dans le JSON-LD de la calculette, calculette sans `lastmod` dans le sitemap, liste déroulante qu'Échap ne ferme pas), correction de `llms.txt` (35 pages au lieu de 26), et ce qui revient au propriétaire (Search Console, ci-dessous).

- [ ] **Step 3 : mettre `CLAUDE.md` à jour**
  - « Un seul en-tête, un seul pied » : le contenu du menu (§ 9.il : barre, liste, tiroir, pied) remplace celui de § 9.gj et § 9.gk, mêmes règles de mesure.
  - Nouvelle section « ## Les outils gratuits (`/outils`) » : registre `src/data/outils.ts` (une ligne de la page par outil en ligne, preuves calculées, jamais écrites), « En préparation » réservé aux chantiers ouverts (sortie à la mise en ligne ou après trois mois), un seul bouton jaune, filtre « Je suis » reporté à dix outils en ligne, règle d'adresses et de requêtes de la spec § 7, contrôle « 4 novodecies », repli du simulateur.
  - « Vérification avant push » : 116 pages au build, 113 dans le sitemap.

- [ ] **Step 4 : vérification finale**
  Run : `npm run build && node scripts/verify-site.mjs`
  Expected : PASS, `Sitemap : 113 URLs`.

- [ ] **Step 5 : commit et push**
  ```bash
  git add MIGRATION.md CLAUDE.md
  git commit -m "Outils : trace § 9.il, règles et base de mesure"
  git push -u origin claude/zealous-gates-bvac0b
  ```

- [ ] **Step 6 : passer la main au propriétaire** (rien d'autre n'est fait sans lui) : la PR n'est ouverte que s'il la demande ; à la mise en ligne, il exporte de Search Console les 28 jours d'avant (clics, impressions, position de `/simulateur`, `/guide-declarations*`, la calculette, `/licence-remplacement*`, `/faq`) et demande l'indexation de `/outils` et de `/licence-remplacement`. Le jour de la mise en ligne, programmer un rappel à 30 jours dans cette session (comparaison PostHog, puis Search Console à 28 et 56 jours).
