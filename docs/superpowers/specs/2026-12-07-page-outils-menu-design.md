# Page « Outils gratuits » et nouveau menu — conception

Date : 7 décembre 2026. Chantier 1 de la boîte à outils publique d'hippodoc.fr.
Maquettes dans `2026-12-07-page-outils-menu/` : rendues avec le vrai en-tête, le vrai pied et
les feuilles du site, mais jetables, et antérieures aux relectures (§ 9). Là où elles diffèrent
de ce document, le document l'emporte (filtre « Je suis », pastilles de profils, lignes
« Bientôt » dans les groupes, deux boutons jaunes, « Tous les outils » en tête du tiroir).

## 1. L'intention

Le propriétaire (médecin, fondateur d'Hippodoc) veut une boîte à outils publique pour **tous les
médecins** : internes, remplaçants, installés, et retraités qui reprennent une activité. Ses mots :
« premium, stylé, intuitif, complet, pertinent et à jour ». Il en attend deux choses :

- **De la valeur** : qu'un médecin qui cherche une réponse pratique sur son exercice la trouve chez
  Hippodoc, gratuitement et sans compte.
- **Du trafic par Google** : « chercher en gros tout ce qui ferait emmener de la visite sur notre
  site ».

Il veut aussi que le menu ne devienne pas « un foutoir », et il l'a dit dès le départ : il faut le
réorganiser maintenant, avant que les outils s'ajoutent. Sur le menu, sa consigne : pas de
redondance (sauf si elle sert), se mettre à la place de ceux qui arrivent, rester intuitif et pas
dense. Il a validé la conception à condition qu'elle passe par un avis SEO senior et un avis
webdesigner senior (§ 9).

### Décisions déjà prises par le propriétaire

- **Territoire A** : l'exercice et l'argent du médecin seulement (cotations, contrats,
  cotisations, impôts, installation, revenus). **Pas de calculateurs cliniques** (scores, DFG,
  terme, vaccins) : MDCalc et Antibioclic tiennent ce terrain, une erreur peut nuire à un patient,
  et ces visiteurs ne sont pas des clients.
- **Ordre des chantiers** : 1. cette page et le menu ; puis les outils, dans cet ordre :
  cotations, générateur de contrat de remplacement, « Combien gagne un médecin ? », cumul
  emploi-retraite, forfait médecin traitant et ROSP. Plus tard : aides à l'installation,
  indemnités en cas d'arrêt, indemnités kilométriques.
- **Adresses** : la page vit sur `/outils` ; les outils existants gardent la leur ; les nouveaux
  s'installent sous `/outils/…`.
- **Direction B, « par besoin »** pour la page (pas la vitrine à grandes cartes A).
- **Le menu** : il m'a laissé le choix (« Go ce qui te paraît le plus cohérent et pertinent »).
  J'ai pris la liste déroulante « Outils gratuits ▾ » suivie d'un lien « Blog » ; « Ressources »
  disparaît (§ 6).

### Ce qui fonde ces choix

- **Volumes de recherche mensuels en France** (Google Ads, Keyword Planner, décembre 2026) :
  ccam 9 900, ngap 2 900, cotation ECG 1 600, frottis 720, APC 480 ; salaire médecin
  généraliste 6 600, salaire interne 3 600 ; urssaf médecin remplaçant environ 1 000 ; contrat de
  remplacement 320 (+ 260 « … médecin ») ; rosp 880 ; forfait médecin traitant 260 ; cumul
  emploi-retraite (médecin) 260. « outils médecin » : 210, surtout au sens d'instruments.
- **PostHog, 30 jours, www.hippodoc.fr** : trois publics. Les abonnés arrivent par l'accueil pour
  se connecter (« Connexion » : 523 clics sur ordinateur, environ 395 sur téléphone). Les médecins
  venus de Google arrivent sur un article (662 visites), le simulateur (209) ou le guide des
  déclarations (109). Les curieux cliquent Tarifs (105), Comment ça marche (89), Pour qui (68).
  Le reste du menu : Simulateur environ 140, Blog 78, Guide du remplaçant 59, Guide des
  déclarations 48, FAQ 16, Calculette 10.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
1. Une page `/outils`, belle, courte et rapide, qui range les outils gratuits par besoin, prouve
   que chacun est complet et à jour, et sert de porte d'entrée aux suivants.
2. Un menu où chaque lien n'apparaît qu'une fois, dans le même ordre sur ordinateur et sur
   téléphone, qui accueillera vingt outils sans s'allonger.
3. Les 33 fiches « licence de remplacement » (en ligne depuis le 3 décembre, liées aujourd'hui
   par 34 pages seulement) reçoivent un lien depuis toutes les pages.
4. Une règle d'adresses fixée pour les outils suivants, avant la première page (§ 7).

**Non-objectifs (chantier 1)**
- Construire les nouveaux outils (cotations, contrat…) : chantiers suivants, chacun sa conception.
- Calculateurs cliniques.
- Compte, inscription ou e-mail pour utiliser un outil ; « Me prévenir ».
- Filtre « Je suis » et recherche dans la page (le filtre reviendra vers dix outils en ligne).
- Changer l'adresse, le fil d'Ariane ou le JSON-LD des pages d'outils existantes.

**Anti-objectifs (ce qui ferait échouer le chantier, même si tout « marche »)**
- Une page qui a l'air vide, pas finie ou qui promet plus qu'elle ne donne (« premium » est le
  premier mot du propriétaire) : aucune ligne morte, aucun outil annoncé qui n'est pas en chantier.
- Un même lien à deux endroits du menu, ou rangé différemment sur ordinateur et sur téléphone.
- Perdre des visites du simulateur (deuxième lien du menu, troisième page d'arrivée).
- La page `/outils` qui concurrence `/simulateur` sur Google.
- Ajouter du JavaScript client, ou casser un invariant de `CLAUDE.md`.
- Un texte qui promet un gain.

## 3. Contraintes (de `CLAUDE.md`, à respecter telles quelles)

- **Adresses figées**, sans barre finale.
- **Zéro JS client.**
- **DA 2026, sans classe Tailwind** : `da-fond`, un premier bloc « ciel », des feuilles `.band`,
  styles dans le `<style>` de la page ou une feuille `src/styles/outils.css`. Les pièges des
  `<style>` lus par Tailwind valent ici : vérifier après build que la feuille commune ne change
  de nom que pour la raison voulue (l'en-tête, le pied et la liste déroulante changent `da.css`).
- **Contrat SEO** : `BaseLayout` (`title` < 60 caractères, `description` ~150, `path: '/outils'`),
  un seul `<h1>`, ≥ 150 mots dans le HTML brut, JSON-LD lisible ; `PARTAGE_PAGES` ;
  `STATIC_LASTMOD` ; `node scripts/verify-site.mjs` vert.
- **Mesure** : chaque élément cliquable porte un `data-ph` (ou le `data-track` de sa famille).
- **En-tête et pied** : `MESURE_ENTETE_PIED` change (l'empreinte est décidée ici) ; tout lien
  ajouté se mesure à 320, 360, 390, 600, 960, 1 024 et 1 180 px, police chargée et bloquée, et
  avec l'espacement de texte agrandi ; le tiroir doit tenir à 390 × 844 sans défiler.
- **Contenu** : tout texte nouveau ou modifié se signale dans `MIGRATION.md` § 9.
- **Chiffres** : aucun nombre écrit à la main ; chacun vient d'une constante ou des données.
- **WebKit** : la page et l'en-tête se vérifient dans le moteur de Safari, le cadre de la
  mascotte compris (`min-height: 0`).
- **Lighthouse ≥ 95** sur `/` (l'en-tête change sur toutes les pages).

## 4. Les approches

### Construction de la page
- **Retenue : page Astro statique + registre `src/data/outils.ts`.** Un tableau décrit chaque
  outil : id, titre, phrase, adresse, groupe, état (`en-ligne` ou `en-preparation`), profils
  (gardés pour le futur filtre), requête visée et page qui la porte (§ 7), preuve (§ 5). La page,
  son JSON-LD et le menu le lisent. Cohérent avec le reste du site (données dans `src/data/`).
- Écartée : un îlot React. Du JS pour une page de liens qui doit être indexée.
- Écartée : une collection de contenu Astro. Trop lourde pour une dizaine d'entrées sans texte
  long.

### Mise en page (choix du propriétaire)
- **A, vitrine** : une grande carte par outil avec un aperçu. Écartée par le propriétaire ; un
  seul aperçu en revient, celui du simulateur (§ 5).
- **B, par besoin** (retenue) : le simulateur en grande carte, puis des groupes en feuilles à
  lignes.

### Menu
- **M1, « Outils » + « Ressources »** : écartée. Deux listes déroulantes, et la frontière entre
  outil et ressource est floue.
- **M2, « Outils gratuits ▾ » + « Blog »** (retenue, confirmée par les deux relectures). Une
  seule liste déroulante ; le simulateur y est en tête, à un clic.
- **M3, « Outils gratuits » en lien simple** : écartée. Le simulateur passerait à deux clics.

## 5. La page `/outils`

Ordre : ciel (titre), feuille sable (simulateur, groupes), feuille de fin de liste (en
préparation et suggestions), questions, scène de fin.

### Haut de page (bloc ciel)
- Pastille : « Gratuits · sans compte · sources officielles ».
- `<h1>` : « Tes outils de médecin, gratuits et au même endroit » (`--h1-page`,
  `text-wrap: balance`). « Tous » est retiré tant que la page compte cinq outils.
- Chapô : une phrase qui ne nomme que ce qui est en ligne (cotisations, impôts, déclarations,
  licence de remplacement) et dit pour qui (internes, remplaçants, installés). Texte au plan.
- Mascotte : elle, pose « par ici » (`hippo-f-par-ici`, 804 × 1468), qui montre la feuille,
  rognée par le bas du ciel. `src/assets/partage/mascotte-f-par-ici.webp` en est déjà une copie ;
  la page en prend une copie dans `src/assets/` (règle « Mascotte, la bibliothèque »). Taille et
  palier d'apparition : mesurés, sous la règle du premier écran.
- **Règle du premier écran** : à 390 × 844, le bouton « Lancer le simulateur » est visible sans
  défiler (comme les trois prix de `/tarifs`). Ne pas allonger le haut sans le remesurer.

### Feuille sable
1. **Carte du simulateur** : surtitre « Le plus utilisé », titre « Simulateur Super-Net »,
   phrase « Ce qu’il te reste vraiment après URSSAF, CARMF et impôts, au RSPM ou en PAMC. Gratuit,
   en 2 minutes. », preuve « Barèmes 2026 vérifiés le … » (`SIMULATEUR_LAST_UPDATED_ISO`),
   bouton **jaune** « Lancer le simulateur » : le seul bouton jaune du corps de la page.
   À droite, l'aperçu qui dit ce que fait l'outil : 90 005 € encaissés, la part URSSAF, CARMF et
   impôts, puis la carte jaune « Super-Net 59 543 € » sur l'horizon et le soleil. **Tous les
   montants viennent de `src/data/demoAccueil.ts`** (`DEMO_ANNEE`, `DEMO_SUPER_NET`), décor
   `aria-hidden`. Sous 640 px, la carte se compacte (aperçu réduit au Super-Net, ou retiré) pour
   tenir la règle du premier écran.
2. **Groupes**, chacun un titre `<h2>`, une ligne d'explication, une feuille à lignes (filet
   entre deux lignes, ligne teintée au survol, anneau de focus tracé à l'intérieur, comme les
   feuilles de l'accueil). Chaque ligne : icône SVG, titre, phrase, **une preuve**, chevron. Le
   lien est sur le titre et s'étend à toute la ligne par `::after` (nom accessible = le titre).
   Pas de pastilles de profils : elles ressemblaient au filtre et appelaient le doigt.
   Au lancement, deux groupes :
   - **Contrats et démarches** — « Ce qu’il faut avant le premier jour. »
     - Licence de remplacement — « Ta fac, ton conseil de l’Ordre, les pièces et un e-mail prêt
       à envoyer. » — preuve : nombre de conseils et de facultés (`CONSEILS_LICENCE`).
     - Guide du remplaçant — « Licence, contrat, cotisations : l’essentiel en PDF. » — preuve :
       pages et édition (`GUIDE_REMPLACANT`).
   - **Cotisations et impôts** — « Ce que tu paies, et quand. »
     - Guide des déclarations — « Pose ta question, il te donne la case : 2035, 2042-C PRO,
       DSFU. » — preuve : nombre de questions (`boussoleData`).
     - Calculette fiscale — « Ta 2035 reportée case par case en 2042-C PRO et DSFU. » — preuve :
       à choisir au plan dans ce que le code établit (ex. le calcul reste dans le navigateur),
       jamais écrite sans l'avoir vérifiée.
   - « Coter et facturer » et « Revenus et carrière » n'apparaissent qu'avec leur premier outil
     en ligne. Ordre des groupes : coter, démarches, impôts, carrière, en gardant les non vides.
3. **Feuille de fin de liste**, une seule feuille :
   - **En préparation** : uniquement les outils dont le chantier est ouvert. Au lancement :
     Cotations et Contrat de remplacement (les deux suivants de l'ordre décidé). Titre et phrase
     courte, sans les termes très cherchés (ni « CCAM » ni « NGAP »), sans date. Lignes sans
     lien : ni chevron, ni teinte au survol, ni curseur de main ; texte en `--ink-2`, jamais
     grisé par opacité. Un outil y entre quand son chantier s'ouvre, en sort quand il est en
     ligne ; s'il n'est pas en ligne trois mois après, il en sort aussi.
   - **Il te manque un outil ?** : une phrase et un seul lien « Dis-le-nous », qui ouvre le chat
     (`data-ouvre-chat`, `href="mailto:contact@hippodoc.fr"`, comme l'offre des internes).
   - Une ligne vers l'article « 15 outils numériques du médecin généraliste »
     (`/blog/outils-numeriques-indispensables-cabinet`) pour qui cherche des outils de
     consultation : la page dit ainsi ce qu'elle n'est pas, et ne lui dispute pas la requête.

### Questions (feuille ciel, gabarit `.qa`)
Trois questions, dans le gabarit exigé par le contrôle « 4 septies » (`<details class="qa">`,
question dans `.qa-t`, réponse dans `.qa-in`, texte égal au `FAQPage`) :
- « Ces outils sont-ils vraiment gratuits ? » — oui, sans compte ; Hippodoc est proposé après le
  résultat, jamais avant.
- « D'où viennent les chiffres ? » — des sources officielles citées sur chaque outil (URSSAF,
  CARMF, impots.gouv.fr, BOFiP, Ordre des médecins), avec la date de vérification.
- « Qui fait ces outils ? » — l'équipe d'Hippodoc, fondée par un médecin ; lien vers
  `/qui-sommes-nous`.
Texte exact au plan, dans la voix du site. `PLANCHER_FAQ` passe de 100 pages et 601 questions à
101 et 604.

### Scène de fin
La scène `fin` des pages intérieures, celle de `/tarifs`, `/faq`, `/simulateur` (ciel, `--h2-fin`,
soleil qui se lève sur l'eau du pied ; texte devant le décor, halo après le dernier lien).
Titre « Et pour tout le reste, il y a Hippodoc », phrase de la maquette, bouton blanc
(`btn-line`) « Essayer 30 jours gratuits » vers `https://app.hippodoc.fr/auth?tab=signup`, avec
`data-track="cta_signup_outils"` comme les autres boutons d'inscription (leurs entonnoirs PostHog
lisent `cta_signup_*`). Le jaune reste au simulateur ; l'essai jaune est déjà dans l'en-tête.

### SEO et données
- `title` : « Outils gratuits du médecin : impôts, cotisations, licence » (57 caractères, sans
  « simulateur » pour ne pas viser la requête de `/simulateur`, dont le titre dit déjà
  « Simulateur revenus médecin gratuit »). `description` : ~150 caractères. La page n'a pas de
  requête de tête : son rôle est la navigation et le maillage.
- JSON-LD : `CollectionPage`, `ItemList` des outils **en ligne** (nom, adresse), `BreadcrumbList`
  (Accueil › Outils gratuits), `FAQPage`. Ne pas y recopier de `WebApplication` : le simulateur et
  la calculette ont déjà le leur. Pas de résultat enrichi attendu.
- `PARTAGE_PAGES['/outils']` : `{ libelle: 'Outils gratuits', titre: 'Tes outils de médecin,
  gratuits et au même endroit', fond: 'ciel', pose: 'f-par-ici' }` ; regarder la planche
  (`node scripts/apercu-partage.mjs`).
- `OUTILS_LAST_UPDATED_ISO` dans `pages-lastmod.ts` et `STATIC_LASTMOD` : la date du dernier
  changement de la liste ou du texte, jamais celle du build. Le changement d'en-tête ne touche le
  `lastmod` d'aucune autre page.
- Ajouter `/outils` à `llms.txt` (`src/pages/llms.txt.ts`).
- Mesure (`data-ph`, préfixe de la page comme `licence_*`, `tarifs_*`) : `outils_simulateur`,
  `outils_outil_<id>` par ligne, `outils_suggestion_chat`, `outils_article_outils_numeriques`.

## 6. Le menu, le tiroir et le pied

Voir `7-menu-avec-liste.jpg` et `9-menu-telephone.jpg` (sous réserve des écarts listés en tête).

### Barre (ordinateur, à partir de 960 px)
`Comment ça marche · Pour qui · Tarifs · Outils gratuits ▾ · Blog`, puis Connexion et Essai,
inchangés. Même nombre d'entrées qu'aujourd'hui, texte un peu plus court : plus d'air à 960 px,
à confirmer par la mesure. « Blog » porte `hd-mot`. Vérifier aussi, à la même mesure, que
« Simulateur » tiendrait à la place de « Pour qui » (le repli prévu plus bas).

**Liste « Outils gratuits »** (mécanique actuelle de `hd-res`) :

| Ligne | Explication | `data-ph` |
|---|---|---|
| Simulateur Super-Net | Ce qu’il te reste vraiment, en 2 minutes | `landing_nav_simulateur` (gardé) |
| Guide des déclarations | 2035, 2042-C PRO, DSFU : la bonne case | `landing_resource_guide-declarations` (gardé) |
| Licence de remplacement | Ton conseil de l’Ordre, fac par fac | `landing_resource_licence-remplacement` (nouveau) |
| Guide du remplaçant | PDF offert : licence, contrat, cotisations | `landing_resource_guide-remplacant` (gardé) |
| Tous les outils › | ne nomme que des outils en ligne (la calculette, au lancement) | `landing_resource_outils` (nouveau) |

Bouton : « Outils gratuits », `data-ph="landing_nav_outils"` (remplace `landing_nav_resources`).
« Blog » en lien de la barre garde `landing_resource_blog`.

**Accessibilité de la liste** : aujourd'hui `.hd-res-pop` est en `visibility: hidden` hors survol
et focus ; un lecteur d'écran qui lit à la flèche n'atteint pas ses liens, et le simulateur y
entre. Le panneau se cache donc par `opacity: 0` et `pointer-events: none` : ses liens restent
lus, et le focus sur l'un d'eux ouvre le panneau (`:focus-within`). Vérifier qu'aucun clic ne
tombe dans le panneau fermé, et dans WebKit. Échap ne le ferme pas (sans script) : défaut déjà
présent, noté dans `MIGRATION.md`.

Page en cours : `aria-current="page"` sur le lien exact, comme aujourd'hui ; le bouton prend
`is-current` sur `/outils`, `/simulateur`, `/guide-declarations` et ses pages,
`/licence-remplacement` et ses fiches, `/guide`.

### Tiroir (sous 960 px)
- En haut, inchangés : la copie de la pastille, puis la carte du simulateur (même `data-ph`).
- Feuille 1, lignes simples : Comment ça marche · Pour qui · Tarifs · Blog.
- Étiquette « Outils gratuits », feuille 2, lignes à explication, **dans l'ordre de la liste de
  l'ordinateur** : Guide des déclarations · Licence de remplacement · Guide du remplaçant · Tous
  les outils.
- En bas, inchangés : « Essai gratuit 30 jours », « Déjà un compte ? Se connecter ».
- Une ligne à deux étages de moins qu'aujourd'hui : le tiroir raccourcit ; le remesurer quand
  même à 390 × 844.
- `data-ph` : ceux de la barre préfixés par `phMobile` (`landing_mobile_…`), comme aujourd'hui.

### Pied
Trois colonnes, comme aujourd'hui (la marque passe à gauche à partir de 1 180 px) :
- **Produit** : Comment ça marche · Pour qui · Tarifs · FAQ · Comparatif des logiciels.
- **Outils gratuits** (même mot que la barre) : Simulateur Super-Net · Guide des déclarations ·
  Calculette fiscale · Licence de remplacement · Guide du remplaçant (PDF) · Tous les outils.
  Au-delà de sept liens, n'y garder que les plus utilisés et « Tous les outils ».
- **À propos** : Qui sommes-nous ? · Blog · e-mail · téléphone.
`data-ph` existants gardés ; nouveaux : `landing_footer_outils`,
`landing_footer_licence-remplacement`.

### Ce qui part du menu, et où cela reste
- **FAQ** (16 clics en 30 jours) : reste dans le pied (Produit) et sur `/tarifs`.
- **Calculette** (10 clics) : reste dans le pied, dans les pages du guide des déclarations et
  sur `/outils`.
- Séries PostHog arrêtées : `landing_nav_resources`, `landing_resource_calculette`,
  `landing_resource_faq` et leurs versions `landing_mobile_…`. À noter dans `MIGRATION.md` avec la
  date, comme les `id` retirés de l'accueil.

### Avant et après la mise en ligne
- **Base relevée avant la mise en ligne** (30 jours), sur www.hippodoc.fr :
  - PostHog : clics `landing_nav_simulateur` (ordinateur) et `landing_mobile_nav_simulateur`
    (téléphone) ; clics vers `/simulateur` depuis une autre page du site (tout lien dont
    l'adresse est `/simulateur`, en-tête compris), séparés ordinateur et téléphone ;
    simulations lancées. Relevée le 7 décembre 2026 : `MIGRATION.md` § 9.il.
  - Search Console (28 jours) : clics, impressions, position de `/simulateur`,
    `/guide-declarations*`, la calculette, `/licence-remplacement*`, `/faq`.
- **Le chiffre qui décide** : les clics vers `/simulateur` depuis une autre page du site, sur
  ordinateur (base : 110 en 30 jours, dont 87 depuis l'en-tête ; le téléphone garde la carte
  du simulateur en tête du tiroir). Changé pendant la construction (7 décembre 2026) : les
  arrivées comptées par le référent (`$referrer`), prévues d'abord, ne voyaient que 13 venues
  du site, parce que posthog-js garde le premier référent de la visite (souvent Google).
  La série `landing_nav_simulateur` seule baissera par construction (le lien passe de la
  barre à la liste) : elle éclaire, elle ne décide pas.
- **Le seuil** : − 20 % sur 30 jours par rapport à la base, avec les simulations lancées sur
  ordinateur qui baissent aussi (base : 274). Alors « Simulateur » reprend dans la barre la place de « Pour qui » (le moins
  cliqué), et quitte la liste.
- **Après** : comparaison à 30 jours (PostHog) et à 28 et 56 jours (Search Console) ; demander
  l'indexation de `/outils` et de `/licence-remplacement` dans Search Console le jour même.
  Le plan programme le rappel à 30 jours.

## 7. Règle d'adresses et de requêtes pour les outils suivants

Décidée maintenant, parce que les adresses se figent dès la première page.
- Un outil vit sous `/outils/<outil>` ; ses pages, sous `/outils/<outil>/<page>`.
- Les noms d'adresse sont des mots français en clair, sans code, tarif, année, ni « ngap » ou
  « ccam » (les codes et les prix changent, un acte en mêle plusieurs) : codes et montants vont
  dans le titre, le `<h1>` et le texte.
- Cotations (chantier 2, à confirmer dans sa conception) : `/outils/cotations` et une page par
  acte, `/outils/cotations/<acte>` (`ecg`, `frottis`, `visite-a-domicile`…).
- « Combien gagne un médecin ? » (chantier 3) : une adresse par profil (généraliste, interne…),
  pas une page à onglets : deux requêtes fortes ne se rangent pas sur une seule adresse.
- ROSP (chantier 5) : vérifier ce que la convention médicale de 2024 en fait avant de mettre
  « rosp » dans une adresse.
- Une requête visée, une page qui la porte : le registre note pour chaque outil sa requête et
  les articles qui la touchent déjà, à départager avant de construire
  (`salaires-medecins-remplacants`, `signer-contrat-remplacement`, `tout-comprendre-urssaf`).
- Quand la première page `/outils/…` paraît, son fil d'Ariane est Accueil › Outils gratuits ›
  outil, et les outils existants passent au même fil à ce moment-là.

## 8. Mes décisions (à vérifier en lisant)

1. **Liste déroulante « Outils gratuits ▾ » + « Blog »** (M2), « Ressources » retirée ; ordre de
   la barre gardé (Tarifs au milieu, pas à côté de l'essai).
2. **Pas de filtre « Je suis » au lancement** (il ne masquait presque rien et prenait le premier
   écran du téléphone) ; il revient vers dix outils en ligne.
3. **Une preuve par ligne, tirée des données**, au lieu des pastilles de profils ; l'aperçu
   chiffré du simulateur revient de la direction A.
4. **« En préparation » réduit aux chantiers ouverts** (cotations, contrat), dans une seule
   feuille avec « Il te manque un outil ? » ; pas de « Me prévenir ».
5. **`<h1>` « Tes outils de médecin, gratuits et au même endroit »** et `title` sans
   « simulateur ».
6. **Un seul bouton jaune dans la page** (le simulateur) ; l'essai en `btn-line` dans la scène
   de fin.
7. **Pied en Produit / Outils gratuits / À propos**, FAQ dans Produit, Blog dans À propos.
8. **Liste déroulante cachée par opacité** au lieu de `visibility`, pour les lecteurs d'écran.
9. **Les liens qui changent de place gardent leur `data-ph`** (continuité des séries PostHog).
10. **Les pages d'outils existantes ne changent pas** pendant ce chantier (fil d'Ariane,
    JSON-LD).
11. **Le repli prévu** si les clics vers `/simulateur` depuis les autres pages du site, sur
    ordinateur, baissent de 20 % (simulations sur ordinateur en baisse aussi) : « Simulateur » à la place de
    « Pour qui » (§ 6 ; chiffre changé pendant la construction, le référent ne voyait presque
    rien).
12. **Un lien de `/outils` vers l'article « 15 outils numériques du médecin généraliste »**, et
    une phrase de l'article vers `/outils` (contenu modifié, signalé dans `MIGRATION.md`, sans
    changer sa date de mise à jour).

## 9. Les relectures, et ce qu'elles ont changé

- **Relecteur de construction** : la fin de page (scène `fin` des pages intérieures, et
  `data-track="cta_signup_outils"`) ; le chiffre et le seuil qui décident du sort du simulateur
  dans la liste.
- **SEO senior** : approuve le changement de menu (lien vers la licence depuis tout le site,
  pertes faibles sur la FAQ et la calculette, liens de la liste présents dans le HTML). A fait
  ajouter : la règle d'adresses (§ 7), un `title` sans « simulateur », la requête par outil dans
  le registre, la base Search Console, `llms.txt`, le `lastmod` piloté par la liste, la limite de
  la feuille « En préparation ». Hors chantier, noté : le fil d'Ariane écrit « Accueil » avec une
  barre finale sur `/simulateur` et sans sur `/licence-remplacement` ; la calculette s'appelle
  « HippoCalc » dans son JSON-LD et « Calculette fiscale » ailleurs ; `/guide-declarations/calculette`
  n'a pas de `lastmod` dans le sitemap. Plus tard : un `@id` par outil, que l'`ItemList` citera.
- **Webdesigner senior** : approuve B et M2. A fait changer : le filtre reporté, les preuves au
  lieu des pastilles, l'aperçu du simulateur, la règle du premier écran, la feuille
  « En préparation » réduite et fusionnée, un seul jaune, le même ordre sur téléphone et
  ordinateur, « Outils gratuits » comme titre de colonne du pied, la liste déroulante lisible par
  les lecteurs d'écran, le lien étendu depuis le titre. Écarté : Tarifs en dernier dans la barre
  (gardé au milieu : la barre se lit « ce qu'est Hippodoc », puis « ce qui est gratuit »).

## 10. Ce qui reste au plan

- Textes définitifs (chapô, description, réponses des questions, lignes de fin de liste, phrase
  de l'article), signalés dans `MIGRATION.md` § 9.
- La preuve de la calculette, établie dans le code.
- Icônes SVG des lignes (traits ronds, comme les chevrons de l'en-tête).
- Mesures de l'en-tête, du tiroir et de la page aux largeurs listées, dans Chromium et WebKit.
- Mise à jour de `MESURE_ENTETE_PIED`, `PLANCHER_FAQ`, des commentaires de `Header.astro` et
  `Footer.astro`, de `CLAUDE.md` (contenu du menu et du pied, compte des pages : 116 au build,
  113 dans le sitemap) ; nouvelle sous-section de `MIGRATION.md`.
- Contrôles à ajouter à `verify-site.mjs` si utiles (une ligne de la page par outil en ligne du
  registre, aucun lien dans « En préparation »).
