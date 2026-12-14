/**
 * Les demandes prêtes à envoyer des aides de l'interne (conception :
 * docs/superpowers/specs/2026-12-14-demandes-aides-internes-design.md). TypeScript pur, sans
 * dépendance, sans horloge ni navigateur : l'îlot `DemandesAides.tsx` l'affiche, `node --test` le
 * vérifie (`demandes.test.ts`).
 *
 * - Un modèle est un texte où `{champ}` marque une valeur saisie ; `remplir` le coupe en morceaux
 *   (texte, valeur, ou champ vide mis en évidence : « [ton CHU de rattachement] »).
 * - Un modèle officiel (`officiel`) est recopié MOT POUR MOT de son arrêté, champs compris ; seule
 *   la mise en page change (sources : outils/aides-internes/sources.md).
 * - Les lettres s'adressent au CHU : vouvoiement, tournures neutres (pas de « rattaché(e) ») ; les
 *   textes d'interface tutoient.
 */

export const CHAMPS_IDENTITE = [
  { id: 'prenom', libelle: 'Prénom', vide: 'ton prénom' },
  { id: 'nom', libelle: 'Nom', vide: 'ton nom' },
  { id: 'specialite', libelle: 'Spécialité (DES)', vide: 'ta spécialité', exemple: 'médecine générale' },
  { id: 'annee', libelle: 'Année d’internat', vide: 'ton année', exemple: '2e année' },
  { id: 'ufr', libelle: 'Faculté (UFR)', vide: 'ta faculté', exemple: 'UFR de médecine de Lille' },
  { id: 'chu', libelle: 'CHU de rattachement', vide: 'ton CHU de rattachement', exemple: 'CHU de Lille' },
  { id: 'stageLieu', libelle: 'Lieu de stage', vide: 'ton lieu de stage', exemple: 'cabinet du Dr Martin' },
  { id: 'stageAdresse', libelle: 'Adresse du stage', vide: 'l’adresse du stage' },
  { id: 'stageDebut', libelle: 'Début du stage', vide: 'la date de début', type: 'date' },
  { id: 'stageFin', libelle: 'Fin du stage', vide: 'la date de fin', type: 'date' },
  { id: 'domicile', libelle: 'Adresse de ton domicile', vide: 'ton adresse' },
] as const satisfies readonly Champ[];

export interface Champ {
  id: string;
  libelle: string;
  /** Ce qui s'affiche entre crochets quand le champ est vide. */
  vide: string;
  type?: 'texte' | 'date' | 'nombre' | 'choix';
  options?: readonly string[];
  exemple?: string;
}

export type Valeurs = Record<string, string>;

export interface Source {
  texte: string;
  url: string;
}

export interface Demande {
  /** Stable : ancre `#demande-<id>`, `data-ph`, événement. */
  id: string;
  titre: string;
  /** Les aides de la page (`AIDES` de src/data/aidesInternes.ts) dont la carte mène ici. */
  aides: string[];
  /** Une lettre ou un message à envoyer, ou un pas-à-pas (CAF). */
  forme: 'lettre' | 'etapes';
  destinataire?: string;
  objet?: string;
  /** Le modèle, `{champ}` pour une valeur. */
  modele?: string;
  /** Champs propres à cette demande, en plus de l'identité. */
  champs?: Champ[];
  pieces?: string[];
  etapes?: string[];
  /** Modèle recopié mot pour mot d'un texte officiel. */
  officiel?: Source;
  source: Source;
  /** Une ligne sous le titre : à qui, quand. */
  quand: string;
}

const LEGI = 'https://www.legifrance.gouv.fr/loda/article_lc/';
const SIGNATURE = '\n\n{prenom} {nom}\n{domicile}';
const FORMULE =
  '\n\nJe vous remercie par avance et reste à votre disposition pour tout document complémentaire.\n\nJe vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.';

