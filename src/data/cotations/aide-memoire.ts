/**
 * Cotations (MIGRATION.md § 9.iy, « l'aide-mémoire », 14 décembre 2026) : l'aide-mémoire en tête de l'assistant, à la
 * place de la rangée « Les situations à repérer ». Retour du propriétaire : « je voyais plus un onglet ou endroit où tu
 * mettais toutes les situations à penser, avec les plus courantes ou utilisées au début ».
 *
 * Tout ce qui vaut d'y penser pendant une consultation : les douze situations (src/data/cotations/situations.ts), chaque
 * acte de la base (ceux des plaquettes de MG France compris) et les questions du contexte qui ajoutent un code (lieu,
 * horaires, garde, adressage). Rangé par moment de la consultation (`AIDE_MEMOIRE`, dans l'ordre de l'affichage), et dans
 * chaque groupe, le plus courant d'abord.
 *
 * **L'ordre** est un premier jugement, à revoir sur la mesure : l'ordre des plaquettes de MG France pour les gestes
 * (ECG, frottis, suture, infiltration…), la fréquence en médecine générale ailleurs. La requête PostHog qui compte les
 * actes cochés (`cotations_acte`) et les lignes choisies (`cotations_memo`, `cotations_situation`) est dans
 * MIGRATION.md § 9.iy : réordonner ici, ligne à ligne, d'après elle.
 *
 * Une ligne ne porte AUCUNE condition écrite ici : la condition de chacun de ses codes est celle du tableau du moyeu
 * (`TABLEAU` de src/data/cotations/moyeu.ts), écrite d'après les relevés et liée à eux, déjà publiée et relue. Plus de
 * `MAX_CODES_DETAILLES` codes (la suture, les contentions, les articulations) : une seule ligne de montants (« de … à … »),
 * et la condition commune à tous ses codes si elle est la même pour tous, sinon « Conditions : voir les sources » (jamais
 * une condition résumée à la main, qui pourrait perdre ce qui décide de l'argent). `refusDeLAideMemoire`
 * (src/lib/cotations/aide-memoire.ts) arrête la construction si un code manque à la base ou au tableau, si un relevé cité
 * n'existe pas, si une action vise un acte, une situation ou une question inconnus, si un acte de la base ou une situation
 * n'a pas sa ligne.
 *
 * - `id` : neutre (la situation, la valeur de l'acte, un code), fait le `data-ph` (`cotations_situation_<id>` pour une
 *   situation, comme avant ; `cotations_memo_<id>` sinon) et l'événement `cotations_memo` ({ ligne: id }) ; il ne change
 *   pas, et un `id` retiré ne se réutilise pas. Une ligne de situation porte l'identifiant de sa situation.
 * - `action` : `situation` (ses réponses et sa question, src/data/cotations/situations.ts), `acte` (coche l'acte, rien
 *   d'autre), `question` (mène à la question, ou à `repli` tant qu'elle ne se pose pas ; n'y répond jamais : aucune
 *   majoration ne se répond à la place du médecin).
 * - `libelle` : en mots simples ; une ligne de situation reprend le libellé de sa situation (aucun texte ici).
 * - `sansMesure` : la ligne dit l'âge du patient : ni événement ni autocapture (comme la situation `age-80`).
 */
export type ActionDeLigne = { situation: string } | { acte: string } | { question: string; repli?: string };

export interface LigneDeLAideMemoire {
  id: string;
  /** Absent pour une ligne de situation : le libellé de la situation. */
  libelle?: string;
  /** Les codes que la ligne fait penser, dans l'ordre de l'affichage ; chacun a sa ligne au tableau du moyeu. */
  codes: string[];
  action: ActionDeLigne;
  sansMesure?: true;
}

export interface GroupeDeLAideMemoire {
  id: string;
  titre: string;
  lignes: LigneDeLAideMemoire[];
}

/** Au-delà, les codes d'une ligne se résument en une ligne de montants (« de … à … »). */
export const MAX_CODES_DETAILLES = 4;

