/**
 * « Mon premier rempla » (/outils/premier-remplacement ; MIGRATION.md § 9.jn ; conception :
 * docs/superpowers/specs/2026-12-15-premier-remplacement-design.md).
 *
 * Chaque phrase reprend une « formulation retenue » des fichiers de vérification du guide du remplaçant
 * (`outils/guide-remplacant/verification/ordre.md`, `urssaf.md`, `carmf.md`, `impots.md`), où sont ses
 * sources mot pour mot. Rien ne s'écrit ici sans y être. Aucun import : le fichier se lit aussi dans les
 * essais (`node --test`).
 *
 * Un `id` ne change pas et ne se réutilise pas : il nomme la case gardée sur l'appareil.
 * ⚠️ Tailwind ne lit pas ce fichier (exclu du `content`).
 */

/** Date de la vérification des formulations reprises ici (édition du guide du remplaçant), affichée sur la page. */
export const PREMIER_REMPLA_VERIFIE_ISO = '2026-11-15';

export type Statut = 'interne' | 'dj' | 'these';
export type Regime = 'rspm' | 'pamc' | 'indecis';

export interface Etape {
  id: string;
  titre: string;
  /** Le moment, en quelques mots (« Avant ton premier jour »). */
  quand: string;
  texte: string;
  /** Le piège à éviter, facultatif. */
  piege?: string;
  /** La démarche elle-même. Une adresse en `/` reste sur le site. */
  lien?: { texte: string; url: string };
  statuts: Statut[];
  /** Absent : tous les régimes. */
  regimes?: Exclude<Regime, 'indecis'>[];
  moment: 'avant' | 'chaque' | 'annee';
}

const TOUS: Statut[] = ['interne', 'dj', 'these'];
const ETUDIANTS: Statut[] = ['interne', 'dj'];

