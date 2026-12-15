/**
 * Les outils gratuits d'Hippodoc (MIGRATION.md § 9.il ; conception :
 * docs/superpowers/specs/2026-12-07-page-outils-menu-design.md, § 5 et § 7).
 *
 * Une entrée par outil, en ligne ou en préparation. La page /outils (ses lignes, son JSON-LD)
 * se construit d'ici ; `verify-site.mjs` (« 4 novodecies ») vérifie que la page et son
 * `ItemList` disent la même chose.
 *
 * - `preuve` : ce qui montre que l'outil est complet et à jour, calculé ici depuis les constantes
 *   et les données du site, jamais écrit à la main.
 * - `href` et `preuve` : présents si et seulement si l'outil est en ligne (contrôlé ci-dessous :
 *   la construction s'arrête sinon).
 * - Textes : tutoiement, apostrophe typographique, espace insécable (`\u00a0`) avant « : », « ? » et « ! ».
 * - « En préparation » : seulement les outils dont le chantier est ouvert ; un outil en sort quand
 *   il est en ligne, ou trois mois après son entrée s'il ne l'est pas.
 * - `profils` : gardés pour le filtre « Je suis », qui reviendra vers dix outils en ligne (non
 *   rendus aujourd'hui).
 * - `requete` et `articlesVoisins` : la requête Google visée, et les articles qui la touchent
 *   déjà, à départager avant de construire l'outil (une requête, une page qui la porte, § 7).
 *   Chaque slug d'`articlesVoisins` existe dans src/content/blog/ (« 4 novodecies »).
 * - `id` : stable, il fait le `data-ph` de la ligne (`outils_outil_<id>`) et son `data-outil`.
 *   Un identifiant retiré ne se réutilise pas.
 */
import { CONSEILS_LICENCE, dateLongue } from '@/lib/licence-conseils';
import { GUIDE_REMPLACANT } from '@/lib/guide-remplacant';
import { ETAPES, PREMIER_REMPLA_VERIFIE_ISO } from '@/data/premierRempla';
import { GROUPES as GROUPES_SANTE_MENTALE } from '@/data/santeMentale';
import { plusGrandProfil } from '@/lib/premier-rempla/progression';
import { OUTILS_LAST_UPDATED_ISO, SANTE_MENTALE_LAST_UPDATED_ISO, SIMULATEUR_LAST_UPDATED_ISO } from '@/lib/pages-lastmod';
import { caseopedia, questionsFAQ } from '@/data/boussoleData';
import { CALCULETTE_EXAMPLES } from '@/components/calculette/calculetteExamples';
import { cotationsIndexees } from '@/lib/cotations/publication';
import moteurCotations from '@/data/cotations/moteur.json';
import { AIDES_INTERNES_LAST_UPDATED_ISO, NB_AIDES } from '@/data/aidesInternes';

export { OUTILS_LAST_UPDATED_ISO };

export type GroupeOutil = 'coter' | 'demarches' | 'impots' | 'carriere' | 'soin';
export type EtatOutil = 'en-ligne' | 'en-preparation';
export type ProfilOutil = 'interne' | 'remplacant' | 'installe' | 'retraite';

export interface Outil {
  /** Stable : sert au `data-ph` `outils_outil_<id>` et au `data-outil`. */
  id: string;
  titre: string;
  phrase: string;
  groupe: GroupeOutil;
  etat: EtatOutil;
  /** Présent si et seulement si `etat === 'en-ligne'`. */
  href?: string;
  /** Gardé pour le futur filtre « Je suis » (non rendu). */
  profils: ProfilOutil[];
  /** Requête Google visée (§ 7 de la conception). */
  requete: string;
  /** Slugs d'articles qui touchent la même requête. */
  articlesVoisins: string[];
  /** Calculée ici depuis les constantes ; absente en préparation. */
  preuve?: string;
}

/** Les groupes, dans l'ordre de la page : celui d'un parcours (démarrer, coter, déclarer, gagner, tenir ;
 *  § 9.jn, 15 décembre 2026). Un groupe sans outil en ligne ne s'affiche pas. */
export const GROUPES: { id: GroupeOutil; titre: string; ligne: string }[] = [
  { id: 'demarches', titre: 'Contrats et démarches', ligne: 'Ce qu’il faut avant le premier jour.' },
  { id: 'coter', titre: 'Coter et facturer', ligne: 'Le bon code, le bon montant.' },
  { id: 'impots', titre: 'Cotisations et impôts', ligne: 'Ce que tu paies, et quand.' },
  { id: 'carriere', titre: 'Revenus et carrière', ligne: 'Ce que tu gagnes, et ce qui change.' },
  { id: 'soin', titre: 'Prendre soin de toi', ligne: 'Quand ça ne va pas, à qui parler.' },
];

