// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { unified } from '@astrojs/markdown-remark';
import remarkDirective from 'remark-directive';
import { remarkCallouts } from './src/lib/remark-callouts.mjs';
import { rehypeArticle } from './src/lib/rehype-article.mjs';
import { OPTIONS_ARTICLE } from './src/lib/article-options.mjs';
import { createHash } from 'node:crypto';
import blogMeta from './src/generated/blog-meta.json' with { type: 'json' };
import { COTATIONS_LAST_UPDATED_ISO, STATIC_LASTMOD } from './src/lib/pages-lastmod.ts';
import { themePath } from './src/lib/blog-themes.ts';
import { CONSEILS_LICENCE } from './src/data/licenceConseils.ts';
import { cotationsIndexees, cotationsPubliees, gardeDeLaBase } from './src/lib/cotations/publication.ts';
import { PAGES_ACTES, cheminDeLaPage } from './src/data/cotations/pages.ts';
import { lastmodDeLaPage } from './src/lib/cotations/pages.ts';
import { readdirSync, readFileSync } from 'node:fs';
import pkg from './package.json' with { type: 'json' };

/** lastmod par URL : articles = date réelle (pubDate/updatedDate). */
const BLOG_LASTMOD = new Map(
  Object.entries(blogMeta).map(([slug, m]) => [`/blog/${slug}`, m.updatedDate])
);

/* Pages statiques : elles n'avaient aucun `lastmod`, alors que /guide-declarations
   affiche « Mis à jour le … » et porte `dateModified`. Table dans
   src/lib/pages-lastmod.ts, partagée avec les pages elles-mêmes. */
/* Pages de liste (§ 9.bi) : /blog et les pages de thème (§ 9.fp ; les pages de série
   aussi, jusqu'à leur redirection en § 9.fq) changent à chaque PUBLICATION. Leur
   lastmod = date de publication la plus récente de leurs articles (pubDate, pas
   updatedDate : corriger un article ne change pas la liste, qui n'affiche que les
   dates de publication). */
const LIST_LASTMOD = new Map();
const plusRecente = (a, b) => (!a || b > a ? b : a);
for (const fichier of readdirSync('./src/content/blog').filter((f) => f.endsWith('.md'))) {
  const slug = fichier.replace(/\.md$/, '');
  const pub = blogMeta[slug]?.pubDate;
  const source = readFileSync(`./src/content/blog/${fichier}`, 'utf8');
  const theme = source.match(/^theme: "?([a-z-]+)"?$/m)?.[1];
  if (!pub) continue;
  LIST_LASTMOD.set('/blog', plusRecente(LIST_LASTMOD.get('/blog'), pub));
  if (theme) LIST_LASTMOD.set(themePath(theme), plusRecente(LIST_LASTMOD.get(themePath(theme)), pub));
}

/* La licence, fac par fac (§ 9.ia) : chaque fiche porte la date de son relevé ; l'accueil de la
   rubrique, le plus récent. */
const LICENCE_LASTMOD = new Map(CONSEILS_LICENCE.map((c) => [`/licence-remplacement/${c.slug}`, c.verifieLe]));
for (const c of CONSEILS_LICENCE) LICENCE_LASTMOD.set('/licence-remplacement', plusRecente(LICENCE_LASTMOD.get('/licence-remplacement'), c.verifieLe));

const LASTMOD = new Map([...BLOG_LASTMOD, ...Object.entries(STATIC_LASTMOD), ...LIST_LASTMOD, ...LICENCE_LASTMOD]);
/* Le moyeu des cotations : seulement quand ses pages sont publiées (garde de publication, CLAUDE.md « Les
   cotations ») ; un aperçu (`COTATIONS_APERCU=1`) les construit sans les mettre au sitemap. */
const COTATIONS_INDEXEES = cotationsIndexees();
if (COTATIONS_INDEXEES) {
  LASTMOD.set('/outils/cotations', COTATIONS_LAST_UPDATED_ISO);
  /* Les pages d'actes (tâche 7) : la plus récente des dates d'effet de leurs codes et de la date de leur
     texte (`lastmodDeLaPage`), jamais celle de la construction ; verify-site.mjs le vérifie. */
  const moteurCotations = JSON.parse(readFileSync('./src/data/cotations/moteur.json', 'utf8'));
  for (const p of PAGES_ACTES) LASTMOD.set(cheminDeLaPage(p.slug), lastmodDeLaPage(moteurCotations, p));
}

/* Empreinte du rendu des articles (MIGRATION.md § 9.fj). Astro garde en cache le HTML rendu
   de chaque article (node_modules/.astro, que Vercel garde aussi entre deux constructions)
   tant que le fichier Markdown et la configuration ne changent pas : une retouche des seuls
   plugins ne referait donc rien, et le site servirait l'ancien balisage. L'empreinte de leurs
   fichiers est passée dans les options du plugin, donc dans la configuration : toute retouche
   de l'un d'eux vide ce cache. Les fichiers sont lus dans le dossier (tout `rehype-*`,
   `remark-*` et `article-*` en .mjs de src/lib : un module ajouté au plugin y entre sans
   rien faire), avec la version des paquets qu'ils emploient (package-lock.json). */
