# CLAUDE.md — hippodoc.fr (site public)

Site marketing public d'Hippodoc (SaaS français pour médecins remplaçants), reconstruit en
**Astro 7 statique** depuis une SPA React/Vite Lovable pour le SEO (HTML complet servi aux
crawlers). L'application privée vit sur **app.hippodoc.fr** (dépôt séparé, SPA Lovable
`roshangbd/hippodocfinary` — lecture seule, ne jamais y pousser). Historique complet de la
migration, table des redirections et TODO(owner) : voir **MIGRATION.md**.

## Commandes

```bash
npm run dev                      # dev server http://localhost:4321
npm run build                    # build statique → dist/ (+ .vercel/output, et la fonction des cotations, § 9.iy)
npm run preview                  # sert le build
node scripts/verify-site.mjs     # APRÈS build : crawl du sitemap, assertions SEO par page
```

`verify-site.mjs` échoue si une page n'a pas : titre unique, description unique, exactement
un `<h1>`, canonique exacte sans slash final, `lang="fr"`, ≥150 mots de texte dans le HTML
brut, JSON-LD parsable. Le lancer avant tout commit qui touche aux pages.

## Invariants (ne pas casser)

- **URLs publiques figées** — jamais renommer/supprimer une route existante (équité
  d'indexation). Une seule exception, décidée par le propriétaire : les trois pages de série
  (`/blog/serie/*`), retirées et redirigées en 301 vers un thème ou `/blog` (§ 9.fq) ;
  `verify-site.mjs` (« 4 septdecies ») garde ces trois redirections. Politique : **pas de slash final** (`trailingSlash: 'never'`,
  `"trailingSlash": false` dans vercel.json). Les redirections 301 vivent dans
  `vercel.json` et ne s'appliquent QUE sur Vercel (404 locaux attendus sur /dashboard etc.).
- **Contenu français verbatim** — le wording produit/articles ne se « réécrit » pas.
  Tout ajout/modification de contenu doit être flaggé dans MIGRATION.md §9.
- **Zéro JS client hors** : îlots des outils (simulateur, calculette, boussole, carrousel
  blog), PostHog, `ThirdPartyScripts.astro`, le micro-script inline du tiroir mobile
  (fermeture au clic d'une ancre, et à la touche Échap qui rend le focus à la case du
  menu depuis § 9.gk — voir MIGRATION.md §9 ; rendu une seule fois par page,
  après le pied, par `src/components/ScriptTiroir.astro`, que rend `Footer.astro` ; il ne
  se modifie pas : `verify-site.mjs` en fige l'empreinte), le script inline du lecteur du film de
  l'accueil (`src/components/accueil/Fondateur.astro`, bouton de lecture — MIGRATION.md
  § 9.t), le script inline de tête de `BaseLayout.astro` (jetons de connexion Supabase
  renvoyés vers l'app — MIGRATION.md § 9.ea ; à garder en premier dans `<head>`), l'îlot
  des cotations (sans la base : il demande chaque calcul à la fonction `/api/cotations/coter`,
  § 9.iy), les îlots des aides de l'interne (`DemandesAides.tsx`, § 9.jb ; `TotalAides.tsx`, § 9.jd), ceux de « Mon premier rempla » (`Progression.tsx`, `MaFac.tsx`, § 9.jn), le script inline du moyeu `/outils/cotations` (après l'îlot : pose `data-lien`
  sur `#co-hote` quand le lien reçu porte une réponse, retiré par l'îlot au premier calcul, ou
  après 8 s — MIGRATION.md § 9.iv, § 9.iy) et
  le script inline de tête des pages des cotations (`SCRIPT_DU_LIEN`, créneau « head », après celui
  de Supabase : garde la requête dans `window.__cotationsLien` et remet l'adresse nue ; pose `data-co-cas`
  sur `<html>` quand l'appareil garde « Mes cas fréquents », § 9.iy), et la
  recherche de `/blog` (script de page ~1 Ko ; module `src/lib/blog-search.ts` et index
  `/blog/recherche.json` chargés au premier focus — MIGRATION.md § 9.db). Les interactions
  des pages statiques sont CSS-only (radios/checkbox, `:has()`) ou natives
  (`<details>/<summary>`, `popover`) : onglets, profils, plis et pause du décor de l'accueil
  compris, et l'affiche d'un article ouverte en grand (§ 9.fo).
- **Radix ne SSR pas le contenu fermé** — un Accordion/Collapsible Radix fermé ne livre
  PAS son texte dans le HTML statique. Pour tout contenu porteur de SEO : `<details>` natif.
- **Lighthouse ≥ 95** (perf/SEO/a11y/BP) sur `/`, `/simulateur` et un article. Contraste :
  `text-hippo-500` interdit sur fond blanc en petit texte (utiliser `hippo-600`).

## DA 2026 — accueil, en-tête, pied et police

**Toutes les pages sont dans la nouvelle direction artistique** depuis la phase 5d :
l'accueil (MIGRATION.md § 9.eb), l'en-tête, le pied, la police, la bannière cookies et la
bulle de chat (phase 5a, § 9.ed), `/tarifs`, `/faq`, `/qui-sommes-nous` et `/essai`
(5b, § 9.ee), `/blog`, les pages de série (retirées en § 9.fq) et les 48 articles
(5c, § 9.ej ; refaits en § 9.fj à 9.fl), `/simulateur` (§ 9.ek), le guide des déclarations
et la calculette (§ 9.el), `/guide`, `/comparatif`, les quatre pages légales et la 404 (§ 9.em),
puis la licence de remplacement (§ 9.ia) et `/outils` (§ 9.il). Une nouvelle page se fait dans la DA, sans
classe utilitaire (voir « Ce qui reste de Tailwind », plus bas).

- **Feuille** : `src/styles/da.css` (police, jetons, `.btn`, `.wrap`, feuilles `.band`,
  plis `.qa`, en-tête `hd-*`, pied `ft-*`, bannière cookies, bulle de chat). Importée par
  BaseLayout après `global.css` : elle sort dans la feuille commune à toutes les pages.
  Tout vit sous `.da`, que BaseLayout pose sur le `<body>` de toutes les pages (jetons
  seulement). Le fond de page de la DA demande en plus `bodyClass="da-fond"` : toutes les
  pages le passent. La typographie de la DA, ses règles de titres et son anneau de focus
  sont portés par `.da-bloc`, à poser sur chaque bloc (en-tête, pied, section).
- **Un seul en-tête, un seul pied** : `src/components/Header.astro` (sans prop, une seule
  forme : la pastille survole le premier bloc de la page, un ciel qui lui réserve le
  haut) et `Footer.astro` (prop `soutiens`), qui rend aussi `ScriptTiroir.astro`. Une page
  rend les deux ou aucun. `verify-site.mjs` (contrôle
  « 4 quater bis ») fige les `data-ph` et `data-track` de l'en-tête et du pied
  (`MESURE_ENTETE_PIED`), vérifie sur chaque page du build les mêmes liens que sur
  l'accueil et le micro-script du tiroir une seule fois après le pied ; une page sans
  en-tête se déclare dans `PAGES_SANS_ENTETE`.
  Contenu (§ 9.il, 7 décembre 2026 ; avant, « Ressources » de § 9.gj) : barre
  « Comment ça marche », « Pour qui » (ancres de l'accueil), « Tarifs » (page /tarifs),
  le bouton « Outils gratuits » et sa liste, puis « Blog » (`hd-mot`). La liste, dans cet
  ordre, un titre et une ligne d'explication par lien : Simulateur Super-Net, Guide des
  déclarations, Licence de remplacement, Guide du remplaçant, puis « Tous les outils »
  (/outils : sous un filet, en couleur de marque, avec son chevron ; son explication nomme
  la calculette). Elle s'ouvre sous son bouton, ses titres alignés sur le mot « Outils ».
  Elle s'écrit à la main dans `Header.astro` (`outilsItems` : les titres du registre de
  /outils, des explications plus courtes que ses phrases, et mesurées) ; `verify-site.mjs` (« 4 novodecies ») vérifie que
  chacun de ses liens, hors /outils, mène à un outil en ligne de /outils. La FAQ et la
  calculette ne sont plus dans l'en-tête : la FAQ reste dans le pied et sur /tarifs, la
  calculette dans le pied, les pages du guide des déclarations et /outils.
  **Cotations, le 7 janvier 2027** (§ 9.iy, tâche 7) : « Cotations » (/outils/cotations,
  « La cotation et ses textes, acte par acte ») entre dans la liste, donc dans le tiroir,
  juste avant « Tous les outils », et dans la colonne « Outils gratuits » du pied, avant
  « Tous les outils » (sept liens, la limite) ; séries nouvelles `landing_resource_cotations`,
  `landing_mobile_resource_cotations`, `landing_footer_cotations`. Codé derrière
  `MENU_AVEC_COTATIONS` (`src/lib/menu-outils.ts` : `depuis('2027-01-07')` et cotations
  publiées) ; `verify-site.mjs` connaît les deux états de `MESURE_ENTETE_PIED` (date du build
  lue dans dist/). **Condition de la mise en ligne** : le bilan à 30 jours du simulateur
  (repli ci-dessous, § 9.il), fait la veille, le 6 janvier. ⚠️ Toute construction de
  production à partir du 7 porte le menu : la condition ne tient que si la date est repoussée
  avant. Si le bilan déclenche le repli, la session du 6 fusionne d'abord une pull request
  d'une ligne qui repousse `MENU_COTATIONS_LE` (par exemple à '2099-12-31', avec un
  commentaire), puis le propriétaire tranche. Le même jour que le menu, décision du propriétaire du 14 décembre
  2026 (§ 9.iy, tâche 7 : un clic en 30 jours), « Licence de remplacement » quitte le
  TIROIR seulement (`horsTiroir` de `outilsItems`, sous la même garde ; série
  `landing_mobile_resource_licence-remplacement` arrêtée ce jour-là) : elle reste dans la
  liste de l'ordinateur (le bouton garde `is-current` sur ses pages), le pied et /outils.
  Le tiroir à 390 × 844 tient de nouveau sans défiler : 11,2 px de marge (14 dans WebKit),
  police chargée ou bloquée ; avec la seule entrée « Cotations », il défilait de 50 px.
  Fermée, la liste n'est que transparente et sans clic (`opacity: 0`,
  `pointer-events: none`), jamais masquée par `visibility` : un lecteur d'écran qui lit à
  la flèche atteint ses liens, et le focus de l'un d'eux l'ouvre (survol et
  `:focus-within`). Limites connues, sans script : Échap ne la ferme pas, et la recherche
  dans la page trouve son texte quand elle est fermée ; WebKitGTK la fond de 1 à 0 au
  premier chargement à froid (déjà le cas de « Ressources »).
  Repli décidé (§ 9.il) : si les clics vers /simulateur depuis les autres pages du site,
  sur ordinateur (tout lien dont l'adresse est /simulateur ; base de 110 en 30 jours,
  relevée le 7 décembre 2026), tombent à 88 ou moins (− 20 %) sur les 30 jours qui
  suivent la mise en ligne, avec les simulations sur ordinateur en baisse aussi,
  « Simulateur » reprend dans la barre la place de « Pour qui » et quitte la liste
  (mesuré : il tient, 15 px d'air à 960 px). Si la mise en ligne a lieu après le
  7 décembre 2026, la base se relève le jour même (requête en § 9.il) et le seuil se
  recalcule (− 20 % de la nouvelle base). Ce chiffre ne se lit pas par le référent
  (`$referrer`) : posthog-js garde le premier référent de la visite (souvent Google).
  Tiroir (§ 9.gk, § 9.il), sous 960 px : en haut, la copie de la pastille (le mot au même
  endroit, la croix exactement à la place du bouton du menu, mêmes marges
  intérieures aux paliers de 340 et 360 px) ; la carte du simulateur (ciel et soleil) ;
  « Comment ça marche », « Pour qui », « Tarifs », « Blog » dans une feuille à lignes ;
  l'étiquette « Outils gratuits », puis les autres liens de la liste, dans son ordre et
  avec leur explication, dans une seconde (la liste de l'ordinateur et cette seconde
  feuille se tirent de `outilsItems`, sauf un lien `horsTiroir` : la licence à partir du
  7 janvier 2027 ; la première feuille, de `navItems` et « Blog » ; « 4 novodecies »
  vérifie que la seconde feuille est la liste moins le simulateur et ces liens) ;
  en bas, « Essai gratuit 30 jours » sur toute la largeur
  et « Déjà un compte ? Se connecter » (sur une ligne quand la fenêtre fait moins de
  520 px de haut). Sous 600 px, la pastille s'ouvre vers le bas (`clip-path` de la forme
  de la pastille à la feuille entière, 10 et 12 px de voile autour) ; de 600 à 959 px,
  un panneau à droite de 400 px au plus. Le milieu défile seul, un fondu au-dessus de la
  bande du bas le signale ; à 390 × 844, tout tient sans défiler (11 px de marge depuis
  § 9.il ; ne pas l'allonger sans le remesurer).
  Connexion : en toutes lettres à partir de 600 px ; de 360 à 599 px, une pastille ronde
  à l'icône de compte (`landing_login_header_mobile`), la place prise sur les marges de
  360 à 389 px ; sous 360 px, dans le tiroir seulement. De 960 à 1 179 px, écarts de
  20 px et corps de 15 px (cinq entrées ; 24 px d'air de chaque côté de la barre à
  960 px, police chargée, 35 px police bloquée).
  Un libellé d'un seul mot porte `hd-mot` (il ne rétrécit pas : la largeur minimale de
  44 px remplace celle du contenu). Page en cours : `aria-current="page"` sur le lien de
  la page exacte, et couleur de marque, soulignée en contrastes forcés ; le bouton
  « Outils gratuits » prend `is-current` sur les pages de sa liste et leurs sous-pages,
  tirées de `outilsItems` (un outil qui quitte la liste ne le colore plus, sauf sous /outils, que
  « Tous les outils » couvre), le lien
  « Blog » sur les articles et les pages de thème. Pied : la marque, trois colonnes
  (« Produit » : Comment ça marche, Pour qui, Tarifs, FAQ, Comparatif des logiciels ;
  « Outils gratuits », du même mot que la liste : Simulateur Super-Net, Guide des
  déclarations, Calculette fiscale, Licence de remplacement, Guide du remplaçant (PDF),
  Cotations (à partir du 7 janvier 2027), Tous les outils, et au-delà de sept liens, seulement les plus utilisés et « Tous les
  outils » ; « À propos » : Qui sommes-nous ?, Blog, e-mail, téléphone), une bande
  légale ; la marque passe à gauche des
  colonnes à partir de 1 180 px seulement (en dessous, elle n'avait pas la place de la
  plaque des soutiens). Tout lien du pied porte un `data-ph="landing_footer_*"`.
  Un lien qui change de place garde son `data-ph` (séries PostHog continues ; § 9.il
  liste les séries arrêtées, déplacées et créées).
  Un lien ajouté à l'en-tête ou au pied : le mesurer à 320, 360, 390, 600, 960, 1 024 et
  1 180 px, police chargée et bloquée, et avec l'espacement de texte agrandi (WCAG 1.4.12).
  Avec l'espacement agrandi, le critère est tenu (les libellés de plusieurs mots passent
  sur deux lignes dans la pastille, rien ne se perd ni ne se chevauche), mais pas « une
  ligne par libellé », déjà avant § 9.il (il manque 140 px à 960 px, 159 avant) : ce
  n'est pas une régression, c'est un chantier possible.
  ⚠️ À l'écran, l'en-tête est tenu à la fenêtre (`position: fixed` sous `@media screen`,
  § 9.ev), pas collé dans le flux : ne pas le remettre en `sticky`. Un élément collé dont
  un contrôle se trouve dans la bande de `scroll-padding-top` fait remonter la page à
  chaque focus qui ne vient pas d'un appui direct (le `<label>` du menu qui donne le focus
  à sa case, Tab) : le navigateur fait défiler pour sortir le contrôle de la bande, et il
  n'en sort jamais. Les barres collantes du guide et de la calculette avaient ce défaut :
  elles restent collantes, et leur bande se réduit tant que le focus est dedans (§ 9.ey).
  Son bord droit est `var(--removed-body-scroll-bar-size, 0px)`, pas `0`
  (§ 9.ex) : quand une liste de Radix verrouille le défilement (simulateur, calculette),
  `<body>` reçoit une marge de la largeur de la barre retirée, et un élément tenu à la
  fenêtre qui ne la suit pas saute de 7,5 px. Un nouvel élément `fixed` qui touche le bord
  droit fait de même, et se vérifie barres de défilement affichées (Playwright les masque :
  `ignoreDefaultArgs: ['--hide-scrollbars']`). Tiroir ouvert, `<html>` passe en `overflow: hidden` sous 960 px et au doigt
  seulement (`pointer: coarse`) : à la souris, retirer la barre de défilement refait la
  mise en page, et `scrollbar-gutter: stable` change la largeur de référence des `vw`.
- **Bulle de chat sur téléphone** (`da.css`, § 9.ew). Sous 640 px elle n'arrive qu'après
  le haut de page (invisible à 0, pleine à 144 px de défilement ou au bout de la page,
  par une animation liée au défilement ; sans elle, bulle dès l'arrivée) ; sous 960 px
  elle s'efface tant qu'un champ de texte a le focus (`:read-write:focus`). Ces deux
  règles d'arrivée ont un poids nul (`:where`) : une page qui veut sa propre plage
  l'écrit avec `#crisp-launcher` seul, comme `/essai` (380 à 420 px) et les articles du
  blog (après la carte d'essai, § 9.fm) ; `/guide` cache la bulle sous 768 px, `/blog` et
  les thèmes sous 640 px. Un premier écran de téléphone n'a donc plus à compter avec elle.
  Elle passe toujours sur le bord droit des contenus pendant le défilement : rien
  d'important ne se cale à moins de 72 px du bord droit dans un élément fixe ou collant
  en bas d'écran.
- **Premier bloc d'une page** : un ciel (`linear-gradient(var(--sky-1) 0, var(--sky) 460px)`)
  qui passe sous la pastille de l'en-tête et lui réserve le haut par son remplissage
  (100 à 148 px selon la largeur, voir `.tete` de `/tarifs`). L'ancienne forme de
  l'en-tête pour les pages sans ciel (prop `variante`, bande `.hd-ciel`, classe
  `da-sous-entete`) a été retirée en phase 6 (MIGRATION.md § 9.eo).
- **Mascotte, la bibliothèque** (23/11/2026) : toutes les poses (72 pour lui et pour elle, mêmes
  identifiants) vivent dans le dépôt de l'application, `public/mascotte/` de `roshangbd/hippodocfinary`
  (galerie : `https://app.hippodoc.fr/mascotte/galerie.html` ; règles : `docs/mascotte.md` de ce
  dépôt). Une page du site qui en veut une la copie dans `src/assets/` (optimisée au build), jamais
  liée depuis app.hippodoc.fr ; les fichiers `mascotte-*.webp` déjà en place ne changent pas.
- **Composants de l'accueil** : `src/components/accueil/` (un par section, styles dans son
  `<style>` scopé ; données dans `src/data/`). Aucune classe Tailwind dans ce dossier, ni
  dans `Header.astro` et `Footer.astro`.