/**
 * Les cotations (CLAUDE.md, « Les cotations ») : en ligne seulement quand leurs pages sont publiées
 * (`cotationsIndexees()` : cas courants validés et date de publication atteinte) ; sinon, aperçu compris
 * (`COTATIONS_APERCU=1`, pages construites mais hors sitemap), « En préparation », sans adresse ni preuve.
 * Garde fermée, la base importée ici est vide (greffon `gardeDeLaBase`) : la preuve ne se calcule qu'en
 * ligne. `verify-site.mjs` (« 4 novodecies ») compte l'entrée qui porte l'état ETAT_COTATIONS en
 * préparation tant que les pages ne sont pas publiées.
 */
const COTATIONS_EN_LIGNE = cotationsIndexees();
const ETAT_COTATIONS: EtatOutil = COTATIONS_EN_LIGNE ? 'en-ligne' : 'en-preparation';
const cotationsEnLigne = (): Pick<Outil, 'href' | 'preuve'> => ({
  href: '/outils/cotations',
  preuve: `${moteurCotations.codes.length} codes, vérifiés le ${dateLongue(moteurCotations.verifieLe)}`,
});

/** Facultés de toutes les fiches de la licence (comme la page de la licence). */
const nbFacs = CONSEILS_LICENCE.reduce((n, c) => n + c.facs.length, 0);