const S = (situation: string, codes: string[]): LigneDeLAideMemoire => ({ id: situation, codes, action: { situation } });
const A = (acte: string, libelle: string, codes: string[]): LigneDeLAideMemoire => ({ id: acte, libelle, codes, action: { acte } });
const Q = (id: string, libelle: string, codes: string[], question: string, repli?: string): LigneDeLAideMemoire => ({
  id,
  libelle,
  codes,
  action: repli ? { question, repli } : { question },
});

export const AIDE_MEMOIRE: GroupeDeLAideMemoire[] = [
  {
    id: 'patient',
    titre: 'Selon le patient',
    lignes: [
      S('imt', ['IMT']),
      { ...S('age-80', ['MOP']), sansMesure: true },
      S('rdv', ['RDV']),
      S('ccp', ['CCP']),
      S('epg', ['EPG']),
    ],
  },
  {
    id: 'enfant',
    titre: 'Un enfant',
    lignes: [
      { ...Q('meg', 'Enfant de moins de 6 ans', ['MEG'], 'age'), sansMesure: true },
      A('examen-enfant', 'Examen obligatoire de l’enfant', ['COE', 'COD', 'COB']),
      S('cso', ['CSO']),
      S('cte', ['CTE']),
      S('cse', ['CSE']),
      A('ase', 'Bilan à l’entrée d’un mineur dans la protection de l’enfance', ['ASE']),
      A('depistage-enfant', 'Dépistage de la surdité ou examen de la vision binoculaire', ['CDRP002', 'BLQP010']),
    ],
  },
  {
    id: 'venu',
    titre: 'Selon d’où il vient',
    lignes: [
      S('apres-hospit', ['GL1', 'MSH', 'MIC']),
      S('sas', ['SNP', 'MRT', 'SHE', 'MVR']),
      Q('mcg', 'Adressé par son médecin traitant, avec un retour vers lui', ['MCG'], 'adresseParMt', 'relation'),
      S('apc', ['APC', 'APV']),
      Q('mcu', 'Sollicité par son médecin traitant, un urgentiste ou le 15', ['MCU'], 'sollicite4j', 'relation'),
      A('adressage-4j', 'Tu adresses ton patient à un autre spécialiste, sous 4 jours ouvrés', ['MUT']),
      A('teleexpertise-donnee', 'Téléexpertise donnée, sans le patient', ['TE2']),
      A('teleexpertise-demandee', 'Demande de téléexpertise', ['RQD']),
    ],
  },
  {
    id: 'geste',
    titre: 'Un geste en plus',
    lignes: [
      A('ecg', 'Électrocardiogramme', ['DEQP003', 'YYYY490']),
      A('frottis', 'Frottis', ['JKHD001']),
      A('suture', 'Suture d’une plaie', ['QZJA002', 'QZJA017', 'QZJA015', 'QZJA016', 'QZJA012', 'QZJA001', 'QAJA013', 'QAJA005', 'QAJA002', 'QAJA004', 'QAJA006', 'QAJA012', 'QCJA001']),
      A('articulaire', 'Ponction, évacuation ou infiltration d’une articulation', ['MZLB001', 'NZLB001', 'LHLB001', 'MZHB002', 'NZHB002', 'MZJB001', 'NZJB001']),
      A('oreille', 'Bouchon d’oreille', ['CAGD001', 'CAGD002']),
      A('traumatologie', 'Contention, attelle ou réduction', ['MADP001', 'MEEP002', 'MFEP001', 'MZMP001', 'MGMP001', 'NFMP001', 'NFMP002', 'NGMP001', 'NGMP002']),
      A('diu', 'Stérilet : pose, changement ou retrait', ['JKLD001', 'JKKD001', 'JKGD001', 'JKGD004']),
      A('implant', 'Implant contraceptif', ['QZLA004', 'QZGA002']),
      A('spirometrie', 'Spirométrie', ['GLQP012']),
      A('biopsie', 'Biopsie de peau', ['QZHA001']),
      A('petit-geste', 'Panaris, thrombose hémorroïdaire, corps étranger, tamponnement nasal', ['MJPA010', 'EGFA007', 'QAGA003', 'GABD002']),
      A('canal-carpien', 'Infiltration du canal carpien', ['AHLB006']),
    ],
  },
  {
    id: 'dossier',
    titre: 'Un dossier ou une consultation longue',
    lignes: [
      S('dossier', ['MPH', 'GL3']),
      A('test-evaluation', 'Test d’évaluation d’une dépression ou d’un déficit cognitif', ['ALQP003', 'ALQP006']),
      A('deprescription', 'Consultation longue de déprescription', ['GL2']),
      A('annonce', 'Après la consultation d’annonce d’une maladie grave ou d’un VIH', ['MIS', 'PIV']),
    ],
  },
  {
    id: 'ailleurs',
    titre: 'Hors du cabinet',
    lignes: [
      Q('visite', 'Visite à domicile', ['VG', 'MD', 'MDM'], 'lieu'),
      A('visite-longue', 'Visite longue à domicile', ['VL']),
      A('soins-palliatifs', 'Visite de soins palliatifs', ['VSP']),
      Q('visite-nuit', 'Visite justifiée la nuit, le dimanche ou un jour férié', ['MDN', 'MDI', 'MDD'], 'justifiee', 'lieu'),
      Q('ik', 'Indemnités kilométriques', ['IK', 'IKM'], 'distanceAller', 'lieu'),
      Q('teleconsultation', 'Téléconsultation', ['TCG'], 'lieu'),
      Q('mu', 'Consultations interrompues pour partir sur-le-champ', ['MU'], 'mu', 'lieu'),
    ],
  },
  {
    id: 'horaires',
    titre: 'Le soir, le week-end, la garde',
    lignes: [
      Q('garde', 'Garde régulée, au cabinet', ['CRN', 'CRM', 'CRD', 'CRS'], 'garde', 'jour'),
      Q('garde-visite', 'Garde régulée, en visite', ['VRN', 'VRM', 'VRD', 'VRS'], 'garde', 'jour'),
      Q('urgence', 'Urgence la nuit, le dimanche ou un jour férié', ['MN', 'MM', 'F'], 'urgence', 'jour'),
      Q('mhp', 'Hors garde, aux horaires de la permanence des soins', ['MHP'], 'heure'),
    ],
  },
];