- **Accueil épurée** (novembre 2026, MIGRATION.md § 9.eu) : chaque chose est dite une fois.
  Ordre : premier écran, « Sous la surface », « Pour qui », fondateur et film,
  témoignages (ciel), syndicats et partenaires (sable), tarifs, questions, guides, scène
  finale. Ne pas remettre ce qui a été retiré sans le décider (textes archivés en § 9.eu).
  - Les étapes ne sont racontées que dans « Pour qui » : une seule forme pour les quatre
    profils (titre, phrase `acc`, précision `det` ; `verify-site.mjs` échoue si une étape
    n'a pas les trois). Sous 640 px, elles se feuillettent de côté comme les témoignages,
    et les quatre panneaux occupent la même case de grille (même hauteur de section pour
    tous les profils). Les trois cases de « Sous la surface » n'ont qu'une ligne chacune.
  - Feuilles à lignes (questions, guides, partenaires et soutiens) : une feuille blanche
    qui rogne (`overflow: hidden`), un filet entre deux lignes, la ligne teintée au
    survol, l'anneau de focus tracé à l'intérieur (`outline-offset` négatif, sinon la
    feuille le rogne). `.qa` (da.css) reste une fiche, partagée avec `/faq` et les plis
    des tarifs : les règles de la feuille des questions sont dans `Questions.astro`
    (recopiées dans `tarifs.astro` pour les questions de `/tarifs`, § 9.gs).
  - Les règles communes aux feuilles de l'accueil (remplissage 44 et 72 px sous 560 px,
    60 et 92 px de 560 à 899 px, 76 et 112 px à partir de 900 px, chapô en 17 px sur
    téléphone, marge sous l'en-tête 22, 30 et 36 px) sont répétées dans le `<style>` de
    chaque composant, jamais dans `da.css`. Sans le palier du milieu, `da.css` donne plus
    d'air à la tablette qu'à l'ordinateur (§ 9.ex).
  - Film (§ 9.is) : au repos, une scène, pas une affiche : l'application sur un Mac
    (tableau de bord) et un iPhone (cotisations), images du modèle des partenariats
    (`src/assets/accueil/appareil-*.png`, ombre cuite dans l'image : écrire la fonction
    d'ombre des filtres dans le `<style>` ajoute une classe Tailwind à la feuille
    commune). Toute la scène est le bouton de lecture. Elle s'affiche tant que le
    `<video>` n'a pas l'attribut `controls` ET que le sablier est masqué
    (`.film:not(:has(video[controls], #film-play-attente:not([hidden])))`) ; ensuite, le
    cadre vertical du film (9:16). Le script du film, non modifié, retire `controls` au
    chargement, affiche le sablier à l'appui et rend `controls` à la lecture : le cadre
    change dès l'appui (à la lecture seulement, le saut comptait dans le CLS sur un
    réseau lent, § 9.ex). Toucher à ce que le script fait de `controls` ou de `hidden`
    sur le sablier change donc la mise en page. Sans `:has()` ou sans script, le cadre
    vertical d'emblée ; sans script, l'invitation à lire est retirée
    (`@media (scripting: none)`) pour laisser les contrôles natifs.
    De 560 à 699 px, le portrait et les chiffres gardent la grille du téléphone. Le
    film est en miroir du portrait (§ 9.fh) : à partir de 900 px, son texte à gauche, la
    scène à droite ; en dessous, la scène sous le texte, sur toute la largeur (620 px au
    plus). Son invitation, « Voir la vidéo · 1 min », est sous le Mac, à gauche. Le nom
    du bouton commence par « Voir la vidéo ». Jamais le tableau de bord sur le
    téléphone (il est déjà sur le Mac).
  - Pause du décor : `body:has(.pause:checked)`, une seule pour les deux scènes et les
    bulles. Ne pas donner la classe `pause` à autre chose sur l'accueil. Une fois le
    décor arrêté par l'une des deux cases, l'autre est masquée
    (`body:has(.hero .pause:checked)`, `body:has(.end .pause:checked)`) : sans script, deux
    cases ne se suivent pas. Les classes `hero` et `end` des deux scènes ne se renomment
    donc pas sans ces règles.
  - Soutiens (`Partenaires.astro`) : chaque soutien est une colonne, ses logos au-dessus
    de sa légende. Ne pas ranger les logos sur une ligne et les légendes sur une autre :
    la légende de La French Care se lisait sous Bpifrance (§ 9.ex).
  - Un nombre et son signe, un mot et sa ponctuation tiennent ensemble sans changer un
    caractère du texte : `<span class="nb">` au rendu, ou `nouer()` de `src/lib/typo.ts`
    (définition du produit).
  - Questions : neuf (`src/data/faqAccueil.ts`), la dernière, « Qu'est-ce qu'Hippodoc ? »,
    porte `PRODUCT_DEFINITION` mot pour mot (§ 9.fh ; ce n'est plus le sous-titre du film).
    Les `id` `super-net` et `retrocessions` sont retirés et ne se réutilisent pas (séries
    PostHog arrêtées).
  - ⚠️ Astro ajoute son attribut de portée à chaque maillon d'un sélecteur : `.a .b + .b >
    x` pèse donc plus que `.a .b > x:hover`. Un raccourci (`background`) posé dans le
    premier efface la couleur de survol du second : y écrire les propriétés longues.
  - Sitemap : `/` a sa date, `ACCUEIL_LAST_UPDATED_ISO` (`src/lib/pages-lastmod.ts`), à
    mettre à jour à chaque retouche de texte de l'accueil.
- **Pages intérieures** (phases 5b à 5d) : `da-fond`, un bloc « ciel » puis des feuilles
  `.band`, aucune classe Tailwind ; styles dans le `<style>` de la page (une feuille à
  part, `tarifs.*.css`… : la feuille commune ne grossit pas), ou dans une feuille de
  `src/styles/` quand plusieurs pages ou un îlot la partagent (`blog-liste.css`,
  `blog-article.css`, `simulateur.css`, `guide.css`, `calculette.css`, `legal.css`). Les quatre pages légales
  passent par `src/layouts/PageLegale.astro` (emplacement `tete` : le `<h1>` et sa
  ligne ; le texte sans classe, habillé par élément par `legal.css`, typographie de
  lecture du gabarit d'article). ⚠️ Dans un `<style>` scopé, une remise à zéro du genre
  `.bloc > * { margin: 0 }` pèse plus qu'une classe seule (`.titre`) : écrire la marge
  avec deux classes (`.bloc .titre`). Titres : `--h1-page` pour le
  `<h1>`, `--h2-fin` pour le titre de la scène de fin (jetons de `da.css`). Corps de
  texte en rem dans ces pages (la feuille de la DA les pose en px : chaque page les
  repose en tête de son `<style>`). Dans la scène de fin, le texte passe devant le décor
  (`z-index`) et le halo du soleil commence après le dernier lien. ⚠️ Une page intérieure ne rend pas un composant de `accueil/` qui a un
  `<style>` (`Mascotte.astro`) : partagé, ce style sort de la feuille de l'accueil et
  change son HTML. Période d'observation SEO : texte, titres, liens et JSON-LD d'une page
  rhabillée se prouvent identiques au build de `main`, par script.
- **`/tarifs`** (§ 9.gs) est la version dépliée du bloc tarifs de l'accueil
  (`accueil/Tarifs.astro`) : mêmes offres, même ordre (annuel, mensuel, internes), mêmes
  libellés, un seul signal sur l'annuel (le surlignage jaune). Un prix, une offre ou un
  libellé de bouton changent aux deux endroits, et dans `title`, `description`, la FAQ de la
  page et `SOFTWARE_APPLICATION_SCHEMA`. Sous les offres, quatre garanties (carte bancaire,
  engagement, déduction, syndicats) ; les inclus sont rangés par famille, mot pour mot,
  dans `src/data/inclusOffres.ts`, la source aussi du pli « Détail des offres » de
  l'accueil (§ 9.hh : mêmes familles, même forme, puis le tableau « Facturation et
  engagement », Annuel puis Mensuel, dont verify-site exige « Engagement : 12 mois »). À
  390 × 844 les trois prix tiennent dans le premier écran : ne pas allonger le haut de la
  page sans le remesurer. Ne pas y remettre de pastille « Populaire » ni de coches dans
  les fiches. Mascotte à partir de 1 024 px seulement. Offre des internes (§ 9.gu) :
  le bouton « Envoyer mon justificatif » ouvre le chat, l'e-mail reste un lien dans la
  ligne au-dessus.
- ⚠️ **Pièges Tailwind dans les `<style>`** : Tailwind lit tout le fichier `.astro`,
  `<style>` et commentaires compris. Un mot qui est aussi un nom de classe
  (`backdrop-filter`, `text-wrap`, `ease-in-out`…) ajoute une règle à la feuille commune :
  son empreinte change, donc le HTML de toutes les pages. Écrire `text-wrap-style`,
  `cubic-bezier(…)`, et vérifier après build que la feuille commune
  (`dist/_astro/_astro_assets.*.css`, la seule feuille de `/mentions-legales` ou d'un
  article) n'a pas changé de nom quand seule l'accueil a changé.
  Autre piège, à la minification : `animation` et `animation-timeline` dans la même règle
  sont fusionnés en une déclaration invalide ; écrire la ligne de temps dans une seconde
  règle, sous un autre sélecteur.
- ⚠️ **Ordre des feuilles sur les pages d'outils** (§ 9.en) : sur `/simulateur`, la
  calculette et les pages du guide des déclarations, la feuille de la page
  (`simulateur.css`, `calculette.css`, `guide.css`) est liée AVANT la feuille commune
  (ailleurs, après : regarder l'ordre des `<link>` dans le HTML du build). Deux effets.
  À poids égal, `da.css` l'emporte : une règle sur `<html>` s'écrit
  `html:has(.da-fond):has(.gd-rech)`, pas `html:has(.gd-rech)`. Et une règle
  `.calc .x { display: … }` bat un utilitaire Tailwind gardé dans le .tsx (`lg:hidden`,
  `sticky`) : la borner par `@media` à la plage où l'utilitaire ne s'applique pas.
  Une barre collante se double d'un `scroll-padding-top` sur `<html>` (sa hauteur),
  sinon ancres et focus au clavier arrivent dessous. Ses propres contrôles sont alors
  dans cette bande, et la barre suit la fenêtre : à tout focus qui fait défiler (Tab,
  `focus()`, saisie, retour du focus à la fermeture d'un menu Radix), la page remontait
  (§ 9.ey). Tant que le focus est dans la barre, la bande se réduit donc à son `top`
  (`html:has(.da-fond):has(.calc-barre :focus)`), et la cible d'un défilement par script
  lancé depuis la barre reprend la différence en `scroll-margin-top`, sous la même
  condition (`.calc-colonne`) : une nouvelle barre collante reçoit les deux. Pour le
  mesurer, cliquer par coordonnées (`page.mouse.click`) : `locator.click()` de Playwright
  fait défiler lui-même le bouton hors de la bande.
- ⚠️ **Pièges du moteur de Safari** (§ 9.ep, § 9.eq). Le site se conçoit dans Chromium : ces
  écarts ne s'y voient pas, ils se vérifient dans WebKit (« Vérification avant push »).
  Un cadre `aspect-ratio` posé hors du flux (`position: absolute`) y prend la hauteur de
  son contenu : lui donner `min-height: 0` (les sept cadres de mascotte : `/faq` deux
  fois, `/tarifs`, accueil, `/simulateur`, `/guide-declarations`, `/outils` ; un nouveau
  cadre de ce genre le reçoit d'office).
  `font-variant-numeric: tabular-nums` élargit aussi l'espace dans Chromium (fonction
  `tnum` de la police), pas dans Safari : ne jamais compenser par `word-spacing` ; pour
  des chiffres alignés au milieu de mots, la face « Google Sans Flex Chiffres » de
  `src/styles/blog-article.css` (tableaux et chiffres des articles). Un interlettrage négatif (`.aff`,
  titres) sur un nombre à espace fine (U+202F, `Intl.NumberFormat`) : Chromium ne
  l'applique pas, Safari colle les milliers ; poser `letter-spacing: 0` sur le nombre
  (`.sim-supernet-montant`). Un fond translucide sans flou laisse lire le texte qui passe
  dessous : la pastille de l'en-tête a un fond plein sous 900 px, et son verre (flou, fond
  à 92 %) sous `@supports` à partir de 900 px.
- ⚠️ **Préfixes et vieux Safari** (§ 9.ep) : `astro.config.mjs` donne ses navigateurs cibles
  au minificateur CSS (`vite.build.cssTarget`). Sans elles, il retire les préfixes écrits
  dans les sources (`-webkit-backdrop-filter` : pas de flou avant Safari 18) et fusionne
  `text-decoration` et son épaisseur en une forme que Safari ne lit que depuis 26.2 (liens
  sans soulignement). Ne pas les retirer. Après un changement de cibles, comparer les
  feuilles du build déclaration par déclaration : une cible sans `:has()` (Firefox avant
  121) fait réécrire les listes de sélecteurs en `:is(…)`, ce qui change leur poids.
  Toucher aux cibles réécrit toutes les feuilles, pas seulement la commune : leurs noms
  changent sur toutes les pages (§ 9.eq).
- **Ce qui reste de Tailwind, et pourquoi** (§ 9.em). Tailwind n'habille plus aucune
  page. Il reste dans le build pour : son socle (preflight, sur lequel la DA est écrite) ;
  `src/components/ui/` (shadcn, partagé par les trois outils) et ses jetons `--background`,
  `--primary`… de `global.css` ; les `.tsx` des îlots, où la logique et l'habillage sont
  mêlés (la calculette garde tous ses utilitaires, que `calculette.css` recouvre ; le
  simulateur et le guide des déclarations en gardent une partie à côté de leurs classes
  `sim-*` et `gd-*`) ; le carrousel du blog (`BlogSlides.tsx`), `BlogReadMore.astro` ; la
  bannière cookies et la bulle de chat de `ThirdPartyScripts.astro` (rhabillées par
  `da.css`) ; trois classes de `src/pages/index.astro` (lien d'évitement, conteneurs).
  `tailwind.config.ts` ne garde que les couleurs `hippo`, les jetons shadcn, les rayons,
  l'accordéon et les images clés `shimmer` (squelette du simulateur) ;
  `corePlugins.container` est coupé. Le site n'a pas de mode sombre : les classes
  `dark:…` des `.tsx` (îlots, `ui/`) y restent, mais `content.transform` les cache à
  Tailwind, qui n'écrit plus leurs règles (§ 9.eo) ; ne pas poser de classe `dark` sur un
  élément sans retirer ce filtre. Ce qui reste d'inemployé dans la feuille commune, et
  pourquoi, est listé en § 9.eo (exports inutilisés de `ui/skeleton.tsx`, surtout). Avant de retirer une règle de `global.css` ou de la
  config : prouver qu'aucune source ni aucun fichier du build ne la nomme, puis comparer
  la feuille commune règle par règle (une image clé peut en recouvrir une autre de même
  nom : `shimmer`, `fadeIn`).
- **Police** : Google Sans Flex sur tout le site. Un seul woff2 (`src/assets/fonts/`,
  sous-ensemble latin, graisses 400 à 800), préchargé par BaseLayout sur toutes les pages
  et donné à `<html>` par `fontFamily.sans` (`tailwind.config.ts`) ; les trois `@font-face`
  (la police, et deux faces de repli à métriques ajustées : graisses 400 à 599 et 600 à
  800) sont dans `da.css`. La police n'a aucune flèche. Dans un bloc de la DA (accueil,
  en-tête, pied), un caractère hors sous-ensemble (→, ✓, émoji) se dessine en SVG, et reste
  dans le texte dans un élément de classe `sr` (masqué à l'œil) : `verify-site.mjs` échoue
  sinon sur l'accueil. Les pages intérieures font de même pour les flèches de leurs
  gabarits. Dans les textes des données (guide des déclarations, îlots), ces caractères
  restent tels quels (→ ↓ ≈ ≠ ≥ ᵉ, émojis…) et sortent dans la police suivante de la
  pile : Arial par la face de repli, sinon la police du système. Les émojis des articles du
  blog restent dans le Markdown et le HTML, masqués ou dessinés au rendu (« Blog », plus bas).
- **Mesure** : tout élément cliquable de l'accueil porte un nom de mesure (`data-ph`, `data-track`
  ou `data-calendly`) ; un nouveau contrôle en reçoit un. Plis ouverts (`landing_fold_opened`) et
  carrousels balayés (`landing_carousel_swiped`) ont leurs événements (MIGRATION.md § 9.hw).
  Chaque section porte `data-landing-section`. `SECTIONS_LANDING`
  (verify-site) et `SECTIONS` (`src/lib/landing-analytics.ts`) changent dans le même
  commit quand une section apparaît ou disparaît ; `SECTIONS_LANDING` suit l'ordre de la
  page (vérifié), `SECTIONS` garde son rang historique. verify-site garde aussi les
  `data-track`, les ancres `#sous-la-surface`, `#parcours` (cibles du menu, sur toutes
  les pages), `#pricing` (cible de la FAQ ; le menu mène à /tarifs depuis § 9.gj) et
  `#film-presentation`, l'égalité FAQ visible /
  `FAQPage`, un plancher de mots (2 680 depuis l'épure, à abaisser sciemment seulement) et
  la présence des termes porteurs dans le texte rendu (« médecin remplaçant », URSSAF,
  CARMF, 2035, 2042-C PRO, DSFU, RSPM, PAMC, Micro-BNC, rétrocession, contrat et licence
  de remplacement), et, dans le panneau `data-panel="remplacant"` de « Pour qui », celle
  de « 2035 », « 2042-C PRO », « DSFU », « contrat de remplacement » et « serveur officiel
  URSSAF » (§ 9.ex). L'égalité FAQ visible / `FAQPage` (contrôle « 4 septies », § 9.ez,
  durci en § 9.fc) se prouve pli par pli, sur toutes les pages. Le contrôle EXIGE que
  chaque question du schéma soit le titre d'un `<details>` (le texte entier d'un élément
  de son premier `<summary>`, que rien ne précède dans le pli), et que le texte du
  conteneur de ce pli (`.qa-in` ; `.gd-reponse` dans le guide) soit ÉGAL à la réponse du
  schéma, du premier au dernier signe : ponctuation, puces du guide et séparation des
  mots comprises, pour la question comme pour la réponse (nombre d'espaces et retours à
  la ligne mis à part).
  Échouent : une réponse vide, échangée avec une autre, tronquée, allongée à l'écran ;
  une réponse ou une question masquée (attribut `hidden`, style en ligne `display:none`
  ou `visibility:hidden`, contenu d'un `<dialog>` fermé, d'un `<canvas>`…) ; un mot
  glissé entre la question et sa réponse, devant la question dans son `<summary>`, ou
  dans le pli avant le `<summary>` (seul un repère est admis autour de la question :
  trois signes au plus, sans lettre, ni chiffre après elle — le « + » d'un `<summary>`,
  le numéro de `/faq`) ; une question du schéma qui n'est le titre d'aucun pli, un pli
  sans conteneur reconnu (pas de repli : la réponse ne serait comparée à rien) ; un
  autre `<details>`, que le schéma n'a pas, dans l'élément qui contient les plis du
  schéma ; un second bloc `FAQPage` dans la page, une question deux fois dans le schéma,
  un `FAQPage` ailleurs qu'à la racine d'un JSON-LD (`@graph`, tableau) ou illisible ; un
  compte de pages ou de questions sous `PLANCHER_FAQ` (102 pages, 624 questions au
  13 décembre 2026, plus 7 pages et 28 questions des cotations, publiées : 109 et 652 : une page
  qui perd son schéma, une rubrique retirée du schéma et restée à l'écran). Ce plancher
  se relève à chaque article ou question ajoutés (un avertissement le demande) et ne
  s'abaisse que si la disparition est voulue.
  Le contrôle ne voit pas : une réponse masquée par une feuille de style (classe) ou un
  autre style en ligne (`opacity`) ; ce qui s'affiche autour d'un pli sans être dedans
  (une phrase juste avant ou juste après le `<details>`, la même question reprise
  ailleurs hors d'un pli, une question hors de l'élément qui contient les plis du
  schéma) ; des mots dessinés dans un `<svg>` ou une image au milieu d'une réponse ; un
  repère qui dirait quelque chose (« ✗ », « ≠ ») ; la nature des espaces (insécable,
  retour à la ligne : hors du guide, rien ne dit où le schéma va à la ligne) ; dans le
  guide, une espace là où l'écran n'a qu'une balise en ligne (puce, renvoi), le texte des
  étiquettes et des « Voir aussi » d'un pli, et lequel des marqueurs ⚠️ ✅ 💡 le schéma
  porte, et où ; le balisage admis dans le schéma (une balise `<b>`, `<p>`… partout ;
  `**`, `*`, accents graves dans le guide).
  Il refuse, à texte égal, et c'est voulu : une FAQ sous un autre balisage (pli devenu
  `<div>`, conteneur renommé : déclarer d'abord le gabarit dans `CONTENEURS_DE_REPONSE`) ;
  une FAQ dans un élément `hidden` (panneau d'onglet inactif, `hidden="until-found"`),
  alors qu'un `<details>` fermé passe ; une entité nommée hors de sa table (Latin-1 et
  typographie).
  Une FAQ s'écrit donc dans ce gabarit (`<details class="qa">`, question dans `.qa-t`,
  réponse dans `.qa-in`). Un écart voulu se déclare dans `EXCEPTIONS_FAQ` (page, question,
  texte affiché à la suite de la réponse, raison) : il sort en avertissement à chaque
  passage, échoue dès qu'il ne correspond plus à rien, et c'est une décision de
  contenu, à lister pour le propriétaire (quatre aujourd'hui : les phrases à lien qui
  finissent quatre réponses de `/faq`). Ne pas assouplir la comparaison pour faire passer
  un écart. Le schéma a été aligné sur l'écran en § 9.fa, d'où deux règles. Sur `/faq`,
  `aPlain` s'écrit à la main et dit ce que `aHtml` affiche : une liste donne un élément
  par ligne, sans ponctuation ajoutée, émojis des éléments `sr` compris ; les deux se
  modifient ensemble. Dans le guide des déclarations, le schéma passe par
  `reponsePourSchema` (`src/lib/guide/reponse-schema.ts`), qui nomme les renvois
  (« QT-014 ») et met les énumérations en liste comme `FormattedText.tsx` ; le balisage de
  ce composant (`**`, `*`, accents graves, ⚠️ ✅ 💡) reste dans le schéma et le contrôle le
  retire avant de comparer, la puce de début de ligne (« - » ou « • ») vaut la puce
  affichée : une syntaxe ou une réécriture ajoutée au composant s'ajoute à
  `sansBalisageDuGuide` (verify-site) ou à `reponsePourSchema`.