export const ETAPES: Etape[] = [
  {
    id: 'licence',
    titre: 'Ta licence de remplacement',
    quand: 'Avant tout, dès tes semestres validés',
    texte:
      'Demande-la au conseil départemental de l’Ordre du lieu de ta faculté (ou de ton CHU). En médecine générale : 3 semestres d’internat validés, dont un en cabinet chez un praticien agréé ; dans une autre spécialité, le nombre de semestres dépend de ton DES. Elle vaut un an.',
    piege:
      'Pour chaque remplacement, le titulaire envoie ton contrat et ta licence à son conseil départemental avant ton premier jour : pour un interne, c’est sa demande d’autorisation (3 mois au plus, renouvelable). Tu n’as rien d’autre à faire, et tu peux commencer sans attendre la réponse.',
    lien: { texte: 'Ta licence, fac par fac', url: '/licence-remplacement' },
    statuts: ETUDIANTS,
    moment: 'avant',
  },
  {
    id: 'tableau-dj',
    titre: 'Ton inscription au tableau spécial des docteurs juniors',
    quand: 'Dans les 3 mois qui suivent ta nomination',
    texte:
      'Demande-la au conseil de l’Ordre du département de ton CHU de rattachement. Docteur junior, tu restes étudiant de 3e cycle : pour remplacer, il te faut aussi ta licence, et pour chaque remplacement, le titulaire envoie ton contrat à son conseil départemental (c’est sa demande d’autorisation).',
    piege: 'Jamais sur tes obligations de service, ni pendant un repos de sécurité.',
    statuts: ['dj'],
    moment: 'avant',
  },
  {
    id: 'inscription-ordre',
    titre: 'Ton inscription au tableau de l’Ordre',
    quand: 'Dès ton dernier semestre',
    texte:
      'Fais ta demande en ligne sur le site de l’Ordre : le code l’autorise dans les 4 mois qui précèdent ton diplôme. Le conseil départemental a 3 mois pour statuer, une fois ton dossier complet. Une fois inscrit, le remplacé n’a plus d’autorisation à demander : il prévient simplement l’Ordre avant le remplacement.',
    piege:
      'Dépose-la au plus tard dans le mois qui suit ton diplôme : tu peux alors continuer à remplacer avec ta licence et une autorisation jusqu’à la décision.',
    lien: { texte: 'S’inscrire au tableau (Ordre des médecins)', url: 'https://www.conseil-national.medecin.fr/medecin/carriere/sinscrire-tableau-lordre' },
    statuts: ['these'],
    moment: 'avant',
  },
  {
    id: 'rcp',
    titre: 'Ta responsabilité civile professionnelle (RCP)',
    quand: 'Avant ton premier rempla',
    texte:
      'Une assurance de responsabilité civile professionnelle à ton nom est obligatoire (art. L1142-2 du code de la santé publique). Sans elle, tu risques 45 000 € d’amende. Préviens ton assureur avant ton premier remplacement.',
    piege:
      'Celle du médecin remplacé ne te couvre pas. Celle de l’hôpital couvre ton stage, pas tes remplacements. Si tu as une RCP d’interne, demande par écrit si elle couvre tes remplacements libéraux, dans ta spécialité, et pour combien de jours.',
    lien: { texte: 'L’article L1142-2 (Légifrance)', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000025076559' },
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'cpam',
    titre: 'Ton inscription à la CPAM',
    quand: 'Avant ton premier jour',
    texte:
      'Inscris-toi auprès de la CPAM de ton lieu de résidence, en ligne sur remplacement-medecin.ameli.fr (parcours « thésé » ou « non thésé »).',
    lien: { texte: 'remplacement-medecin.ameli.fr', url: 'https://remplacement-medecin.ameli.fr/remplacement_medecin/' },
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'carte',
    titre: 'Ta carte et ton e-CPS',
    quand: 'Avant ton premier jour',
    texte:
      'Tu factures avec ta propre carte, jamais avec celle du médecin remplacé. Interne ou docteur junior, c’est ta carte de professionnel de santé en formation (CPF ; les cartes récentes portent la mention « CPS ») ; thésé, ta CPS. Fais configurer le logiciel du cabinet pour qu’il la reconnaisse. Active aussi ton e-CPS, l’application de l’Agence du numérique en santé, pour te connecter aux services en ligne.',
    piege:
      'Sur papier, tu utilises les ordonnances et feuilles de soins du remplacé : tu barres son nom et tu écris le tien avec la mention « remplaçant ».',
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'contrat',
    titre: 'Ton contrat de remplacement',
    quand: 'Signé avant ton premier jour',
    texte:
      'Même pour une seule journée : un contrat écrit, signé avant ton premier jour. Le titulaire l’envoie à son conseil départemental avant le remplacement ; si tu es interne ou docteur junior, cet envoi lui sert aussi de demande d’autorisation, et tu peux commencer sans attendre la réponse. Garde ton exemplaire.',
    piege:
      'Depuis le 30 juillet 2026, une restriction d’installation n’existe que si ton contrat contient une clause de non-réinstallation, et le modèle de l’Ordre pour les étudiants reprend encore l’ancienne règle. Fais écrire une durée et un périmètre précis, avant de signer.',
    lien: { texte: 'Signer ton contrat : les points à vérifier', url: '/blog/signer-contrat-remplacement' },
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'urssaf-rspm',
    titre: 'L’Urssaf : le service simplifié (RSPM)',
    quand: 'Dès ton premier rempla',
    texte:
      'Tu t’inscris et tu déclares sur urssaf.fr, rubrique du service simplifié pour les médecins. Cette inscription vaut déclaration de début d’activité : pas de guichet.',
    piege:
      'À ta première déclaration de l’année, tu choisis ta couverture invalidité-décès : 158 € (couverture à 25 %) ou 631 € (couverture complète) en 2026.',
    lien: { texte: 'urssaf.fr', url: 'https://www.urssaf.fr/' },
    statuts: TOUS,
    regimes: ['rspm'],
    moment: 'avant',
  },
  {
    id: 'urssaf-pamc',
    titre: 'L’Urssaf : ton début d’activité (PAMC)',
    quand: 'Dans les 8 jours qui suivent ton début',
    texte: 'Déclare ton début d’activité sur formalites.entreprises.gouv.fr, le guichet des formalités des entreprises. Coche la case « remplaçant » : tu ne paieras pas la contribution aux URPS.',
    lien: { texte: 'formalites.entreprises.gouv.fr', url: 'https://formalites.entreprises.gouv.fr/' },
    statuts: TOUS,
    regimes: ['pamc'],
    moment: 'avant',
  },
  {
    id: 'carmf-rspm',
    titre: 'La CARMF : une affiliation automatique',
    quand: 'À ton premier paiement',
    texte:
      'Au RSPM, toutes les cotisations, CARMF comprise, se paient à l’Urssaf, et ton affiliation à la CARMF est automatique : elle est prononcée au premier jour du trimestre de ton premier paiement. La CARMF peut te demander de confirmer ton adhésion.',
    statuts: TOUS,
    regimes: ['rspm'],
    moment: 'avant',
  },
  {
    id: 'carmf-pamc',
    titre: 'La CARMF, ta caisse de retraite',
    quand: 'Dans le mois qui suit ton début',
    texte:
      'Fais ta déclaration en vue de l’affiliation : ton affiliation est prononcée au premier jour du trimestre civil qui suit ton début. Étudiant qui remplace, le visa du conseil de l’Ordre ne t’est pas demandé.',
    piege:
      'Tu ne fais que des remplacements, tu ne paies pas de CFE et ton revenu net de l’année restera sous 15 000 € ? Tu peux demander à ne pas être affilié (case à cocher sur la déclaration d’affiliation). Ce n’est jamais automatique, et ces périodes ne comptent alors pas pour ta retraite, sans couverture invalidité-décès.',
    lien: { texte: 'Le formulaire d’affiliation (CARMF)', url: 'https://carmf.fr/doc/formulaires/cotisants/formulaire-affiliation.pdf' },
    statuts: TOUS,
    regimes: ['pamc'],
    moment: 'avant',
  },
  {
    id: 'compte-impots',
    titre: 'Ton compte et ton espace professionnel',
    quand: 'Dès le début',
    texte:
      'Un compte bancaire pour tes remplas, et, sur impots.gouv.fr, ton espace professionnel : c’est là, et seulement en ligne, qu’arrive ton avis de CFE (la cotisation foncière des entreprises), à payer avant le 15 décembre.',
    lien: { texte: 'impots.gouv.fr', url: 'https://www.impots.gouv.fr/' },
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'cfe',
    titre: 'Ta déclaration initiale de CFE',
    quand: 'Au plus tard le 31 décembre de ta première année',
    texte:
      'Dépose ta déclaration initiale de CFE (formulaire 1447-C-SD), sur papier à ton SIE, au plus tard le 31 décembre de l’année où tu commences. Pas de CFE l’année où tu commences ; l’année suivante, ta base est divisée par deux.',
    statuts: TOUS,
    moment: 'avant',
  },
  {
    id: 'signaler-cpam',
    titre: 'Signale-le à la CPAM',
    quand: '',
    texte: 'Chaque remplacement se signale à ta CPAM, avec l’adresse du cabinet.',
    statuts: TOUS,
    moment: 'chaque',
  },
  {
    id: 'note-retrocession',
    titre: 'Ta note de rétrocession',
    quand: '',
    texte:
      'Le code des impôts ne t’oblige pas à faire une facture pour tes rétrocessions, parce que ce sont des soins exonérés de TVA. Fais quand même une note de rétrocession à chaque remplacement : c’est la preuve de tes recettes en cas de contrôle. Mets-y : la date, un numéro qui se suit, ton nom suivi de « EI », ton adresse et ton SIREN, le nom et l’adresse du médecin remplacé, la période du remplacement, le montant, la date de paiement, et « Exonération de TVA, article 261, 4, 1° du CGI ».',
    statuts: TOUS,
    moment: 'chaque',
  },
  {
    id: 'retrocession',
    titre: 'Ton taux de rétrocession',
    quand: '',
    texte:
      'Aucun texte ne la fixe : c’est une négociation, en rapport avec les charges du cabinet. En médecine générale, l’usage tourne autour de 70 à 80 %. Le forfait d’astreinte revient à celui qui assure la garde. Écris-le dans ton contrat.',
    lien: { texte: 'La rétrocession, simplement', url: '/blog/retrocession-honoraires-medecin-remplacant' },
    statuts: TOUS,
    moment: 'chaque',
  },
  {
    id: 'renouvellement',
    titre: 'Renouvelle ta licence',
    quand: '',
    texte:
      'Ta licence expire à la date fixée par ton conseil, souvent mi-novembre ou fin novembre : lis-la sur ta licence. Pour la renouveler avant, envoie ton certificat de scolarité de la nouvelle année, avec les autres pièces que ton conseil demande.',
    lien: { texte: 'La date de ton conseil, fac par fac', url: '/licence-remplacement' },
    statuts: ETUDIANTS,
    moment: 'annee',
  },
];

export interface Question { id: string; question: string; reponse: string }

/** Les questions : des formulations retenues du guide (ordre.md, lignes 3, 4, 6, 9, 15 ; urssaf.md, 7a et 7c). */
export const QUESTIONS: Question[] = [
  {
    id: 'autorisation',
    question: 'Qui demande l’autorisation de remplacement d’un interne ?',
    reponse:
      'Le médecin que tu remplaces, en envoyant ton contrat et ta licence à son conseil départemental avant ton premier jour : tu n’as rien d’autre à faire, et tu peux commencer sans attendre la réponse. Elle vaut 3 mois au plus et se renouvelle. Tu ne remplaces que dans la spécialité de ton DES, et jamais sur ton temps de stage, ni pendant un repos de sécurité après une garde.',
  },
  {
    id: 'contrat-un-jour',
    question: 'Faut-il un contrat pour un seul jour de remplacement ?',
    reponse:
      'Oui. Même pour une seule journée : un contrat écrit, signé avant ton premier jour. Le remplacé prévient son conseil départemental avant le remplacement et lui transmet le contrat.',
  },
  {
    id: 'rcp-interne',
    question: 'Ma RCP d’interne couvre-t-elle mes remplacements ?',
    reponse:
      'Pas forcément. Demande par écrit si elle couvre tes remplacements libéraux, dans ta spécialité, et pour combien de jours. Celle du médecin remplacé ne te couvre pas, celle de l’hôpital couvre ton stage, pas tes remplacements.',
  },
  {
    id: 'urssaf',
    question: 'RSPM ou PAMC : quelle démarche à l’Urssaf ?',
    reponse:
      'Au RSPM, ton inscription au service simplifié pour les médecins, sur urssaf.fr, vaut déclaration de début d’activité : pas de guichet. En PAMC, déclare ton début d’activité sur formalites.entreprises.gouv.fr dans les 8 jours qui suivent.',
  },
  {
    id: 'these',
    question: 'Après la thèse, combien de temps peut-on rester remplaçant ?',
    reponse:
      'Aussi longtemps que tu veux : aucune loi ne t’impose de t’installer. Chaque remplacement doit en revanche rester temporaire et correspondre à une vraie absence du médecin remplacé.',
  },
];
