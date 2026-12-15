/**
 * Images de partage des pages (MIGRATION.md § 9.ha) : l'aperçu d'un lien vers une page du site
 * (Facebook, LinkedIn, WhatsApp, iMessage, X), 1 200 × 630 px en JPEG.
 *
 * Avant : toutes les pages sauf trois partageaient une capture de l'ancienne app (illisible en
 * vignette), `/simulateur` une capture de l'ancien site, `/guide` un visuel de l'ancienne charte.
 *
 * - L'accueil a une image à part, faite avec le gabarit « bannière » de la DA (ciel, soleil, eau ;
 *   depuis § 9.it, le Mac et l'iPhone de l'application à la place du buste de la mascotte) :
 *   `public/partage/accueil-<empreinte>.jpg`. C'est aussi l'image des
 *   pages qui n'en déclarent pas (404).
 * - Chaque autre page a la sienne, fabriquée à la construction par le générateur des articles
 *   (`src/lib/image-partage.mjs`, `src/pages/partage/[nom].jpg.ts`) : pastille, titre, mascotte,
 *   marque, vagues. Le fond dit le propos, comme sur le site : ciel pour une annonce, sable pour une
 *   explication, eau profonde pour ce qu'Hippodoc calcule ; une page de thème du blog prend le fond
 *   de ses articles. La pose dit la page ; lui et elle alternent ; aucune n'est retournée.
 * - Textes : ceux de la page (son `<h1>`, ou son nom dans le menu pour la pastille), raccourcis
 *   quand le `<h1>` est trop long pour une vignette. Écarts listés en § 9.ha.
 *
 * Une page qui n'est pas ici prend l'image de l'accueil : `verify-site.mjs` (« 4 octodecies ») échoue
 * si une page du sitemap n'a pas d'image à elle (hors accueil). Une page ajoutée au site s'ajoute ici.
 * L'adresse porte une empreinte (texte, fond, pose, code du générateur) : un aperçu déjà vu par
 * Facebook ou WhatsApp ne garde pas l'ancienne image.
 */
import { nomImagePartage } from './image-partage.mjs';
import { BLOG_THEMES, themePath } from './blog-themes';
import { GUIDE_REMPLACANT } from './guide-remplacant';
import { SITE_URL } from './site';
import { CONSEILS_LICENCE } from '../data/licenceConseils';
import { cotationsIndexees } from './cotations/publication';
import { PAGES_ACTES, cheminDeLaPage } from '../data/cotations/pages';

export interface PartagePage {
  /** La pastille, au-dessus du titre. */
  libelle: string;
  titre: string;
  fond: 'ciel' | 'sable' | 'eau' | 'nuit' | 'vert';
  /** La mascotte : `src/assets/accueil/mascotte-<pose>.webp` ou `src/assets/partage/mascotte-<pose>.webp`.
      Une pose qui regarde ou désigne la droite n'y va pas (elle est à droite du titre, jamais retournée). */
  pose: string;
  /** Hauteur de la mascotte, en part de l'image (0,8 par défaut ; moins pour une pose large, qui
      prendrait la place du titre : 0,66 pour « par ici » et la lecture). */
  hauteur?: number;
  /** Pose en pied ou assise : la part du haut gardée (son bas passe sous les vagues, § 9.ha). */
  garde?: number;
  /** Texte alternatif, quand « titre (pastille, Hippodoc) » se lit mal. */
  alt?: string;
  /** L'application sur un Mac et un iPhone à la place de la mascotte (§ 9.iu) : pour une page qui parle du
      produit lui-même (son prix, son essai, sa comparaison), jamais pour un outil gratuit ou un article. */
  appareils?: boolean;
}

/** L'image de l'accueil (gabarit « bannière » de la DA, rendu une fois : § 9.ha). */
export const IMAGE_ACCUEIL = {
  url: `${SITE_URL}/partage/accueil-a3730662.jpg`,
  width: 1200,
  height: 630,
  alt: "Hippodoc, logiciel de gestion pour médecin remplaçant : « Sors la tête de l'eau », l'application sur un ordinateur et sur un téléphone",
};

const DECLARATIONS = 'Guide des déclarations';
const LEGAL = 'Informations légales';
/** En pied : coupée aux genoux par les vagues, comme par le bord du cadre (`en-pied` de la DA). */
const EN_PIED = { garde: 0.7 };

/** La pose de chaque page de thème du blog : ce dont parle le thème. */
const POSE_THEME: Record<string, Pick<PartagePage, 'pose' | 'garde'>> = {
  'debuter-organiser': { pose: 'f-marche', ...EN_PIED }, // un parcours, une étape
  'statut-contrats-revenus': { pose: 'bras-croises' }, // une affirmation, « on s'en occupe »
  'cotisations-protection': { pose: 'f-reflexion' }, // une question
  'impots-declarations': { pose: 'calcul' }, // un calcul
  'budget-patrimoine': { pose: 'f-pouce' }, // ce qu'il te reste
};

