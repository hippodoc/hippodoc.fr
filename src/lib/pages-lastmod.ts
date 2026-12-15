/**
 * Dates de dernière revue éditoriale des pages STATIQUES, pour le `lastmod` du
 * sitemap.
 *
 * Les articles de blog passent par `src/generated/blog-meta.json` ; les pages
 * statiques n'avaient, elles, aucun `lastmod` — alors que /guide-declarations
 * affiche « Mis à jour le … » et porte `dateModified` dans son JSON-LD. La page
 * la plus vivante du site était donc la seule à ne pas déclarer sa fraîcheur
 * (voir MIGRATION.md § 9.ak).
 *
 * ⚠️ Source unique : ces valeurs sont lues à la fois par les pages (affichage +
 * JSON-LD) et par `astro.config.mjs` (sitemap). Ne pas les recopier ailleurs.
 * `verify-site.mjs` échoue si le sitemap diverge de cette table.
 *
 * ⚠️ Ne jamais y mettre une date de build : un `lastmod` faux fait ignorer le
 * signal sur tout le site — c'est exactement le défaut corrigé en § 9.ai.
 */
import { GUIDE_DECLARATIONS_LAST_UPDATED_ISO } from './guide/lastUpdated';

export const COMPARATIF_LAST_UPDATED_ISO = '2026-06-24';

/** /guide (PDF offert, § 9.di) : date « À jour au » imprimée dans l'édition en ligne.
 *  Littéral ici, pas dans `guide-remplacant.ts` : verify-site.mjs lit cette table par
 *  expression régulière et ne résout que les constantes déclarées dans ce fichier. */
export const GUIDE_REMPLACANT_LAST_UPDATED_ISO = '2026-11-15';

/** Chemin de page (sans slash final) → date ISO de dernière revue. */
/** Pages filles du guide, créées le 23 août 2026 (MIGRATION.md § 9.ap). Leur
 *  contenu provient des mêmes données que le hub : elles suivent donc sa date
 *  de revue éditoriale, et non leur date de création. */
export const GUIDE_SOUS_PAGES_LAST_UPDATED_ISO = '2026-08-23';

/** /guide-declarations/calculette : dernier changement de son contenu, la page ou l'îlot
 *  (libellés des cases CE, CN et CI, aides, forfaits du secteur 1, règle des 34 %), mis en
 *  ligne le 25 novembre 2026 (MIGRATION.md § 9.hr). Prouvé par construction : le `<main>`
 *  du HTML change ce jour-là, et pas depuis (§ 9.in). À relever quand un texte de la page ou
 *  de l'îlot, ou un calcul du moteur, change ; jamais pour un habillage. */
export const CALCULETTE_LAST_UPDATED_ISO = '2026-11-25';

/** Accueil : épure de novembre 2026 (MIGRATION.md § 9.eu), textes coupés,
 *  huit questions au lieu de dix, sections déplacées. Mise en ligne le
 *  13 novembre 2026 (PR 144) ; ligne fine du premier écran retouchée le
 *  14 novembre 2026 (§ 9.fy) ; offre interne : « par chat » le 15 novembre
 *  2026 (§ 9.gw) ; fenêtre produit :
 *  onglet « Et aussi » le 15 novembre 2026 (§ 9.hd) ; détail des offres
 *  rangé par famille le 15 novembre 2026 (§ 9.hh) ; question du régime fiscal : la
 *  règle des 34 % avec les cotisations, le 25 novembre 2026 (§ 9.hq) ; vue « Et aussi »
 *  alignée sur le menu épuré de l'application le 6 décembre 2026 (§ 9.ik) ; chiffres
 *  (inscrits, journées, lieux) le 15 décembre 2026 (§ 9.jp). */
export const ACCUEIL_LAST_UPDATED_ISO = '2026-12-15';

/** /faq : douze réponses du schéma FAQPage alignées sur le texte affiché
 *  (MIGRATION.md § 9.fa, PR 146), mises en ligne le 13 novembre 2026 ; le
 *  texte visible de la page n'a pas changé ce jour-là. Elle portait avant la
 *  date de l'accueil de la DA 2026 (10 novembre, § 9.eb). § 9.fd. Réponse
 *  « tarifs pour les internes » : « par chat » le 15 novembre 2026 (§ 9.gw). Réponse
 *  « C'est quoi le Super-Net ? » : les charges payées dans les deux régimes, le
 *  25 novembre 2026 (§ 9.hq). */
export const FAQ_LAST_UPDATED_ISO = '2026-12-01';

/** /tarifs : page refaite le 15 novembre 2026 (titre, chapô, offres,
 *  garanties : MIGRATION.md § 9.gs). Avant : tarif des internes et essai de
 *  6 mois des syndicats partenaires, le 11 novembre 2026 (§ 9.ed). */