const verrou = JSON.parse(readFileSync('./package-lock.json', 'utf8'));
const EMPREINTE_ARTICLE = createHash('sha1')
  .update(
    readdirSync('./src/lib')
      .filter((f) => /^(rehype-|remark-|article-).*\.mjs$/.test(f))
      .sort()
      .map((f) => readFileSync(`./src/lib/${f}`, 'utf8'))
      .concat(['remark-directive', '@astrojs/markdown-remark'].map((p) => `${p}@${verrou.packages?.[`node_modules/${p}`]?.version}`))
      .join('\n')
  )
  .digest('hex')
  .slice(0, 12);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.hippodoc.fr',
  // Politique d'URL : pas de slash final (canonique unique par page).
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel(),
  integrations: [
    react(),
    sitemap({
      // /essai (page campagne Instagram) et /ig (lien de la bio Instagram) sont
      // noindex : hors sitemap. Égalité stricte : une sous-chaîne excluait aussi
      // tout futur /blog/essai-… (§ 9.bi).
      // Les cotations construites en aperçu (noindex) : hors sitemap aussi (CLAUDE.md « Les cotations »).
      filter: (page) => {
        const chemin = new URL(page).pathname.replace(/\/$/, '');
        if (!COTATIONS_INDEXEES && /^\/outils\/cotations(\/|$)/.test(chemin)) return false;
        return !['/essai', '/ig'].includes(chemin);
      },
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const lastmod = LASTMOD.get(path);
        if (lastmod) {
          item.lastmod = new Date(lastmod).toISOString();
        }
        return item;
      },
    }),
  ],
  markdown: {
    // Astro 7 : le processeur unified (remark) n'est plus celui par défaut ;
    // requis ici pour remark-directive + callouts (:::warning etc.).
    processor: unified({
      remarkPlugins: [remarkDirective, remarkCallouts],
      /* Balisage du corps des articles posé au rendu (émojis, fausses listes, lignes,
         titres, encadrés, tableaux, sources, nombres) : src/lib/rehype-article.mjs,
         options dans src/lib/article-options.mjs. Le Markdown n'est pas touché. */
      rehypePlugins: [[rehypeArticle, { ...OPTIONS_ARTICLE, empreinte: EMPREINTE_ARTICLE }]],
    }),
  },
  /* Le transformateur d'images à la demande (`/_image`), qu'Astro met dans la fonction de Vercel dès qu'une route se
     rend à la demande : remplacé à la construction par une route qui répond 404 (src/lib/image-sans-service.ts ;
     toutes les images du site sont produites au build). Le serveur de développement garde celui d'Astro. */
  ...(process.argv.includes('build') ? { image: { endpoint: { route: '/_image', entrypoint: './src/lib/image-sans-service.ts' } } } : {}),
  build: {
    inlineStylesheets: 'auto',
    /* Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : deux routes se rendent à la demande
       (`src/pages/api/cotations/`, `prerender = false`), le reste du site reste statique. Avec elles, Astro range
       d'ordinaire les pages dans `dist/client/` et le code des fonctions dans `dist/server/` : les pages restent
       dans `dist/` (ce que lisent verify-site.mjs, comparer-builds.mjs et `npx serve dist`), et le code des
       fonctions, qui porte la base entière, sort de `dist/` (`.astro-serveur/`, hors du dépôt), d'où l'adaptateur
       de Vercel le prend pour `.vercel/output/functions/`. */
    client: './',
    server: '../.astro-serveur/',
  },
  vite: {
    build: {
      /* Navigateurs visés par le minificateur CSS. Astro construit en « esnext » :
         sans cible, lightningcss retirait `-webkit-backdrop-filter` (le flou de la
         pastille manquait à Safari avant 18) et fusionnait les soulignements en
         `text-decoration: underline 2px`, que Safari ne lit que depuis 26.2 (le
         lien perdait son soulignement). Avec ces cibles, il garde les préfixes et
         les propriétés longues (MIGRATION.md § 9.ep). Ne vaut que pour le CSS.
         Firefox 121 et non plus ancien : c'est la première version qui lit
         `:has()` ; en dessous, le minificateur réécrit les listes de sélecteurs
         qui en contiennent (`:is(…)`), ce qui change leur poids. */
      cssTarget: ['safari16.4', 'ios16.4', 'chrome111', 'edge111', 'firefox121'],
    },
    /* Cotations (CLAUDE.md, « Les cotations ») : tant que la garde de publication est fermée, l'îlot de
       l'assistant, qu'Astro met en paquet même quand sa page ne se construit pas, reçoit une base vide
       (src/lib/cotations/publication.ts, `gardeDeLaBase`). */
    plugins: [gardeDeLaBase(cotationsPubliees())],
    define: {
      // Injecté au build et joint à chaque événement `landing_*` (propriété
      // `app_version` de l'historique PostHog). Passe par `define` plutôt qu'un
      // import de package.json : seule la chaîne de version entre dans le bundle
      // client, pas la liste des dépendances.
      __APP_VERSION__: JSON.stringify(pkg.version),
    },
    resolve: {
      alias: [
        // Rendu des îlots React au build : version « browser » du serveur React
        // (renderToReadableStream) au lieu de la version Node. Celle de React
        // 18.3 (writeStringChunk) envoie son tampon entier quand un caractère
        // accentué n'y tient plus, octets vides compris : des U+0000 se glissaient
        // dans le HTML des îlots du guide (« mat\0ériel ») — § 9.cp. La version
        // browser encode chaque morceau à part et n'a pas ce défaut ; le préfixe
        // des useId (lu à l'hydratation) est conservé, contrairement à un rendu
        // non streamé.
        { find: /^react-dom\/server$/, replacement: 'react-dom/server.browser' },
      ],
    },
  },
});