/** La pose de chaque page d'acte des cotations : ce que fait le médecin. */
const POSE_ACTE: Record<string, Pick<PartagePage, 'pose' | 'garde'>> = {
  ecg: { pose: 'calcul' },
  'consultation-longue': { pose: 'f-checklist' },
  frottis: { pose: 'reflexion' },
  'visite-longue': { pose: 'f-tablette' },
  'dossier-mdph': { pose: 'checklist' },
  'visite-a-domicile': { pose: 'f-marche', ...EN_PIED },
  // La deuxième vague (§ 9.jm).
  'sortie-hospitalisation': { pose: 'checklist' },
  'inscription-medecin-traitant': { pose: 'f-presente', ...EN_PIED },
  'examens-obligatoires-enfant': { pose: 'f-checklist' },
  'personne-agee': { pose: 'reflexion' },
  'sante-sexuelle-jeunes': { pose: 'f-reflexion' },
  'soins-non-programmes': { pose: 'calcul' },
  'teleconsultation': { pose: 'f-tablette' },
  // La troisième vague (§ 9.jn).
  'avis-de-consultant': { pose: 'reflexion' },
  'consultations-complexes-enfant': { pose: 'f-checklist' },
};

/** Chemin de la page (comme la prop `path` de BaseLayout) → ce que montre son image. */
export const PARTAGE_PAGES: Record<string, PartagePage> = {
  '/simulateur': { libelle: 'Simulateur gratuit', titre: 'Simulateur URSSAF du médecin remplaçant', fond: 'eau', pose: 'f-pouce' },
  '/tarifs': { libelle: 'Tarifs', titre: 'Un outil pro, à un prix humain', fond: 'ciel', pose: 'f-presente', ...EN_PIED , appareils: true },
  '/faq': { libelle: 'FAQ', titre: 'Toutes tes questions sur Hippodoc', fond: 'sable', pose: 'f-reflexion' },
  '/qui-sommes-nous': { libelle: 'Qui sommes-nous', titre: "Hippodoc est né d'une question : « combien je gagne vraiment ? »", fond: 'ciel', pose: 'bras-croises' },
  // Le <h1> en deux : sa première phrase en pastille (en titre, il coupait « c'est / bien »).
  '/essai': { libelle: "Remplacer, c'est bien.", titre: "Savoir ce que ça te rapporte vraiment, c'est mieux.", fond: 'ciel', pose: 'salut', alt: "Remplacer, c'est bien. Savoir ce que ça te rapporte vraiment, c'est mieux. 30 jours gratuits sur Hippodoc" , appareils: true },
  // Le lien de la bio Instagram : on le partage en message aussi (« tout est là »).
  '/ig': { libelle: 'Hippodoc', titre: 'Sors la tête de l’eau : tous nos liens', fond: 'ciel', pose: 'f-selfie', ...EN_PIED , appareils: true },
  '/comparatif': { libelle: 'Comparatif des logiciels', titre: 'Indy, Pennylane, Hiway Care ou Hippodoc ?', fond: 'sable', pose: 'reflexion' , appareils: true },
  '/guide': { libelle: `PDF gratuit · Édition ${GUIDE_REMPLACANT.edition}`, titre: 'Le guide du médecin remplaçant', fond: 'sable', pose: 'f-checklist' },
  '/guide-declarations': { libelle: DECLARATIONS, titre: 'Tes déclarations fiscales et sociales, enfin claires', fond: 'sable', pose: 'checklist' },
  '/guide-declarations/medecin-remplacant': { libelle: DECLARATIONS, titre: 'Déclarations du médecin remplaçant', fond: 'sable', pose: 'f-marche', ...EN_PIED },
  '/guide-declarations/dsfu-pamc': { libelle: DECLARATIONS, titre: 'DSFU (ex DS-PAMC) : les 15 cases décryptées', fond: 'sable', pose: 'par-ici', hauteur: 0.66, ...EN_PIED },
  '/guide-declarations/2042-c-pro': { libelle: DECLARATIONS, titre: '2042-C-PRO du médecin : les 5 cases qui comptent', fond: 'sable', pose: 'f-par-ici', hauteur: 0.66, ...EN_PIED },
  '/guide-declarations/calculette': { libelle: 'Calculette fiscale', titre: 'Ta 2042-C PRO et ta DSFU pré-remplies en 2 minutes', fond: 'eau', pose: 'calcul' },
  // Les outils gratuits, rangés par besoin (§ 9.il) : elle montre la liste (pose large et en pied,
  // réglée comme pour la 2042-C-PRO).
  '/outils': { libelle: 'Outils gratuits', titre: 'Tes outils de médecin, gratuits et au même endroit', fond: 'ciel', pose: 'f-par-ici', hauteur: 0.66, ...EN_PIED },
  // Mon premier rempla : sa liste à cocher, sur le sable des explications (§ 9.jn).
  '/outils/premier-remplacement': { libelle: 'Outils gratuits', titre: 'Mon premier rempla\u00a0: tes démarches, dans l’ordre', fond: 'sable', pose: 'f-checklist' },
  // La santé mentale (§ 9.jk) : un salut, sur le ciel.
  '/sante-mentale-medecins': { libelle: 'Santé mentale', titre: 'Santé mentale des médecins et des internes\u00a0: à qui parler', fond: 'ciel', pose: 'salut' },
  // Les aides de l'interne : sa liste à cocher, sur le sable des explications.
  '/outils/aides-internes': { libelle: 'Outils gratuits', titre: 'Aides, primes et salaire de l’interne\u00a0: à quoi as-tu droit\u00a0?', fond: 'sable', pose: 'checklist' },
  /* Les cotations (plan 2, tâche 6) : seulement quand leurs pages sont publiées (garde de publication,
     CLAUDE.md « Les cotations » ; un aperçu, hors sitemap, garde l'image de l'accueil) ; elle montre sa tablette, sur l'eau de ce qu'Hippodoc calcule. */
  ...(cotationsIndexees()
    ? { '/outils/cotations': { libelle: 'Outils gratuits', titre: 'Cotations en médecine générale', fond: 'eau', pose: 'f-tablette' } satisfies PartagePage }
    : {}),
  /* Les six pages d'actes (tâche 7), avec le moyeu : sur l'eau, la pastille « Cotations », le titre court
     de la page (`partage`, src/data/cotations/pages.ts) ; lui et elle alternent. */
  ...(cotationsIndexees()
    ? Object.fromEntries(PAGES_ACTES.map((p) => [cheminDeLaPage(p.slug), { libelle: 'Cotations', titre: p.partage, fond: 'eau', ...POSE_ACTE[p.slug] } satisfies PartagePage]))
    : {}),
  /* La licence, fac par fac (§ 9.ia) : une image par fiche, la ville dans le titre ; lui et elle
     alternent (la liste de contrôle : le dossier). */
  '/licence-remplacement': { libelle: 'Licence de remplacement', titre: 'Ton conseil de l’Ordre, fac par fac', fond: 'sable', pose: 'f-checklist' },
  ...Object.fromEntries(
    CONSEILS_LICENCE.map((c, i) => [
      `/licence-remplacement/${c.slug}`,
      { libelle: 'Licence de remplacement', titre: `Ta licence de remplacement ${c.aVille}`, fond: 'sable', pose: i % 2 ? 'checklist' : 'f-checklist' } satisfies PartagePage,
    ]),
  ),
  '/blog': { libelle: 'Blog', titre: 'Le blog des médecins remplaçants', fond: 'ciel', pose: 'lecture', hauteur: 0.66, garde: 0.78 },
  ...Object.fromEntries(
    BLOG_THEMES.map((t) => [themePath(t.slug), { libelle: 'Blog', titre: t.nom, fond: t.partage, ...POSE_THEME[t.slug] } satisfies PartagePage]),
  ),
  '/mentions-legales': { libelle: LEGAL, titre: 'Mentions légales', fond: 'sable', pose: 'f-bras-croises' },
  '/politique-confidentialite': { libelle: LEGAL, titre: 'Politique de confidentialité', fond: 'sable', pose: 'f-bras-croises' },
  '/rgpd': { libelle: LEGAL, titre: 'Charte de conformité RGPD', fond: 'sable', pose: 'f-bras-croises' },
  '/conditions-utilisations': { libelle: LEGAL, titre: "Conditions générales d'utilisation et de vente", fond: 'sable', pose: 'f-bras-croises' },
};

/** Le nom de fichier (sans extension) de l'image d'une page : <chemin à plat>-<empreinte>. */
export const nomPartagePage = (chemin: string, p: PartagePage) =>
  nomImagePartage(chemin.slice(1).replace(/\//g, '--'), p);

/** L'image de partage d'une page : la sienne, ou celle de l'accueil. */
export function imagePartagePage(chemin: string) {
  const p = PARTAGE_PAGES[chemin];
  if (!p) return IMAGE_ACCUEIL;
  return {
    url: `${SITE_URL}/partage/${nomPartagePage(chemin, p)}.jpg`,
    width: 1200,
    height: 630,
    alt: p.alt ?? `${p.titre} (${p.libelle}, Hippodoc)`,
  };
}
