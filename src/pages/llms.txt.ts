/**
 * /llms.txt — généré au build depuis la collection du blog (§ 9.bi).
 *
 * L'ancien fichier statique (public/llms.txt) ne citait AUCUN article : une seule
 * ligne « Blog », alors que robots.txt accueille explicitement les agents IA. Il
 * se périmait à chaque publication. L'en-tête et les sections Pages / Optional
 * sont repris mot pour mot ; les articles sont listés avec le titre et la
 * description du frontmatter.
 *
 * Depuis § 9.fp, rangés par thème (par série avant) : une section par thème, dans
 * l'ordre du registre, avec le lien de sa page et son introduction
 * (src/lib/blog-themes.ts), puis ses articles dans l'ordre de sa page (le plus
 * récent d'abord). Chaque article y est une fois.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_URL } from '@/lib/site';
import { BLOG_THEMES, themePath } from '@/lib/blog-themes';
import { byNewest } from '@/lib/blog-sort';
import { GUIDE_REMPLACANT } from '@/lib/guide-remplacant';
import { cotationsIndexees } from '@/lib/cotations/publication';
import { PAGES_ACTES, cheminDeLaPage } from '@/data/cotations/pages';

/* Le moyeu des cotations, seulement quand ses pages sont publiées (garde de publication, CLAUDE.md « Les
   cotations ») : pas en aperçu. */
const LIGNE_COTATIONS = cotationsIndexees()
  ? "\n- [Cotations en médecine générale](https://www.hippodoc.fr/outils/cotations): Les codes NGAP et CCAM de la médecine générale, leur tarif et la condition de chacun ; un assistant donne la cotation d'une consultation, ligne par ligne, avec le texte qui la fonde."
    // Les pages d'actes (tâche 7) : leur titre et leur description.
    + PAGES_ACTES.map((p) => `\n- [${p.h1.replace(/\u00a0/g, ' ')}](https://www.hippodoc.fr${cheminDeLaPage(p.slug)}): ${p.description.replace(/\u00a0/g, ' ')}`).join('')
  : '';