export const OUTILS: Outil[] = [
  {
    id: 'simulateur',
    titre: 'Simulateur Super-Net',
    phrase: 'Ce qu’il te reste vraiment après URSSAF, CARMF et impôts, au RSPM ou en PAMC. Gratuit, en 2 minutes.',
    groupe: 'impots',
    etat: 'en-ligne',
    href: '/simulateur',
    profils: ['interne', 'remplacant', 'installe'],
    requete: 'simulateur urssaf médecin',
    articlesVoisins: ['tout-comprendre-urssaf', 'simulateur-super-net-combien-reste'],
    preuve: `Vérifié le ${dateLongue(SIMULATEUR_LAST_UPDATED_ISO)} sur les sources officielles`,
  },
  {
    id: 'premier-remplacement',
    titre: 'Mon premier rempla',
    phrase: 'Licence, RCP, CPAM, contrat, URSSAF, CARMF\u00a0: tes démarches dans l’ordre, selon ton statut, à cocher.',
    groupe: 'demarches',
    etat: 'en-ligne',
    href: '/outils/premier-remplacement',
    profils: ['interne', 'remplacant'],
    requete: 'checklist premier remplacement médecin',
    articlesVoisins: ['checklist-administrative-medecin-remplacant', 'checklist-ultime-medecin-remplacant'],
    preuve: `Jusqu’à ${plusGrandProfil(ETAPES.filter((e) => e.moment === 'avant'))} démarches · vérifiées le ${dateLongue(PREMIER_REMPLA_VERIFIE_ISO)}`,
  },
  {
    id: 'licence',
    titre: 'Licence de remplacement',
    phrase: 'Ta fac, ton conseil de l’Ordre, les pièces et un e-mail prêt à envoyer.',
    groupe: 'demarches',
    etat: 'en-ligne',
    href: '/licence-remplacement',
    profils: ['interne'],
    requete: 'licence de remplacement',
    articlesVoisins: ['obtenir-sa-licence-de-remplacement'],
    preuve: `${nbFacs} facultés · ${CONSEILS_LICENCE.length} conseils de l’Ordre`,
  },
  {
    id: 'guide-remplacant',
    titre: 'Guide du remplaçant',
    phrase: 'Licence, contrat, cotisations\u00a0: l’essentiel en PDF.',
    groupe: 'demarches',
    etat: 'en-ligne',
    href: '/guide',
    profils: ['interne', 'remplacant'],
    requete: 'guide médecin remplaçant',
    articlesVoisins: [],
    preuve: `PDF de ${GUIDE_REMPLACANT.pages} pages · édition ${GUIDE_REMPLACANT.edition}`,
  },
  {
    id: 'guide-declarations',
    titre: 'Guide des déclarations',
    phrase: 'Pose ta question, il te donne la case\u00a0: 2035, 2042-C PRO, DSFU.',
    groupe: 'impots',
    etat: 'en-ligne',
    href: '/guide-declarations',
    profils: ['remplacant', 'installe'],
    requete: 'déclaration 2035 médecin',
    articlesVoisins: [],
    preuve: `${questionsFAQ.length} questions · ${caseopedia.length} cases expliquées`,
  },
  {
    id: 'calculette',
    titre: 'Calculette fiscale',
    phrase: 'Ta 2035 reportée case par case en 2042-C PRO et DSFU.',
    groupe: 'impots',
    etat: 'en-ligne',
    href: '/guide-declarations/calculette',
    profils: ['remplacant', 'installe'],
    requete: '2042 c pro médecin',
    articlesVoisins: [],
    // Les exemples chargés d'un clic (CALCULETTE_EXAMPLES, importés au build seulement). Pas
    // « Tes montants restent dans ton navigateur » (7 décembre 2026) : aucun `trackEvent` ne
    // transmet un montant, mais l'autocapture de PostHog envoie le texte d'un élément cliqué, et
    // un résultat de la calculette est dans un bouton (CalculetteResults.tsx) : un montant
    // calculé peut donc partir. MIGRATION.md § 9.il.
    preuve: `${CALCULETTE_EXAMPLES.length} exemples prêts à charger`,
  },
  {
    id: 'cotations',
    titre: 'Cotations',
    phrase: 'Ce que tu as fait, la bonne cotation et son montant.',
    groupe: 'coter',
    etat: ETAT_COTATIONS,
    profils: ['remplacant', 'installe'],
    requete: 'cotation médecine générale',
    articlesVoisins: ['pdsa-exoneration-gardes-regulees', 'maitrise-ton-logiciel-metier-en-30-min', 'checklist-ultime-medecin-remplacant'],
    ...(COTATIONS_EN_LIGNE ? cotationsEnLigne() : {}),
  },
  {
    id: 'aides-internes',
    titre: 'Aides de l’interne',
    phrase: 'Hébergement, transport, gardes, APL, salaire\u00a0: coche ta situation, vois ce que tu touches et à qui le demander.',
    groupe: 'carriere',
    etat: 'en-ligne',
    href: '/outils/aides-internes',
    profils: ['interne'],
    requete: 'prime interne médecine',
    articlesVoisins: ['frais-pros-medecins-salaries-internes-2026', 'guide-impots-internes-remplacants'],
    preuve: `${NB_AIDES} aides · vérifiées le ${dateLongue(AIDES_INTERNES_LAST_UPDATED_ISO)}`,
  },
  {
    id: 'sante-mentale',
    titre: 'Santé mentale',
    phrase: '3114, Entraide de l’Ordre, MOTS, SPS, SOS Interne\u00a0: à qui parler quand ça ne va pas. Gratuit et confidentiel.',
    groupe: 'soin',
    etat: 'en-ligne',
    href: '/sante-mentale-medecins',
    profils: ['interne', 'remplacant', 'installe'],
    requete: 'aide psychologique médecin',
    articlesVoisins: ['syndrome-imposteur-5-astuces'],
    preuve: `${GROUPES_SANTE_MENTALE.flatMap((g) => g.lignes).length} dispositifs · numéros vérifiés le ${dateLongue(SANTE_MENTALE_LAST_UPDATED_ISO)}`,
  },
  {
    id: 'contrat',
    titre: 'Contrat de remplacement',
    phrase: 'Rempli avec tes informations, prêt à signer.',
    groupe: 'demarches',
    etat: 'en-preparation',
    profils: ['interne', 'remplacant', 'installe'],
    requete: 'contrat de remplacement médecin',
    articlesVoisins: ['signer-contrat-remplacement'],
  },
];

// Un outil en ligne a une adresse et une preuve ; un outil en préparation n'a ni l'une ni l'autre.
for (const o of OUTILS) {
  const enLigne = o.etat === 'en-ligne';
  if (enLigne !== Boolean(o.href) || enLigne !== Boolean(o.preuve)) {
    throw new Error(`src/data/outils.ts : « ${o.id} » (${o.etat}) doit avoir une adresse et une preuve si et seulement s'il est en ligne`);
  }
}

/** L'entrée du simulateur : la grande carte, en tête de la page. */
export const SIMULATEUR: Outil = OUTILS.find((o) => o.id === 'simulateur')!;

/** Les outils en ligne d'un groupe, sans le simulateur (qui a sa carte), dans l'ordre du registre. */
export function outilsDuGroupe(g: GroupeOutil): Outil[] {
  return OUTILS.filter((o) => o.groupe === g && o.etat === 'en-ligne' && o.id !== SIMULATEUR.id);
}

/** Dans l'ordre d'affichage : le simulateur, puis les groupes. */
export const OUTILS_EN_LIGNE: Outil[] = [SIMULATEUR, ...GROUPES.flatMap((g) => outilsDuGroupe(g.id))];

export const OUTILS_EN_PREPARATION: Outil[] = OUTILS.filter((o) => o.etat === 'en-preparation');