export const TARIFS_LAST_UPDATED_ISO = '2026-11-15';

/** /simulateur : dernière vérification des barèmes et des règles sur les sources officielles
 *  (Urssaf, CARMF, Légifrance, barème de l'impôt), affichée sous les repères de la page et
 *  portée par son JSON-LD (MIGRATION.md § 9.gp). À relever quand une règle ou un barème du
 *  simulateur est revérifié, jamais à la date d'un simple habillage. */
export const SIMULATEUR_LAST_UPDATED_ISO = '2026-11-22';

/** /outils (les outils gratuits, rangés par besoin : MIGRATION.md § 9.il) : date du dernier
 *  changement de la liste des outils (registre `src/data/outils.ts`) ou du texte de la page,
 *  jamais celle d'une construction. Page créée le 7 décembre 2026 ; les aides de l'interne y
 *  entrent le 13 décembre 2026. */
export const OUTILS_LAST_UPDATED_ISO = '2026-12-15';

/** /outils/aides-internes : date de la dernière vérification des montants et des règles sur les
 *  textes officiels (outils/aides-internes/sources.md), affichée sur la page ; `lastmod` du sitemap
 *  et `dateModified` du JSON-LD. Jamais la date d'un simple habillage. */
export const AIDES_INTERNES_LAST_UPDATED_ISO = '2026-12-14';

/** /outils/premier-remplacement (MIGRATION.md § 9.jn) : date du dernier changement des étapes ou du texte de la
 *  page ; `lastmod` du sitemap et `dateModified` du JSON-LD. La date de vérification affichée est
 *  `PREMIER_REMPLA_VERIFIE_ISO` (src/data/premierRempla.ts). */
export const PREMIER_REMPLA_LAST_UPDATED_ISO = '2026-12-15';

/** /outils/cotations, le moyeu des cotations (plan 2, tâche 6) : date du dernier changement d'une valeur
 *  de la base qu'il affiche (tarif, libellé, règle) ou de son texte, jamais celle d'un contrôle mensuel sans
 *  nouvelle (« vérifiée le » de la page avance seul) ni d'une construction. `lastmod` du sitemap et
 *  `dateModified` du JSON-LD. Hors de `STATIC_LASTMOD` : la page ne se construit que si la garde de
 *  publication est ouverte (astro.config.mjs l'ajoute alors ; verify-site.mjs, bloc « cotations », le
 *  vérifie). Page écrite le 13 décembre 2026 ; chapô et fiches par acte le 15 décembre 2026 (§ 9.jl). */
export const COTATIONS_LAST_UPDATED_ISO = '2026-12-15';

/** /sante-mentale-medecins (MIGRATION.md § 9.jk) : date du dernier relevé de TOUS les numéros et horaires
 *  sur leurs sources (outils/sante-mentale/sources.md), affichée sur la page ; `lastmod` du sitemap et
 *  `dateModified` du JSON-LD. Ne se relève qu'après avoir tout relu. */
export const SANTE_MENTALE_LAST_UPDATED_ISO = '2026-12-15';


export const STATIC_LASTMOD: Record<string, string> = {
  '/guide-declarations': GUIDE_DECLARATIONS_LAST_UPDATED_ISO,
  '/guide-declarations/dsfu-pamc': GUIDE_SOUS_PAGES_LAST_UPDATED_ISO,
  '/guide-declarations/2042-c-pro': GUIDE_SOUS_PAGES_LAST_UPDATED_ISO,
  '/guide-declarations/medecin-remplacant': GUIDE_SOUS_PAGES_LAST_UPDATED_ISO,
  '/guide-declarations/calculette': CALCULETTE_LAST_UPDATED_ISO,
  '/comparatif': COMPARATIF_LAST_UPDATED_ISO,
  /** Page du PDF offert : suit la date « À jour au » de l'édition (§ 9.di). */
  '/guide': GUIDE_REMPLACANT_LAST_UPDATED_ISO,
  /** Accueil : sa propre date depuis l'épure (MIGRATION.md § 9.eu).
   *  /faq : sa propre date depuis l'alignement de son schéma (§ 9.fd). */
  '/': ACCUEIL_LAST_UPDATED_ISO,
  '/faq': FAQ_LAST_UPDATED_ISO,
  '/tarifs': TARIFS_LAST_UPDATED_ISO,
  '/simulateur': SIMULATEUR_LAST_UPDATED_ISO,
  '/outils': OUTILS_LAST_UPDATED_ISO,
  '/outils/aides-internes': AIDES_INTERNES_LAST_UPDATED_ISO,
  '/sante-mentale-medecins': SANTE_MENTALE_LAST_UPDATED_ISO,
  '/outils/premier-remplacement': PREMIER_REMPLA_LAST_UPDATED_ISO,
};