- **Chiffres** : journées (somme des jours de `remplacements`, périodes comprises, depuis
  § 9.jp) et lieux (`count(*)`) du bloc fondateur relevés en base
  (MIGRATION.md § 9.u), datés dans l'en-tête de `Fondateur.astro` et dans MIGRATION.md
  § 9.ec (la date n'est plus affichée sur la page), jamais écrits à la main. Dernier relevé :
  15 décembre 2026 (§ 9.jp). « 1 200+ médecins inscrits » (accueil, `/qui-sommes-nous`,
  `/essai`) est une décision du propriétaire, au-dessus de la base (930 comptes ce jour-là) :
  ce n'est pas un `count(*)`. Le compte de la
  fenêtre produit est fictif (`src/data/demoAccueil.ts`, année 2026), sans mention
  « Compte de démonstration » depuis le § 9.fn (décision du propriétaire). La fenêtre a
  cinq onglets (le quatrième, « Tes déclarations » : cases 5HQ, DSCS, DSAV, DSDE
  pré-remplies ; le cinquième, « Et aussi », § 9.hd : les autres outils, relevés dans le
  menu de l'application, à tenir à jour avec lui dans `AUSSI` ; Google Agenda y reçoit un
  export .ics, jamais « synchronisé », ici comme dans les tarifs, § 9.hg). Libellés courts jusqu'à
  899 px : sur une ligne à partir de 520 px, sur deux rangées en dessous (trois, puis
  deux) ; libellés longs à partir de 900 px. Les cinq vues gardent la même hauteur
  (mesurée de 320 à 1 920 px) : un outil ajouté à « Et aussi » se remesure à 320 et
  360 px (6 px de marge ; sous 360 px, deux noms passent à leur forme `mini`).

## SEO — contrat par page

Chaque page passe par `src/layouts/BaseLayout.astro` : props `title` (<60 car., mot-clé
d'abord), `description` (~150 car.), `path` (canonique, sans slash ; `""` pour l'accueil),
`ogImage`, `jsonLd` (tableau — Organization est injecté partout automatiquement),
`noindex`. **Image de partage** (§ 9.ha) : ne pas passer `ogImage` (seuls les articles le font) ;
chaque page a son entrée dans `PARTAGE_PAGES` (`src/lib/partage-pages.ts` : pastille, titre repris
de la page, fond selon le propos, pose qui le dit, jamais retournée), image fabriquée à la
construction par le générateur des articles ; l'accueil a un fichier rendu avec le gabarit
« bannière » du skill de la DA (`public/partage/accueil-<empreinte>.jpg`). Une nouvelle page s'y
ajoute : `verify-site.mjs` (« 4 octodecies ») échoue sinon. Une page qui parle du produit lui-même (`/tarifs`, `/essai`, `/ig`, `/comparatif`)
porte `appareils: true` : le Mac et l'iPhone de l'application à la place de la mascotte (§ 9.iu) ; jamais
un outil gratuit ni un article. Retoucher `image-partage.mjs` change l'adresse de toutes les images. Planche à regarder avant de pousser :
`node scripts/apercu-partage.mjs`. Constantes partagées (URLs, tarifs, schémas Organization/SoftwareApplication,
PRODUCT_DEFINITION réutilisée mot pour mot) : `src/lib/site.ts`.
**Fil d'Ariane** (§ 9.in) : dans tout `BreadcrumbList`, « Accueil » est `SITE_URL`, la canonique de
l'accueil, sans barre finale (jamais `` `${SITE_URL}/` ``), et aucun maillon n'a de barre finale ;
`verify-site.mjs` le vérifie sur chaque page du sitemap.
`/essai` est noindex et exclu du sitemap (filtre dans `astro.config.mjs`).

## La licence de remplacement, fac par fac (§ 9.ia)

`/licence-remplacement` et une fiche par conseil départemental de l'Ordre
(`src/pages/licence-remplacement/`, feuille `src/styles/licence.css`). Données :
`src/data/licenceConseils.ts`, jamais écrites à la main : relevé sur le site du conseil
(`outils/licence-conseils/releves/`), fiche (`fiches/`), puis
`node outils/licence-conseils/assembler.mjs`, qui refuse toute coordonnée absente des relevés.
Ce qu'un conseil ne publie pas reste `null` et la fiche le dit ; jamais d'adresse nominative.
Surveillance : `node outils/licence-conseils/controle-pages.mjs` chaque mois et en octobre ; une page
changée se relève de nouveau. Une adresse de fiche est figée comme les autres.

## Les outils gratuits (`/outils`, § 9.il)

La page qui range les outils gratuits par besoin (conception :
`docs/superpowers/specs/2026-12-07-page-outils-menu-design.md`) : `src/pages/outils/index.astro`,
feuille `src/styles/outils.css` (classes `ou-*`), zéro JS. Territoire : l'exercice et l'argent
du médecin (cotations, contrats, cotisations, impôts, installation, revenus), jamais un
calculateur clinique. Les îlots des outils eux-mêmes : « Outils (îlots React…) », plus bas.

- **Registre** : `src/data/outils.ts`, une entrée par outil, en ligne ou en préparation (`id`,
  titre, phrase, groupe, état, adresse, `profils`, `requete`, `articlesVoisins`, preuve). La page,
  son `ItemList` et son JSON-LD se construisent d'ici : le simulateur en carte, en tête, puis
  une ligne par outil en ligne dans son groupe (ordre d'un parcours depuis § 9.jo : « Contrats et
  démarches », « Coter et facturer », « Cotisations et impôts », « Revenus et carrière », « Prendre
  soin de toi » ; un groupe sans outil en ligne ne s'affiche pas ; à partir de 1 024 px, chaque
  feuille garde sa hauteur). « Prendre soin de toi » range `/sante-mentale-medecins` (décision du
  propriétaire du 15 décembre 2026 : « même outil santé mentale je le vois pas »), seule exception au
  territoire de l'argent et de l'exercice ; son fil passe par « Outils gratuits » le 20 décembre 2026, comme
  celui des autres outils. L'état de `cotations` suit la garde de publication (`ETAT_COTATIONS` :
  en ligne, avec adresse et preuve calculée de `moteur.json`, seulement si `cotationsIndexees()` ;
  sinon, aperçu compris, « en préparation » ; « 4 novodecies » compte de même). L'`id` fait le `data-ph` de la ligne (`outils_outil_<id>`) : il ne
  change pas, et un `id` retiré ne se réutilise pas. Un outil en ligne sans icône
  (`ICONES` de la page) arrête la construction.
- **Preuves** (une par ligne) : calculées depuis les constantes et les données
  (`SIMULATEUR_LAST_UPDATED_ISO`, `CONSEILS_LICENCE`, `GUIDE_REMPLACANT`, `boussoleData.ts`,
  `CALCULETTE_EXAMPLES`), jamais écrites à la main ; une adresse et une preuve si et seulement
  si l'outil est en ligne (la construction s'arrête sinon). La calculette dit « N exemples
  prêts à charger » (`CALCULETTE_EXAMPLES.length`, 14 au 7 décembre 2026), pas « Tes montants
  restent dans ton navigateur » : l'autocapture de
  PostHog envoie le texte de l'élément cliqué, et un résultat de la calculette est dans un
  bouton. Une phrase qui promet que rien ne part se vérifie contre l'autocapture.
- **« En préparation »** : seulement les outils dont le chantier est ouvert (titre et phrase,
  sans lien, sans date, sans « CCAM » ni « NGAP »). Un outil y entre quand son chantier
  s'ouvre et en sort quand il est en ligne, ou trois mois après son entrée s'il ne l'est pas.
  Le registre n'a pas de champ de date : ce délai se vérifie à la main, à chaque chantier.
- **Un seul bouton jaune** dans le `<main>`, celui du simulateur ; l'essai de la scène de fin
  est un `btn-line` (`data-track="cta_signup_outils"`).
