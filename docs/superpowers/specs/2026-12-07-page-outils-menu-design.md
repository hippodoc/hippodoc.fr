# Page « Outils gratuits » et nouveau menu — conception

Date : 7 décembre 2026. Chantier 1 de la boîte à outils publique d'hippodoc.fr.
Maquettes retenues dans `2026-12-07-page-outils-menu/` (rendues avec le vrai en-tête, le vrai
pied et les feuilles du site ; ce sont des maquettes jetables, pas du code à reprendre).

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
dense.

### Décisions déjà prises par le propriétaire

- **Territoire A** : l'exercice et l'argent du médecin seulement (cotations, contrats,
  cotisations, impôts, installation, revenus). **Pas de calculateurs cliniques** (scores, DFG,
  terme, vaccins) : MDCalc et Antibioclic tiennent ce terrain, une erreur peut nuire à un patient,
  et ces visiteurs ne sont pas des clients.
- **Ordre des chantiers** : 1. cette page et le menu ; puis les outils, dans cet ordre :
  cotations, générateur de contrat de remplacement, « Combien gagne un médecin ? », cumul
  emploi-retraite, forfait médecin traitant et ROSP. Plus tard : aides à l'installation,
  indemnités en cas d'arrêt, indemnités kilométriques.
- **Direction B, « par besoin »** pour la page (pas la vitrine à grandes cartes A).
- **Le menu** : il m'a laissé le choix (« Go ce qui te paraît le plus cohérent et pertinent »).
  J'ai pris la liste déroulante « Outils gratuits ▾ » suivie d'un lien « Blog » ; « Ressources »
  disparaît (§ 4).

### Ce qui fonde ces choix

- **Volumes de recherche mensuels en France** (Google Ads, Keyword Planner, décembre 2026) :
  ccam 9 900, ngap 2 900, cotation ECG 1 600 ; salaire médecin généraliste 6 600, salaire
  interne 3 600 ; urssaf médecin remplaçant 1 900 ; contrat de remplacement 260 (et 320 sans
  « médecin ») ; forfait médecin traitant 260, ROSP 260, cumul emploi-retraite 260.
- **PostHog, 30 jours, www.hippodoc.fr** : trois publics. Les abonnés arrivent par l'accueil pour
  se connecter (« Connexion » : 523 clics sur ordinateur, environ 395 sur téléphone). Les médecins
  venus de Google arrivent sur un article (662 visites), le simulateur (209) ou le guide des
  déclarations (109). Les curieux cliquent Tarifs (105), Comment ça marche (89), Pour qui (68).
  Le reste du menu : Simulateur environ 140, Blog 78, Guide du remplaçant 59, Guide des
  déclarations 48, FAQ 16, Calculette 10.

## 2. Objectifs, non-objectifs, anti-objectifs

**Objectifs**
1. Une page `/outils`, belle et rapide, qui range tous les outils gratuits par besoin et sert de
   porte d'entrée aux suivants.
2. Un menu où chaque lien n'apparaît qu'une fois, où l'on distingue d'un coup d'œil « ce qu'est
   Hippodoc » et « ce qui est gratuit », et qui accueillera vingt outils sans s'allonger.
3. Les 33 fiches « licence de remplacement » (en ligne depuis le 3 décembre, dans aucun menu)
   entrent enfin dans le menu.

**Non-objectifs (chantier 1)**
- Construire les nouveaux outils (cotations, contrat…) : chantiers suivants, chacun sa conception.
- Calculateurs cliniques.
- Compte, inscription ou e-mail pour utiliser un outil.
- Recherche dans la page `/outils`, ou « Me prévenir » avec collecte d'e-mails.
- Changer l'adresse, le fil d'Ariane ou le JSON-LD des pages d'outils existantes.

