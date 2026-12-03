/**
 * La licence de remplacement, fac par fac (MIGRATION.md § 9.ia) : les fonctions des pages
 * `/licence-remplacement` et `/licence-remplacement/<conseil>`. Les données sont dans
 * `src/data/licenceConseils.ts`, relevées sur le site de chaque conseil départemental de
 * l'Ordre (relevés bruts, avec leurs citations : `outils/licence-conseils/releves/`).
 *
 * Rien n'est inventé : une information que le conseil ne publie pas reste `null`, et la fiche le
 * dit en renvoyant vers sa page.
 */
import { CONSEILS_LICENCE, type ConseilLicence } from '@/data/licenceConseils';

export { CONSEILS_LICENCE, type ConseilLicence };

/** Date du relevé le plus récent : `lastmod` des pages et « Vérifié le … ». */
export const LICENCE_LAST_UPDATED_ISO = '2026-12-03';

export const LICENCE_HUB = '/licence-remplacement';
/** « Conseil départemental… » en début de phrase ou de carte. */
export const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

export const cheminConseil = (c: ConseilLicence) => `${LICENCE_HUB}/${c.slug}`;

/** « 3 décembre 2026 » */
export function dateLongue(iso: string): string {
  const [a, m, j] = iso.split('-').map(Number);
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return `${j === 1 ? '1er' : j} ${mois[m - 1]} ${a}`;
}

/** Les pièces demandées presque partout (article, partie 3), quand le conseil ne publie pas sa liste. */
export const PIECES_SOCLE = [
  'Le questionnaire de demande de licence du conseil, rempli et signé',
  'L’attestation de tes semestres validés (dates et services)',
  'Ton certificat de scolarité de l’année en cours',
  'Ton diplôme de fin de 2e cycle, ou l’attestation de réussite',
  'Une pièce d’identité valide',
  'Une ou deux photos d’identité',
];

/** Les régions du sommaire de la page d'accueil, dans l'ordre d'affichage. */
export const REGIONS = [
  'Île-de-France',
  'Nord et Normandie',
  'Grand Est et Bourgogne-Franche-Comté',
  'Bretagne et Pays de la Loire',
  'Centre-Val de Loire et Nouvelle-Aquitaine',
  'Occitanie',
  'Auvergne-Rhône-Alpes',
  'Provence-Alpes-Côte d’Azur',
  'Outre-mer',
] as const;

/** Toutes les facultés, dans l'ordre alphabétique, avec leur conseil (sommaire de l'accueil). */
export function facultesTriees() {
  return CONSEILS_LICENCE.flatMap((c) => c.facs.map((f) => ({ fac: f, conseil: c }))).sort((a, b) =>
    a.conseil.ville.localeCompare(b.conseil.ville, 'fr') || a.fac.localeCompare(b.fac, 'fr'),
  );
}

/** Le conseil n'a pas de site : sa fiche renvoie à ses coordonnées sur le site du Conseil national. */
export const sansSite = (c: ConseilLicence) => c.site.includes('conseil-national.medecin.fr');

/**
 * Le message prêt à envoyer : objet et corps, pour un lien `mailto:` (aucun script) ou à copier
 * dans Mon Espace Médecin. Il ne recopie pas la liste des pièces (elle porte les consignes du
 * conseil, écrites pour l'interne) : il dit que le dossier complet est joint, la liste est au-dessus.
 */
export function mailLicence(c: ConseilLicence, cas: 'premiere' | 'renouvellement') {
  const fac = c.facs.length === 1 ? `(faculté : ${c.facs[0]})` : '(faculté : [ma faculté])';
  const objet = cas === 'premiere' ? 'Demande de licence de remplacement' : 'Renouvellement de ma licence de remplacement';
  const corps = [
    'Bonjour,',
    '',
    cas === 'premiere'
      ? `Interne en [DES] ${fac}, j’ai validé [nombre] semestres et je souhaite obtenir ma licence de remplacement.`
      : `Interne en [DES] ${fac}, je souhaite renouveler ma licence de remplacement, valable jusqu’au [date de fin].`,
    '',
    cas === 'premiere'
      ? 'Vous trouverez ci-joint mon dossier : le questionnaire rempli et signé, et les pièces demandées sur votre site.'
      : 'Vous trouverez ci-joint les pièces demandées pour le renouvellement.',
    '',
    'Pouvez-vous me confirmer la bonne réception de mon dossier, et me dire s’il manque une pièce ?',
    '',
    'Bien cordialement,',
    '[Prénom Nom]',
    '[Téléphone]',
  ].join('\n');
  return { objet, corps, href: c.email ? `mailto:${c.email}?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}` : null };
}

/* Un docteur junior remplace avec sa licence tant qu'il n'a pas sa thèse et son DES (Conseil national,
   « L'interne ou le docteur junior remplaçant ») : la réponse le dit quand le conseil n'en parle pas. */
const RIEN_DJ = 'Le conseil ne dit rien de la licence d’un docteur junior.';

/** Les questions de la fiche : affichées dans des plis ET dans le `FAQPage` (mêmes chaînes). */
export function faqConseil(c: ConseilLicence): { question: string; answer: string }[] {
  const facs = c.facs.length > 1 ? `ta faculté si c’est l’une de celles-ci : ${c.facs.join(', ')}` : `ta faculté (${c.facs[0]})`;
  const ou = `Au ${c.nomConseil}, le conseil de ${facs}. ${c.envoi}`;
  const pieces = c.pieces
    ? `Le conseil ${c.duDepartement} demande : ${c.pieces.join(' ; ')}.`
    : `Le conseil ${c.duDepartement} ne publie pas sa liste en ligne. Les pièces demandées presque partout : ${PIECES_SOCLE.join(' ; ')}. Vérifie avec lui avant d’envoyer.`;
  const fin = c.dateFin
    ? `${c.dateFin} La date de fin est écrite sur ta licence : renouvelle-la avant.`
    : `Le conseil ne publie pas de date de fin en ligne : elle est écrite sur ta licence.${c.region === 'Outre-mer' ? ' Demande-la au conseil.' : ' Dans la plupart des départements, c’est le 30 novembre, quelle que soit la date de délivrance.'}`;
  const delai = c.delai
    ? `${c.delai} Ne confirme pas de dates de remplacement avant d’avoir ta licence.`
    : 'Le conseil n’annonce pas de délai. Compte environ un mois, davantage à l’automne, et ne confirme pas de dates de remplacement avant d’avoir ta licence.';
  const q = [
    { question: `Où demander sa licence de remplacement ${c.aVille} ?`, answer: ou },
    { question: `Quelles pièces envoyer au conseil de l’Ordre ${c.duDepartement} ?`, answer: pieces },
    { question: `Jusqu’à quand vaut la licence délivrée ${c.aVille} ?`, answer: fin },
    { question: `Combien de temps pour obtenir sa licence de remplacement ${c.aVille} ?`, answer: delai },
  ];
  if (c.docteurJunior) {
    const dj = c.docteurJunior.startsWith(RIEN_DJ)
      ? `Le conseil ${c.duDepartement} ne le précise pas : pose-lui la question. La règle nationale : tant que tu n’as pas ta thèse et ton DES, tu remplaces avec ta licence.${c.docteurJunior.slice(RIEN_DJ.length)}`
      : c.docteurJunior;
    q.push({ question: `Docteur junior ${c.aVille} : faut-il encore une licence ?`, answer: dj });
  }
  return q;
}