- **Premier écran** : à 390 × 844, bannière cookies affichée, le bouton « Lancer le
  simulateur » est visible sans défiler (bas à 690 px, bannière à 704 ; sa preuve est sous le
  bouton pour cela). Ne pas allonger le haut sans le remesurer. Il ne tient pas à 375 × 667
  (contenus du fil d'Ariane au bouton 437 px, pastille de l'en-tête 70, ombre 5 : il ne
  resterait que 15 px pour tous les écarts, bannière à 527) ni à 360 × 640 (les contenus,
  la pastille et l'ombre font déjà 542 px, bannière à 500) : décision de contenu laissée au
  propriétaire.
- **Filtre « Je suis »** : reporté vers dix outils en ligne ; les `profils` du registre sont
  gardés pour lui, non rendus.
- **Adresses et requêtes des outils suivants** (conception § 7, décidé avant la première
  page) : un outil sous `/outils/<outil>`, ses pages sous `/outils/<outil>/<page>` (cotations :
  `/outils/cotations` et une page par acte, `/outils/cotations/<acte>`, à confirmer dans sa
  conception ; « Combien gagne un médecin ? » : une adresse par profil, pas une page à
  onglets). Des mots français en clair, sans code, tarif, année, ni « ngap » ou « ccam » :
  codes et montants vont dans le titre, le `<h1>` et le texte. Une requête visée, une page qui
  la porte : `requete` et `articlesVoisins` du registre disent la requête de chaque outil et
  les articles qui la touchent déjà, à départager avant de construire. Avant de mettre « rosp »
  dans une adresse, vérifier ce qu'en fait la convention médicale de 2024. À la première page
  `/outils/…`, son fil d'Ariane est Accueil › Outils gratuits › outil (les cotations, depuis le
  13 décembre 2026), et les outils existants passent au même fil (› page pour une page plus
  profonde : fiche d'un conseil, pages du guide des déclarations, calculette) le **20 décembre
  2026**, à l'écran et dans le `BreadcrumbList` : `FIL_DES_OUTILS_LE` de
  `src/lib/fil-des-outils.ts`, lu par `depuis()` (`src/lib/date-du-rendu.ts`, date de la
  construction ; MIGRATION.md § 9.iy, tâche 6). `/guide`, sans fil à l'écran, reçoit ce jour-là
  un `BreadcrumbList` seul, comme `/simulateur`. Leur adresse ne change jamais (adresses
  figées). `verify-site.mjs` (« 4 unvicies ») vérifie le fil d'avant avant la date, le nouveau
  ensuite, sur les pages des outils en ligne de /outils.
- **Changements datés** (`src/lib/date-du-rendu.ts`) : le site ne change que quand il se
  construit ; un changement à date s'écrit derrière `depuis('AAAA-MM-JJ')` (vrai le jour de la
  construction ou après) et une construction lancée ce jour-là le met en ligne. La date est
  celle d'UTC : le build de mise en ligne d'un changement du 20 se lance après 01:00, heure de
  Paris, le 20 (02:00 pour être sûr). Ne jamais promouvoir ni revenir à un déploiement construit
  avant la date : il porte l'état d'avant. Une seule horloge, `DATE_DU_RENDU` (UTC), partagée
  avec la garde des cotations : hors production, la variable `DATE_DU_RENDU` déplace aussi la
  publication des cotations et les dates de leurs pages. Pour essayer une date :
  `DATE_DU_RENDU=AAAA-MM-JJ npm run build` (variable ignorée quand `VERCEL_ENV` vaut
  `production`, ce qui suppose `VERCEL_ENV` exposé au build, comme Vercel le fait par défaut) ;
  `verify-site.mjs` lit la date du BUILD dans `dist/outils/cotations/index.html` (propriété
  `dateDuRendu` de l'îlot ; l'horloge seulement si la page manque) et échoue si la variable,
  posée, dit une autre date. Laisser `dist/` construit sans elle. Preuve d'un changement daté :
  `node scripts/comparer-builds.mjs <avant> <apres>` (identiques), puis, au jour forcé contre un
  témoin construit le même jour sans le changement, `--sans=fil` (les blocs retirés avant de
  comparer ; l'en-tête et le pied s'y ajouteront pour le menu) et `--renommes` (une feuille dont
  seule l'empreinte du nom change). Le script retire un bloc en entier : son contenu se vérifie
  ailleurs (« 4 unvicies » pour le fil).
  Mises en ligne programmées (§ 9.iy, tâche 8 ; accord du propriétaire du 13 décembre 2026) :
  une session de ce projet se lance le jour dit, vérifie que le code du plan 3 est sur `main`
  (sinon elle s'arrête et prévient le propriétaire), ajoute sur une branche une ligne datée à
  `docs/cotations/journal.md` (le journal du chantier ; on n'y fait qu'ajouter), lance build et
  `verify-site.mjs`, ouvre la pull request, la fusionne après l'aperçu Vercel, vérifie la
  production et rend compte. Le 20 décembre 2026, 09:07 heure de Paris : « Cotations : mise en
  ligne du 20 décembre (fils d'Ariane) ». Le 6 janvier 2027, 09:17 : la tâche existante du
  « bilan à 30 jours » fait le bilan du simulateur ; si le repli de § 9.il se déclenche, elle
  fusionne une pull request d'une ligne qui repousse `MENU_COTATIONS_LE`, puis prévient le
  propriétaire. Le 7 janvier 2027, 09:13 : sa propre session met le menu en ligne, « Cotations :
  mise en ligne du 7 janvier (menu) », et vérifie la production. ⚠️ Une date de `depuis()` vaut
  pour TOUTE construction de production de ce jour-là ou après (un autre commit fusionné, un
  redéploiement) : une condition à remplir avant (ici, le bilan) ne tient que si la date est
  repoussée avant elle.
- **Contrôle « 4 novodecies »** (`verify-site.mjs`, messages « outils : … ») : il échoue si
  /outils manque au sitemap ; si un élément `data-etat="en-ligne"` (lignes et carte du
  simulateur) n'a pas exactement un lien, vers une page du sitemap ; si une ligne
  `data-etat="en-preparation"` a un lien, ou si leur nombre n'est pas celui du registre ; si
  un `data-etat` a une autre valeur que ces deux ; si
  l'`ItemList` du `CollectionPage` n'est pas, dans l'ordre de la page, la liste des adresses
  en ligne ; si le `<main>` n'a pas exactement un `btn-brand` ; si un `<a>` ou un `<button>`
  du `<main>` n'a ni `data-ph` ni `data-track` ; si `llms.txt` ne cite pas /outils ; si un
  article d'`articlesVoisins` n'existe pas ; si l'article
  `outils-numeriques-indispensables-cabinet` n'est pas construit, ou ne renvoie pas à /outils
  dans son corps ; si un
  lien de la liste « Outils gratuits » de l'en-tête, hors /outils, n'est l'adresse d'aucun
  outil en ligne de la page, ou si la liste ne mène pas à /outils.
- **Garde de construction** : le lien de fin de liste vers l'article des outils de
  consultation se lit « Les {titre de l'article} » (« Les 15 outils numériques du médecin
  généraliste ») ; la page refuse de se construire si ce titre ne commence plus par
  « <nombre> outils ».
- **Le menu** : la liste « Outils gratuits » de l'en-tête et la colonne du pied s'écrivent à
  la main (voir « Un seul en-tête, un seul pied ») ; le contrôle tient la liste de l'en-tête
  alignée sur la page. Un outil mis en ligne : son entrée du registre et son icône,
  `OUTILS_LAST_UPDATED_ISO`, puis, s'il entre dans la liste ou le pied, `Header.astro` ou
  `Footer.astro`, la mesure de `verify-site.mjs` et la mesure aux sept largeurs. La mesure :
  `MESURE_ENTETE_PIED_AVANT` est la liste de base ; une entrée datée va dans sa propre table
  d'insertion ou de retrait (`MESURE_COTATIONS`, `HORS_TIROIR`), sous sa date ;
  `MESURE_ENTETE_PIED`, qui en dérive, ne se modifie jamais à la main. Se relisent aussi,
  parce qu'ils nomment les outils à la main : l'explication de « Tous les outils » (« La
  calculette fiscale, et ceux qui arrivent » : ce que la liste ne montre pas) ; le `title`,
  la description et le chapô de /outils ; la deuxième réponse de sa FAQ (les outils qui
  disent leur date de vérification) ; la ligne de /outils dans `src/pages/llms.txt.ts`. Le
  `title` ne nomme aucun outil qui a sa propre requête (ni le simulateur, ni les cotations : la page
  range et relie, § 9.iv). Le `<h1>` reste sans « Tous » : six outils en ligne au 13 décembre 2026
  (cotations comprises), d'autres en préparation ; « Tous » se décide vers dix outils en ligne, avec
  le filtre « Je suis » (§ 9.iv). Repli du simulateur dans
  la barre : voir « Un seul en-tête, un seul pied ».
- `OUTILS_LAST_UPDATED_ISO` (`src/lib/pages-lastmod.ts` : `lastmod` du sitemap et
  `dateModified` du `CollectionPage`) : date du dernier changement de la liste ou du texte de
  la page, jamais celle d'un build ; le changement de l'en-tête ne touche le `lastmod` d'aucune
  page.

## Les aides de l'interne (§ 9.iz, § 9.jb)

`/outils/aides-internes` : un questionnaire à cocher, sans JS (les cartes s'affichent par `:has()`),
un total en fourchette mensuelle (îlot `TotalAides.tsx`, logique `src/lib/aides-internes/total.ts` :
une aide compte si et seulement si sa carte est affichée, mêmes `si` et `saufSi` ; § 9.jd), une fiche
par aide, et « Tes demandes,
prêtes à envoyer » (§ 9.jb), un îlot React (`src/components/aides-internes/DemandesAides.tsx`, logique
`src/lib/aides-internes/demandes.ts`, `npm run test:aides-internes`) : un modèle officiel se recopie mot
pour mot dans `outils/aides-internes/modeles/` et le test le compare ; rien de saisi ne part (champs,
lettre et lien `mailto:` en `ph-no-capture`) ; aucun `<details>` dans l'îlot (contrôle FAQ). Toutes les demandes sont rendues dans le HTML (seule la choisie s'affiche : `hidden`). L'année du `<title>` se tire de `AIDES_INTERNES_LAST_UPDATED_ISO` (§ 9.jf). Relue et signée par le propriétaire (`reviewedBy`, pastille ; § 9.jh) : une relecture du texte se refait avant de relever la date. Données
`src/data/aidesInternes.ts` (les règles CSS du questionnaire s'en tirent : `reglesDuQuestionnaire`),
page et feuille `aides-internes.*`, exclues du `content` de Tailwind. Chaque montant vient d'un texte
cité mot pour mot dans `outils/aides-internes/sources.md` ; le tableur du syndicat qui en est le point
de départ n'est jamais recopié. `AIDES_INTERNES_LAST_UPDATED_ISO` ne se relève qu'après avoir relu
les textes (gardes, émoluments, APL, prime d'activité : chaque revalorisation et chaque rentrée).

## Mon premier rempla (§ 9.jn)

`/outils/premier-remplacement` : les démarches du premier remplacement selon le profil (radios, sans script ;
`reglesDuProfil`), à cocher. Textes `src/data/premierRempla.ts`, chacun repris d'une formulation retenue de
`outils/guide-remplacant/verification/` : une règle qui change là change ici (et l'inverse). Un `id` d'étape ne
change pas (case gardée sur l'appareil). Logique `src/lib/premier-rempla/`, `npm run test:premier-rempla`.

## La santé mentale des médecins (§ 9.jk)

`/sante-mentale-medecins` : les lignes d'écoute des médecins, remplaçants et internes. Page de service, hors de
`/outils` : sans mesure (`ph-no-capture` sur le `<main>`), sans essai ni jaune. Chaque numéro vient de
`outils/sante-mentale/sources.md` (page officielle du dispositif ou sante.fr), données
`src/data/santeMentale.ts` ; `SANTE_MENTALE_LAST_UPDATED_ISO` ne se relève qu'après avoir relu TOUS les numéros
(chaque trimestre). Aucun numéro ni horaire écrit de mémoire.

## Les cotations (§ 9.ir, § 9.iv)

L'outil de cotations de médecine générale (conception : `docs/superpowers/specs/2026-12-07-cotations-design.md`).
Plan 1 (§ 9.ir, `docs/superpowers/plans/2026-12-07-cotations-base.md`) : la base sourcée et le moteur. Plan 2
(§ 9.iv, `docs/superpowers/plans/2026-12-13-cotations-assistant.md`) : l'assistant « Ma consultation », le
moyeu `/outils/cotations` et six pages d'actes. **Publiés le 13 décembre 2026** (MIGRATION.md § 9.iv : les
56 cas courants validés le 13 décembre 2026, feuille remplie à la demande du propriétaire, qui l'a relue et
accepté d'être nommé en « Relu par » ; `PUBLICATION_COTATIONS = '2026-12-13'`). Plan 3 : menu (le
7 janvier 2027, lendemain du bilan du simulateur), fils d'Ariane des outils existants (le 20 décembre 2026, derrière `depuis()` : § 9.iy, tâche 6), liens des articles.
Avant cette date, aucune page publiée n'importait ni n'affichait `src/data/cotations/` ; la garde reste en
place (un cas courant ajouté sans validation, ou la date retirée, referme tout). La garde (plan 2, tâche 2 ; relecture
finale, I4) : `etatDePublication()` (`src/lib/cotations/publication.ts`) rend `fermee`, `apercu` ou `publiee`.
Deux conditions distinctes pour publier : la VALIDATION (chaque cas `courant` de `outils/cotations/cas/` a
`valideParMedecin.le` en `AAAA-MM-JJ`, et il y a au moins `COURANTS_MINIMUM` cas courants, 131 depuis le 15 décembre 2026 (56 avant) : on en
ajoute, on n'en retire jamais ; le nombre ne se baisse pas, et se relève à la main) et la PUBLICATION
(`PUBLICATION_COTATIONS`, une date `AAAA-MM-JJ`, `'2026-12-13'` depuis la publication, atteinte le jour du build,
`DATE_DU_RENDU`). `cotationsPubliees()` : les pages se construisent (aperçu ou publiées) ;
`cotationsIndexees()` : elles sont publiées (sitemap, `/outils` en ligne, `llms.txt`, indexables). Seul le
build les appelle (`getStaticPaths` des pages, `astro.config.mjs`, `outils.ts`, `partage-pages.ts`,
`llms.txt.ts`), jamais l'îlot. **Marche à suivre pour publier** : 1. le propriétaire valide les 56 cas
courants (feuille, `valideParMedecin.le`) ; 2. il relit la liste « Ce qui reste au propriétaire » de
MIGRATION.md § 9.iv ; 3. il pose la date dans `PUBLICATION_COTATIONS` (le jour de la mise en ligne ; une
date à venir garde tout fermé jusqu'au premier build de ce jour-là) et la note en § 9.iv. Astro met l'îlot en
paquet même quand aucune page ne se construit : garde fermée, le greffon de Vite `gardeDeLaBase(publiees)`
(`astro.config.mjs`, `vite.plugins`) sert à l'import de `moteur.json` une base vide et de `releves.json` `{}`
(côté serveur : les fonctions de `/api/cotations/` répondent alors 404), et à l'îlot un `virtual:cotations/ilot`
vide ; garde ouverte ou non, il arrête la construction si un module du navigateur importe la base (§ 9.iy) ;
il en sort une feuille orpheline sans donnée, attendue (`lien.*.css` depuis la relecture finale : Vite la nomme d'après un module partagé des deux pages ; `Assistant.*.css` avant). `COTATIONS_APERCU=1`
dans l'environnement du build construit un aperçu (`COTATIONS_APERCU=1 npm run build`, puis
`COTATIONS_APERCU=1 node scripts/verify-site.mjs`) : pages en `noindex`, hors sitemap, « en préparation »
dans `/outils`, absentes de `llms.txt` ; ignoré quand `VERCEL_ENV` vaut `production`. Le contrôle
« cotations : publication » de `verify-site.mjs` (`refusDePublication`, essayé dans
`src/lib/cotations/test/publication.test.ts`) échoue si, garde fermée, une adresse qui commence par
`/outils/cotations` est au sitemap ou un fichier dans `dist/` ; en aperçu, si
l'une est au sitemap ou n'est pas `noindex` ; publiées, si une page construite sous `/outils/cotations`
n'est pas au sitemap ou est `noindex` ; construites, si une page n'a pas `<meta name="referrer"
content="origin">` ; dans tous les cas, s'il y a moins de `COURANTS_MINIMUM` (131) cas courants ; et, garde fermée, si un fichier
texte de `dist/` (page, morceau JS, JSON…) porte un marqueur de la base (`marqueursDeLaBase` : `verifieLe` et
sa date, trois identifiants de règle et trois de relevé) : « la base est dans <fichier> alors que la
publication est fermée ». Les réponses d'un lien ne restent jamais dans l'adresse (relecture finale, I1) :
le script de tête `SCRIPT_DU_LIEN` (`src/lib/cotations/lien.ts`, créneau « head », après le script de
Supabase, avant PostHog) les garde dans `window.__cotationsLien` et remet l'adresse nue ; l'îlot lit la
variable et ne fait plus de `replaceState` ; le lien à partager se construit au clic sur « Copier le lien du
cas ».

```bash
npm run test:cotations                      # moteur, assembleur, cas rejoués, contrôles (échantillon) : à chaque changement ; Node ≥ 22.18 (lit le TypeScript par effacement des types)
npm run test:cotations:lourd                # les contrôles en grand (22 min) : quand les fiches changent
node outils/cotations/assembler.mjs         # écrit src/data/cotations/base.ts, moteur.json et releves.json (--sec : contrôle seulement)
node outils/cotations/cas-chemin.mjs        # réécrit cas-chemin/ après un changement de fiche : LIRE LE DIFF
node outils/cotations/controle-sources.mjs  # le contrôle mensuel local (--le AAAA-MM-JJ)
node outils/cotations/couverture-codes.mjs  # la liste des codes de la page des tarifs (pdftotext), quand une nouvelle page est au registre
```

- **La couverture** (plan 3, tâche 2, MIGRATION.md § 9.iy) : `outils/cotations/couverture.md` donne un verdict
  (« dans la base », « à ajouter », « hors champ ») à chaque code de la page des tarifs d'ameli, avec la phrase du
  texte et sa source ; `test/couverture.test.mjs` échoue sur un code sans verdict ou un « dans la base » absent de la
  base, `controle-sources.mjs` aussi (contrôle mensuel, § 3 ter). Un code ajouté à la base change sa ligne ici. Le
  rendez-vous prévention (RDV) a ses conditions dans deux arrêtés du Journal officiel (28 mai 2024, 28 juillet 2026),
  pas dans la NGAP ; ses 16 cas attendent la validation du propriétaire (`docs/cotations/validation-cas-complement.html`) :
  il pense que G et RDV se facturent l'un après l'autre, sur deux factures (« On peut pas faire G+RDV je crois »),
  ce que les cas (G + RDV sur un total, lecture des arrêtés) contredisent, et un document d'ameli est attendu ; ils ne sont pas `courant`. Les 75 autres cas de la feuille (EPG, avis ponctuel
  de consultant APC et APV, CSO, CSE, ASE, CTE, actes de la CCAM des plaquettes de MG France, ECG à domicile) sont
  validés et courants depuis le 15 décembre 2026, sur un accord global du propriétaire en conversation, pas une
  relecture cas par cas (MIGRATION.md § 9.jn).

- **La chaîne** (`outils/cotations/README.md`) : registre des documents (`sources/index.json`, rang,
  version, empreinte, état `present`, `texte-en-ligne` ou `a-fournir`) → relevés mot pour mot
  (`releves/`, `consigne-releve.md`) → fiches (`fiches/`, `consigne-fiches.md`) → assembleur →
  `src/data/cotations/base.ts` (généré, jamais retouché ; exclu du `content` de Tailwind, qui y lirait
  `h-0`) → moteur (`src/lib/cotations/`). L'assembleur écrit à côté la même base coupée en deux pour
  les fonctions de Vercel et le build (le navigateur n'en reçoit rien, § 9.iy), minifiée : `moteur.json` (questions, codes, règles, `verifieLe` ; type `Omit<Base, 'releves'>`)
  et `releves.json` (les relevés, par identifiant, que la fonction `/api/cotations/releve` sert un par un) ; `{ ...moteur, releves }`
  redonne `BASE` (test de l'assembleur, sur les fixtures et sur les fichiers du dépôt). `base.ts` reste
  pour les tests et les pages. Situations, codes, points contestés : `outils/cotations/carte.md`.
- **Règles de la base** : aucune valeur sans relevé d'un document du registre (un montant écrit dans
  l'extrait, jamais calculé d'un coefficient ; un libellé aussi) ; rang 1 Journal officiel, 2 NGAP et
  CCAM d'ameli, 3 tableaux et mémos, 4 recoupement jamais seul ; une valeur porte `depuis` (au plus tôt
  le 1er janvier 2026) et `jusquAu`, et une valeur annoncée reste `prevue` (le moteur ne l'applique pas)
  tant que sa date n'est pas confirmée ; deux lectures d'un texte : une règle `verification` qui les
  donne, et la ligne ne porte que ce que toutes facturent, le reste en « Non ajoutée : voir « À
  vérifier » » (M12), sinon « non couvert » ; les réglages par défaut n'ajoutent jamais d'argent (secteur
  `s2`, relation et rang à domicile « à préciser ») ; jamais le mieux payé (deux cotations valides :
  `alternatives` ou une question au médecin) ; mots interdits refusés (optimiser, maximiser,
  rentabiliser, « manque à gagner », « pense à ajouter », « gagner plus »… : `MOTS_INTERDITS` de
  l'assembleur).
- **Règles du moteur** : TypeScript pur, sans dépendance, sans réseau, **sans horloge** (il cote à
  `dateActe`) ; l'assembleur l'importe pour lire conditions et dates comme lui.
- **Les cas** : cas d'école (`outils/cotations/cas/`, `consigne-cas.md`) écrits d'après la carte et les
  textes, **jamais recopiés du moteur** (un écart se règle sur le texte) ; `courant` pour ceux que le
  propriétaire valide (56, feuille `docs/cotations/validation-cas-courants.html`, validés le 13 décembre
  2026, § 9.iv ; 75 de plus, feuille `docs/cotations/validation-cas-complement.html`, le 15 décembre 2026, § 9.jn :
  131) ; au moins 40 % de négatifs. Cas de chemin (`cas-chemin/`) : la sortie du moteur pour les
  règles que les cas d'école n'exercent pas ; les régénérer, c'est relire leur diff. L'assembleur refuse
  une règle qu'aucun cas n'exerce en positif et en négatif.
- **`LECTURES_RELUES`** (`src/lib/cotations/test/controles.ts`) : les codes qu'un « ? » à deux lectures
  nomme et que la ligne porte quand même, chacun avec sa raison ; toute nouvelle entrée se relit, et une
  entrée qui ne correspond plus à la base fait échouer les tests.
- **Le contrôle mensuel** (le 3, `outils/cotations/controle-mensuel.md`, tâche programmée) : Journal
  officiel lu dans les archives de la DILA depuis le dernier contrôle (l'outil Légifrance de la session ne
  rend pas les décisions de l'UNCAM), `controle-sources.mjs`, une entrée au journal
  `outils/cotations/sources/controles.json` (`le`, `journalOfficielJusquAu`, `resultat`, `baseAJour`), pull request
  « Cotations : contrôle du <date> ». `verifieLe` de la base = la plus récente des dates des relevés et
  des contrôles à `baseAJour: true` (sans nouvelle, base réassemblée) ; une entrée à `false` (du nouveau,
  un écart) ne bouge pas la date et ne demande pas de réassembler, et tant qu'elle est en attente les
  entrées suivantes restent à `false` ; `controle-sources.mjs` échoue au-delà de 35 jours. Du nouveau : rien n'est changé
  seul, le propriétaire fournit les documents d'ameli (ameli refuse les téléchargements automatiques).
- **Le lien reçu** (§ 9.iv) : le script de tête des pages des cotations (`SCRIPT_DU_LIEN`) garde la requête
  dans `window.__cotationsLien` (l'îlot y lit les réponses) et ne laisse dans l'adresse que
  `PARAMETRES_DE_CAMPAGNE` (`src/lib/caviardage-url.ts` : `utm_*`, `fbclid`, `gclid`, ce que lit
  l'attribution du site) ; `caviarderUrl` et `scrub()` (`ThirdPartyScripts.astro`, liste recopiée) font de
  même. Un paramètre que l'attribution se met à lire entre dans cette liste et dans `scrub()` (un essai le
  vérifie) ; jamais un paramètre de réponse.
- **Poids** (gzip -9 du build et des fichiers, au 14 décembre 2026, après les codes de la tâche 2 et la recherche
  rapide) : `base.ts` 4,1 Mo (166 Ko) ; `moteur.json` 1,6 Mo (80 Ko, plafond 100 Ko : il ne part plus au navigateur,
  il garde court le démarrage de la fonction), `releves.json` 412 Ko (45 Ko). Depuis le calcul sur le serveur
  (§ 9.iy) : îlot (morceau `Assistant.*.js`, sans moteur ni base) 28 Ko, contre 111 Ko le matin même (moteur et base
  compris ; 95 Ko avant les actes de MG France) ; îlot et ses modules : 177 Ko, contre 260 Ko ; ce que l'îlot reçoit
  de la base (`virtual:cotations/ilot`) : 9 Ko, plafond de 20 Ko (ilot.test.ts). Fonction de Vercel : 4,3 Mo.
- **Couche sans écran** (TypeScript pur, `node --test`) : `etat.ts` (réponses ↔ adresse : seulement les
  réponses valides qui diffèrent du défaut ; une clé inconnue, une option renommée, une date fausse
  s'ignorent ; la date du jour ne s'écrit pas ; `jour` s'écrit quand le lien a sa date et un autre jour que
  celui de la date ; « Patient suivant » garde les huit clés de `CONTEXTE` ; `SECTEUR_RETENU`, la clé de
  `localStorage`) ; `dates.ts` (fériés par Pâques, `jourDeLaDate`, `signalDuJour`, `signauxDeDate` :
  « après la dernière vérification » au-delà de `verifieLe` + `MARGE_DE_VERIFICATION` (35 j), « valeur
  annoncée » pour un acte daté de sa date ou après) ; `presentation.ts` (`presenter` : états `cotation`,
  `alternatives`, `a-completer`, `coche-un-seul`, `rien-de-plus`, `hors-champ`, jamais une zone vide ;
  rappels par `PREFIXES_RAPPEL` (huit familles qui ne changent pas la ligne ; un point contesté ou une
  condition de code reste une question, garde de test sur `LECTURES_RELUES`), `PREFIXES_COCHE_UN_SEUL` ;
  « Ne pas ajouter » coupé à `NE_PAS_AJOUTER_MAX` (3), actes d'abord, entier en `rien-de-plus` ; texte
  copié, le M aussi sur la ligne de son acte ; annonce) ; `nombres.ts` (`nombreCotation` : les montants
  sans `Intl`, égaux à `nombreFr` ; le premier `toLocaleString` coûtait 43 ms à l'hydratation).
- **L'îlot** (`src/components/cotations/`, `client:visible`, feuille `src/styles/cotations.css`, classes
  `co-*`, sans utilitaire : `src/components/cotations/**`, `src/pages/outils/cotations/**` et
  `src/pages/outils/?cotations?.astro` sont exclus du `content` de Tailwind, comme `src/data/cotations/**`
  et `src/lib/cotations/test/**`). Rendu du build : réponses par défaut à `dateDuRendu` (G) ; au montage la
  date du jour, le secteur retenu, l'adresse (moyeu seulement ; une page d'acte passe `preRempli` et
  `pageActe`). Jamais de majoration tirée de l'horloge : `jour` n'est tiré de la date que si le médecin
  (ou le lien) l'a donnée ; jour et nuit d'aujourd'hui : un liseré de l'option (ombre) et une clé au bout
  de la ligne de la question (`.co-cle`, hors du flux ; CLS 0). **En consultation** (§ 9.iy, « l'assistant
  en consultation », 14 décembre 2026 ; `src/lib/cotations/consultation.ts`, `Contexte.tsx`) : la date, le
  territoire, le jour et l'heure (`QUESTIONS_REPLIEES`) tiennent dans une ligne (« Aujourd'hui · en semaine ·
  8 h-19 h · métropole »), que « Modifier » ouvre (bouton, `aria-expanded`, le focus dans le panneau ; ouverte
  seule si l'une d'elles manque) ; une réponse qui n'est pas le défaut s'y marque ; la suggestion de l'horloge y
  est une pastille au trait, à toucher (rien n'est répondu sans elle) ; la seconde rangée a une hauteur fixe
  (la pastille s'ajoute à la fin, le texte cède la place : CLS 0). Le secteur se règle sous elle, une fois
  (`SECTEUR_RETENU`, défaut S2), et n'est plus dans les actes ; le résultat dit toujours le secteur de ses
  montants (`secteurEnClair`). La tranche du rendez-vous prévention répond à l'âge (`avecLesReponsesDonnees`) ;
  rien d'autre ne se répond seul. « Patient suivant » amène à la première question qu'il a effacée dans « La
  consultation » (l'adresse du SAS, `premiereEffaceeDuContexte`), sinon au haut de « Le patient » (focus, avant
  l'affichage). Une option au libellé court porte son libellé entier dans la base (`precision` de l'option),
  affiché sous les choix quand elle est cochée, et toujours dans l'option pour les lecteurs d'écran (`co-sr`) ;
  les motifs d'hospitalisation (`hospitMotif`, qui ajoutent MSH ou MIC) le montrent sous chaque option, cochée ou non
  (`CONDITIONS_VISIBLES`) ; une question au libellé court, dans son `aide`. Un libellé court ne perd jamais une
  condition qui change le choix d'une option qui ajoute de l'argent (le remplaçant, la garde, les exceptions au
  parcours, l'associé : relecture du 14 décembre 2026). Les quatre questions repliées sont dans le HTML du build, dans
  un `div` `hidden`. Calcul sur le serveur (« Le calcul sur le serveur », plus bas ; avant le 14 décembre 2026, derrière `useDeferredValue`). Zone du résultat `ph-sensitive`, choix `ph-no-capture`,
  aucun montant dans un attribut, aucun âge ni relation ni montant dans un événement ; chaque contrôle a un
  `data-ph="cotations_*"`. Pas de jaune. À partir de 960 px, résultat collé à `top: 100px`,
  `max-height: calc(100vh - 204px)` (32 px au-dessus de la bulle), et sous la dernière fiche
  `calc(50vh - 120px)` d'air, sans quoi la colonne butait sur le bas de la grille et passait sous l'en-tête ; au
  téléphone, barre fixe à 88 px du bord droit (16 px de la bulle), tant que le total (`[data-co-repere]`) n'est
  pas entier à l'écran, au-dessus de la bannière cookies (`--co-banniere`, sa hauteur lue par l'îlot), cachée
  sous le tiroir et quand un champ a le focus. Bloc `ssr` comme les autres outils. **Fiche du résultat** (retour du
  propriétaire du 14 décembre 2026, MIGRATION.md § 9.iy, « la fiche du résultat ») : à partir de 960 px, la rangée
  des actions (« Copier », « Patient suivant ») est collée au bas de la fiche qui défile (`sticky`, `bottom: -16px`,
  fond de papier, `scroll-padding-bottom` de la fiche) : toujours visible sans défiler la fiche ; « À vérifier » et
  « Rappels » sont des plis fermés (`ListePliee`, `cotations_a_verifier`, `cotations_rappels`), leur compte dans le
  titre (« À vérifier » sur la pastille de « à préciser ») ; lignes, total, « Ne pas ajouter » et les raisons des
  états qui ne sont pas une cotation ne se plient jamais. Le RDV avec une consultation : les arrêtés permettent G +
  RDV ; aucune source relevée ne dit « facture à part » (en attente d'un document d'ameli, § 9.iy).
- **Espacements** (loupe, § 9.iv ; mesurés de 320 à 1 440 px, Chromium et WebKit) : 4 px entre deux textes
  d'un bloc ; 8 px entre voisins d'une ligne, contrôles d'un même groupe, un texte et son contrôle, un texte et
  un filet, et de remplissage horizontal de toute boîte peinte ; 12 px entre contrôles de groupes différents ou
  un contrôle et un bloc ; 16 px entre blocs ; 28 px (± 2) d'encre à encre entre les parties de la fiche du
  résultat. La ligne du contexte, son panneau ouvert et « Mes cas fréquents » se mesurent aussi (§ 9.iy, l'assistant
  en consultation). Les boutons en grille, jamais en rangée qui boite. Une marge sur un `p` ou un `ul` de l'îlot ne
  vaut que parce que la remise à zéro est `.co :where(…)` : ne pas la rendre plus lourde.
- **Le moyeu** : `src/pages/outils/[cotations].astro` (ce nom pour que sa feuille sorte en
  `_cotations_.*.css`), textes `src/data/cotations/moyeu.ts` (`TABLEAU` : 110 conditions, chacune avec ses
  relevés ; `refusDuMoyeu` arrête la construction si un code n'a pas sa ligne ou un relevé manque ;
  `PAGES_D_ACTES`, `RELU_PAR` = Dr. Ryan Goburdhun, le 13 décembre 2026, avec son accord écrit : son nom,
  clé de `AUTEURS` de `src/lib/site.ts`, mène à sa fiche de /qui-sommes-nous, `relecteur()` sinon arrête
  la construction), fonctions
  `src/lib/cotations/moyeu.ts`. Relevés servis un par un par la fonction `/api/cotations/releve?id=…` (§ 9.iy ;
  `/outils/cotations/releves.json`, qui les donnait tous, est retiré). Sous le `<h1>`, un chapô court
  (`TEXTES.chapo`), et sous les pastilles des groupes du tableau « Les fiches par acte », un lien par page d'acte au titre
  de son `<h1>` (`data-ph="cotations_fiches_page"`) : audit SEO, § 9.jl ; à 390 × 844, la recherche de l'assistant
  commence à 434 px (225 avant le chapô) : ne pas l'allonger sans le remesurer. Tableau : `content-visibility: auto` par groupe,
  rendu entier dès qu'une ancre est visée (`.co-page:has(:target) .co-groupe`) et à l'impression ; ne pas
  retirer l'un sans l'autre (`#code-deqp003` arrivait 3 000 px trop haut). Feuille ciel (retouche du 14 décembre
  2026), une seule colonne (44rem, la largeur du chapô) : « Comment on vérifie », dont la ligne « Base vérifiée le
  <`verifieLe` en clair> sur le Journal officiel, la NGAP et la CCAM. Le Journal officiel est relu chaque mois ;
  dernier contrôle : … » (`TEXTES.dates` ; jamais l'horloge) a dessous l'historique dans un `<details>` fermé, « Voir l'historique » (`data-ph="cotations_historique"`,
  hors de l'élément des plis de la FAQ) : `CHANGEMENTS` seuls, les changements qui touchent la facturation (un tarif,
  une règle, un code), écrits pour un médecin ; un contrôle mensuel sans nouvelle n'y entre pas, il n'avance que
  `verifieLe`. Le reste de « Comment on vérifie » et « Relu par » inchangés. `COTATIONS_LAST_UPDATED_ISO`
  (`pages-lastmod.ts`, hors de `STATIC_LASTMOD`) : quand une valeur affichée ou un texte change.
- **Les pages d'actes** : `src/pages/outils/cotations/[acte].astro`, textes `src/data/cotations/pages.ts`
  (`PAGES_ACTES`, aucun montant écrit), fonctions `src/lib/cotations/pages.ts` (`refusDesPages` arrête la
  construction : relevé absent, réponse d'exemple invalide, exemple qui n'est pas une cotation complète en
  S1 et S2…). Sous la date de vérification, « Relu par » (le nom de `RELU_PAR` lié à sa fiche,
  `data-ph="cotations_page_relu_par"`, § 9.jl) : le `reviewedBy` du JSON-LD se lit à l'écran, et `verify-site.mjs`
  l'exige une fois publiées. Titres : le code le plus cherché en tête. **Quinze pages** depuis la troisième vague
  (§ 9.jm, 15 décembre 2026 : sortie d'hospitalisation MSH et MIC, inscription médecin traitant IMT, examens
  obligatoires de l'enfant COE COD COB, personne âgée MOP, santé sexuelle des jeunes CCP, soins non programmés SNP
  MRT SHE MVR, téléconsultation TCG TE2 RQD ; § 9.jn, le même jour : avis ponctuel de consultant APC APV,
  consultations complexes de l'enfant CSO CTE CSE ASE) ; une page ne se fait que pour des codes dont les cas ne sont
  pas en attente de validation (`docs/cotations/validation-cas-complement.html` : pas le RDV tant que ses cas
  attendent ; l'EPG, validé, n'a pas de page faute de demande, « cotation epg » 10 par mois). Une page d'acte ajoutée : son entrée de
  `PAGES_ACTES` (et `SlugActe`), ses codes dans `PAGES_D_ACTES` (moyeu), sa pose dans `POSE_ACTE`
  (`partage-pages.ts`), la liste de `pages.test.ts` ; sitemap, `llms.txt`, « Les fiches par acte » du moyeu,
  `PLANCHER_FAQ` et l'image de partage en dérivent. Codes qui changent de secteur (MOP, MSH, MIC : pas en secteur 2
  sans OPTAM, hors C2S pour les deux dernières) : `s2Autre` sur la phrase ou l'association, et la page écrit la
  ligne du secteur 2 à part (« secteur 2 sans OPTAM : G ») ; sans le drapeau, la construction s'arrête ; avec lui
  et des codes identiques, aussi. Chaque montant affiché porte `data-cotations-exemple` (l'adresse `versAdresse` de ses
  réponses, date et secteur compris) ; exemples datés du jour de la construction. `lastmod` :
  `lastmodDeLaPage`.
- **Les situations** (§ 9.iy, tâche 3) : `src/data/cotations/situations.ts` (ordre, libellés, réponses
  pré-remplies, question où amener), fonctions `src/lib/cotations/situations.ts`, essai `situations.test.ts` (codes
  dans la base, `MOTS_INTERDITS`, jamais un contexte de majoration ni un hors champ) ; un `id` neutre (valeur de l'acte
  ou code, `age-80` ; aucun mot clinique), qui ne change pas et ne se réutilise pas : `data-ph="cotations_situation_<id>"`
  et l'événement `cotations_situation` ({ situation: id }), plus `cotations_acte` pour l'acte coché ; une situation qui
  dit l'âge porte `sansMesure` : `ph-no-capture` sur son bouton, et aucun événement. Elles ne s'affichent plus en
  rangée : ce sont des lignes de l'aide-mémoire (plus bas), et des résultats de la recherche rapide. Après un appui de
  la recherche (situation, acte cherché, cas fréquent), `questionDeLaSituation` amène à la PREMIÈRE question à répondre
  dans l'ordre de la page : celle de la situation (`question`), sinon, à partir de l'âge, une question sans réponse que
  les règles de base et d'ajout de ses codes demandent, ou une sous-question de ses actes encore « à préciser »
  (`DONNEE_PAR` saute l'âge quand la tranche du rendez-vous est à répondre) ; une question du panneau du contexte
  l'ouvre ; jamais une réponse.
- **L'aide-mémoire** (§ 9.iy, « l'aide-mémoire », 14 décembre 2026 ; retour du propriétaire : « toutes les situations à
  penser, avec les plus courantes au début ») : à la place de la rangée des situations, un bouton en tête de l'assistant
  (« Aide-mémoire · N cotations à penser ») ouvre un `popover` natif `role="dialog"` (`AideMemoire.tsx`) : à gauche à
  partir de 960 px (le résultat reste visible à droite), feuille plein écran au téléphone (la page dessous en
  `visibility: hidden` et sans défilement) ; Échap et « Fermer » ferment, le focus revient au bouton ; sans script, il
  s'ouvre et se ferme quand même ; sans `popover` natif, une classe (`co-memo-repli`). Données :
  `src/data/cotations/aide-memoire.ts` (`AIDE_MEMOIRE` : sept groupes par moment de la consultation, le plus courant
  d'abord ; l'ordre se revoit sur la requête PostHog de MIGRATION § 9.iy). Une ligne = un `id` neutre, des codes, une
  action (`situation`, `acte` : « Ajouter » ; `question` : « Répondre », qui mène à la question ou à son `repli`, sans
  jamais y répondre). **Aucune condition n'est écrite là** : celle de chaque code est sa ligne de `TABLEAU`
  (src/data/cotations/moyeu.ts), avec ses relevés ; au-delà de `MAX_CODES_DETAILLES` (4) codes, la condition commune si
  elle est la même pour tous, sinon « Conditions : voir les sources » (jamais un résumé écrit à la main).
  `refusDeLAideMemoire` (src/lib/cotations/aide-memoire-construction.ts, appelé par les deux pages) arrête la
  construction : code hors de la base ou du tableau, relevé absent, acte, situation ou question inconnus, identifiant
  en double ou non neutre, et **tout acte de la base et toute situation sans ligne** (un acte ajouté à la base reçoit
  sa ligne). `aideMemoireDeLaBase` : montants du jour de la construction, par secteur (affichés dans le secteur du
  médecin, dit en tête) ; sur une page d'acte, les lignes qui donnent une cotation ou une réponse à compléter.
  Transport : `virtual:cotations/aide-memoire` (côté serveur seulement, `null` dans le navigateur), écrit par le rendu
  du build dans un `<script type="application/json">` de l'îlot (relevés et montants : jamais dans un morceau JS ni dans
  un attribut ; « rien de la base au navigateur » passe). « Ajouter » (`avecLaLigne`) : la ligne passe à « Ajouté »
  (« Annuler » : `sansLaLigne`), le calcul suit, et tant qu'elle est la dernière ajoutée, chaque demande au serveur
  porte sa situation : la ligne dit « Il reste à répondre : … » (`questionVisee`), « Répondre » y mène. Le pied du
  panneau dit la cotation du moment (« Voir ma cotation »). Mesure (`evenementsDeLaLigne`) : une ligne de situation
  garde `data-ph="cotations_situation_<id>"` et `cotations_situation` ; les autres `cotations_memo_<id>` et
  `cotations_memo` ({ ligne }) ; `cotations_acte` pour chaque acte coché ; `cotations_memo_ouvert` ; une ligne
  `sansMesure` (`age-80`, `meg`) : `ph-no-capture`, aucun événement. Essai `aide-memoire.test.ts`.
- **« À vérifier » qui change le code** (§ 9.iy, même jour) : quand un point de « À vérifier » vient d'une règle de
  vérification qui lit une question affichée, « à préciser » par défaut et sans réponse (la tranche du RDV : G ou RDV),
  le calcul porte `aVerifierOuvert` (`aVerifierQuiDecide`, calcul.ts) et le pli « À vérifier » s'ouvre de lui-même
  (Resultat.tsx). Ne pas le replier sans cette règle.
- **La recherche rapide** (§ 9.iy, tâche 4 ; moyeu seulement) : `RechercheRapide.tsx`, une seule recherche avec « Un
  autre acte » (`src/lib/cotations/recherche.ts` : normalisation, règle, `chercherActes`, `rechercheRapide` ;
  situations, actes, lignes) ; aucune donnée de plus dans l'îlot ; `cotations_recherche_rapide` n'emporte que
  `{ resultats: n }`, le bloc est `ph-no-capture` ; caché sans script. Ordre : situations, actes, questions du contexte
  (`MOTS_DES_QUESTIONS` de `synonymes.ts` : « garde », « nuit », « TC », « C2S », et les codes VG, MN, SNP…, qui mènent
  à la question, focus, sans y répondre ; à sa question de `repli` tant qu'elle ne se pose pas ; une question qui ne se
  pose pas et sans repli : la recherche le dit), puis, en dernier, les lignes du tableau (seul un choix du médecin
  fait descendre la page au tableau).
- **Mes cas fréquents** (§ 9.iy, l'assistant en consultation ; décision du propriétaire du 14 décembre 2026) :
  `CasFrequents.tsx`, `CAS_FREQUENTS` de `consultation.ts`. Les cinq derniers cas distincts, dans `localStorage`
  seulement : les actes cochés et le lieu, JAMAIS l'âge, la relation, la garde, l'adresse, le secteur, un montant ni une
  date (`casDe`, `lireLesCas` les filtrent). Gardés à « Copier » et à « Patient suivant » (la liste affichée ne change
  qu'au patient suivant) ; un appui pré-remplit ces réponses comme une situation, jamais plus ; « Effacer » et « gardés
  sur cet appareil seulement » visibles. Mesure : `cotations_cas_frequent` ({ index } seulement), et `cotations_acte` pour chaque acte
  qu'il coche (la même série qu'une case cochée à la main : des actes seulement), les pastilles
  `ph-no-capture`. Rien au rendu du build : `SCRIPT_DU_LIEN` pose `data-co-cas` sur <html> quand la clé existe, et la
  feuille réserve 72 px (une rangée qui défile de côté) : CLS 0.
- **Les repères outre-mer** (MIGRATION.md § 9.iy, « repères outre-mer ») : l'outil ne cote pas les DROM ; le moyeu montre,
  en lecture seule, sous le tableau des codes (`#reperes-outre-mer`), les tarifs de référence d'ameli pour l'outre-mer
  (page `ameli-tarifs-mg`, colonnes Guadeloupe Martinique, Guyane Réunion, Mayotte) des codes NGAP de la base, et le
  résultat « Cas non couvert » d'un médecin en outre-mer y mène (`cotations_reperes_outre_mer`). Données :
  `src/data/cotations/drom.ts`, chaque montant avec le relevé de sa ligne ; `refusDesReperes` (`src/lib/cotations/drom.ts`)
  arrête la construction si un montant n'est pas celui du relevé, si la colonne Métropole n'est pas le tarif de la base, ou
  si un code NGAP de la base n'a pas sa ligne : un code NGAP ajouté à la base reçoit son repère (relevé des colonnes
  outre-mer). Aucun acte de la CCAM (l'annexe 24 ne donne qu'un coefficient : jamais de montant calculé). Ni le moteur ni
  l'îlot ne lisent ce fichier ; la couverture des DROM par l'assistant reste un lot à part. Une nouvelle page des tarifs
  d'ameli : relever ses lignes, puis les montants d'ici.
- **Contrôles de `verify-site.mjs`** : « cotations : publication » (plus haut) ; garde ouverte, ceux du
  moyeu et des pages (construites, `lastmod` et `dateModified`, `lastReviewed` = `verifieLe`, `reviewedBy`
  du WebPage = la Person de `RELU_PAR` une fois publiées et jamais en aperçu, « Relu par » du moyeu lié à
  sa fiche, chaque code en `DefinedTerm`, ni note, ni `Product` ou `Offer`, pas de `btn-brand` dans le
  `<main>`, une ligne dans `llms.txt`) et « cotations : exemples » (`refusDesExemples` : chaque montant
  recoté par le moteur au centime, secteur affiché = secteur des réponses, aucun montant sans attribut).
  `PLANCHER_FAQ` monte du moyeu et des pages garde ouverte. Et, garde ouverte ou non, « rien de la base au
  navigateur » (`refusDuClient` de `publication.ts`, § 9.iy) : un morceau JS ou un JSON de `dist/` qui porte un
  marqueur de la base (`marqueursDeLaBase`, et la forme d'une condition de règle, `MARQUEUR_DES_CONDITIONS`) fait
  échouer ; les pages n'y entrent pas (le résultat du build y est écrit). Vérifier les deux : build et `verify-site.mjs`
  sans la variable, puis avec `COTATIONS_APERCU=1` (laisser `dist/` sans).
- **Le calcul sur le serveur** (MIGRATION.md § 9.iy, « le calcul passe au serveur », 14 décembre 2026 ; décision du
  propriétaire : « oui, l'option serveur ; Vercel, je te laisse choisir »). La base sourcée ne se télécharge plus :
  le moteur cote dans une fonction de Vercel de ce dépôt. Deux routes rendues à la demande (`prerender = false`), le
  reste du site statique : `src/pages/api/cotations/coter.ts` (POST, `{ reponses, situation? }` en JSON, 8 Kio au
  plus ; réponse `{ utiles, affichage, questionVisee? }`) et `releve.ts` (GET `?id=`). Toute la logique est dans
  `src/lib/cotations/serveur.ts` (réponses relues comme `etat.ts` les relit, par `lireLaDemande` de `calcul.ts` ;
  `Cache-Control: private, no-store` ; 404 garde fermée ; 403 pour une autre origine ; 413, 415, 400 ; un seau de
  jetons par adresse et par instance, 60 calculs et 120 relevés par minute, 429 avec `Retry-After` ; aucun corps de
  demande dans un journal, rien de gardé, aucune mesure). `calculer` (`calcul.ts`) sert aussi au build : le premier
  calcul de l'îlot (`virtual:cotations/premier-calcul`, le moteur côté serveur, `null` dans le navigateur) est écrit
  dans un `<script type="application/json">` de l'îlot, que l'hydratation relit (jamais dans les propriétés : un
  attribut, où l'autocapture lirait ses montants, et que « cotations : exemples » refuse). L'îlot reçoit de la base
  `virtual:cotations/ilot` (`pourLIlot` de `ilot.ts` : questions sans leurs relevés, codes et libellés, codes de
  chaque acte, dates des valeurs annoncées ; `verifieLe` par les propriétés) ; la recherche (`BaseDeRecherche`) et
  `signauxDeDate` lisent indifféremment la base ou ce sous-ensemble. Côté îlot (`client.ts`) : 150 ms après le
  dernier appui (`DELAI_DU_CALCUL`), la demande d'avant annulée, un second essai après une panne du réseau ou un
  502-504 ; pendant l'attente, `aria-busy`, l'ancien résultat voilé et « mise à jour… » hors du flux après 250 ms,
  copies inactives ; sans réponse, « Le calcul ne répond pas : vérifie ta connexion. » et « Réessayer »
  (`cotations_reessayer`, événement `cotations_calcul_indisponible` { cause }), jamais un calcul local. Un lien reçu :
  questions et résultat masqués (`visibility`) sous « Lecture de ton lien… » tant que `data-lien` est sur l'hôte. Les
  routes s'essaient telles quelles (`serveur.test.ts` importe `POST` et `GET` : imports relatifs, JSON avec `with {
  type: 'json' }`) ; `client.test.ts`, `ilot.test.ts`. Build : `build.client` = `dist/` (pages où elles étaient),
  `build.server` = `.astro-serveur/` (hors de `dist/` : il porte la base), puis `.vercel/output/functions/_render.func` ;
  `/_image` remplacé par une route 404 à la construction (`src/lib/image-sans-service.ts`). Essai local de la
  fonction : importer `.vercel/output/functions/_render.func/.astro-serveur/entry.mjs` (export `default.fetch`) dans
  un petit serveur Node qui sert aussi `dist/` (modèle en § 9.iy) ; `astro preview` ne sert pas l'adaptateur de
  Vercel. Lire `contexte.clientAddress` tard (dans `adresseDuClient`) : la lire en tête lève une erreur sans
  `x-forwarded-for`.
- **Moteur et caches** : `analyser` garde par tableau de règles (`WeakMap`) les questions lues et les règles
  en vigueur par date ; il suppose une base immuable (ne jamais modifier un tableau de règles après un
  appel). L'oracle `src/lib/cotations/test/oracle-moteur.json` (2 518 jeux au 14 décembre 2026, empreinte de toute la sortie)
  échoue au premier changement de sortie ; changement voulu : `node src/lib/cotations/test/oracle.ts
  --ecrire`, puis LIRE LE DIFF.

## Blog

- **La source de vérité est CE dépôt** : `src/content/blog/*.md` (57 articles au 13 décembre 2026), schéma dans
  `src/content.config.ts`. Nouvel article = nouveau `.md` (nom de fichier = slug d'URL), avec
  son `theme` (obligatoire : sans lui, ou avec un thème inconnu, la construction s'arrête ;
  voir « Thèmes », plus bas). Un article qui porte une `faq` fait monter le compte des questions : `verify-site.mjs`
  demande alors, en avertissement, de relever `PLANCHER_FAQ` (§ 9.fc).
- **Publier un article : la procédure `.claude/skills/nouvel-article/SKILL.md`** (§ 9.gl). Le
  propriétaire joint l'affiche et colle le texte ; la procédure fait le reste (adresse, champs,
  thème, liens, fichiers à tenir à jour, vérifications, PR, contrôle en ligne) et s'arrête au
  « go ». La suivre à chaque nouvel article, et la tenir à jour quand une règle du blog change.
- ⚠️ `scripts/generate-blog-content.mjs` a servi à la migration initiale depuis
  `blogArticles.ts` de la SPA — le relancer ÉCRASERAIT les éditions faites ici
  (ex. les blocs « L'essentiel »). Ne le relancer que pour ré-importer sciemment.
- Encadrés : directives `:::warning` / `:::tip` / `:::essentiel` (plugin
  `src/lib/remark-callouts.mjs`), rendus en `<div class="callout …" role="note">`, jamais en
  `<aside>` : le mode lecture de Firefox et les extracteurs des IA jettent les `<aside>`
  (« L'essentiel » : 0 article sur 48 gardé, § 9.fj). Hors du corps, l'appel à l'essai (que
  `verify-site.mjs` lit), le bloc auteur et « Pour aller plus loin » restent des `<aside>`.
- **Page d'article** (§ 9.fj, corrections § 9.fm) : gabarit `src/pages/blog/[slug].astro`,
  feuille `src/styles/blog-article.css` (tout sous `.fiche`, le `<main>` ; aucun `<style>`
  scopé ; la petite feuille du repli du rail, écrite au rendu, va dans `<head>`). Le corps se
  repère par `data-blog-zone="corps"`, sa fin par `[data-blog-fin]`.
  - **Balisage au rendu** : `src/lib/rehype-article.mjs` (branché dans `astro.config.mjs`)
    enveloppe, reclasse et étiquette le HTML de l'article ; il n'ajoute ni ne retire aucun
    mot ni aucune espace, le Markdown n'est pas touché. Options : `src/lib/article-options.mjs`
    (`sourcesPli`, `essentielEnTete`, `decorMuet`, `stats`). Émojis (définition, rôles,
    pictogrammes) : `article-emojis.mjs`, que le gabarit importe (pas le plugin) ; plan du
    sommaire : `article-sommaire.ts`. Les attributs de travail du plugin sont retirés à la fin
    (liste `TRAVAIL`) : un attribut que la feuille doit lire n'y entre pas. Une ligne seule qui
    commence par « • » ou « → » devient une liste d'un élément ; toutes les listes du corps
    portent `role="list"` (la feuille retire leurs puces : sinon WebKit ne les annonce plus).
  - ⚠️ **Empreinte** : Astro garde le HTML rendu des articles dans `node_modules/.astro` (Vercel
    aussi) tant que Markdown et configuration ne changent pas. `astro.config.mjs` passe au
    plugin l'empreinte de tous les `rehype-*`, `remark-*` et `article-*` en `.mjs` de
    `src/lib` (lus dans le dossier) et de la version de `remark-directive` et
    `@astrojs/markdown-remark` : un module de plugin nommé autrement n'y entre pas.
  - **Émojis** (le caractère reste dans le HTML) : masqués dans les titres, le sommaire,
    l'appel à l'essai, en tête ou en fin de ligne et en cours de phrase ; un dessin
    seulement là où ils portent un sens, dans une liste : coche `--ok`, triangle `--wait`,
    croix `--ink-2` sur `--line` (pas de rouge), chiffre des touches, flèche (« → », 👉 :
    `data-m="fleche"`), légende du calendrier fiscal (`data-picto`, et ces émojis restent
    annoncés) ; autre émoji de liste : puce `--brand`. Masquage de la classe `sr` (rognage),
    **jamais `font-size: 0`** ; décor en `aria-hidden`. Un élément rogné rogne son `::before` :
    le dessin est porté par l'élément de liste ou le titre (`data-touche`). « L'essentiel » :
    des puces, pas des coches (un point sur cinq est une mise en garde ; la coche dit « oui »).
  - **Titres et sommaire** : filet et repère « 04 / 10 » par compteurs CSS (absent quand
    l'auteur a numéroté son plan), texte de remplacement vide (`content: … / ""`, après la
    même déclaration sans lui) : un mot écrit par la feuille n'entre pas dans le nom du titre.
    Sous-parties `t-sous` ; un titre posé sur une légende (`t-hors`) sort du compte. Sommaire
    = le plan seul : rail collant à partir de 1 040 px, partie en cours par `:target-current`
    (seul dans sa règle : un navigateur qui ne le connaît pas jette toute la liste de
    sélecteurs ; lightningcss avertit à la construction, c'est attendu) et repli par lignes de
    temps de vue (`som-debut`, `som-fin` : jamais `animation-timeline: none`, WebKit applique
    alors l'état final). Un rail qui défile : « Retour en haut » collé à son bas, un fondu lié à
    son propre défilement (`scroll(self)`, aucun s'il ne défile pas). Téléphone : pli, fil de
    lecture et pastille de 44 px en bas à droite (au-dessus de la bulle à partir de 640 px) ;
    la bulle n'arrive qu'après la carte d'essai (ligne de temps `--essai`).
  - ⚠️ Poids : une variante d'élément de liste s'écrit avec le même chemin que la règle de
    base (`.corps :is(ul, ol) > li[data-etat="non"]`), sinon la règle de base gagne.
  - ⚠️ `lh` dans un `::before` qui change de corps (chiffre d'une étape) vaut la ligne du
    `::before`, pas celle de l'élément : passer par `--lig` (propriété enregistrée, `1lh`
    calculé sur le `li`). Une liste qui reprend (`start`) reçoit son `counter-reset` du plugin.
  - **Couverture** (§ 9.fj, § 9.fo) : une vignette, l'affiche entière, à son format (règle des
    affiches, plus bas), à la hauteur d'une case 4:5 de 76 px au téléphone (95 px de haut), 88 px
    de 560 à 699 px, 120 et 132 px de 700 à 1 359 px, 144 px au-delà (180 px de haut) ; une 2:3 y
    est moins large que la case. Ces tailles sont les plus grandes qui ne font pas descendre la
    première ligne du texte de plus de 16 px, mesurées sur les 48 articles à chaque palier (méthode
    en § 9.fo ; la vignette à côté du titre a été essayée : +32 à +118 px) : on ne les agrandit pas
    sans refaire la mesure. Depuis § 9.fq (pastille de série retirée), de 700 à 1 359 px, son bas est
    sur celui de la ligne de confiance (même marge basse), comme au-delà : centrée, elle descendait et
    sa loupe mordait sur la feuille sable ; un titre d'une ligne laisse de l'air au-dessus de lui (la
    rangée vide de la pastille grandit). `srcset` 160, 264, 288, 400 px ; `sizes` = largeur dessinée de CETTE
    affiche à chaque palier ; le `src` reste celui d'avant (900 px, ou la largeur de l'affiche quand
    elle est plus petite).
    La vignette est un `<button popovertarget="affiche-grande">` (`aria-label` « Agrandir
    l'affiche », `data-ph="blog_cover_zoom"`) : d'un appui, l'affiche en grand dans un
    popover natif (`<div popover="auto" class="grande" role="dialog" aria-modal="true">`, aucun
    script), à la plus grande taille qui tient dans l'écran (rapport `--r` écrit au rendu), sous
    une bande de 52 px où se tient « Fermer » (`autofocus`) ; fenêtre basse (`max-height: 500px`,
    téléphone couché), « Fermer » à droite de l'image. L'image est dans un second bouton de
    fermeture (« Fermer l'affiche », curseur `zoom-out`) : la boîte du popover est ce bouton.
    Échap, un appui sur l'image, un appui à côté et « Fermer » ferment ; le focus revient à la
    vignette (pas après un appui à côté : c'est la règle du popover). Tant qu'elle est ouverte,
    `<body>` est en `visibility: hidden` (le popover en `visible`) et `<html>` en `overflow:
    hidden`, à toutes les largeurs : le clavier reste dans l'affiche (Tab : « Fermer », l'image,
    le navigateur), un lecteur d'écran n'y lit qu'elle, la page ne défile ni au doigt ni à la
    molette ; la barre de défilement qui disparaît change la mise en page d'une page qu'on ne voit
    pas (aucun saut mesuré à la fermeture). Le fond (`::backdrop`) est donc opaque : la page masquée,
    un fond translucide laissait voir celui du canevas (le ciel sur 520 px, puis l'eau profonde), avec
    une marche derrière l'image. Sa grande image est en `loading="lazy"` dans le popover
    fermé : elle n'est demandée qu'à l'ouverture (`srcset` 600, 900, 1 200 px et la source ;
    `sizes` en `min()` des deux bornes de la fenêtre, fenêtre basse en tête) ; d'ici là, un aplat
    clair. La loupe (pastille dessinée par `::after`) et le curseur ne s'affichent que sous
    `@supports selector(:popover-open)` ; sans popover (Safari avant 17, Firefox avant 125), le
    popover reste caché (`.grande { display: none }`), et la vignette reste un bouton nommé qui ne
    fait rien (au clavier et au lecteur d'écran ; aucune règle sans script ne le retire).
  - **Image de partage** (§ 9.fl) : `/blog/partage/<slug>-<empreinte>.jpg`, 1 200 × 630,
    fabriquée à la construction (`src/pages/blog/partage/[slug].jpg.ts`,
    `src/lib/image-partage.mjs`) : `og:image`, `twitter:image` et première image du JSON-LD
    `Article`. Rien à faire pour un nouvel article. L'empreinte suit le titre, la pastille, la
    pose et le code de l'image : un titre retouché donne une nouvelle adresse (les aperçus de
    lien gardent l'image d'une adresse des jours durant). Police TTF de construction dans
    `src/assets/fonts/partage/`, lue par chemin, jamais importée (elle serait copiée dans le
    build) ; une garde arrête la construction si Pango en prend une autre. Aucun jaune ;
    mascotte entière ; un titre trop long est réduit (50 px), puis coupé d'un « … ». Depuis
    § 9.fp, la pastille dit le thème et le fond est celui du thème (`partage` du registre :
    sable, ciel, nuit, eau, vert ; palettes dans `image-partage.mjs`). Les poses tournent dans
    le thème du plus ancien au plus récent : publier un article ne change ni la pose ni
    l'adresse de l'image des autres (il prend le dernier rang). Ne pas revenir au plus récent
    d'abord : chaque parution déplaçait toutes les images du thème.
  - Auteur : table `AUTEURS` de `src/lib/site.ts` (nom du frontmatter → fiche de
    `/qui-sommes-nous` et portrait) ; un auteur absent n'a ni lien ni `@id`.
- **Les affiches** (§ 9.fo ; le propriétaire : « pas trop grande mais pas trop petite ») : une
  affiche ne se rogne jamais, ni ne se déforme. Les 47 affiches (48 articles) ont quatre formats
  (2:3, 0,75, 0,79, 0,805) : aucun cadre commun ne les garde toutes en rognant. Dans les listes
  (`/blog`, thèmes, une, articles connexes) et la vignette d'article : une case 4:5, l'affiche
  entière, à son format, à la hauteur de la case (`height` écrite, `width: auto`, `max-width: none` :
  le socle de Tailwind borne les images à leur boîte), centrée ; le vide d'une affiche plus étroite
  (une 2:3 : 17 % de la largeur) est le blanc de la feuille. Des bandes aux couleurs des bords, essayées
  d'abord (`affiche-bords.mjs`, retiré), se voyaient comme des bords flous : ne pas y revenir. Une
  0,805 dépasse sa case d'environ un pixel. `sizes` dit la largeur dessinée de chaque affiche
  (`largeurDansCadre()`, `src/lib/blog-covers.ts`). Les dimensions déclarées sont celles du fichier
  `src` (le format juste dès le premier rendu : la largeur en découle). Un nouvel emplacement
  d'affiche reçoit la même règle.
  Une taille se mesure, jamais à l'œil : la plus grande qui tient les bornes (3 articles entiers
  visibles à tout moment sous l'en-tête à 360 × 640 et 393 × 692, titre en 4 lignes au plus, date et
  durée sur une ligne, `/blog` sous 7 880 px à 393) ; essais et chiffres en § 9.fo. Les images
  des listes ne se chargent pas en priorité. Élément LCP : un texte au téléphone (le titre de
  `/blog`, l'introduction d'une page de thème) ; à partir de 768 px, sur `/blog`, souvent l'affiche de la une
  (une 0,805 : 242 × 300 px), servie par son préchargement (`fetchpriority="high"`) ; PageSpeed
  signale son `loading="lazy"`, gardé pour le téléphone, sans effet sur la note.
  Deux articles ont la même affiche (`facturation-electronique-medecin-remplacant`,
  `generer-facture-remplacement`) : décision de contenu laissée au propriétaire.
- **`/blog` et les thèmes** (§ 9.fk, § 9.fo, § 9.fp, § 9.fq) : des lignes sur une feuille blanche (`BlogCard.astro`,
  `src/styles/blog-liste.css`), l'affiche à gauche, entière, dans une case de 26,5 % de la largeur
  de l'écran au téléphone (`clamp(88px, 26.5vw, 112px)` : 95 px à 360, 104 px à 393), 144 px à
  partir de 640 px ; une colonne de lignes jusqu'à 1 023 px, deux au-delà. La une : au téléphone,
  l'affiche à droite de la pastille et du titre (titre à 20 px), à la taille des lignes, dans le
  premier écran (393 × 692, 402 × 680) ; dessous, l'extrait (3 lignes) puis date et durée. À
  partir de 768 px, case de 240 px à gauche. `srcset` : 160, 200, 240, 320, 400 px et le fichier de
  640 px (une : 160 à 720 px) ; `sizes` et le préchargement de la une disent la largeur dessinée de
  chaque affiche ; `src` et dimensions déclarées sont ceux d'avant. Extrait masqué au téléphone
  (dans le HTML).
- **Articles connexes** (§ 9.fo, fin de la page d'article) : sous 700 px, une rangée de cartes qui
  défile, affiche de 140 px de haut à son format (112 px de large pour une 0,805, 93 pour une 2:3 :
  la colonne épouse l'affiche), texte centré sur sa hauteur, titre en 5 lignes au plus (aucun des 223
  titres coupé à 360 px) ; au-delà, la carte de `/blog` en feuille à deux colonnes, affiche de 120 px
  de haut centrée dans une case de 96 px ; avec 3 ou 5 articles, le dernier prend le rang entier.
  `srcset` 132, 240, 320 px ; dimensions déclarées : celles du fichier de 132 px (le format juste dès
  le premier rendu).
- **Thèmes** (§ 9.fp) : cinq, par sujet, dans l'ordre d'une carrière ; la navigation de
  `/blog`. Registre `src/lib/blog-themes.ts` (slug, nom, titre et description de page, ligne de
  contexte, introduction, fond de l'image de partage ; l'ordre du tableau est l'ordre
  d'affichage) ; champ `theme` obligatoire du frontmatter (`z.enum`). Pages
  `/blog/theme/<slug>` (`src/pages/blog/theme/[theme].astro`, `blog-liste.css`, `BlogCard.astro` ;
  adresses figées : deux pages de série y sont redirigées). Fil d'Ariane de l'article : Accueil ›
  Blog › Thème › Article (écran et `BreadcrumbList`) ; `articleSection` du schéma `Article` et
  `<category>` du flux RSS : le nom du thème (§ 9.fq). Lignes (`BlogCard`, prop `theme`) : le nom
  du thème sur `/blog`, aucune étiquette sur une page de thème (c'est celui de la page).
  Mesure : `blog_theme_viewed` (`theme_id`, `total_articles`), propriété `theme` sur les
  événements de l'article ; `data-blog-theme` sur `<main>` (page de thème) et sur `<article>`.
  `verify-site.mjs` (« 4 sexdecies ») échoue si un article n'a pas de thème valide, si son fil
  d'Ariane ne passe pas par la page de son thème en position 3, si une page de thème ne liste
  pas exactement ses articles (dans l'ordre de `/blog`), si son propre fil d'Ariane n'est pas
  Accueil › Blog › elle, si une autre puce que la sienne porte `aria-current`, si un article est
  listé par zéro ou deux pages de thème, si une ligne de `/blog` n'a pas pour étiquette le nom de
  son thème, et lui seul (§ 9.fq), si le sitemap n'a pas exactement `NB_THEMES` (5) pages de thème, si les puces de
  `/blog` ne les lient pas. Un sixième thème se décide : registre, `NB_THEMES`, textes à faire
  relire (MIGRATION.md). Textes du registre : aucun chiffre, et pas plus de trois mots de suite
  communs entre introduction et description (comptés sans la ponctuation).
  Les pages de thème suivent la règle des affiches de `/blog` (affiche entière, à son format, même
  case, mêmes `srcset` et `sizes`, aucune priorité). Sur `/blog` et les pages de thème, à partir de
  1 024 px (deux colonnes de lignes, § 9.fo), les deux lignes d'une rangée partagent quatre pistes
  (sous-grille : étiquette, titre, extrait, date ; § 9.fp) : sans elle, des étiquettes de hauteurs
  différentes décalaient les titres voisins. Le texte reste centré sur l'affiche (15 px d'écart au
  plus) par trois règles qui vont ensemble : un `::before` vide dans la piste de l'étiquette (une
  piste vide prenait toute la place libre), la date calée en haut de sa piste, l'affiche au milieu ;
  et chaque élément du texte a sa colonne écrite (un nouvel élément aussi : sans elle, le placement
  automatique ouvre une seconde colonne et les lignes grandissent). Au téléphone, le nom du thème
  prend deux lignes pour « Statut, contrats et revenus » et « Cotisations et protection » à 360 px
  (17 lignes sur 47 ; 11 à 393 px) : 3 articles entiers 98,7 % du temps à 360 × 640 pli ouvert,
  100 % pli fermé et à 393 × 692 (92 % avant § 9.fq, quand le numéro de fiche suivait le thème).
  Les six puces font trois rangées au téléphone : la une de `/blog` descend de 52 px et son affiche
  n'est plus entière dans le premier écran à 393 × 692 et 402 × 680 (§ 9.fp, « Rebase sur les
  affiches » : à décider ; son titre y tient depuis § 9.fq). Puces des thèmes : deux colonnes
  jusqu'à 699 px, trois au-delà (`.bl-series.bl-themes`, deux classes : elles passaient avant les
  règles des puces de séries, retirées en § 9.fq avec leurs pages).
- **Les séries ne s'affichent plus** (§ 9.fq, décision du propriétaire du 14 novembre 2026) : le
  thème est le seul classement à l'écran. Ni pastille de série ni « Épisode N » en tête d'article,
  ni pastille sur la une de `/blog`, ni numéro de fiche (« Fiche Fiscalité #4 ») sur les lignes ;
  les pages `/blog/serie/*` ne se construisent plus (`[series].astro` et `blog-series-slugs.ts`
  retirés) et sont redirigées dans `vercel.json` : `fiches-fiscalite` → `/blog/theme/impots-declarations`,
  `fiches-pratiques` → `/blog/theme/debuter-organiser`, `guides-conseils` → `/blog` (Vercel répond
  308, comme à toutes les règles `permanent`). Restent, invisibles : `seriesId`, `category`,
  `categoryNumber`, `episodeNumber` (frontmatter et schéma), `data-blog-series`,
  `data-blog-category` et `data-blog-episode` sur `<article>` (séries de PostHog), la classe
  `s-<seriesId>` des lignes, le nom de la série dans `/blog/recherche.json` (recherche), et le
  numéro dessiné sur les affiches. `blog_series_viewed` (`mesurerSerie` de `page-analytics.ts`) est du
  code mort, laissé : le retirer renomme le script de PostHog sur toutes les pages (plus bas).
  `verify-site.mjs` (« 4 septdecies ») échoue si un fichier du build (HTML, XML, texte, JSON) cite
  `/blog/serie…`, si le sitemap en contient une, si une des trois redirections manque, change de
  destination, n'est plus permanente ou est captée par une règle placée avant elle, si une page de
  série est encore construite, si la tête d'un article garde une marque de série (ou dit, hors du
  titre, sa catégorie ou « Épisode »), si `articleSection` n'est pas le nom du thème, si la une de
  `/blog` dit autre chose que « À la une », si une ligne d'une page de thème a une étiquette, si une
  `<category>` du flux RSS n'est pas le thème de l'article.
  ⚠️ Toute retouche de `src/lib/page-analytics.ts` renomme le script d'entrée de PostHog, donc
  change la balise `<script>` de toutes les pages (§ 9.fp) : prouver « pages inchangées » à ce
  nom près.
- **« Les bases du rempla »** (§ 9.iq) : série du mercredi en six épisodes, liste dans
  `src/data/basesDuRempla.ts`. Un épisode remplace l'ancien article à l'adresse de la liste, avec une
  `pubDate` égale à sa date (procédure : `nouvel-article`, « Un épisode des Bases du rempla ») ; il est
  « paru » quand la `pubDate` de l'article à son adresse atteint cette date. Rendu par
  `BasesDuRempla.astro` (sans style : `.bases` dans `blog-article.css` et `blog-liste.css`), en fin
  d'épisode (rangée 8, `.apres-texte` avec les planches) et en tête du thème `debuter-organiser` dès qu'un
  épisode est paru. Rien dans la tête d'article (contrôle « 4 septdecies »). Mesure : `blog_bases_episode`.
- **Guide PDF d'un article** (§ 9.ht) : champ facultatif `guide` (`pdf`, `nom`, `aJour`) ; fichier dans
  `public/guides/`, remplacé au même chemin, jamais renommé. Boutons haut et bas rendus par le gabarit ;
  événement `telechargement_guide`, pixel Meta `Lead` seulement après consentement. `guide.outil` (`href`, `texte`) : un second
  bouton à côté du PDF, vers une page du site (§ 9.ib).
- Écarts au contenu d'un article : « Contenu modifié » dans MIGRATION.md (§ 9.fj pour les
  antislashs : une ligne vide avant et après une liste, sinon « \ » s'affiche).
- Frontmatter `faq`/`relatedArticles`/`slides`/`cta` rendus par `src/pages/blog/[slug].astro`
  (FAQ visible + FAQPage JSON-LD ; slides = îlot embla `BlogSlides.tsx`).
- Dates : `pubDate`/`updatedDate` alimentent le `lastmod` du sitemap via
  `src/generated/blog-meta.json` (régénéré par le script ; à tenir à jour si édition
  manuelle — `verify-site.mjs` échoue désormais si une date y diverge du frontmatter).
  Ne jamais y mettre une date de build : un `lastmod` faux fait ignorer le signal
  sur tout le site (voir MIGRATION.md § 9.ai).
- Covers : chemins `/blog/...` du frontmatter résolus vers `src/assets/blog/` et optimisés
  (webp) via `import.meta.glob` + `getImage` dans les templates blog. Le glob copie dans
  le build TOUTE image de ce dossier, citée ou non : une image que plus aucun frontmatter
  ne cite se supprime (§ 9.eo).

## Outils (îlots React, hydratés à la vue)

- ⚠️ **Un îlot ne répond qu'une fois hydraté** (§ 9.er, § 9.et). Entre l'affichage et
  l'hydratation, l'outil a l'air prêt et ne répond pas (0,1 à 0,2 s en local, 0,7 s en
  4G rapide, 2,4 s en 4G lente). Ce moment se montre ; il ne se raccourcit pas sans coût :
  - **Pas de `<link rel="modulepreload">` des fichiers des îlots**, dans le `<head>` comme
    dans le `<body>` : essayé, mesuré, retiré (§ 9.et). Les fichiers partent en même temps
    que les feuilles de style et la police, et l'hydratation passe avant le premier
    affichage : en HTTP/2 la première peinture et le LCP reculaient de 0,2 s, en 4G rapide
    comme en 4G lente ; en HTTP/1.1 la police arrivait après l'affichage.
    `fetchpriority="low"` n'y change rien en HTTP/2 et perd le gain en HTTP/1.1. Avant d'y
    revenir : mesurer sur un aperçu Vercel, en réseau réellement bridé (première peinture,
    LCP, arrivée de la police, décalage de mise en page), pas par le Lighthouse simulé,
    qui ne voit rien.
  - **`src/lib/analytics.ts` importe `posthog-js`, comme avant** : l'en sortir (file
    d'attente, instance donnée par `PostHog.astro`) ne gagne rien sans les préchargements
    (mesuré, § 9.et), et changeait la mesure à la marge. Une seule instance, celle que
    `PostHog.astro` initialise ; îlots et scripts de page émettent par `trackEvent()`.
  - **Un module ne se charge par `import()` que s'il ne sert pas au premier geste** : le
    bloc des résultats du simulateur (`RegimeComparisonCards`) l'est. Le moteur de la
    recherche du guide et ses données (100 Ko gzip) restent un import statique de
    `BoussoleSearchIsland.tsx` : chargés après l'hydratation, le champ prenait la saisie
    0,2 s plus tôt mais la première liste sortait 0,75 s plus tard en 4G lente (un
    aller-retour de plus, § 9.et).
  - **Tant que `<astro-island>` porte `ssr`, la feuille de l'outil le dit** (fin de
    `simulateur.css`, `calculette.css`, `guide.css`) : contrôles sans clic ni toucher
    (`pointer-events: none`), curseur d'attente, et après 0,8 s un trait qui glisse (bord
    haut de la première fiche, ou sous le champ de recherche), figé après 30 s, fixe sous
    `prefers-reduced-motion`, à la couleur du texte en contrastes forcés. Les sélecteurs
    visent des balises (`button`, `input`, `select`, `textarea`, `summary`, `label`,
    `[role="button"]`, `[tabindex]`) sous la racine de l'îlot (`.sim-ile`, `.calc-ile`,
    `.gd-rech-champ`, `.gd-boussole`) : un nouvel îlot d'outil reçoit le même bloc, avec
    ses propres noms d'images clés. La boussole est neutralisée sans trait (elle s'hydrate
    plus tard que la page : un trait s'y montrerait d'emblée).
    ⚠️ **Jamais `interactivity: inert` (ni `inert`, ni `visibility`) dans ce bloc** : un
    îlot `client:visible` qui n'est pas encore entré dans la fenêtre garde `ssr` sans
    limite de temps ; ses contrôles sortaient du parcours clavier, de l'arbre
    d'accessibilité et de la recherche dans la page (§ 9.et). Le clavier reste donc celui
    d'avant pendant l'attente : Tab atteint les contrôles, une saisie y est effacée à
    l'hydratation, « Entrée » envoie le formulaire en natif.
  Directives : les quatre îlots (simulateur, calculette, recherche et boussole du guide)
  en `client:visible` (`client:load` et `client:idle` ne gagnent rien de mesurable ; une
  marge `rootMargin` sur la boussole, essayée puis retirée, la rendait prête plus tôt
  dans une fenêtre haute mais retardait le champ de recherche sur certains réseaux,
  § 9.et). Pour mesurer un changement de
  chargement : trois réseaux, cinq chargements à froid, **et le chargement sans geste**
  (première peinture, LCP, arrivée de la police, décalage, page vue), en HTTP/1.1 et en
  HTTP/2, côtés alternés ; le Lighthouse simulé seul ne suffit pas (§ 9.et).
- **Poser une aide** (bulle « i » ou « ? », § 9.es) : `Tooltip`, `TooltipTrigger` et
  `TooltipContent` de `src/components/ui/tooltip.tsx`, ou `PremiumTooltip` dans le
  simulateur (tiroir sous 768 px, bulle au-dessus). Jamais `@radix-ui/react-tooltip` nu :
  au doigt il ne s'ouvre pas. Le composant garde le survol et le focus de Radix ; au
  doigt (pointeur tactile ou stylet, ou tout clic sous `(hover: none)` ou
  `(pointer: coarse)`, lu après le montage), un appui ouvre la bulle et la retient, un
  second appui, un appui ailleurs ou Échap la ferment, un défilement non. Il pose
  lui-même `aria-expanded` (appareil tactile) et remplit la zone `#aide-annonce`
  (`role="status"`) : ne pas les écrire à la main, ni piloter `open`.
  - Le déclencheur est un `<button type="button">` nommé (`aria-label` s'il ne porte
    qu'une icône), à côté du `<label>`, jamais dedans. Un `asChild` sur autre chose qu'un
    bouton reçoit `role="button"` et `tabindex="0"` après le montage : cela marche, un
    vrai bouton reste préférable.
  - La bulle porte la classe de son outil (`sim sim-bulle`, `calc calc-bulle`,
    `gd-bulle`) : sa feuille borne sa hauteur à
    `--radix-tooltip-content-available-height` (elle défile si la place manque, au lieu de
    sortir de la fenêtre) ; une nouvelle classe de bulle reprend cette règle. Une bulle
    ouverte sur le côté (`side="right"`) borne aussi sa largeur (`…-available-width`).
  - Le HTML du build n'y gagne aucun attribut : tout arrive après le montage.
  - Au clavier (§ 9.gt) : Radix ferme une bulle à tout défilement d'un ancêtre du déclencheur ; le
    composant ignore cette fermeture tant que le déclencheur a le focus du clavier
    (`:focus-visible`), sinon une aide que Tab fait défiler jusqu'à elle s'ouvrait et se refermait
    aussitôt. Son écouteur de défilement doit rester posé avant celui de Radix (au montage, à la
    fenêtre) ; Échap et tout appui ferment toujours. Essai : la page en haut, le focus sur le
    contrôle d'avant (`focus({ preventScroll: true })`), puis Tab ; la bulle doit être là 1 s après.
  - Essai : Chromium avec `hasTouch` et `page.touchscreen.tap()` (un clic de souris ne
    reproduit pas le défaut), à 390, 820 et 1 024 px ; puis survol, focus, Échap à la
    souris, et dans WebKit.
- `/simulateur` → `src/components/simulateur/SimulateurApp.tsx`. Accessibilité (§ 9.en) :
  l'aide « i » d'un champ est un bouton nommé (`PremiumTooltip.tsx`), posé À CÔTÉ du
  `<label>`, jamais dedans ; `FormControl` enveloppe le champ lui-même, pas le `<div>` de
  son suffixe (le champ y perdait son nom, son état d'erreur et sa description).
  Habillage DA (§ 9.ek) :
  classes `sim-*` de `src/styles/simulateur.css` (page seule), posées aussi sur les bulles
  et listes que Radix rend hors de l'îlot ; `src/components/ui/` est partagé avec la
  calculette et le guide, ne pas le modifier pour le simulateur. Calcul (audit de novembre
  2026, § 9.fr) : impôt et Super-Net par le moteur local (`calculateRspmBreakdown`,
  `src/lib/baremes-ir.ts`) dans les deux régimes sociaux. Cotisations : RSPM local (mode Auto :
  remplaçant jusqu'à 19 000 €) ; PAMC par l'API publique du modèle Urssaf
  (`src/lib/simulateur/urssaf.ts`, appelée depuis le navigateur), repli seulement sur l'Edge
  Function Supabase `calculate-urssaf` (qui ignore secteur, année et statut de remplaçant ; aucun
  repli pour les revenus 2025 et suivants, qu'elle calcule sur l'ancienne assiette). Réforme de
  l'assiette sociale (revenus 2025+, § 9.fv) : le modèle de l'API ne l'applique pas ; `urssaf.ts`
  lui donne la nouvelle assiette (revenu brut − 26 % borné ; micro : recettes − 34 %) pour les
  cotisations et la CSG-CRDS, et les taux qui changent (retraite de base T1 8,73 %, barème maladie,
  contribution additionnelle 3,25 %), d'après le paquet `modele-ti` de l'Urssaf ; complémentaire
  CARMF à 11,8 % en 2026 (« La CARMF en 2026 »). Contrôles : exemple CARMF 2026 (revenu de
  30 000 €) exact, calcul indépendant au centime près sur huit profils. Un nouveau millésime :
  revoir PASS, taux et la liste de ces surcharges. `node scripts/controle-modele-urssaf.mjs`
  échoue dès que le modèle de l'API change (assiette, assiette de la CSG-CRDS, tranche 1,
  complémentaire) : à lancer quand `urssaf.ts` change et au moins chaque mois (§ 9.fw) ; s'il
  échoue, la réforme est peut-être entrée dans l'API et les surcharges la comptent deux fois.
  RSPM (§ 9.fw) : 13,5 % jusqu'à 19 000 €, 21,2 % au-delà (CSS D642-4-2 et D642-4-3, inchangés
  depuis 2021), sur les honoraires bruts, plus l'invalidité-décès ; tout se paie à l'Urssaf.
  L'article L642-4-2 en vigueur depuis 2026 dit « rémunération après application de
  l'abattement prévu à l'article 102 ter du CGI » ; l'Urssaf applique toujours les taux aux
  rétrocessions brutes (10 000 € → 1 350 €, d'après sa page du 28 septembre 2026, citée le
  22 octobre 2026 ; § 9.fw). À revoir si un décret change D642-4-1 à D642-4-3.
  Le Super-Net retire les charges payées dans les deux régimes, Micro-BNC compris. Les règles
  se vérifient sur Légifrance, le BOFiP et la CARMF ; le revenu imposable d'un remplaçant doit
  rester égal au « net imposable » du modèle Urssaf (contrôle croisé, § 9.fr).
  Quotient familial (§ 9.hl) : le plafond d'un parent isolé (`plafondQfCaseT`, 4 262 € pour les
  revenus 2025) vaut pour la part entière du premier enfant, soit deux demi-parts ; règle unique
  `plafondAvantageQf` (`src/lib/baremes-ir.ts`), à ne pas recopier. La nouvelle route de l'Urssaf
  (`/api/v1/modeles/ti/evaluate`) rend les mêmes cotisations, mais n'applique pas la règle des deux
  premières années de la complémentaire CARMF : ne pas y passer sans la garder (§ 9.hl).
  Dispense d'ASV (§ 9.hn) : troisième réduction sur demande (`dispenseAsv`), proposée dès la 1re année :
  plus d'ASV de l'année, part forfaitaire et part d'ajustement (2 039 € en début d'activité en secteur 1,
  6 116 € en secteur 2) ; elle l'emporte sur l'ASV proportionnelle. Montants à relire chaque année avec
  ceux de la CARMF.
  Outre-mer (§ 9.hm) : en Guadeloupe, en Martinique, en Guyane et à La Réunion, à partir des revenus
  2025, `situationMedecin` compte l'exonération des indépendants d'outre-mer, que le modèle de
  l'Urssaf ignore (CSS L756-2, L756-4, D756-4) : 50 % de moins sur la maladie, les indemnités
  journalières, les allocations familiales (3,10 %, sans taux réduit) et la CSG-CRDS, pour la part
  du revenu sous le PASS, dégressif de 150 % à 250 % du PASS ; exonération entière en 1re et 2e
  années quand la case « J'ai commencé mon activité libérale outre-mer » est cochée
  (`debutOutreMer`). Choix prudents à faire confirmer par la caisse d'outre-mer, listés en tête du
  bloc dans `urssaf.ts` (seuils sur le revenu d'avant l'abattement de 26 %, rien au RSPM ni avant
  2025, Mayotte inchangée). La même règle est dans l'application : toute retouche se fait aux deux
  endroits, et ses 12 demandes de référence (`calcul-outre-mer.test.ts`) se régénèrent.
  L'application (app.hippodoc.fr) reprend ce moteur : ses tests figent 14 demandes du simulateur
  (`calcul-moteur-simulateur.test.ts`) ; un changement de règle ici se reporte là-bas. Décisions
  du fondateur du 25 novembre 2026 (§ 9.hr) : l'app s'aligne sur ce moteur à son lot « frais » 5
  (un seul Super-Net, charges payées retirées en Micro-BNC aussi ; pension du conjoint avec son
  propre abattement ; groupe III par spécialité, quand le site, sans champ de spécialité, garde la
  table des omnipraticiens et le dit).
  Résultats (§ 9.ft) : la conclusion en tête, puis les fiches. L'impôt du médecin (sa part en
  couple, celle de son activité libérale, ses acomptes) vient de `src/lib/simulateur/impotMedecin.ts`,
  ce que chaque régime déduit de `src/lib/simulateur/deductions.ts` : conclusion, fiches et plis les
  lisent, ne recalculer aucun de ces montants dans un composant. « Recommandé » et la conclusion
  partagent `SEUIL_EQUIVALENCE_ANNUEL` (600 €/an). Marge sur 1 000 € (`calculerMarge`) et point de
  bascule se calculent après l'affichage, l'un après l'autre ; en attente, leur phrase a sa forme
  finale (« … € ») pour que rien ne saute. Dans les fiches, les cotisations sont en deux lignes,
  Urssaf et CARMF (une seule, Urssaf, au RSPM), aux montants de la conclusion (§ 9.ge).
  ⚠️ **Rien ne bouge après le clic sur « Simuler »** (§ 9.gm : le CLS de la page dépassait 0,1 au
  téléphone, jusqu'à 0,76 ; un décalage qui suit le clic de plus de 500 ms compte, et le calcul en
  PAMC attend l'API). La carte d'attente fait au moins un écran (`.sim-attente-fiche`) et le
  résultat la remplace en une fois : le bloc des deux régimes se charge au clic
  (`chargerCartesDesRegimes`), pas de `lazy` ni de `Suspense` dans les résultats. Le bloc des
  profils types, retiré à l'arrivée des résultats, est compensé par un défilement dans la même
  image (`useLayoutEffect` de `SimulateurApp` ; Chromium n'ancre pas le défilement ici). Ce qui
  dépend de l'essai d'avant est un état dérivé, calculé dans le rendu des résultats, jamais posé
  par un effet. Une phrase dont un montant arrive après l'affichage passe par `PlaceGardee`, avec
  le gabarit de sa forme la plus longue (`montantLePlusLarge`) ; le compteur des tuiles dessine le
  nombre qui défile par `::after`, hors du flux. Un nouveau bloc ou une nouvelle phrase calculés
  après l'affichage suivent la même règle ; mesurer avant de pousser (`layout-shift`, réseau
  bridé, API lente, bouton haut et bas dans la fenêtre, grille des profils ouverte : § 9.gm).
  Profils types (§ 9.gf) : sept, en mode Auto, calés sur les simulations réelles (table Supabase
  `simulateur_public_events`) ; un profil garde son identifiant (`profil_type_id`), un identifiant
  retiré ne se réutilise pas.
  Parcours (§ 9.gg) : sous les revenus, « Ta situation » résume le foyer et les paramètres de
  calcul en une ligne ; « Modifier » ouvre leurs deux fiches (repliées, leurs champs gardent leurs
  valeurs ; une erreur dedans les ouvre). Un nouveau champ de situation entre dans le résumé et
  dans `CHAMPS_SITUATION`. Résultats : « Ton résultat », rappel de la saisie et écart de
  Super-Net avec l'essai précédent (`essaiDe`, `superNetDuMedecin`) ; lien d'essai dans la
  conclusion (`emplacement: 'conclusion'`) ; détail des fiches replié sous 768 px.
  Ordre des résultats (§ 9.gh) : en-tête, conclusion (mises en garde seules), « RSPM ou PAMC ? »
  (au RSPM : `RspmOuPamc.tsx`, la même saisie en PAMC par `calculerAlternativePamc`, après la marge
  et la bascule), première année, « Les deux régimes » (une fiche : deux tuiles en sous-grille,
  l'anneau du régime recommandé, deux plis de détail), « À savoir pour ta situation » (phrase des
  1 000 € et pistes : `ConclusionCard` avec `partie="a-savoir"`), plis, bande Hippodoc, limites en
  une ligne. Le résumé de la situation dit le régime social que le mode Auto retiendra. Un écart
  affiché se lit sur les montants affichés : différence des montants arrondis à l'euro, jamais
  l'écart arrondi d'un coup (conclusion, « RSPM ou PAMC ? ») ; le compteur d'une tuile finit sur
  `Math.round`. Une nouvelle piste de type `info` va dans « À savoir », une mise en garde dans la
  conclusion.
  Mesure (§ 9.gi) : `insertPublicEvent` (`src/lib/supabase-public.ts`) n'écrit dans
  `simulateur_public_events` que sur hippodoc.fr. Des essais locaux y avaient écrit 584 lignes le
  14 novembre 2026, retirées (sauvegarde hors du dépôt). PostHog n'a rien reçu de ces essais
  (aucun événement de localhost:4321). Dans un script d'essai sur la production, couper
  quand même ces requêtes (`page.route(/supabase\.co|t\.hippodoc\.fr/, (r) => r.abort())` ; le
  calcul passe par l'API de l'Urssaf, il n'en a pas besoin).
  RSPM (§ 9.gi) : c'est une option (CSS L642-4-2, D642-4-1 « peuvent opter ») ; « RSPM ou PAMC ? »
  dit « Le simulateur retient le RSPM » (« Tu as choisi le RSPM » s'il est choisi à la main) et
  « sans elle, tu es en PAMC ». Ne pas écrire « Tu es au RSPM » quand c'est le simulateur qui le
  retient ; « Tu es déjà au RSPM » s'écrit quand le médecin a répondu « Oui » à « Es-tu déjà au
  RSPM ? » (§ 9.gz) : c'est sa réponse. RSPM et régime réel (§ 9.ie) : l'Urssaf écrit qu'au service
  simplifié on est « automatiquement rattachés au régime fiscal « micro BNC » » ; la loi (L642-4-2)
  n'en dit rien. Tant que ce n'est pas tranché, quand le réel l'emporte au RSPM, la conclusion porte
  la mise en garde « Au RSPM, l'Urssaf indique que tu relèves du micro-BNC : vérifie auprès d'elle
  avant d'opter pour le régime réel. » (`ConclusionCard.tsx`) ; la retirer ou la changer selon la
  réponse de l'Urssaf.
  Couple (§ 9.gi) : quand le conjoint a des revenus, la conclusion dit l'écart du foyer (« à ton
  foyer »), qui décide du régime ; les tuiles, le Super-Net du médecin (sa part de l'impôt). Quand
  les deux écarts diffèrent (médecin qui gagne moins que son conjoint), une phrase sous les tuiles
  le dit. La pastille « +X % de Super-Net » se calcule sur les tuiles.
  Espace des milliers (§ 9.gi) : l'espace fine de `Intl.NumberFormat` (U+202F) ne fait que 0,11 em
  dans Google Sans Flex (« 21504 € ») ; les nombres affichés du simulateur passent par
  `formatNombre` et `nombreFr` (`src/lib/simulateur/nombres.ts`), qui posent U+00A0. Un nouveau
  montant y passe aussi (ne plus écrire `new Intl.NumberFormat` ni `toLocaleString('fr-FR')` dans
  `src/components/simulateur/`). Une face de police qui élargit U+202F a été essayée : WebKit
  agrandit alors de 2 à 4 px les lignes serrées qui contiennent un nombre.
  Paiements (§ 9.gn) : le pli « Quand et comment tu paies » (`PaymentExplanation.tsx`) dit, pour
  l'Urssaf, la CARMF et l'impôt, quand ça part, sur quel revenu et comment ça se régularise ;
  chaque phrase a sa source dans l'en-tête du composant (CSS L131-6-2 et R133-26, appel CARMF de
  l'année, impots.gouv.fr). Variantes : RSPM (pas de régularisation), CARMF dispensée, 1re et
  2e années (`debutActiviteDe`), impôt nul. Les dates de la CARMF (acompte avant fin février,
  solde avant fin août) se relisent dans son appel de chaque année. Détail des régimes : en
  PAMC, « Total des cotisations » sous Urssaf et CARMF (somme des montants affichés, `parts`).
  RID au RSPM : 25 % par défaut, comme le simulateur de l'Urssaf (le médecin choisit à son premier
  paiement de l'année). Montants (§ 9.gp) : 158 € à 25 %, 631 € à 100 % (urssaf.fr, « Le service
  simplifié pour les médecins » ; CARMF, dépliant « Remplaçants, régulateurs adhérents au RSPM »),
  pas le quart et le plein du minimum du régime classique (626 € en 2026). La bulle du choix
  (`sim-rid`) donne ce que chaque niveau couvre (indemnités par jour d'arrêt, rente, indemnité
  décès), dans les mots du dépliant (§ 9.gt : invalidité « totale et définitive » ; l'âge, moins de
  62 ans, ne vaut que pour les indemnités par jour) : chiffres à relire chaque année avec les montants, ici et dans les quatre
  articles qui les citent (`rspm-exemples-concrets`, `guide-impots-internes-remplacants`,
  `tout-comprendre-carmf`, `tout-comprendre-urssaf`).
  Estimation des revenus (§ 9.gp) : l'Urssaf recalcule les cotisations de l'année sur une
  estimation, sur demande ; la loi en vigueur (CSS L131-6-2) ne prévoit plus de majoration pour
  une estimation trop basse, ne pas le récrire. Chemin, pour un médecin (§ 9.gv, vu dans l'espace
  du propriétaire ; corrigé en § 9.gz) : « Nouvelle demande », directement dans l'espace (pas la
  messagerie), objet « Gérer mon moyen de paiement ou les informations relatives au paiement »,
  puis « Réévaluer vos cotisations » ; pas
  « Documents et démarches », qui est le menu d'autres professions. Un chemin dans un espace en
  ligne ne s'écrit que vu dans l'espace d'un médecin, pas d'après une page d'aide générale. Le
  montant à saisir ne s'affiche pas : le formulaire (« Revenus estimés conventionnés », « Autres
  revenus estimés ») ne dit pas s'il s'entend avant ou après l'abattement de 26 %. Réponse de l'URSSAF (webinaire
  avec la DGFiP, 7 avril 2026, p. 43) : après l'abattement (26 %, ou 34 % en micro) (§ 9.ht).
  Ligne de confiance (§ 9.gp) : sous les repères, « Barèmes 2026 vérifiés le … sur les sources
  officielles » et quatre liens. La date est `SIMULATEUR_LAST_UPDATED_ISO`
  (`src/lib/pages-lastmod.ts` ; aussi le `lastmod` de `/simulateur` et le `dateModified` de son
  JSON-LD) : elle ne se relève qu'après avoir relu les barèmes sur ces sources et lancé
  `controle-modele-urssaf.mjs`, jamais pour un habillage.
  Règle entière (§ 9.go) : un chiffre ou un seuil ne s'affiche jamais sans le reste de sa règle
  (le propriétaire : « red flag », le lecteur croit qu'on ne la connaît pas). RSPM : entrée jusqu'à
  19 000 € (CSS D642-4-1) ; sortie au 1er janvier qui suit une année au-dessus de 38 000 €, ou la
  deuxième de suite au-dessus de 19 000 €, et l'on y reste jusqu'au 31 décembre de l'année du
  dépassement (urssaf.fr ; la sortie n'est dans aucun article du code). Ne pas écrire « le RSPM
  s'arrête à 19 000 € ». Un remplaçant en mode Auto au-dessus de 19 000 € voit la fiche miroir
  « PAMC ou RSPM ? » (`comparison.alternativeRspm`, calcul local, rendu avec le résultat).
  Bulle « Cotisations Urssaf (RSPM) » (§ 9.ic) : le calcul avec les chiffres du médecin, 13,5 %
  sur la tranche jusqu'à 19 000 €, 21,2 % au-delà, puis l'invalidité-décès ; tranches passées par
  `rspmTranches` du résultat, la seconde prend le reste des arrondis (lignes = total affiché).
  Bulle « Revenu imposable » au réel (§ 9.id) : recettes − charges − cotisations déductibles (− les
  déductions listées dessous), avec les chiffres du médecin, affiché seulement s'il retombe sur le
  revenu imposable à l'euro près. Le Super-Net n'a pas de calcul chiffré : ses montants sont arrondis
  un à un et la somme manquerait la tuile d'un euro (§ 9.id).
  « Es-tu déjà au RSPM ? » (§ 9.gz) : sous les revenus, pour un remplaçant en mode Auto au-dessus
  de 19 000 € (`dejaRspm`, `oui` ou `non`, sans réponse par défaut). « Oui » : calcul au RSPM, à
  tout montant (on y reste au moins jusqu'au 31 décembre). « Non » : PAMC, sans fiche miroir. Sans
  réponse : PAMC et fiche miroir, comme avant. La plupart des remplaçants sont au RSPM avant de
  dépasser 19 000 € : la question remplace la parenthèse « déjà au RSPM ? Choisis-le avec
  « Modifier » » du résumé. Moteur (`shouldUseRspm`), formulaire (`isRspmEffectif`, choix du RID),
  résumé et fiche miroir lisent tous ce champ.
  Pli « Quand et comment tu paies » (§ 9.go) : frise de deux années (`cases` de chaque ligne :
  0 rien, 1 prélèvement habituel, 2 avec le rattrapage ; pas de jaune), montant dû par
  destinataire, et « Un exemple, avec tes chiffres » (`calculerExempleRattrapage` : revenus plus
  bas de 20 % les deux années d'avant ; Urssaf, retraite de base de la CARMF et impôt, jamais la
  complémentaire ni l'ASV, qui ne se régularisent pas). Les lignes de l'exemple sont connues à
  l'ouverture, seuls les montants arrivent : le pli ne change pas de hauteur.
  Début d'activité et réductions de la CARMF (§ 9.fx). Champ `debutActivite` (`non`, `premiere`,
  `deuxieme` ; l'ancienne situation CARMF `affilie_jeune` vaut `deuxieme`, lue par
  `debutActiviteDe`) : les deux premières années, complémentaire à 0 € et ASV d'ajustement sur la
  base forfaitaire (19 % du PASS), pas de CURPS la 1re ; les cotisations affichées sont celles payées
  pour l'année (tableau de la CARMF), et la conclusion annonce la complémentaire de la 3e année
  (`complementaireCarmfPleine`). 1re année en PAMC : cotisations provisionnelles calculées par le
  modèle (`calculerProvisionnelPremiereAnnee`, entreprise créée dans l'année ; témoins CARMF 2026 :
  3 437 € en secteur 1, 7 710 € en secteur 2), bloc `PremiereAnneeCard` (prélevé, dû, à payer
  l'année suivante). Dispense partielle de la complémentaire : appliquée par `simulerRegime` après
  l'impôt, au taux du barème lu sur `revenusImposablesDuMedecin` (bénéfices exonérés comptés, par
  prudence). ASV proportionnelle : remplace la part forfaitaire seule (l'ajustement reste), si elle
  coûte moins (`economieAsvDe`). Les suggestions de la conclusion appellent ces mêmes fonctions :
  le taux et le montant annoncés sont ceux qu'applique la case ; ne pas les recalculer à part.
  « Estimer mes charges » (§ 9.gd) : pli sous le champ des charges (`EstimateurCharges.tsx`),
  barème kilométrique (arrêté du 27 mars 2023) et limites des repas (BOFiP, 2025 et 2026) dans
  `src/lib/simulateur/fraisPros.ts` ; aucun montant pré-rempli ailleurs. Un nouveau barème
  kilométrique ou de nouvelles limites de repas (chaque février) : mettre à jour ce module et les
  textes qui les citent (pied du pli, articles du blog).
- `/guide-declarations/calculette` → `src/components/calculette/CalculetteApp.tsx`,
  100 % local (moteur `src/lib/calc/dsPamc.ts`), persistance localStorage. Nom (§ 9.in, décision
  du propriétaire) : « HippoCalc » à l'écran et dans `name` du JSON-LD, « Calculette fiscale » dans
  le menu, le pied, `/outils` (§ 9.il) et `alternateName`. `lastmod` : `CALCULETTE_LAST_UPDATED_ISO`
  (`src/lib/pages-lastmod.ts`), à relever quand un texte de la page ou de l'îlot, ou un calcul du
  moteur, change ; jamais pour un habillage. Habillage DA
  (§ 9.el) : `.calc` de `src/styles/calculette.css` (page seule), posée sur la racine de
  l'îlot et sur ce que Radix rend dans `<body>`. Les `.tsx` gardent leurs utilitaires ;
  leurs couleurs sont recouvertes une par une dans cette feuille : une nouvelle classe de
  couleur dans un `.tsx` s'y ajoute, sinon elle sort dans l'ancienne palette.
  La page dit « Rien n'est envoyé » (§ 9.im). La racine de l'îlot et le `<Toaster>` portent
  `ph-sensitive` : l'autocapture garde le clic sans aucun texte (`ph-no-capture`
  supprimerait tout le clic). Cette classe ne masque pas les attributs : aucun montant
  calculé dans un `aria-label`, un `title`, un `data-*` ou un `style`. Un montant affiché
  dans un portail (bulle, liste, dialogue) reçoit `ph-sensitive` sur son contenu.
  `verify-site.mjs` (« 4 vicies ») garde les deux classes.
  Impression (§ 9.es) : le dernier bloc de la feuille, `@media print`, le seul hors de
  `@media screen`. Il retire tout ce qui n'est ni le titre, ni les résultats, ni
  l'avertissement de fin, et met les résultats sur deux colonnes : les quatorze exemples
  tiennent sur une page A4 dans l'état par défaut, plis de détail ouverts compris (deux
  pages pour les plus longs avec « Tout afficher », ou en format Letter). Un nouveau bloc
  de la page (section, bandeau, élément fixe) s'ajoute à sa liste, sinon il s'imprime
  (une bulle d'aide ou une liste restée ouverte y est : `[data-radix-popper-content-wrapper]`) ;
  les règles de la page sont scopées, d'où ses `!important`. Vérifier par `page.pdf()` (nombre de pages) et
  `page.emulateMedia({ media: 'print' })`.
- `/guide-declarations` → îlots `BoussoleWizard` et `BoussoleSearchIsland` + sections
  statiques, données `src/data/boussoleData.ts`. Habillage DA (§ 9.el) : classes `gd-*` de
  `src/styles/guide.css`, servie au hub et aux trois pages filles (`GuideSousPage.astro`) ;
  plus de classe utilitaire dans `src/components/guide/`, sauf `FormattedText.tsx`
  (recouvert par la feuille). La barre de recherche reste enfant direct de `<main>` : elle
  est collante sur toute la page ; la boussole se place d'après `[role="search"]` et le
  premier `<h3>` de sa fiche.
- Les îlots sont SSR-és au build (leur HTML est indexable) ; pas d'accès
  window/localStorage au rendu (uniquement useEffect/handlers). Pas de framer-motion.

## Le guide du remplaçant (PDF de `/guide`)

- Source et générateur : `outils/guide-remplacant/` (README). Le PDF ne se retouche jamais à la
  main : on modifie `pages.mjs` (contenu) ou `guide.css`, puis
  `node outils/guide-remplacant/construire.mjs --site`, qui refuse de déposer un PDF qui déborde.
- `/guide` reprend mot pour mot son sommaire et « L'essentiel en 7 règles » : une retouche de ces
  textes se fait aux deux endroits, et `GUIDE_REMPLACANT` (`src/lib/guide-remplacant.ts`) suit le
  nombre de pages et la date. Chaque chiffre a sa source dans `verification/` ; un nouveau
  millésime refait les montants avec le moteur du simulateur et repasse les relectures
  (MIGRATION.md § 9.he).

## Analytics & scripts tiers

- **PostHog** (`src/components/PostHog.astro`) : clé projet
  `phc_x3JYWa7EjhuuwVVBLyks74ud58ZmUppaC666QkmTUXox`, proxy first-party
  `https://t.hippodoc.fr`, persistance `memory` → `localStorage+cookie` après consentement.
- **Cotations** (§ 9.iv) : sous `/outils/cotations`, l'adresse porte les réponses du médecin (âge,
  relation). `caviarderEvenement` (`src/lib/caviardage-url.ts`, `before_send`) passe par `caviarderUrl`
  TOUTE propriété dont la valeur est une adresse http(s) (premier niveau, `$set`, `$set_once` ;
  `$session_entry_*` compris) : requête et fragment coupés sous `/outils/cotations`, jetons de connexion
  partout ; une adresse sans rien à retirer ressort identique au caractère près (séries continues). Le
  `scrub()` du script des tiers fait de même, et `horsMesure()` n'y charge ni gtag.js ni le pixel sur ces
  pages (test `caviardage-url.test.ts`, qui exécute le script extrait du fichier). Crisp, ouvert par
  « Signaler une erreur », reçoit l'adresse entière : accepté. Depuis § 9.iy, les réponses partent aussi à la
  fonction `/api/cotations/coter`, dans le corps d'un POST de même origine (jamais dans l'adresse ; aucun corps dans
  un journal ; PostHog ne voit pas les requêtes, l'enregistrement de session est coupé).
- **Instrumentation** : attributs `data-ph="landing_*"` (autocapture) et `data-track-*`
  sur les CTA — suivre la convention de nommage de la SPA source pour ne pas casser les
  insights PostHog existants.
- **GA4/Meta Pixel/Crisp** (`src/components/ThirdPartyScripts.astro`) : règle absolue —
  **rien ne se charge dans la fenêtre Lighthouse**. Crisp = première interaction
  uniquement ; gtag/pixel = première interaction OU load+6 s ; pixel gaté par le
  consentement (`localStorage['cookie-consent']`, valeurs `accepted`/`essential-only`,
  même clé que l'app). Bannière cookies incluse ; « Préférences cookies » au footer.
  Crisp ne se charge qu'à un clic explicite : sur la bulle, ou sur un lien qui porte
  `data-ouvre-chat` (§ 9.gu, § 9.gw : l'offre des internes de `/tarifs`, de l'accueil et de
  `/faq` ; § 9.il : « Dis-le-nous » de `/outils`, `outils_suggestion_chat`). Deux liens `.lien` dans une même phrase : leurs zones de toucher de 44 px se
  recouvrent sur deux lignes qui se suivent (règle dans `accueil/Tarifs.astro`). Un tel
  lien garde un vrai `href` (une adresse e-mail) : c'est ce qu'il fait sans script. Ne
  jamais brancher l'ouverture du chat sur un geste passif (défilement, survol, arrivée) :
  `verify-site.mjs` le refuse. Le script en ligne est sur toutes les pages : le retoucher
  change le HTML de toutes, à prouver « identiques à ce bloc près ».
- **Calendly** : liens directs (`calendly.com/hippodoc/decouverte-d-hippodoc`), jamais le widget.

## Vérification avant push

1. `npm run build` (124 pages au 13 décembre 2026, dont 121 dans le sitemap : une de plus par
   nouvel article) puis `node scripts/verify-site.mjs`.
1 bis. Pour prouver qu'un changement ne touche que ce qu'il doit : garder le `dist/` d'avant, puis
   `node scripts/comparer-builds.mjs <avant> dist` (options `--sans=<blocs>`, `--renommes` ; en-tête
   du script, et « Changements datés »).
2. Si les îlots ont changé : test navigateur (le pattern Playwright est dans l'historique
   de session ; Chromium : `/opt/pw-browsers/chromium`).
3. Lighthouse local si perf touchée : `npx serve dist -l 4321` +
   `npx lighthouse http://localhost:4321/ --chrome-flags="--headless --no-sandbox"`.
   `npx serve` sert en HTTP/1.1 : sur les pages à deux feuilles bloquantes (outils, guide,
   comparatif, pages légales), FCP et LCP y sortent 0,15 à 0,3 s plus hauts que sur Vercel
   (HTTP/2, où l'écart disparaît). Ne pas le lire comme une régression (§ 9.en).
3 bis. Si `src/lib/simulateur/urssaf.ts` a changé : `node scripts/controle-modele-urssaf.mjs`.
3 ter. Si `outils/cotations/` ou `src/lib/cotations/` a changé : `npm run test:cotations`, puis
   `node outils/cotations/assembler.mjs --sec` (et `npm run test:cotations:lourd` quand les fiches changent).
   Si l'îlot ou les routes de `src/pages/api/cotations/` ont changé : essayer la fonction construite en local
   (« Le calcul sur le serveur », plus haut), réseau bridé compris.
4. Moteur de Safari (WebKitGTK 2.52 ; absent d'un conteneur neuf :
   `apt-get install -y webkit2gtk-driver`, puis `pip install selenium` ; si Selenium manque, piloter
   `/usr/bin/WebKitWebDriver` par son protocole HTTP, mêmes capacités), dès qu'une feuille change :
   servir `dist` en local, puis
   `WEBKIT_DISABLE_COMPOSITING_MODE=1 xvfb-run -a -s "-screen 0 1600x1400x24" python3 -I script.py`.
   Dans le script : `Options().binary_location = '/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser'`,
   `add_argument('--automation')`, `webdriver.WebKitGTK(options=…, service=Service('/usr/bin/WebKitWebDriver'))`.
   Sans `WEBKIT_DISABLE_COMPOSITING_MODE`, le flou d'arrière-plan est peint (pour regarder la
   pastille) ; `add_argument('--features=-CSSUnprefixedBackdropFilter')` émule un Safari d'avant
   18. La fenêtre ne descend pas sous 447 px : en dessous, charger la page dans un `<iframe>`
   de même origine à la largeur voulue. Ce n'est ni Safari ni un iPhone (polices, barres
   d'iOS, tactile) ; mesurer `innerWidth` réel. Comparer chaque page à Chromium (§ 9.ep).

## Recherche d'audience

Le corpus `hippodoc-corpus/` contient la demande réelle des médecins libéraux
(94 questions, 958 réponses). **Il n'est pas dans ce dépôt** : le propriétaire le
fournit à part. Quand il est fourni, lire `hippodoc-corpus/carte-de-la-demande.md`
avant toute décision éditoriale, et respecter `hippodoc-corpus/CLAUDE.md` — le corpus
est une boussole, jamais une source de texte.