/** Les textes de l'aide-mémoire (tutoiement, apostrophe typographique). */
export const TEXTES_AIDE_MEMOIRE = {
  titre: 'Aide-mémoire',
  /** Le bouton qui l'ouvre : « Aide-mémoire · 47 cotations à penser ». */
  bouton: (n: number) => `${n} cotations à penser`,
  chapo: 'Les cotations à penser pendant la consultation, rangées par moment, les plus courantes d’abord.',
  fermer: 'Fermer',
  ajouter: 'Ajouter',
  ajoute: 'Ajouté',
  annuler: 'Annuler',
  repondre: 'Répondre',
  /** Une question qui ne se pose pas pour ce patient (ni elle, ni sa question de repli). */
  pasDeQuestion: 'La question paraît seulement quand elle change la cotation.',
  reste: 'Il reste à répondre :',
  conditionsAuxSources: 'Conditions : voir les sources.',
  /** « 13 codes » */
  nCodes: (n: number) => `${n} codes`,
  /** « de 24,21 € à 99,20 € » */
  deA: (min: string, max: string) => `de ${min} à ${max}`,
  sansTarif: 'Aucun tarif',
  /** « Aucun tarif en secteur 2 » : un code réservé au secteur 1 (MOP, MIS, PIV). */
  sansTarifEn: (secteur: string) => `Aucun tarif en secteur ${secteur}`,
  pied: 'Ta cotation',
  voir: 'Voir ma cotation',
};
