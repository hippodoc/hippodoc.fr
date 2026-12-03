import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { THEME_SLUGS } from './lib/blog-themes';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string(),
    authorRole: z.string().optional(),
    category: z.string(),
    categoryNumber: z.string().optional(),
    seriesId: z.enum(['fiche-pratique', 'fiche-fiscalite', 'divers']),
    /* Le thème de l'article (MIGRATION.md § 9.fp) : obligatoire, un des cinq slugs de
       src/lib/blog-themes.ts. Un article sans thème, ou avec un thème inconnu, arrête la
       construction : il n'aurait ni page de thème, ni fil d'Ariane complet. */
    theme: z.enum(THEME_SLUGS),
    episodeNumber: z.number().optional(),
    readTime: z.string(),
    /** Article mis « à la une » sur /blog (sinon : le plus récent, cf. blog-sort.ts). */
    featured: z.boolean().optional(),
    cover: z.string(),
    tags: z.array(z.string()),
    cta: z.string().optional(),
    /* Destination du bouton quand l'accroche promet autre chose qu'une
       inscription (« Simule ton Super-Net… ») : un bouton qui annonce le
       simulateur ne doit pas ouvrir un formulaire de compte (§ 9.bf). */
    ctaHref: z.enum(['/simulateur', '/essai']).optional(),
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .optional(),
    relatedArticles: z.array(z.string()).optional(),
    /** Guide PDF à télécharger (§ 9.ht) : un bouton sous le titre, le même en fin de texte. `pdf` :
        adresse FIXE sous /guides/ (le fichier se remplace, l'adresse non) ; `nom` : identifiant envoyé
        aux statistiques (`telechargement_guide`) ; `aJour` : mention affichée sous le titre. */
    /* `outil` (§ 9.ib) : un second bouton, à côté du PDF, vers une page du site (ex. la licence fac
       par fac) ; `texte` : son libellé, court. */
    guide: z.object({
      pdf: z.string().regex(/^\/guides\/[a-z0-9-]+\.pdf$/),
      nom: z.string(),
      aJour: z.string(),
      outil: z.object({ href: z.string().regex(/^\/[a-z0-9\/-]*$/), texte: z.string() }).optional(),
    }).optional(),
    slides: z.array(z.object({ src: z.string(), alt: z.string() })).optional(),
  }),
});

export const collections = { blog };