export const DEMANDES: Demande[] = [
  {
    id: 'abonnement',
    titre: 'Remboursement de l’abonnement',
    aides: ['abonnement'],
    forme: 'lettre',
    quand: 'Au service des affaires médicales, dès que tu as ton abonnement.',
    destinataire: 'Direction des affaires médicales – {chu}',
    objet: 'Prise en charge partielle de mon abonnement de transport',
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement le {chu}. J’utilise les transports en commun pour me rendre sur mon lieu de travail, {stageLieu}.\n\nJe vous prie de bien vouloir mettre en place la prise en charge partielle de mon abonnement, à hauteur de 75 % de son prix, prévue par le décret n° 2010-676 du 21 juin 2010.\n\nVous trouverez ci-joint mon titre d’abonnement nominatif et le justificatif de son paiement.' +
      FORMULE +
      SIGNATURE,
    pieces: ['Ton titre d’abonnement, à ton nom', 'Le justificatif de paiement (facture ou relevé de l’opérateur)'],
    source: { texte: 'Décret n° 2010-676 du 21 juin 2010', url: `${LEGI}LEGIARTI000047987737` },
  },
  {
    id: 'mobilite',
    titre: 'Forfait mobilités durables',
    aides: ['mobilite'],
    forme: 'lettre',
    quand: 'À ton hôpital employeur, au plus tard le 31 décembre de l’année.',
    destinataire: 'Direction des affaires médicales – {chu}',
    objet: 'Forfait mobilités durables {anneeFmd} : déclaration sur l’honneur',
    champs: [
      { id: 'anneeFmd', libelle: 'Année concernée', vide: 'l’année', exemple: '2026' },
      { id: 'modeFmd', libelle: 'Comment tu viens', vide: 'ton mode de transport', exemple: 'à vélo' },
      { id: 'joursFmd', libelle: 'Nombre de jours', vide: 'le nombre de jours', type: 'nombre' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe soussigné(e) {prenom} {nom}, interne en {specialite} ({annee}), avec pour CHU de rattachement le {chu}, déclare sur l’honneur avoir effectué mes déplacements entre ma résidence habituelle et mon lieu de travail {modeFmd} pendant {joursFmd} jours au cours de l’année {anneeFmd}.\n\nJe vous prie de bien vouloir me verser à ce titre le forfait mobilités durables prévu par le décret n° 2020-1554 du 9 décembre 2020.' +
      FORMULE +
      '\n\nFait le …………, à ……………\n\n{prenom} {nom}',
    pieces: ['Pour le covoiturage : un relevé de la plateforme, ou l’attestation de ton covoitureur', 'Pour le vélo : rien d’obligatoire, mais garde une facture ou une attestation d’assurance (l’hôpital peut contrôler)'],
    source: { texte: 'Décret n° 2020-1554 du 9 décembre 2020, article 4', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000042636881' },
  },
  {
    id: 'logement-repas',
    titre: 'Indemnité de logement ou de repas absente',
    aides: ['logement-repas', 'logement', 'repas'],
    forme: 'lettre',
    quand: 'Au service des affaires médicales, si la ligne manque sur ta fiche de paie.',
    destinataire: 'Direction des affaires médicales – {chu}',
    objet: 'Indemnité compensatrice d’avantages en nature',
    champs: [
      {
        id: 'situationAN',
        libelle: 'Ta situation',
        vide: 'ta situation',
        type: 'choix',
        options: ['ni logé ni nourri', 'nourri mais pas logé', 'logé mais pas nourri'],
      },
      { id: 'moisAN', libelle: 'Bulletins concernés', vide: 'les mois concernés', exemple: 'novembre et décembre 2026' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement le {chu}. Depuis le {stageDebut}, je ne suis {situationAN} par l’établissement.\n\nOr l’indemnité compensatrice d’avantages en nature prévue à l’article D. 6153-10-1 du code de la santé publique n’apparaît pas sur mes bulletins de paie de {moisAN}. Je vous remercie de bien vouloir la régulariser.' +
      FORMULE +
      SIGNATURE,
    pieces: ['Tes bulletins de paie des mois concernés'],
    source: { texte: 'Arrêté du 8 juillet 2022 relatif aux émoluments, annexe X', url: `${LEGI}LEGIARTI000047847275` },
  },
  {
    id: 'gardes',
    titre: 'Gardes supplémentaires mal payées',
    aides: ['gardes'],
    forme: 'lettre',
    quand: 'Au service des affaires médicales, à réception d’un bulletin de paie incomplet.',
    destinataire: 'Direction des affaires médicales – {chu}',
    objet: 'Indemnisation de gardes supplémentaires – {moisGardes}',
    champs: [
      { id: 'moisGardes', libelle: 'Mois des gardes', vide: 'le mois', exemple: 'novembre 2026' },
      { id: 'nbGardes', libelle: 'Nombre de gardes en plus', vide: 'le nombre de gardes', type: 'nombre' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement le {chu}. Au cours du mois de {moisGardes}, j’ai assuré {nbGardes} garde(s) en sus du service de garde normal, qui comprend une garde de nuit par semaine et un dimanche ou jour férié par mois (arrêté du 10 septembre 2002, article 1).\n\nCes gardes doivent être indemnisées au montant prévu pour les gardes supplémentaires par l’arrêté du 20 mai 2016, soit 256,86 € brut la garde. Or mon bulletin de paie ne les fait pas apparaître à ce montant. Je vous remercie de bien vouloir procéder à la régularisation.\n\nVous trouverez ci-joint le planning des gardes validé pour ce mois.' +
      FORMULE +
      SIGNATURE,
    pieces: ['Le planning des gardes validé par ton service', 'Le bulletin de paie concerné'],
    source: { texte: 'Arrêté du 20 mai 2016 relatif aux gardes des internes, article 2', url: `${LEGI}LEGIARTI000048667840` },
  },
];

/** « 2026-11-02 » → « 2 novembre 2026 » ; toute autre valeur reste telle quelle. */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export function dateFr(v: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  if (!m) return v;
  const mois = MOIS[Number(m[2]) - 1];
  if (!mois) return v;
  const jour = Number(m[3]);
  return `${jour === 1 ? '1er' : jour} ${mois} ${m[1]}`;
}

export type Morceau = { t: string } | { champ: string; valeur: string } | { champ: string; vide: string };

/** Les champs d'une demande : l'identité, puis les siens. */
export function champsDe(d: Demande): Champ[] {
  return [...CHAMPS_IDENTITE, ...(d.champs ?? [])];
}

/** Coupe un modèle en morceaux ; un champ inconnu arrête tout (garde des tests). */
export function remplir(modele: string, valeurs: Valeurs, champs: Champ[]): Morceau[] {
  const parChamp = new Map(champs.map((c) => [c.id, c]));
  const morceaux: Morceau[] = [];
  let i = 0;
  for (const m of modele.matchAll(/\{([a-zA-Z]+)\}/g)) {
    if (m.index! > i) morceaux.push({ t: modele.slice(i, m.index) });
    const c = parChamp.get(m[1]);
    if (!c) throw new Error(`demandes.ts : champ inconnu « ${m[1]} »`);
    const brut = (valeurs[c.id] ?? '').trim();
    morceaux.push(brut ? { champ: c.id, valeur: c.type === 'date' ? dateFr(brut) : brut } : { champ: c.id, vide: c.vide });
    i = m.index! + m[0].length;
  }
  if (i < modele.length) morceaux.push({ t: modele.slice(i) });
  return morceaux;
}

/** Le texte brut : les champs vides restent entre crochets. */
export function texte(morceaux: Morceau[]): string {
  return morceaux.map((m) => ('t' in m ? m.t : 'valeur' in m ? m.valeur : `[${m.vide}]`)).join('');
}

/** Le lien `mailto:` : objet et texte remplis, destinataire laissé à l'interne. */
export function lienMessagerie(objet: string, corps: string): string {
  return `mailto:?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps)}`;
}

/** Les champs encore vides d'une demande (pour « Il te manque : … »). */
export function champsVides(d: Demande, valeurs: Valeurs): Champ[] {
  const modeles = `${d.modele ?? ''} ${d.objet ?? ''} ${d.destinataire ?? ''}`;
  const utilises = new Set([...modeles.matchAll(/\{([a-zA-Z]+)\}/g)].map((m) => m[1]));
  return champsDe(d).filter((c) => utilises.has(c.id) && !(valeurs[c.id] ?? '').trim());
}

/** La demande vers laquelle mène la carte d'une aide, s'il y en a une. */
export function demandeDeLAide(aide: string): Demande | undefined {
  return DEMANDES.find((d) => d.aides.includes(aide));
}
