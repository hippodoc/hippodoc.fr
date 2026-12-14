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
  { id: 'ufr', libelle: 'Ton UFR (« UFR de … »)', vide: 'ton UFR', exemple: 'médecine de Lille' },
  { id: 'chu', libelle: 'Ville de ton CHU de rattachement', vide: 'la ville de ton CHU', exemple: 'Lille' },
  { id: 'payeur', libelle: 'Hôpital qui te paie ce semestre', vide: 'l’hôpital qui te paie', exemple: 'CHU de Lille, ou CH de Roubaix (ta fiche de paie le dit)' },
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
  /** Pour les étapes : le site où les faire. */
  lien?: Source;
  /** Champs montrés en plus de ceux du modèle (pour la preuve des distances). */
  champsEnPlus?: string[];
  /** Les itinéraires à imprimer comme preuve de distance (indemnité de transport). */
  distances?: true;
  /** Ce qui s'ajoute au message envoyé par la messagerie (pas à la lettre imprimée). */
  noteMessage?: string;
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

/**
 * L'annexe de l'arrêté du 4 mars 2014, mot pour mot (outils/aides-internes/modeles/transport-annexe.txt,
 * que le test compare). Le modèle pré-rempli s'en tire par `champsDuModeleOfficiel` : chaque champ entre
 * parenthèses suivi de points devient une saisie, « l'arrêté du xxx » (tel quel au Journal officiel)
 * devient « l'arrêté du 4 mars 2014 ».
 */
export const ANNEXE_TRANSPORT =
  "Je soussigné(e) (nom et prénom de l'interne) ...................., interne en (préciser la spécialité et l'année) ...................., demeurant (adresse du domicile) ...................., inscrit(e) à l'unité de formation et de recherche de (dénomination de l'UFR) ...................., demande au centre hospitalier universitaire de (dénomination du CHU de rattachement) .................... à bénéficier de l'indemnité forfaitaire de transport conformément à l'arrêté du xxx.\n\nJ'atteste, par la présente, ne bénéficier d'aucun autre dispositif de prise en charge totale ou partielle de frais de transport pendant mon stage.\n\nFait, le\n\nSignature de l'interne :";

/** Les remplacements, chacun présent exactement une fois dans l'annexe (sinon : erreur). */
export const REMPLACEMENTS_TRANSPORT: [string, string][] = [
  ["(nom et prénom de l'interne) ....................", '{prenom} {nom}'],
  ["(préciser la spécialité et l'année) ....................", '{specialite}, {annee}'],
  ['(adresse du domicile) ....................', '{domicile}'],
  ["(dénomination de l'UFR) ....................", '{ufr}'],
  ['(dénomination du CHU de rattachement) ....................', '{chu}'],
  ["l'arrêté du xxx", "l'arrêté du 4 mars 2014"],
];

export function champsDuModeleOfficiel(annexe: string, remplacements: [string, string][]): string {
  let t = annexe;
  for (const [de, vers] of remplacements) {
    if (t.split(de).length !== 2) throw new Error(`demandes.ts : « ${de} » n'est pas une fois dans le modèle officiel`);
    t = t.replace(de, vers);
  }
  return t;
}