**Anti-objectifs (ce qui ferait échouer le chantier, même si tout « marche »)**
- Une page qui a l'air vide ou pas finie (« premium » est le premier mot du propriétaire).
- Un même lien à deux endroits du menu, ou rangé différemment sur ordinateur et sur téléphone.
- Perdre des visites du simulateur (deuxième lien du menu, troisième page d'arrivée).
- Ajouter du JavaScript client, ou casser un invariant de `CLAUDE.md`.
- Un texte qui promet un gain, ou un outil annoncé comme disponible alors qu'il ne l'est pas.

## 3. Contraintes (de `CLAUDE.md`, à respecter telles quelles)

- **Adresses figées**, sans barre finale. `/outils` est neuve ; les outils existants gardent la
  leur (`/simulateur`, `/guide-declarations…`, `/licence-remplacement…`, `/guide`). Les futurs
  outils s'installeront sous `/outils/…`.
- **Zéro JS client** : le filtre est en CSS seul (radios et `:has()`).
- **DA 2026, sans classe Tailwind** : `da-fond`, un premier bloc « ciel », des feuilles `.band`,
  styles dans le `<style>` de la page ou une feuille `src/styles/outils.css`. Les pièges des
  `<style>` lus par Tailwind (mots qui sont des noms de classes) valent ici aussi : vérifier
  après build que la feuille commune ne change pas de nom à cause de la page.
- **Contrat SEO** : `BaseLayout` (`title` < 60 caractères, `description` ~150, `path: '/outils'`),
  un seul `<h1>`, ≥ 150 mots dans le HTML brut, JSON-LD lisible ; `PARTAGE_PAGES` ;
  `STATIC_LASTMOD` ; `node scripts/verify-site.mjs` vert.
- **Mesure** : chaque élément cliquable porte un `data-ph`.
- **En-tête et pied** : `MESURE_ENTETE_PIED` change (l'empreinte est décidée ici) ; tout lien
  ajouté se mesure à 320, 360, 390, 600, 960, 1 024 et 1 180 px, police chargée et bloquée, et
  avec l'espacement de texte agrandi ; le tiroir doit tenir à 390 × 844 sans défiler.
- **Contenu** : tout texte nouveau se signale dans `MIGRATION.md` § 9 (nouvelle sous-section).
- **WebKit** : la page et l'en-tête se vérifient dans le moteur de Safari (procédure « Vérification
  avant push »), le cadre de la mascotte compris (`min-height: 0`).
- **Lighthouse ≥ 95** sur `/` (l'en-tête change sur toutes les pages).

## 4. Les approches

### Construction de la page
- **Retenue : page Astro statique + registre `src/data/outils.ts` + filtre en CSS.** Un tableau
  décrit chaque outil (id, titre, phrase, adresse, profils, groupe, état). La page, le JSON-LD et,
  plus tard, le menu le lisent. Cohérent avec le reste du site (données dans `src/data/`) ; zéro JS.
- Écartée : un îlot React (filtre, animations). Du JS pour ce que `:has()` fait déjà, et un
  contenu qui doit être indexé.
- Écartée : une collection de contenu Astro. Trop lourde pour une dizaine d'entrées sans texte
  long.

### Mise en page (choix du propriétaire)
- **A, vitrine** : une grande carte par outil avec un aperçu de ce qu'il rend. Écartée par le
  propriétaire.
- **B, par besoin** (retenue) : le simulateur en grande carte, puis des groupes en feuilles à
  lignes. Plus sobre, plus rapide à parcourir, et tient mieux à vingt outils.

### Menu
- **M1, « Outils » + « Ressources »** : écartée. Deux listes déroulantes, et la frontière entre
  outil et ressource est floue (le guide des déclarations finissait dans l'une sur ordinateur, dans
  l'autre sur téléphone dans la première maquette).
- **M2, « Outils gratuits ▾ » + « Blog »** (retenue). Une seule liste déroulante ; le simulateur
  y est en tête, à un clic.
- **M3, « Outils gratuits » en lien simple** : écartée. Plus aucune liste déroulante, mais le
  simulateur passe à deux clics.

## 5. La page `/outils` (direction B)

Voir `3-page-B-par-besoin-ordinateur.jpg` et `4-page-B-par-besoin-telephone.jpg`. Écarts voulus
avec la maquette : voir « En préparation » plus bas.

### Haut de page (bloc ciel)
- Pastille : « Gratuits · sans compte · sources officielles ».
- `<h1>` : « Tous tes outils de médecin, au même endroit » (`--h1-page`, équilibré en
  `text-wrap: balance`).
- Chapô : « Cotations, contrat, licence, cotisations, déclarations : des outils faits par des
  médecins, pour les internes, les remplaçants et les installés. » *(à reprendre au lancement :
  cotations et contrat n'y sont pas encore ; voir « Mes décisions », 3)*.
- **Filtre « Je suis »** : Tous · Interne · Remplaçant · Installé. Un profil n'apparaît que si
  au moins un outil **disponible** le concerne : « Retraité » arrivera avec le cumul
  emploi-retraite. Radios natives dans un `fieldset` avec `legend` « Je suis », étiquettes en
  pastilles ; « Tous » coché par défaut. Un groupe dont aucune ligne ne reste visible disparaît
  avec son titre.
- Mascotte : elle, pose « par ici » (`hippo-f-par-ici`), qui montre les outils, rognée par le bas
  du ciel. Copiée dans `src/assets/` depuis la bibliothèque de l'application (règle « Mascotte, la
  bibliothèque ») ; `src/assets/partage/mascotte-f-par-ici.webp` en est déjà une copie. Taille et
  palier d'apparition au téléphone : à mesurer (voir `/tarifs`, mascotte à partir de 1 024 px).

### Feuille sable
1. **Carte du simulateur**, en tête, pour tous les profils sauf un filtre qui l'exclurait :
   surtitre « Le plus utilisé », titre « Simulateur Super-Net », phrase « Ce qu’il te reste
   vraiment après URSSAF, CARMF et impôts, au RSPM ou en PAMC. Gratuit, en 2 minutes. », bouton
   « Lancer le simulateur » (le jaune de la page), et à droite la carte jaune « Super-Net
   59 543 € » sur l'horizon et le soleil. **Le montant vient de `DEMO_SUPER_NET`
   (`src/data/demoAccueil.ts`)**, jamais écrit à la main ; décor `aria-hidden`.
2. **Groupes**, chacun un titre `<h2>`, une ligne, une feuille à lignes (filet entre deux lignes,
   ligne teintée au survol, anneau de focus à l'intérieur, comme les feuilles de l'accueil).
   Chaque ligne : icône SVG, titre, phrase, pastilles des profils, chevron ; toute la ligne est le
   lien. Au lancement, deux groupes ont des outils disponibles :
   - **Cotisations et impôts** — « Ce que tu paies, et quand. » : Calculette fiscale (« Ta 2035
     reportée case par case en 2042-C PRO et DSFU. ») ; Guide des déclarations (« Pose ta
     question, il te donne la case : 2035, 2042-C PRO, DSFU. »).
   - **Contrats et démarches** — « Ce qu’il faut avant le premier jour. » : Licence de
     remplacement (« Ta fac, ton conseil de l’Ordre, les pièces et un e-mail prêt à envoyer. ») ;
     Guide du remplaçant (« Licence, contrat, cotisations : l’essentiel en PDF. »).
   - « Coter et facturer » (« Le bon code, le bon montant. ») et « Revenus et carrière » (« Ce que
     tu gagnes, et ce qui change. ») n'apparaissent qu'avec leur premier outil disponible.
   - Ordre des groupes : celui de la maquette (coter, démarches, impôts, carrière), en ne gardant
     que les groupes non vides.
3. **En préparation** : une feuille à part, sous les groupes, titrée « En préparation », qui liste
   sans lien les outils annoncés : Cotations, Contrat de remplacement, Combien gagne un médecin ?,
   Cumul emploi-retraite, Forfait médecin traitant et ROSP (titre et phrase de la maquette, sans
   chevron, sans date). Le filtre s'y applique aussi. *(Décision à moi, voir § 7.)*
4. **« Il te manque un outil ? »** : une ligne et un lien « Dis-le-nous » qui ouvre le chat
   (`data-ouvre-chat`, `href="mailto:contact@hippodoc.fr"`, comme l'offre des internes).

### Questions (feuille ciel, gabarit `.qa`)
Trois questions, dans le gabarit exigé par le contrôle « 4 septies » (`<details class="qa">`,
question dans `.qa-t`, réponse dans `.qa-in`, texte égal au `FAQPage`) :
- « Ces outils sont-ils vraiment gratuits ? » — oui, sans compte ; Hippodoc est proposé après le
  résultat, jamais avant.
- « D'où viennent les chiffres ? » — des sources officielles citées sur chaque outil (URSSAF,
  CARMF, impots.gouv.fr, BOFiP, Ordre des médecins), avec la date de vérification.
- « Qui fait ces outils ? » — l'équipe d'Hippodoc, fondée par un médecin ; lien vers
  `/qui-sommes-nous`.
Le texte exact est à écrire au plan, dans la voix du site, sans chiffre qui ne soit pas sourcé.
`PLANCHER_FAQ` monte de 1 page et 3 questions (101 pages, 604 questions).

### Scène de fin
« Et pour tout le reste, il y a Hippodoc » et la phrase de la maquette, bouton « Essayer 30 jours
gratuits » vers `https://app.hippodoc.fr/auth?tab=signup`, comme la fin des autres pages
intérieures (même habillage que la scène de fin de `/licence-remplacement`).

### SEO et données
- `title` : « Outils gratuits pour médecins : simulateur, impôts, licence » (59 caractères ; le
  plan le vérifie). `description` : ~150 caractères, mot-clé d'abord.
- JSON-LD : `CollectionPage`, `ItemList` des outils **disponibles** (nom, adresse), `BreadcrumbList`
  (Accueil › Outils gratuits), `FAQPage`. Organization est injecté par `BaseLayout`.
- `PARTAGE_PAGES['/outils']` : `{ libelle: 'Outils gratuits', titre: 'Tous tes outils de médecin,
  au même endroit', fond: 'ciel', pose: 'f-par-ici' }` ; regarder la planche
  (`node scripts/apercu-partage.mjs`).
- `OUTILS_LAST_UPDATED_ISO` dans `pages-lastmod.ts` et `STATIC_LASTMOD`.
- Mesure (`data-ph`, préfixe de la page comme `licence_*`, `tarifs_*`) : `outils_simulateur`,
  `outils_outil_<id>` par ligne, `outils_filtre_<profil>` sur chaque étiquette,
  `outils_suggestion_chat`, `outils_essai`.

## 6. Le menu, le tiroir et le pied

Voir `7-menu-avec-liste.jpg` et `9-menu-telephone.jpg`.

### Barre (ordinateur, à partir de 960 px)
`Comment ça marche · Pour qui · Tarifs · Outils gratuits ▾ · Blog`, puis Connexion et Essai,
inchangés. À gauche ce qu'est Hippodoc, à droite ce qui est gratuit. Même nombre d'entrées
qu'aujourd'hui et un texte un peu plus court (« Outils gratuits » + « Blog » contre « Simulateur »
+ « Ressources ») : plus d'air à 960 px, à confirmer par la mesure. « Blog » porte `hd-mot`.

**Liste « Outils gratuits »** (même mécanique que l'actuelle `hd-res`, ouverte au survol et au
focus) :

| Ligne | Explication | `data-ph` |
|---|---|---|
| Simulateur Super-Net | Ce qu’il te reste vraiment, en 2 minutes | `landing_nav_simulateur` (gardé) |
| Guide des déclarations | 2035, 2042-C PRO, DSFU : la bonne case | `landing_resource_guide-declarations` (gardé) |
| Licence de remplacement | Ton conseil de l’Ordre, fac par fac | `landing_resource_licence-remplacement` (nouveau) |
| Guide du remplaçant | PDF offert : licence, contrat, cotisations | `landing_resource_guide-remplacant` (gardé) |
| Tous les outils › | Calculette fiscale et les outils à venir | `landing_resource_outils` (nouveau) |

Bouton : « Outils gratuits », `data-ph="landing_nav_outils"` (remplace `landing_nav_resources`).
« Blog » en lien de la barre garde `landing_resource_blog`.

Page en cours : `aria-current="page"` sur le lien exact, comme aujourd'hui ; le bouton prend
`is-current` sur `/outils`, `/simulateur`, `/guide-declarations` et ses pages,
`/licence-remplacement` et ses fiches, `/guide`.

### Tiroir (sous 960 px)
- En haut, inchangés : la copie de la pastille, puis la carte du simulateur (même `data-ph`).
- Feuille 1, lignes simples : Comment ça marche · Pour qui · Tarifs · Blog.
- Étiquette « Outils gratuits », feuille 2, lignes à explication : Tous les outils · Guide des
  déclarations · Licence de remplacement · Guide du remplaçant.
- En bas, inchangés : « Essai gratuit 30 jours », « Déjà un compte ? Se connecter ».
- Une ligne à deux étages de moins qu'aujourd'hui (cinq ressources devenues quatre outils, Blog
  passé en ligne simple) : le tiroir raccourcit ; le remesurer quand même à 390 × 844.
- `data-ph` : ceux de la barre préfixés par `phMobile` (`landing_mobile_…`), comme aujourd'hui.

### Pied
Trois colonnes, comme aujourd'hui (la marque passe à gauche à partir de 1 180 px) :
- **Produit** : Comment ça marche · Pour qui · Tarifs · FAQ · Comparatif des logiciels.
- **Gratuit** : Tous les outils · Simulateur Super-Net · Guide des déclarations · Calculette
  fiscale · Licence de remplacement · Guide du remplaçant (PDF) · Blog.
- **À propos** : inchangé.
`data-ph` existants gardés ; nouveaux : `landing_footer_outils`,
`landing_footer_licence-remplacement`.

### Ce qui part du menu, et où cela reste
- **FAQ** (16 clics en 30 jours) : reste dans le pied (colonne Produit) et sur `/tarifs`.
- **Calculette** (10 clics) : reste dans le pied, dans le guide des déclarations et sur `/outils`.
- Séries PostHog arrêtées : `landing_nav_resources`, `landing_resource_calculette`,
  `landing_resource_faq` et leurs versions `landing_mobile_…`. À noter dans `MIGRATION.md` avec la
  date, comme les `id` retirés de l'accueil.

### Après la mise en ligne
Comparer, sur 30 jours avant et après, les clics vers `/simulateur` depuis l'en-tête
(`landing_nav_simulateur` + `landing_mobile_nav_simulateur`) et les arrivées sur `/simulateur`.
Une baisse nette remet en question la place du simulateur dans la barre (M2 → lien direct
« Simulateur » gardé dans la barre).

## 7. Mes décisions (à vérifier en lisant)

1. **Liste déroulante « Outils gratuits ▾ » + « Blog »** (M2), « Ressources » retirée.
2. **Pied en Produit / Gratuit / À propos**, FAQ passée dans Produit.
3. **Les outils à venir dans une feuille « En préparation »**, sans lien ni date, plutôt que
   mélangés aux groupes avec une pastille « Bientôt » comme dans la maquette : les groupes ne
   contiennent que des lignes cliquables, et deux groupes (cotations, carrière) ne seraient faits
   que d'outils absents. Le chapô et l'explication de « Tous les outils » ne citent que ce qui est
   en ligne.
4. **« Retraité » n'apparaît dans le filtre qu'avec son premier outil disponible.**
5. **Pas de « Me prévenir »** (il faudrait collecter des e-mails) ; à la place, « Il te manque un
   outil ? » ouvre le chat.
6. **Trois questions sur la page**, pour le texte et le `FAQPage`.
7. **Noms de mesure** : les liens qui changent de place gardent leur `data-ph` (continuité des
   séries PostHog), même quand le nom ne dit plus l'endroit (`landing_resource_blog` dans la barre).
8. **Les pages d'outils existantes ne changent pas** (fil d'Ariane, JSON-LD) : pas de passage par
   `/outils` dans leur fil d'Ariane pendant ce chantier.

## 8. Ce qui reste au plan

- Textes définitifs (description, réponses des questions, phrase de la ligne « Il te manque un
  outil ? »), à signaler dans `MIGRATION.md` § 9.
- Icônes SVG des lignes (traits ronds, comme les chevrons de l'en-tête).
- Mesures de l'en-tête, du tiroir et de la page aux largeurs listées, dans Chromium et WebKit.
- Mise à jour de `MESURE_ENTETE_PIED`, `PLANCHER_FAQ` et des commentaires de `Header.astro` et
  `Footer.astro` ; nouvelle sous-section de `MIGRATION.md` ; mise à jour de `CLAUDE.md` (contenu
  du menu, compte des pages : 116 au build, 113 dans le sitemap).
- Vérifier que la feuille commune ne change de nom que pour la raison voulue (en-tête et pied).