const EN_TETE = `# Hippodoc

> Logiciel de gestion pour médecins en France : calcule revenus, cotisations URSSAF, CARMF, impôts et Super-Net pour remplaçants, installés, collaborateurs et salariés.

Hippodoc est un logiciel français créé par un médecin pour les médecins remplaçants : il centralise revenus, rétrocessions, planning, contrats, cotisations URSSAF et CARMF, et prépare les déclarations (2035, 2042, DSFU/PAMC) avec un calcul automatique du Super-Net (ce qu'il reste vraiment après cotisations et impôts). Estimations conservatrices, conformes au CGI 2026.

Tarifs : 29 €/mois en mensuel ou 19 €/mois en facturation annuelle (228 €/an). Essai gratuit de 30 jours. Inscription : https://app.hippodoc.fr

Contact : contact@hippodoc.fr

## Pages

- [Accueil](https://www.hippodoc.fr/): Présentation du logiciel de gestion des médecins remplaçants et essai gratuit 30 jours.
- [Simulateur Super-Net](https://www.hippodoc.fr/simulateur): Estime le revenu net après impôts et cotisations selon ton profil (remplaçant, installé, mixte).
- [Guide des déclarations](https://www.hippodoc.fr/guide-declarations): Boussole interactive pour la déclaration 2035, 2042 et DSFU (volet PAMC), 12 profils médecins.
- [Calculette PAMC](https://www.hippodoc.fr/guide-declarations/calculette): Calculette publique des cases sociales DSFU (DSCS, DSAV, DSFA, DSDE, DSCN…).
- [DSFU (ex DS-PAMC) : les 15 cases du médecin](https://www.hippodoc.fr/guide-declarations/dsfu-pamc): DSCS, DSAV, DSDE, DSDX, DSFA… les 15 cases de la DSFU expliquées une par une : ce que l'URSSAF attend, qui remplit, et le pré-remplissage à corriger.
- [2042-C-PRO médecin : 5HQ, 5QC et exonérations](https://www.hippodoc.fr/guide-declarations/2042-c-pro): Les 5 cases de la 2042-C-PRO du médecin libéral : 5HQ en micro-BNC, 5QC au réel, et les cases d'exonération ZFU-TE, FRR et JEI. Ce que chacune attend.
- [Déclaration médecin remplaçant : cases et pièges](https://www.hippodoc.fr/guide-declarations/medecin-remplacant): Micro-BNC ou réel, 5HQ ou 5QC, DSCS et DSAV côté URSSAF : les cases que remplit un médecin remplaçant, et les erreurs qui reviennent chaque année.
- [Guide du médecin remplaçant 2026-2027 (PDF gratuit)](https://www.hippodoc.fr/guide): Guide offert de ${GUIDE_REMPLACANT.pages} pages pour internes et jeunes remplaçants : licence, contrat, rétrocession, RSPM ou PAMC, CARMF, micro-BNC, acomptes d'impôt, Super-Net.
- [Licence de remplacement, fac par fac](https://www.hippodoc.fr/licence-remplacement): Pour chaque faculté de médecine, le conseil de l'Ordre qui délivre la licence de remplacement, son canal, les pièces qu'il demande et un message prêt à envoyer.
- [Aides, primes et salaire de l'interne](https://www.hippodoc.fr/outils/aides-internes): Les aides et le salaire de l'interne en médecine, vérifiés sur les textes : salaire brut de la 1re à la 5e année et du docteur junior, indemnités d'hébergement et de transport en stage ambulatoire, prime des docteurs juniors en zone prioritaire, avantages en nature, gardes supplémentaires, abonnement de transport, forfait mobilités durables, APL, prime d'activité, CESP et aides des collectivités ; un questionnaire à cocher dit lesquelles s'appliquent.
- [Mon premier rempla : la checklist des démarches](https://www.hippodoc.fr/outils/premier-remplacement): Les démarches du premier remplacement, dans l'ordre, selon le statut (interne, docteur junior, thésé) et le régime (RSPM ou PAMC) : licence de remplacement ou inscription au tableau, RCP, CPAM, carte CPS, contrat, URSSAF, CARMF, espace professionnel des impôts ; à cocher.
- [Santé mentale des médecins et des internes](https://www.hippodoc.fr/sante-mentale-medecins): Les lignes d'écoute et d'aide des médecins, des remplaçants et des internes, vérifiées sur leurs sources : 3114 en cas d'urgence, Entraide de l'Ordre des médecins, MOTS, SPS, SOS Internes, SOS Amitié, Nightline, psychologue conventionné.
- [Outils gratuits](https://www.hippodoc.fr/outils): Les outils gratuits d'Hippodoc pour les médecins, rangés par besoin : ${cotationsIndexees() ? 'cotations, ' : ''}simulateur Super-Net, calculette fiscale, guide des déclarations, licence de remplacement, guide du remplaçant, aides de l'interne, premier rempla.${LIGNE_COTATIONS}
- [Tarifs](https://www.hippodoc.fr/tarifs): Mensuel 29 €/mois ou annuel 19 €/mois, essai gratuit 30 jours, résiliation à tout moment.
- [Blog](https://www.hippodoc.fr/blog): Fiches pratiques fiscalité, cotisations, contrats et conseils pour médecins remplaçants.
- [FAQ](https://www.hippodoc.fr/faq): Questions fréquentes sur l'usage d'Hippodoc.
- [Comparatif](https://www.hippodoc.fr/comparatif): Hippodoc face aux autres solutions de gestion pour médecins remplaçants.
- [Qui sommes-nous](https://www.hippodoc.fr/qui-sommes-nous): L'équipe et la mission.`;

const OPTIONNEL = `## Optional

- [Mentions légales](https://www.hippodoc.fr/mentions-legales)
- [Politique de confidentialité](https://www.hippodoc.fr/politique-confidentialite)
- [RGPD](https://www.hippodoc.fr/rgpd)
- [Conditions d'utilisation](https://www.hippodoc.fr/conditions-utilisations)`;

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const sections = BLOG_THEMES.map((t) => {
    const lignes = posts
      .filter((p) => p.data.theme === t.slug)
      .sort(byNewest)
      .map((p) => `- [${p.data.title}](${SITE_URL}/blog/${p.id}): ${p.data.description}`);
    return `## Blog — ${t.nom}\n\n${t.introduction}\n\nTout le thème : ${SITE_URL}${themePath(t.slug)}\n\n${lignes.join('\n')}`;
  });
  const corps = [EN_TETE, ...sections, OPTIONNEL].join('\n\n') + '\n';
  return new Response(corps, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