export const DEMANDES: Demande[] = [
  {
    id: 'transport',
    titre: 'Indemnité de transport',
    aides: ['transport'],
    forme: 'lettre',
    quand: 'Au CHU dont tu dépends pour ta paie, au début du stage ambulatoire.',
    destinataire: 'Direction des affaires médicales – CHU de {chu}',
    objet: 'Demande d’indemnité forfaitaire de transport – stage ambulatoire',
    modele: champsDuModeleOfficiel(ANNEXE_TRANSPORT, REMPLACEMENTS_TRANSPORT),
    pieces: [
      'La demande, datée et signée : c’est le modèle officiel, imprime-la',
      'La preuve des deux distances, plus de 15 km chacune : les itinéraires domicile → stage et CHU → stage, à imprimer depuis les boutons ci-dessous',
      'Souvent demandé par les CHU : un justificatif de domicile',
    ],
    noteMessage: 'Vous trouverez ci-joint ma demande datée et signée.',
    champsEnPlus: ['stageAdresse'],
    distances: true,
    officiel: { texte: 'arrêté du 4 mars 2014, annexe', url: `${LEGI}LEGIARTI000028690357` },
    source: { texte: 'Arrêté du 4 mars 2014, article 3', url: `${LEGI}LEGIARTI000028690360` },
  },
  {
    id: 'hebergement',
    titre: 'Indemnité d’hébergement',
    aides: ['hebergement'],
    forme: 'lettre',
    quand: 'Au CHU dont tu dépends pour ta paie, au début du stage ambulatoire en ZIP.',
    destinataire: 'Direction des affaires médicales – CHU de {chu}',
    objet: 'Demande d’indemnité forfaitaire d’hébergement – stage ambulatoire en zone d’intervention prioritaire',
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement celui de {chu}. J’effectue du {stageDebut} au {stageFin} un stage ambulatoire auprès de {stageLieu}, {stageAdresse}, situé dans une zone d’intervention prioritaire (1° de l’article L. 1434-4 du code de la santé publique).\n\nJe vous prie de bien vouloir me verser l’indemnité forfaitaire d’hébergement prévue par l’arrêté du 3 juillet 2018.\n\nConformément à son article 2, je certifie sur l’honneur supporter la charge d’un logement à titre onéreux, situé {domicile}. Je ne bénéficie pas d’un hébergement octroyé par une collectivité territoriale ou un établissement public, ni d’une aide financière versée par une collectivité territoriale pour un hébergement, et je ne dispose pas d’un logement à titre gratuit.' +
      FORMULE +
      '\n\nFait le …………, à ……………\n\n{prenom} {nom}',
    pieces: [
      'La demande, datée et signée : elle contient l’attestation sur l’honneur que demande l’arrêté',
      'Souvent demandés par les CHU : la convention ou l’attestation de stage, un justificatif de logement (bail ou quittance de loyer), et la preuve de la zone : la commune du stage sur Rézone, la carte de l’Assurance Maladie (rezonemed.ameli.fr)',
    ],
    source: { texte: 'Arrêté du 3 juillet 2018, article 2 ; article D6153-10-1 du code de la santé publique, 8°', url: `${LEGI}LEGIARTI000042480352` },
  },

  {
    id: 'abonnement',
    titre: 'Remboursement de l’abonnement',
    aides: ['abonnement'],
    forme: 'lettre',
    quand: 'Au service des affaires médicales, dès que tu as ton abonnement.',
    destinataire: 'Direction des affaires médicales – {payeur}',
    objet: 'Prise en charge partielle de mon abonnement de transport',
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement celui de {chu}. J’utilise les transports en commun pour me rendre sur mon lieu de travail, {stageLieu}.\n\nJe vous prie de bien vouloir mettre en place la prise en charge partielle de mon abonnement, à hauteur de 75 % de son prix, prévue par le décret n° 2010-676 du 21 juin 2010.\n\nVous trouverez ci-joint mon titre d’abonnement, établi à mon nom.' +
      FORMULE +
      SIGNATURE,
    pieces: ['Ton titre d’abonnement, à ton nom (le décret exige un titre nominatif)', 'Si ton CHU le demande : l’attestation de paiement de l’opérateur'],
    source: { texte: 'Décret n° 2010-676 du 21 juin 2010', url: `${LEGI}LEGIARTI000047987737` },
  },
  {
    id: 'mobilite',
    titre: 'Forfait mobilités durables',
    aides: ['mobilite'],
    forme: 'lettre',
    quand: 'À ton hôpital employeur, au plus tard le 31 décembre de l’année.',
    destinataire: 'Direction des affaires médicales – {payeur}',
    objet: 'Forfait mobilités durables {anneeFmd} : déclaration sur l’honneur',
    champs: [
      { id: 'anneeFmd', libelle: 'Année concernée', vide: 'l’année', exemple: '2026' },
      { id: 'modeFmd', libelle: 'Comment tu viens', vide: 'ton mode de transport', exemple: 'à vélo' },
      { id: 'joursFmd', libelle: 'Nombre de jours', vide: 'le nombre de jours', type: 'nombre' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe soussigné(e) {prenom} {nom}, interne en {specialite} ({annee}), avec pour CHU de rattachement celui de {chu}, déclare sur l’honneur avoir effectué mes déplacements entre ma résidence habituelle et mon lieu de travail {modeFmd} pendant {joursFmd} jours au cours de l’année {anneeFmd}.\n\nJe vous prie de bien vouloir me verser à ce titre le forfait mobilités durables prévu par le décret n° 2020-1554 du 9 décembre 2020.' +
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
    destinataire: 'Direction des affaires médicales – {payeur}',
    objet: 'Indemnité compensatrice d’avantages en nature',
    champs: [
      {
        id: 'situationAN',
        libelle: 'Ta situation',
        vide: 'ta situation',
        type: 'choix',
        options: ['ne me loge pas et ne me nourrit pas', 'me nourrit mais ne me loge pas', 'me loge mais ne me nourrit pas'],
      },
      { id: 'moisAN', libelle: 'Bulletins concernés', vide: 'les mois concernés', exemple: 'novembre et décembre 2026' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement celui de {chu}. Depuis le {stageDebut}, l’établissement {situationAN}.\n\nOr l’indemnité compensatrice d’avantages en nature prévue à l’article D. 6153-10-1 du code de la santé publique n’apparaît pas sur mes bulletins de paie de {moisAN}. Je vous remercie de bien vouloir la régulariser.' +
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
    destinataire: 'Direction des affaires médicales – {payeur}',
    objet: 'Indemnisation de gardes supplémentaires – {moisGardes}',
    champs: [
      { id: 'moisGardes', libelle: 'Mois des gardes', vide: 'le mois', exemple: 'novembre 2026' },
      { id: 'nbGardes', libelle: 'Nombre de gardes en plus', vide: 'le nombre de gardes', type: 'nombre' },
    ],
    modele:
      'Madame, Monsieur,\n\nJe suis interne en {specialite} ({annee}), avec pour CHU de rattachement celui de {chu}. Au cours du mois de {moisGardes}, j’ai assuré {nbGardes} garde(s) en sus du service de garde normal, qui comprend une garde de nuit par semaine et un dimanche ou jour férié par mois (arrêté du 10 septembre 2002, article 1).\n\nCes gardes doivent être indemnisées au montant prévu pour les gardes supplémentaires par l’arrêté du 20 mai 2016, soit 256,86 € brut la garde. Or mon bulletin de paie ne les fait pas apparaître à ce montant. Je vous remercie de bien vouloir procéder à la régularisation.\n\nVous trouverez ci-joint le planning des gardes validé pour ce mois.' +
      FORMULE +
      SIGNATURE,
    pieces: ['Le planning des gardes validé par ton service', 'Le bulletin de paie concerné'],
    source: { texte: 'Arrêté du 20 mai 2016 relatif aux gardes des internes, article 2', url: `${LEGI}LEGIARTI000048667840` },
  },
  {
    id: 'apl',
    titre: 'APL ou ALS',
    aides: ['apl', 'apl-28'],
    forme: 'etapes',
    quand: 'À la CAF, en ligne, dès que tu signes ton bail.',
    etapes: [
      'Si tu n’es pas encore allocataire, crée ton compte sur caf.fr.',
      'Fais une vraie demande, pas seulement une simulation : « Demande d’aide personnelle au logement (APL, ALF, ALS) ». La simulation n’est qu’une estimation ; seule la demande ouvre un droit.',
      'Déclare-toi étudiant (inscrit en DES) et donne les ressources demandées. Si la CAF te reconnaît étudiant, avant 28 ans elle compte un forfait à la place de ton salaire.',
      'Une seule demande sert aux deux aides : APL pour un logement conventionné, ALS sinon.',
      'À chaque changement de stage et de logement, déclare ta nouvelle adresse à la CAF : l’aide se recalcule.',
    ],
    lien: { texte: 'Aller sur caf.fr', url: 'https://www.caf.fr' },
    source: { texte: 'Service-public.fr, fiche F12006 ; article R822-20 du code de la construction et de l’habitation', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12006' },
  },
  {
    id: 'prime-activite',
    titre: 'Prime d’activité',
    aides: ['prime-activite'],
    forme: 'etapes',
    quand: 'À la CAF, en ligne ; elle se redemande chaque trimestre.',
    etapes: [
      'Vérifie la condition des étudiants : chacun des mois pris en compte, tes revenus d’activité doivent dépasser 1 162,80 € (seuil de service-public.fr). Tes premiers mois d’internat, un mois d’externat peut encore compter.',
      'Estime ton droit sur caf.fr : « Vérifier vos droits à la prime d’activité ».',
      'Si l’estimation donne un montant, dépose ta « Demande de prime d’activité » sur caf.fr.',
      'Chaque trimestre, vérifie la déclaration trimestrielle préremplie et valide-la.',
      'Signale à la CAF tout changement de situation.',
    ],
    lien: { texte: 'Aller sur caf.fr', url: 'https://www.caf.fr' },
    source: { texte: 'Service-public.fr, fiche F2882 ; article L842-2 du code de la sécurité sociale', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2882' },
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
  return `mailto:?subject=${encodeURIComponent(objet)}&body=${encodeURIComponent(corps.replace(/\r?\n/g, '\r\n'))}`;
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

/** Un itinéraire en voiture sur Google Maps (adresse « Maps URLs », api=1), pour prouver une distance. */
export function lienItineraire(depart: string, arrivee: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(depart)}&destination=${encodeURIComponent(arrivee)}&travelmode=driving`;
}
