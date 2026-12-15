/**
 * Cotations (plan 2, tâche 7) : les textes des six pages d'actes du lot 1, `/outils/cotations/<slug>`
 * (conception : docs/superpowers/specs/2026-12-07-cotations-design.md, § 6 « Les pages d'actes », § 8).
 *
 * Écrits d'après les relevés (`outils/cotations/releves/`, identifiants de `releves.json`) et la carte
 * (`outils/cotations/carte.md`), jamais de mémoire ; repris des conditions du moyeu (`moyeu.ts`, relues par
 * la facturation) là où la même règle se dit. Chaque texte cite au moins un relevé : la page refuse de se
 * construire sinon (`refusDesPages`, src/lib/cotations/pages.ts). Un point contesté donne ses deux lectures
 * sans trancher ; un seuil ne s'écrit jamais sans le reste de sa règle (CLAUDE.md, « Règle entière »).
 * Aucun montant écrit ici : la phrase-réponse et le tableau des associations sont calculés par le moteur au
 * build, à la date de la construction ; chaque montant affiché porte ses réponses
 * (`data-cotations-exemple`), que `verify-site.mjs` recote (contrôle « cotations : exemples »).
 * Textes : tutoiement, apostrophe typographique, `typographier` pour les espaces insécables.
 */
import { typographier as t } from './moyeu.ts';
import type { Bloc, PageActe } from '../../lib/cotations/pages.ts';

// ——— Les relevés cités plusieurs fois ———
const ART_11_A = 'ameli-ngap-p-15-art-11-a';
const LAP_A = 'ameli-ccam-livres-1-3-p-20-art-iii-3-a';
const ECG_POINT_3 = 'ameli-ccam-livres-1-3-p-20-art-iii-3-a-3';
const FROTTIS_POINT_5 = 'ameli-ccam-livres-1-3-p-20-art-iii-3-a-5';
const REGLE_B = 'ameli-ccam-livres-1-3-p-22-art-iii-3-b-1';
/** Les actes qui ont leur propre cumul avec la consultation (LAP p. 20-22, points 5, 6, 9, 10, 11) : avec l’ECG, deux lectures. */
const PROPRES_CUMULS = ['ameli-ccam-livres-1-3-p-20-art-iii-3-a-5', 'ameli-ccam-livres-1-3-p-20-21-art-iii-3-a-6', 'jo-decision-uncam-2024-10-29-art-5-iv-9', 'jo-decision-uncam-2024-10-29-art-5-iv-10', 'jo-decision-uncam-2024-10-29-art-5-iv-11'];
const CODES_1_2 = 'ameli-ccam-livres-1-3-p-25-art-iii-3-codes-1-2';
const ARRONDI = 'jo-decision-uncam-2024-10-29-art-5-iii';
const REFERENCE = 'jo-convention-2024-06-04-p-122-art-74-reference';
const REMPLACANT = 'jo-convention-2024-06-04-p-9-art-10-4';
const ECG_LIGNE = 'ameli-ccam-complete-l-3983';
const ECG_A24 = 'ameli-ccam-annexe-24-p-44-deqp003';
const FROTTIS_LIGNE = 'ameli-ccam-complete-l-16491';
const FROTTIS_A24 = 'ameli-ccam-annexe-24-p-160-jkhd001';
const MD = 'ameli-ngap-p-28-art-14-2';
const MD_MOTIF = 'ameli-ngap-p-28-art-14-2-motif';
const MD_ECG = 'ameli-ngap-p-29-art-14-2-2';
const MU_ECG = 'ameli-ngap-p-25-art-14-1-ecg';
const GL = 'jo-decision-uncam-2024-10-29-art-7-viii';
const GL1 = 'jo-decision-uncam-2024-10-29-art-7-viii-a';
const GL2 = 'jo-decision-uncam-2024-10-29-art-7-viii-b';
const GL3 = 'jo-decision-uncam-2024-10-29-art-7-viii-c';
const MEMO_GL1 = 'ameli-memo-facturation-mg-p-6-gl1';
const MEMO_GL2 = 'ameli-memo-facturation-mg-p-6-gl2';
const MSH = 'ameli-ngap-p-52-53-art-15-5-b';
const MIC = 'ameli-ngap-p-52-art-15-5-a';
const MPH = 'ameli-ngap-p-67-68-art-15-9-a-mph';
const MPH_MEG = 'ameli-ngap-p-67-art-15-9-a-meg-coordination';
const MPH_1 = 'ameli-ngap-p-68-art-15-9-a-mph-1';
const MPH_1_FACTURATION = 'ameli-ngap-p-69-art-15-9-a-mph-1-facturation';
const MPH_2 = 'ameli-ngap-p-69-art-15-9-a-mph-2';
const MPH_3 = 'ameli-ngap-p-69-art-15-9-a-mph-3';
const MPH_APA_CONVENTION = 'jo-convention-2024-06-04-p-126-art-78-1-mph-apa';
const MEMO_MPH_APA = 'ameli-memo-facturation-mg-p-4-mph-apa';
const MEMO_MPH_MDPH = 'ameli-memo-facturation-mg-p-4-mph-mdph';
const TELECONSULTATION_COMPLEXES = 'ameli-memo-telemedecine-p-1-consultations-complexes';
const VL_A = 'ameli-ngap-p-43-art-15-2-3-a';
const VL_B = 'ameli-ngap-p-43-art-15-2-3-b';
const VL_C = 'ameli-ngap-p-44-art-15-2-3-c';
const VL_D = 'ameli-ngap-p-44-art-15-2-3-d';
const VL_D_UNE = 'ameli-ngap-p-44-art-15-2-3-d-une-seule';
const VL_TRIMESTRE = 'ameli-ngap-p-44-art-15-2-3-a-c-trimestre';
const VL_QUATRE = 'ameli-ngap-p-44-art-15-2-3-quatre-vl';
const VSP_CODE = 'ameli-ngap-p-44-art-15-2-3-b-vsp';
const VL_COORDINATION = 'ameli-ngap-p-44-art-15-2-3-coordination';
const VL_MEG = 'ameli-ngap-p-45-art-15-2-3-meg';
const MEMO_VL_A = 'ameli-memo-visites-longues-vsp-p-1-a';
const MEMO_VL_D = 'ameli-memo-visites-longues-vsp-p-2-d';
const MEMO_VL_NOTE = 'ameli-memo-visites-longues-vsp-p-2-note';
const IK = 'ameli-ngap-p-19-art-13-c';
const IK_CALCUL = 'ameli-ngap-p-19-art-13-c-1';
const IK_MU_MD = 'ameli-ngap-p-19-art-13-c-mu-md';
const IK_PLUS_PROCHE = 'ameli-ngap-p-20-art-13-c-3';
const IK_DEROGATION = 'ameli-ngap-p-20-art-13-c-3-derogation';
const IKM = 'ameli-ngap-p-21-art-13-c-4';
const MDM = 'ameli-ngap-p-29-art-14-2-5';
// La deuxième vague (§ 9.jm).
const MSH_C2S = 'ameli-ngap-p-51-art-15-5-c2s';
const MSH_OPPOSABLE = 'ameli-ngap-p-51-art-15-5-tarif-opposable';
const MSH_UN_SEJOUR = 'ameli-ngap-p-51-art-15-5-un-sejour';
const IMT = 'ameli-ngap-p-83-art-18-2';
const IMT_TRES_COMPLEXE = 'ameli-ngap-p-83-art-18-2-tres-complexe';
const IMT_MEMO = 'ameli-memo-facturation-mg-p-3-imt';
const IMT_LIGNE = 'ameli-ngap-p-229-annexe-2-imt';
const MT_DECLARATION = 'jo-convention-2024-06-04-p-18-art-18-2-declaration';
const MT_CHANGEMENT = 'jo-convention-2024-06-04-p-18-art-18-2';
const MT_ASSIMILES = 'jo-convention-2024-06-04-p-18-19-art-18-3';
const COE = 'ameli-ngap-p-32-art-14-9-coe';
const COE_CERTIFICAT = 'ameli-ngap-p-32-art-14-9-certificat';
const COE_MATERNITE = 'ameli-ngap-p-33-art-14-9-maternite';
const COE_MEG = 'ameli-ngap-p-33-art-14-9-meg';
const COE_MEMO = 'ameli-memo-facturation-mg-p-2-coe';
const COD_COB = 'jo-decision-uncam-2024-10-29-art-7-vii-b';
const MOP = 'ameli-ngap-p-48-art-15-2-5';
/** La note (6) de la page des tarifs d’ameli, qui borne la MOP au secteur à tarif opposable et à l’OPTAM. */
const TARIF_NOTE_6 = 'ameli-tarifs-mg-p-24-note-6';
const CCP = 'ameli-ngap-p-31-art-14-8';
const CCP_UNE_FOIS = 'ameli-ngap-p-31-art-14-8-une-fois';
const CCP_ANONYMAT = 'ameli-ngap-p-32-art-14-8-anonymat';
const CCP_COMPLEXE = 'ameli-ngap-p-32-art-14-8-consultation-complexe';
const CCP_MEMO = 'ameli-memo-facturation-mg-p-2-ccp';
const SNP = 'ameli-ngap-p-26-art-14-1-3';
const SNP_LIMITE = 'ameli-ngap-p-26-art-14-1-3-limite';
const SNP_NON_CUMUL = 'ameli-ngap-p-26-art-14-1-3-non-cumul';
const MRT = 'ameli-ngap-p-89-90-art-22-2-mrt';
const MRT_ATTESTER = 'ameli-ngap-p-90-art-22-2-attester';
const MRT_NON_CUMUL = 'ameli-ngap-p-90-art-22-2-non-cumul';
const MRT_SHE = 'ameli-ngap-p-90-art-22-2-she';
const MVR = 'ameli-ngap-p-27-art-14-1-5';
const MDD_SAMEDI = 'jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2';
const TCG_PARCOURS = 'jo-convention-2024-06-04-p-134-art-87-3';
const TCG_ALTERNANCE = 'jo-convention-2024-06-04-p-134-art-87-3-2';
const TCG_EXCEPTIONS = 'jo-convention-2024-06-04-p-134-135-art-87-4';
const TCG_SEUIL = 'jo-convention-2024-06-04-p-135-136-art-87-7';
const TCG_TERRITOIRE = 'ameli-ngap-p-34-art-14-9-3-a-territorialite';
const TCG_MAJORATIONS = 'ameli-ngap-p-35-art-14-9-3-a-majorations';
const TCG_URGENCE = 'ameli-memo-telemedecine-p-1-urgence';
const TCG_MEMO = 'ameli-memo-telemedecine-p-1-tcg';
const TE2_HORS_PRESENCE = 'ameli-ngap-p-36-art-14-9-4-hors-presence';
const TE2_NON_CUMUL = 'ameli-ngap-p-37-art-14-9-4-non-cumul';
const TE2_LIMITE = 'ameli-ngap-p-37-art-14-9-4-limite';
const TE2_DELAI = 'ameli-ngap-p-37-art-14-9-4-delai';
const TE2_COMPTE_RENDU = 'ameli-ngap-p-37-art-14-9-4-compte-rendu';
const RQD_DOSSIER = 'ameli-ngap-p-39-art-14-9-6-dossier';
const RQD_LIMITE = 'ameli-ngap-p-39-40-art-14-9-6-limite';
// La troisième vague (§ 9.jn) : codes dont les cas ont été validés le 15 décembre 2026.
const APC_PRINCIPE = 'ameli-ngap-p-78-art-18-b-principe';
const APC_CHAMP = 'ameli-ngap-p-80-art-18-b-champ-a';
const APC_QUATRE_MOIS = 'ameli-ngap-p-78-art-18-b-4-mois';
const APC_CONCLUSIONS = 'ameli-ngap-p-78-art-18-b-conclusions';
const APC_NON_CUMUL = 'ameli-ngap-p-78-79-art-18-b-non-cumul';
const APC_PROTOCOLISEES = 'ameli-ngap-p-79-art-18-b-protocolisees';
const APC_DEROGATION_A = 'ameli-ngap-p-79-art-18-b-a';
const APC_APV = 'ameli-ngap-p-81-art-18-b-apc-apv';
const APC_TARIF = 'ameli-tarifs-mg-p-3-apc';
const CSO = 'ameli-ngap-p-55-art-15-8-cso';
const CSO_DEUX_FOIS = 'ameli-ngap-p-55-art-15-8-cso-deux-fois';
const CSE = 'ameli-ngap-p-56-art-15-8-cse';
const CSE_UNE_FOIS = 'ameli-ngap-p-56-art-15-8-cse-une-fois';
const CSE_RETOUR = 'ameli-ngap-p-56-art-15-8-cse-retour';
const ASE = 'ameli-ngap-p-54-art-15-8-ase';
const ASE_CCX = 'ameli-ngap-p-54-art-15-8-ase-ccx';
const CTE_TND = 'ameli-ngap-p-71-art-15-9-a-cte-tnd';
const CTE_RELATION = 'ameli-ngap-p-71-art-15-9-a-cte-relation';
const CTE_FORMATION = 'ameli-ngap-p-71-art-15-9-a-cte-formation';
const CTE_CCE = 'ameli-ngap-p-71-art-15-9-a-cte-cce';
const CTE_UNE_SEULE = 'ameli-ngap-p-71-art-15-9-a-cte-une-seule';
/** Consultations complexes (article 15.8) et très complexes (15.9) : tarif opposable, ni MEG ni coordination ; pas de cumul entre elles. */
const COMPLEXES_MEG = 'ameli-ngap-p-54-art-15-8-a-a-meg-coordination';
const TRES_COMPLEXES_MEG = 'ameli-ngap-p-67-art-15-9-a-meg-coordination';
const COMPLEXES_NON_CUMUL = 'ameli-ngap-p-54-art-15-8-a-a-non-cumul';
const TRES_COMPLEXES_NON_CUMUL = 'ameli-ngap-p-67-art-15-9-a-non-cumul';

/** Un texte et ses relevés, typographié. */
const B = (texte: string, ...releves: string[]): Bloc => ({ texte: t(texte), releves });
const Q = (q: string, r: string, ...releves: string[]) => ({ q: t(q), r: t(r), releves });

/** La date des textes des pages : celle de leur dernier changement (le 15 décembre 2026 : « Relu par », titres et
    descriptions de l'audit SEO, MIGRATION.md § 9.jl ; écrites le 13 décembre 2026). */
const TEXTE_LE = '2026-12-15';
/** La date des textes des pages de la deuxième vague (§ 9.jm). */
const TEXTE_VAGUE_2 = '2026-12-15';
/** La date des textes des pages de la troisième vague (§ 9.jn). */
const TEXTE_VAGUE_3 = '2026-12-15';

/** La visite justifiée, premier patient vu au domicile. */
const VISITE_JUSTIFIEE = { lieu: 'domicile', rangDomicile: 'premier', justifiee: true };

export const PAGES_ACTES: PageActe[] = [
  {
    slug: 'ecg',
    codes: ['DEQP003'],
    titre: t('Cotation ECG (DEQP003) : tarif et cumul avec G'),
    h1: t('Cotation de l’ECG (DEQP003)'),
    fil: 'ECG',
    description: t('L’ECG se cote DEQP003 et se cumule à 100 % avec la consultation G : son tarif en secteur 1 et 2, les associations courantes, les pièges et les textes.'),
    partage: 'ECG (DEQP003) : tarif et cumul avec G',
    texteLe: TEXTE_LE,
    reponse: { actes: ['ecg'] },
    phrase: { codes: ['DEQP003'], cumul: B('Cumulable à 100 % avec la consultation ou la visite de référence : G au cabinet, VG à domicile.', ECG_POINT_3, REFERENCE) },
    associations: [
      { libelle: t('Au cabinet, avec la consultation'), reponses: { actes: ['ecg'] } },
      { libelle: t('Enfant de moins de 6 ans : la MEG reste sur la consultation'), reponses: { actes: ['ecg'], age: '0-5' } },
      { libelle: t('En visite justifiée, premier patient vu'), reponses: { actes: ['ecg'], ...VISITE_JUSTIFIEE } },
      { libelle: t('Avec un frottis de dépistage : plus de consultation'), reponses: { actes: ['ecg', 'frottis'], frottisDepistage: 'oui' }, sans: ['G'] },
      { libelle: t('Pendant une visite longue (maladie neurodégénérative)'), reponses: { actes: ['ecg', 'visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt', vlContexte: 'neurodegeneratif' }, sans: ['DEQP003'] },
    ],
    conditions: [
      B('DEQP003 est l’« électrocardiographie sur au moins 12 dérivations » de la CCAM.', ECG_LIGNE),
      B('Il se cumule à 100 % avec la consultation ou la visite de référence. Celle du généraliste est G au cabinet, VG à domicile, en secteur 1, en OPTAM, ou en secteur 2 quand elle est facturée au tarif opposable.', ECG_POINT_3, REFERENCE),
      B('En visite, la majoration de déplacement MD se cumule avec l’ECG ; la majoration d’urgence MU ne fait pas obstacle à sa cotation non plus.', MD_ECG, MU_ECG),
      B('Avec un autre acte technique de la CCAM fait dans le même temps, plus de consultation : les deux actes seuls, celui dont le tarif est le plus élevé à 100 %, l’autre à 50 %. L’outil suit le point 3. Autre lecture : le frottis de dépistage (comme la biopsie, le geste articulaire, le stérilet ou la spirométrie de dépistage) garde son propre cumul avec la consultation ; l’outil le signale en « À vérifier ».', ECG_POINT_3, REGLE_B, ...PROPRES_CUMULS),
      B('Le tarif dépend du secteur : une grille pour le secteur 1 et les adhérents à l’OPTAM ou à l’OPTAM-ACO, une autre hors de ces dispositifs.', ECG_LIGNE, ECG_A24),
    ],
    pieges: [
      B('Mettre une majoration de la NGAP (MEG, MOP…) sur l’ECG : elle ne s’applique pas à un acte de la CCAM, elle reste sur la consultation.', ART_11_A),
      B('Ajouter l’ECG à une consultation qui n’est pas celle de référence : visite longue (VL), VSP, consultations longues (GL1 à GL3), MPH, CCP, examen obligatoire de l’enfant. Le cumul ne vaut qu’avec G ou VG ; sinon, seul l’acte dont les honoraires sont les plus élevés est noté.', ECG_POINT_3, REFERENCE, ART_11_A),
      B('Avec un second acte qui a son propre cumul avec la consultation (frottis de dépistage, infiltration, stérilet…), le texte se lit de deux façons : voir « À vérifier ».', ECG_POINT_3, REGLE_B, ...PROPRES_CUMULS),
      B('Un acte à 50 % : aucun texte n’écrit l’arrondi du demi-tarif. L’outil arrondit au centime, le demi-centime vers le haut ; à recouper avec ton logiciel de facturation.', REGLE_B, ARRONDI),
    ],
    caisse: [
      B('À saisir : DEQP003, activité 1, phase 0.', ECG_LIGNE),
      B('Avec un second acte de la CCAM, chacun porte son code association : 1 pour l’acte à 100 %, 2 pour l’acte à 50 %.', CODES_1_2),
      B('En visite avec la MD, le motif de la visite se communique au service médical, à sa demande.', MD_MOTIF),
    ],
    faq: [
      Q('L’ECG se cumule-t-il avec la consultation ?', 'Oui, à 100 %, avec la consultation ou la visite de référence : G au cabinet, VG à domicile (CCAM, livre III, article III-3, A, point 3). Avec une autre consultation, comme une visite longue ou une consultation longue, seul l’acte le plus élevé est noté.', ECG_POINT_3, REFERENCE, ART_11_A),
      Q('Et avec la majoration de déplacement MD ?', 'Oui. La NGAP le dit : « La facturation de la MD peut se cumuler avec la cotation de l’électrocardiogramme » (article 14.2, 2). En visite justifiée, la ligne porte VG, MD et DEQP003.', MD_ECG),
      Q('ECG et frottis le même jour : que facturer ?', 'Les deux actes, sans la consultation : celui dont le tarif est le plus élevé à 100 % (code association 1), l’autre à 50 % (code 2), d’après le point 3 et le paragraphe B de l’article III-3 de la CCAM. L’outil suit le point 3. Autre lecture : le frottis de dépistage (comme la biopsie, le geste articulaire, le stérilet ou la spirométrie de dépistage) garde son propre cumul avec la consultation ; l’outil le signale en « À vérifier ».', ECG_POINT_3, REGLE_B, CODES_1_2, ...PROPRES_CUMULS),
      Q('Pourquoi deux tarifs ?', 'La CCAM a deux grilles : le secteur 1 et les adhérents à l’OPTAM ou à l’OPTAM-ACO d’un côté, les autres de l’autre. Si tu remplaces, réponds pour le médecin remplacé : tu adoptes sa situation, et ton activité est assimilée à la sienne pour la facturation (convention médicale, article 10-4).', ECG_LIGNE, REMPLACANT),
    ],
    voisines: ['frottis', 'visite-a-domicile', 'consultation-longue'],
    preRempli: { actes: ['ecg'] },
  },
  {
    slug: 'consultation-longue',
    codes: ['GL1', 'GL2', 'GL3'],
    titre: t('Cotation GL1, GL2, GL3 : consultation longue et tarif'),
    h1: t('Les consultations longues du médecin traitant (GL1, GL2, GL3)'),
    fil: 'Consultations longues',
    description: t('GL1 après une hospitalisation, GL2 pour déprescrire, GL3 pour le dossier d’APA : qui les facture, pour quel patient, leurs cumuls et des exemples.'),
    partage: 'Consultations longues GL1, GL2, GL3',
    texteLe: TEXTE_LE,
    reponse: { actes: ['apres-hospit'], relation: 'mt', age: '81-plus', hospitMotif: 'autre', hospitDelai: '30j' },
    phrase: { codes: ['GL1'], cumul: B('Au tarif opposable, à la place de la consultation G, une fois par an et par patient de plus de 80 ans.', GL, GL1) },
    associations: [
      { libelle: t('GL1 : sortie d’hospitalisation, dans les 45 jours'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '81-plus', hospitMotif: 'autre', hospitDelai: '45j' } },
      { libelle: t('GL2 : déprescription, au moins 10 lignes de traitement'), reponses: { actes: ['deprescription'], relation: 'mt', age: '81-plus' } },
      { libelle: t('GL3 : dossier d’APA (deux cotations possibles)'), reponses: { actes: ['dossier'], dossier: 'apa', relation: 'mt', age: '81-plus' } },
      { libelle: t('Patient de 80 ans, pas encore 81 : la GL1 à vérifier'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '80', hospitMotif: 'autre', hospitDelai: '30j' }, sans: ['GL1'] },
      { libelle: t('Avec un ECG : seul l’acte le plus élevé'), reponses: { actes: ['ecg', 'apres-hospit'], relation: 'mt', age: '81-plus', hospitMotif: 'autre', hospitDelai: '30j' }, sans: ['DEQP003'] },
    ],
    conditions: [
      B('GL1, GL2 et GL3 sont des consultations du médecin traitant, au tarif opposable, chacune une fois par patient de plus de 80 ans et par an.', GL),
      B('GL1 : dans les 45 jours après la sortie d’une hospitalisation ; une seule de GL1, MIC ou MSH par hospitalisation.', GL1, MEMO_GL1),
      B('GL2 : déprescription pour un patient qui a au moins 10 lignes de traitements médicamenteux, sur un bilan de médication réalisé en pharmacie.', GL2, MEMO_GL2),
      B('GL3 : remplissage du dossier d’allocation personnalisée d’autonomie (APA) ; pour un même patient, GL3 ou MPH, pas les deux.', GL3),
      B('Si tu remplaces le médecin traitant, ces codes te sont ouverts pour ses patients : le remplaçant « adopte la situation du remplacé », et son activité est assimilée à la sienne pour la facturation. Lecture à confirmer : l’outil le signale en « À vérifier ».', REMPLACANT),
    ],
    pieges: [
      B('Le patient de 80 ans, pas encore 81. Le texte dit « plus de 80 ans » ; le mémo d’ameli lit « 80 ans ou plus », une autre lecture attend 81 ans. L’outil ne tranche pas : il met sur la ligne ce que les deux lectures facturent (la consultation G) et donne les deux lectures en « À vérifier ».', GL, MEMO_GL1),
      B('GL1, MSH ou MIC après une même hospitalisation : une seule des trois. Après une hospitalisation avec notion de sévérité, ou d’un insuffisant cardiaque, deux cotations sont possibles (GL1, ou G avec la MSH ou la MIC) : l’outil montre les deux, sans choisir.', GL1, MSH, MIC),
      B('GL3 ou MPH pour le dossier d’APA. Le mémo d’ameli réserve la MPH au patient dont tu n’es pas le médecin traitant ou qui a moins de 80 ans ; la convention ouvre la MPH « sans condition d’âge », et « Pour une même demande APA, la majoration MPH ne peut être facturée si une GL3 a été facturée ». L’outil montre les deux codes.', MEMO_MPH_APA, MPH_APA_CONVENTION, GL3),
      B('Ajouter un ECG ou un autre acte technique : une consultation longue n’est pas la consultation de référence, seul l’acte dont les honoraires sont les plus élevés est noté.', REFERENCE, ART_11_A, ECG_POINT_3),
      B('À domicile : les consultations longues sont des consultations, et le texte ne dit rien du lieu ; l’outil ne couvre pas ce cas. À domicile, la visite longue (VL) existe.', GL, VL_C),
    ],
    caisse: [
      B('GL1 : le texte décrit ce que tu fais (l’état médical et l’autonomie du patient, sa compréhension du traitement, l’efficacité et la tolérance du traitement…) et demande de renseigner son dossier médical.', GL1),
      B('GL2 : la consultation s’appuie sur un bilan de médication réalisé en pharmacie ; le mémo d’ameli précise qu’il est requis pour facturer la GL2.', GL2, MEMO_GL2),
      B('Une fois par an et par patient, chacune : « Pas déjà facturée cette année pour ce patient ? », demande l’outil.', GL),
    ],
    faq: [
      Q('Qui peut facturer une consultation longue ?', 'Le médecin traitant, pour son patient de plus de 80 ans, au tarif opposable, chacune une fois par an (NGAP, article 15.2, décision de l’UNCAM du 29 octobre 2024). Si tu remplaces le médecin traitant, tu adoptes sa situation : l’outil te les ouvre pour ses patients et le signale en « À vérifier ».', GL, REMPLACANT),
      Q('Mon patient a 80 ans : GL ou pas ?', 'Le texte dit « plus de 80 ans ». Le mémo d’ameli lit « 80 ans ou plus » ; une autre lecture attend le 81e anniversaire. Tant que ce n’est pas tranché, l’outil met la consultation G sur la ligne, que les deux lectures facturent, et donne les deux lectures.', GL, MEMO_GL1),
      Q('Combien de GL1 par an ?', 'Une par an et par patient de plus de 80 ans, comme la GL2 et la GL3 (décision de l’UNCAM du 29 octobre 2024) ; le mémo d’ameli le redit : « une fois par an et par patient ». Et, pour une même hospitalisation, une seule de GL1, MIC ou MSH : la page de la sortie d’hospitalisation compare les trois.', GL, MEMO_GL1, GL1),
      Q('Dossier d’APA : GL3 ou MPH ?', 'L’une ou l’autre, pas les deux pour un même patient. La convention ouvre la MPH sans condition d’âge ; le mémo d’ameli la réserve au patient dont tu n’es pas le médecin traitant ou qui a moins de 80 ans. La convention est de rang plus haut : l’outil montre les deux codes, et le mémo en « À vérifier ».', GL3, MPH_APA_CONVENTION, MEMO_MPH_APA),
    ],
    voisines: ['dossier-mdph', 'visite-longue', 'ecg'],
    preRempli: { actes: ['apres-hospit'] },
  },
  {
    slug: 'frottis',
    codes: ['JKHD001'],
    titre: t('Cotation frottis (JKHD001) : tarif et cumul avec G'),
    h1: t('Cotation du frottis (JKHD001)'),
    fil: 'Frottis',
    description: t('Le frottis de dépistage du col se cote JKHD001 et se cumule à 100 % avec G : tarif en secteur 1 et 2, cas hors dépistage, avec un ECG, et les textes.'),
    partage: 'Frottis (JKHD001) : tarif et cumul avec G',
    texteLe: TEXTE_LE,
    reponse: { actes: ['frottis'], frottisDepistage: 'oui' },
    phrase: { codes: ['JKHD001'], cumul: B('Cumulable à 100 % avec la consultation, dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur.', FROTTIS_POINT_5) },
    associations: [
      { libelle: t('Dépistage du cancer du col, avec la consultation'), reponses: { actes: ['frottis'], frottisDepistage: 'oui' } },
      { libelle: t('Hors du dépistage : seul l’acte le plus élevé'), reponses: { actes: ['frottis'], frottisDepistage: 'non' }, sans: ['JKHD001'] },
      { libelle: t('Avec un ECG : plus de consultation'), reponses: { actes: ['ecg', 'frottis'], frottisDepistage: 'oui' }, sans: ['G'] },
    ],
    conditions: [
      B('JKHD001 est le « prélèvement cervicovaginal » de la CCAM.', FROTTIS_LIGNE),
      B('Il se cumule à 100 % avec la consultation « dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur ».', FROTTIS_POINT_5),
      B('Hors de ce cadre, la règle générale : les honoraires de la consultation ne se cumulent pas avec ceux de l’acte, seul l’acte dont les honoraires sont les plus élevés est noté.', LAP_A, ART_11_A),
      B('Avec un ECG fait dans le même temps, plus de consultation : les deux actes seuls, celui dont le tarif est le plus élevé à 100 %, l’autre à 50 %. L’outil suit le point 3. Autre lecture : le frottis de dépistage garde son propre cumul avec la consultation (comme la biopsie, le geste articulaire, le stérilet ou la spirométrie de dépistage) ; l’outil le signale en « À vérifier ».', ECG_POINT_3, REGLE_B, ...PROPRES_CUMULS),
      B('Le tarif dépend du secteur : une grille pour le secteur 1 et les adhérents à l’OPTAM ou à l’OPTAM-ACO, une autre hors de ces dispositifs.', FROTTIS_LIGNE, FROTTIS_A24),
    ],
    pieges: [
      B('Ajouter JKHD001 à la consultation pour un frottis qui n’est pas fait dans le cadre du dépistage : le cumul ne vaut que pour lui. Sinon, seul l’acte dont les honoraires sont les plus élevés est noté.', FROTTIS_POINT_5, ART_11_A),
      B('Un frottis pendant une consultation qui n’est pas la consultation de référence (CCP, consultations longues, MPH, examen obligatoire de l’enfant…). Le texte dit « avec ceux de la consultation » : une lecture y voit toute consultation, une autre la seule consultation de référence, G. L’outil ne tranche pas : ce cas est « non couvert », avec les deux lectures.', FROTTIS_POINT_5, REFERENCE),
      B('Un frottis et un autre acte technique que l’ECG (un stérilet, une biopsie…) : aucun texte ne dit s’ils se cotent avec la consultation. Trois lectures : la consultation et les deux actes, le second à 50 % ; les deux actes sans la consultation ; la consultation et un seul acte. Ce cas est « non couvert ».', LAP_A, REGLE_B),
      B('Un acte à 50 % : aucun texte n’écrit l’arrondi du demi-tarif. L’outil arrondit au centime, le demi-centime vers le haut ; à recouper avec ton logiciel de facturation.', REGLE_B, ARRONDI),
    ],
    caisse: [
      B('À saisir : JKHD001, activité 1, phase 0.', FROTTIS_LIGNE),
      B('La condition du cumul est écrite : « dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur ». Les recommandations elles-mêmes ne sont pas dans les textes que l’outil a relevés.', FROTTIS_POINT_5),
      B('Avec un ECG, chaque acte porte son code association : 1 pour l’acte à 100 %, 2 pour l’acte à 50 %.', CODES_1_2),
    ],
    faq: [
      Q('Le frottis se cumule-t-il avec G ?', 'Oui, à 100 %, s’il est fait dans le cadre du dépistage du cancer du col utérin selon les recommandations de la HAS en vigueur (CCAM, livre III, article III-3, A, point 5). Sinon, seul l’acte dont les honoraires sont les plus élevés est noté.', FROTTIS_POINT_5, ART_11_A),
      Q('Pourquoi le tarif change-t-il en secteur 2 ?', 'La CCAM a deux grilles : le secteur 1 et les adhérents à l’OPTAM ou à l’OPTAM-ACO d’un côté, les autres de l’autre. Le frottis a un tarif dans chacune.', FROTTIS_LIGNE, FROTTIS_A24),
      Q('Frottis et ECG le même jour ?', 'Les deux actes, sans la consultation : celui dont le tarif est le plus élevé à 100 % (code association 1), l’autre à 50 % (code 2), d’après le point 3 et le paragraphe B de l’article III-3 de la CCAM. L’outil suit le point 3. Autre lecture : le frottis de dépistage garde son propre cumul avec la consultation (comme la biopsie, le geste articulaire, le stérilet ou la spirométrie de dépistage) ; l’outil le signale en « À vérifier ».', ECG_POINT_3, REGLE_B, CODES_1_2, ...PROPRES_CUMULS),
      Q('Frottis pendant une consultation de contraception (CCP) ?', 'Le texte du frottis dit « avec ceux de la consultation », sans préciser laquelle : toute consultation, dans une lecture ; la seule consultation de référence, G, dans l’autre. L’outil ne choisit pas : il donne ce cas « non couvert », avec les deux lectures.', FROTTIS_POINT_5, REFERENCE),
    ],
    voisines: ['ecg', 'visite-a-domicile'],
    preRempli: { actes: ['frottis'] },
  },
  {
    slug: 'visite-longue',
    codes: ['VL', 'VSP'],
    titre: t('Cotation VL (visite longue) et VSP : tarif et MD'),
    h1: t('Cotation de la visite longue (VL) et de la VSP'),
    fil: 'Visite longue',
    description: t('La visite longue VL et la visite de soins palliatifs VSP du médecin traitant : les quatre situations, la MD, les limites par an, les pièges, des exemples.'),
    partage: 'Visite longue VL et VSP',
    texteLe: TEXTE_LE,
    reponse: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt', vlContexte: 'neurodegeneratif' },
    phrase: { codes: ['VL'], cumul: B('À la place de la visite VG ; la MD s’y ajoute quand la situation du patient ne permet pas d’envisager une consultation au cabinet.', VL_TRIMESTRE, MEMO_VL_NOTE) },
    associations: [
      { libelle: t('Maladie neurodégénérative en ALD'), reponses: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt', vlContexte: 'neurodegeneratif' } },
      { libelle: t('Même visite, justifiée : avec la MD'), reponses: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, relation: 'mt', vlContexte: 'neurodegeneratif' } },
      { libelle: t('80 ans et plus en ALD, à 80 ans'), reponses: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt', vlContexte: '80-ald', age: '80' } },
      { libelle: t('Première visite d’un patient en ALD qui ne peut se déplacer et te déclare médecin traitant'), reponses: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'choisit', vlContexte: 'premiere-visite-ald' } },
      { libelle: t('Soins palliatifs : VSP'), reponses: { actes: ['soins-palliatifs'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt' } },
      { libelle: t('Avec un ECG : seul l’acte le plus élevé'), reponses: { actes: ['ecg', 'visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'mt', vlContexte: 'neurodegeneratif' }, sans: ['DEQP003'] },
      { libelle: t('Patient d’un autre médecin traitant'), reponses: { actes: ['visite-longue'], ...VISITE_JUSTIFIEE, justifiee: false, relation: 'autre-mt', vlContexte: 'neurodegeneratif' }, sans: ['VL'] },
    ],
    conditions: [
      B('a) Au domicile d’un patient en ALD pour une pathologie neurodégénérative identifiée (maladie d’Alzheimer, de Parkinson, sclérose en plaques…), par le médecin traitant, si possible en présence des aidants habituels.', VL_A),
      B('b) Au domicile d’un patient en soins palliatifs, par le médecin traitant : le code est alors VSP.', VL_B, VSP_CODE),
      B('c) Au domicile d’un patient de 80 ans et plus en ALD, par le médecin traitant.', VL_C),
      B('d) Première visite au domicile d’un patient qui va entrer dans ta patientèle médecin traitant (il n’en a pas, ou en change), en incapacité de se déplacer pour raison médicale, et en ALD ou âgé de plus de 80 ans ; une seule VL à ce titre.', VL_D, VL_D_UNE),
      B('Dans les cas a) et c), une VL par trimestre de chaque année civile ; quatre VL au plus par an et par patient, tous contextes confondus.', VL_TRIMESTRE, VL_QUATRE),
      B('La MD s’ajoute dès lors que la situation de la personne ne permet pas d’envisager une consultation au cabinet.', MEMO_VL_NOTE),
    ],
    pieges: [
      B('Ajouter la VG : la VL et la VSP sont la visite, elles la remplacent.', VL_TRIMESTRE, VSP_CODE),
      B('Ajouter la MEG ou une majoration de coordination (MCG) : la visite très complexe n’y ouvre pas droit.', VL_MEG, VL_COORDINATION),
      B('Ajouter un ECG ou un autre acte technique : la VL et la VSP ne sont pas la visite de référence (VG), seul l’acte dont les honoraires sont les plus élevés est noté.', REFERENCE, ART_11_A, ECG_POINT_3),
      B('La première visite (d) d’un patient de 80 ans sans ALD : le texte dit « âgé de plus de 80 ans », dès 80 ans dans une lecture, à partir de 81 ans dans l’autre. L’outil ne l’ajoute pas et donne les deux lectures. Le cas c) écrit « 80 ans et plus » : la VL y vaut dès 80 ans.', VL_D, MEMO_VL_D, VL_C),
      B('La VL pour le patient d’un autre médecin traitant (cas a et c) : elle est réservée au médecin traitant.', VL_A, VL_C),
    ],
    caisse: [
      B('Le motif de la visite se communique au service médical, à sa demande.', MEMO_VL_NOTE, MD_MOTIF),
      B('Les conclusions de la visite s’inscrivent dans le dossier médical du patient.', MEMO_VL_A, MEMO_VL_D),
      B('Première visite (d) : le recueil du choix de déclaration de médecin traitant du patient.', MEMO_VL_D),
    ],
    faq: [
      Q('Qui peut facturer une visite longue ?', 'Le médecin traitant, au domicile de son patient en ALD pour une maladie neurodégénérative, ou de son patient de 80 ans et plus en ALD (NGAP, article 15.2.3, a et c). Ou le médecin qui se déplace pour la première fois chez un patient qui va le déclarer médecin traitant, s’il est en incapacité de se déplacer et en ALD ou âgé de plus de 80 ans (cas d).', VL_A, VL_C, VL_D),
      Q('Combien de VL par an ?', 'Quatre au plus par an et par patient, tous contextes confondus ; dans les cas a) et c), une par trimestre de chaque année civile ; dans le cas d), une seule au titre de la première visite (NGAP, article 15.2.3).', VL_QUATRE, VL_TRIMESTRE, VL_D_UNE),
      Q('La MD s’ajoute-t-elle à la VL ?', 'Oui, quand la situation de la personne ne permet pas d’envisager une consultation au cabinet ; le motif de la visite se communique au service médical, à sa demande (mémo d’ameli sur les visites longues).', MEMO_VL_NOTE),
      Q('VL ou VSP ?', 'La VSP pour un patient en soins palliatifs au sens de l’article L1110-10 du code de la santé publique, par le médecin traitant ; la VL pour les cas a), c) et d) (NGAP, article 15.2.3).', VL_B, VSP_CODE),
    ],
    voisines: ['visite-a-domicile', 'consultation-longue', 'dossier-mdph'],
    preRempli: { lieu: 'domicile', actes: ['visite-longue'] },
  },
  {
    slug: 'dossier-mdph',
    codes: ['MPH'],
    titre: t('Dossier MDPH : cotation MPH (code CCE) et tarif'),
    h1: t('Cotation du dossier MDPH (MPH, code CCE)'),
    fil: 'Dossier MDPH',
    description: t('Le certificat MDPH se cote MPH, transmis avec le code prestation CCE : ses trois contextes (MDPH, passage de dossier, APA), ses pièges et des exemples.'),
    partage: 'Dossier MDPH : la MPH (code CCE)',
    texteLe: TEXTE_LE,
    reponse: { actes: ['dossier'], dossier: 'mdph' },
    phrase: { codes: ['MPH'], cumul: B('À la place de la consultation, au tarif opposable ; le code prestation à transmettre est CCE.', MPH, MPH_MEG) },
    associations: [
      { libelle: t('Premier certificat MDPH complet'), reponses: { actes: ['dossier'], dossier: 'mdph' } },
      { libelle: t('Enfant de moins de 6 ans : sans MEG'), reponses: { actes: ['dossier'], dossier: 'mdph', age: '0-5' }, sans: ['MEG'] },
      { libelle: t('Passage de dossier d’un patient en situation de handicap sévère'), reponses: { actes: ['dossier'], dossier: 'changement-mt' } },
      { libelle: t('Dossier d’APA, patient d’un autre médecin traitant'), reponses: { actes: ['dossier'], dossier: 'apa', relation: 'autre-mt', age: '81-plus' } },
      { libelle: t('Dossier d’APA de ton patient de plus de 80 ans (deux cotations possibles)'), reponses: { actes: ['dossier'], dossier: 'apa', relation: 'mt', age: '81-plus' } },
      { libelle: t('Avec un ECG : seul l’acte le plus élevé'), reponses: { actes: ['ecg', 'dossier'], dossier: 'mdph' }, sans: ['DEQP003'] },
    ],
    conditions: [
      B('La MPH est une consultation très complexe, facturable dans trois contextes : le premier certificat médical complet de la MDPH ; le passage de dossier entre l’ancien et le nouveau médecin traitant d’un patient en situation de handicap sévère ; le dossier d’allocation personnalisée d’autonomie (APA).', MPH, MPH_1, MPH_2, MPH_3),
      B('Le code MPH s’inscrit dans le dossier médical du patient ; le code prestation à transmettre sur la feuille de soins est CCE.', MPH),
      B('Au tarif opposable ; pas de majoration pédiatrique ni de MEG, et pas de majoration de coordination.', MPH_MEG),
      B('Certificat MDPH : une seule fois par patient, avec le certificat complet joint au premier dépôt de dossier ; pas pour le certificat simplifié, ni pour les seuls volets ORL ou ophtalmologique.', MPH_1_FACTURATION),
      B('Passage de dossier : l’ancien et le nouveau médecin traitant facturent chacun la MPH. Le handicap sévère, c’est l’altération des capacités de décision ou d’action dans les actes essentiels de la vie quotidienne, qui demande la présence d’un aidant.', MPH_2),
      B('Dossier d’APA : une seule fois par patient ; pour un même patient, MPH ou GL3, pas les deux.', MPH_3, MPH_APA_CONVENTION),
    ],
    pieges: [
      B('Facturer la MPH pour un renouvellement, un certificat simplifié ou les seuls volets ORL ou ophtalmologique : elle ne vaut qu’une fois, au premier dépôt, avec le certificat complet.', MPH_1_FACTURATION),
      B('Ajouter la consultation G, la MEG ou la MCG : la MPH est la consultation, sans ces majorations.', MPH, MPH_MEG),
      B('La facturer en téléconsultation : les consultations complexes et très complexes « ne rentrent pas dans le champ de la téléconsultation ».', TELECONSULTATION_COMPLEXES),
      B('À domicile : la MPH est une consultation et le texte ne dit rien du lieu ; l’outil ne couvre pas ce cas.', MPH),
      B('Ajouter un ECG ou un autre acte technique : la MPH n’est pas la consultation de référence, seul l’acte dont les honoraires sont les plus élevés est noté.', REFERENCE, ART_11_A, ECG_POINT_3),
      B('Dossier d’APA de ton patient de plus de 80 ans. Le mémo d’ameli réserve la MPH au patient dont tu n’es pas le médecin traitant ou qui a moins de 80 ans (la GL3 seule, alors) ; la convention l’ouvre « sans condition d’âge », la MPH ou la GL3. L’outil montre les deux codes.', MEMO_MPH_APA, MPH_APA_CONVENTION, GL3),
    ],
    caisse: [
      B('Le code MPH dans le dossier médical du patient, et CCE sur la feuille de soins.', MPH),
      B('Un certificat est complet quand il contient les informations sur le retentissement de la pathologie dans la vie quotidienne, familiale, sociale et professionnelle ou scolaire ; en cas de déficience sensorielle, les volets ORL ou ophtalmologique y sont joints.', MEMO_MPH_MDPH),
    ],
    faq: [
      Q('Quel code saisir pour un dossier MDPH ?', 'La MPH s’inscrit dans le dossier médical du patient, et le code prestation transmis à l’Assurance Maladie est CCE (NGAP, article 15.9, a).', MPH),
      Q('La MPH se facture-t-elle à chaque renouvellement ?', 'Non. Elle est facturable une seule fois par patient, pour le certificat médical complet joint au premier dépôt de dossier MDPH ; pas pour le certificat simplifié, ni pour les seuls volets ORL ou ophtalmologique (NGAP, article 15.9, a).', MPH_1_FACTURATION),
      Q('Et pour un dossier d’APA ?', 'La convention ouvre la MPH pour le dossier d’APA « sans condition d’âge », à tous les médecins. Pour ton patient de plus de 80 ans dont tu es le médecin traitant, la GL3 est possible aussi : l’une ou l’autre, pas les deux. Le mémo d’ameli réserve la MPH aux autres cas : l’outil montre les deux codes.', MPH_APA_CONVENTION, MPH_3, MEMO_MPH_APA),
      Q('Peut-on la facturer en téléconsultation ?', 'Non : d’après le mémo d’ameli sur la télémédecine, les consultations complexes et très complexes « ne rentrent pas dans le champ de la téléconsultation ».', TELECONSULTATION_COMPLEXES),
    ],
    voisines: ['consultation-longue', 'visite-longue'],
    preRempli: { actes: ['dossier'], dossier: 'mdph' },
  },
  {
    slug: 'visite-a-domicile',
    codes: ['VG', 'MD', 'MDM', 'IK', 'IKM'],
    titre: t('Cotation de la visite à domicile : VG, MD et IK'),
    h1: t('Cotation de la visite à domicile (VG, MD, IK)'),
    fil: 'Visite à domicile',
    description: t('La visite du généraliste : VG, la majoration de déplacement MD ou MDM, les indemnités kilométriques IK et IKM, leur calcul, les pièges et des exemples.'),
    partage: 'Visite à domicile : VG, MD et IK',
    texteLe: TEXTE_LE,
    reponse: VISITE_JUSTIFIEE,
    phrase: { codes: ['VG', 'MD'], cumul: B('La MD s’ajoute à la visite quand la situation du patient ne permet pas d’envisager une consultation au cabinet.', MD) },
    associations: [
      { libelle: t('Visite justifiée, premier patient vu'), reponses: VISITE_JUSTIFIEE },
      { libelle: t('Visite non justifiée : la VG seule'), reponses: { ...VISITE_JUSTIFIEE, justifiee: false } },
      { libelle: t('Justifiée, à 7 km, hors de l’agglomération, en plaine'), reponses: { ...VISITE_JUSTIFIEE, memeAgglomeration: false, distanceAller: 7 } },
      { libelle: t('Justifiée, à 7 km, cabinet et domicile en zone de montagne'), reponses: { ...VISITE_JUSTIFIEE, memeAgglomeration: false, distanceAller: 7, zoneMontagne: 'les-deux' }, sans: ['MD'] },
      { libelle: t('Urgence : tu quittes tes consultations sur-le-champ (MU)'), reponses: { lieu: 'domicile', rangDomicile: 'premier', mu: true } },
      { libelle: t('Enfant de moins de 6 ans, visite justifiée'), reponses: { ...VISITE_JUSTIFIEE, age: '0-5' } },
      { libelle: t('Deuxième patient de la même famille'), reponses: { lieu: 'domicile', rangDomicile: 'famille' }, sans: ['VG', 'MD'] },
      { libelle: t('Avec un ECG, visite justifiée'), reponses: { ...VISITE_JUSTIFIEE, actes: ['ecg'] } },
    ],
    conditions: [
      B('VG est la visite de référence du généraliste au domicile du patient.', REFERENCE, 'ameli-ngap-p-226-annexe-2-vg'),
      B('MD : quand la situation de la personne ne permet pas d’envisager une consultation au cabinet. La nuit, le dimanche, les jours fériés et dès le samedi midi, elle prend une autre forme (MDN, MDI, MDD), avec ses propres conditions : le tableau du moyeu les donne.', MD, 'ameli-ngap-p-29-art-14-2-1', 'jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2'),
      B('MDM, à la place de la MD, si l’un ou l’autre des domiciles du patient ou du cabinet se situe en zone de montagne (au sens de la loi Montagne) ; la nuit, le dimanche ou le samedi après-midi en zone de montagne : MDM ou majoration de nuit ou du dimanche, le texte ne le dit pas : non couvert.', MDM, 'jo-convention-2024-06-04-p-128-art-80-1-mdm', 'ameli-ngap-p-29-art-14-2-1'),
      B('IK : quand la résidence du patient et ton domicile professionnel ne sont pas dans la même agglomération, et à plus de 2 km en plaine ou 1 km en montagne ; IK en plaine, IKM en montagne. Elles se calculent à chaque déplacement, 2 km déduits à l’aller et autant au retour (1 km en montagne).', IK, IK_CALCUL),
      B('Pour une visite du généraliste, les IK ne sont remboursées que si la visite ouvre droit à la majoration d’urgence (MU) ou à la majoration de déplacement (MD).', IK_MU_MD),
      B('Plusieurs patients de la même famille habitant ensemble : seul le premier compte pour une visite, les suivants comme des consultations, deux au plus en plus de la première visite.', 'ameli-ngap-p-77-art-16'),
      B('En établissement d’hébergement pour personnes âgées : la MD pour chaque patient, dans la limite de trois par déplacement, et les frais de déplacement une seule fois.', 'ameli-ngap-p-29-art-14-2-4', 'ameli-ngap-p-23-art-13-1'),
    ],
    pieges: [
      B('Ajouter l’indemnité forfaitaire de déplacement (ID). La NGAP l’écarte pour « la visite au domicile du malade effectuée par le médecin généraliste et désignée par la lettre clé V », et la convention ne la prévoit que « pour des actes effectués à domicile autre que la visite » du généraliste ; la visite s’écrit VG : lecture à confirmer.', 'ameli-ngap-p-18-art-13-a-visite', 'jo-convention-2024-06-04-p-180-annexe-1-art-1-id'),
      B('Facturer des IK sans MD ni MU : pour une visite du généraliste, elles n’ouvrent droit qu’avec l’une des deux.', IK_MU_MD),
      B('Cumuler la MU et la MD : elles ne se cumulent pas. Pour une visite urgente et justifiée, l’outil te demande laquelle tu factures.', 'ameli-ngap-p-29-art-14-2-3', 'ameli-ngap-p-25-art-14-1', MD),
      B('IKM quand un seul des deux, cabinet ou domicile, est en zone de montagne. L’IKM vaut « pour le professionnel de santé dans les territoires définis par la Loi Montagne » : là où tu exerces, ou là où va le déplacement. Le texte se lit des deux façons : l’outil met sur la ligne les IK de plaine, que les deux lectures remboursent au moins.', IKM, IK, IK_CALCUL),
      B('Oublier le plafond du médecin le plus proche : le remboursement ne peut dépasser l’indemnité calculée pour le médecin de même discipline, dans la même situation à l’égard de la convention, dont le domicile professionnel est le plus proche de la résidence du patient. Le médecin traitant y déroge à une distance raisonnable, dans la limite de 10 km en zone urbaine et de 30 km en zone rurale. L’outil calcule sur la distance que tu donnes.', IK_PLUS_PROCHE, IK_DEROGATION),
    ],
    caisse: [
      B('Le motif de la visite (MD) se communique au service médical, à sa demande.', MD_MOTIF),
      B('Le nombre d’IK : la distance aller moins 2 km, deux fois (aller et retour) en plaine ; moins 1 km, deux fois, en montagne. L’outil suppose un retour égal à l’aller.', IK_CALCUL),
      B('Si tu remplaces : la distance se compte depuis le cabinet du remplacé (tu adoptes sa situation) ou depuis ton propre domicile professionnel ; le texte se lit des deux façons. Donne la plus courte des deux, que les deux lectures remboursent.', IK_CALCUL, REMPLACANT),
    ],
    faq: [
      Q('Quand facturer la MD ?', 'Quand la situation de la personne ne permet pas d’envisager une consultation au cabinet (NGAP, article 14.2). Le motif de la visite se communique au service médical, à sa demande.', MD, MD_MOTIF),
      Q('Comment se calculent les IK ?', 'Hors de la même agglomération et à plus de 2 km en plaine (1 km en montagne), à chaque déplacement : 2 km déduits à l’aller et 2 km au retour en plaine, 1 et 1 en montagne (NGAP, article 13 C). Pour une visite du généraliste, seulement si elle ouvre droit à la MD ou à la MU.', IK, IK_CALCUL, IK_MU_MD),
      Q('En zone de montagne : MD ou MDM ?', 'La MDM, à la place de la MD, si le domicile du patient ou ton cabinet est en zone de montagne (NGAP, article 14.2, 5). Pour les IK, l’IKM quand les deux y sont ; un seul des deux : deux lectures, et l’outil met les IK de plaine.', MDM, IKM),
      Q('Deux patients de la même famille ?', 'Le premier est une visite ; les suivants sont des consultations, deux au plus en plus de la première visite (NGAP, article 16). La MD ne vaut que pour le premier.', 'ameli-ngap-p-77-art-16'),
    ],
    voisines: ['visite-longue', 'ecg'],
    preRempli: { lieu: 'domicile' },
  },  /* ——— La deuxième vague (audit SEO, phase B ; MIGRATION.md § 9.jm, 15 décembre 2026) : des codes déjà dans la
     base, cas de la base du 13 décembre 2026. ——— */
  {
    slug: 'sortie-hospitalisation',
    codes: ['MSH', 'MIC'],
    titre: t('Cotation MSH et MIC : sortie d’hospitalisation'),
    h1: t('Cotation après une sortie d’hospitalisation (MSH, MIC)'),
    fil: 'Sortie d’hospitalisation',
    description: t('La MSH dans les 30 jours après un séjour avec notion de sévérité, la MIC pour l’insuffisant cardiaque : qui les cote, en quel secteur, et des exemples.'),
    partage: 'MSH et MIC après une sortie d’hospitalisation',
    texteLe: TEXTE_VAGUE_2,
    reponse: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'severe', hospitDelai: '30j' },
    phrase: { codes: ['MSH'], s2Autre: true, cumul: B('En sus de la consultation ou de la visite, par le médecin traitant, dans les 30 jours après une hospitalisation avec notion de sévérité ; en secteur 2 sans OPTAM, seulement pour un patient bénéficiaire de la complémentaire santé solidaire.', MSH, MSH_C2S) },
    associations: [
      { libelle: t('MSH : séjour avec notion de sévérité, dans les 30 jours'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'severe', hospitDelai: '30j' }, s2Autre: true },
      { libelle: t('MIC : insuffisant cardiaque, avant la fin du 2e mois'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'insuffisance-cardiaque', hospitDelai: '2mois' }, s2Autre: true },
      { libelle: t('Secteur 2 sans OPTAM, patient bénéficiaire de la C2S'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'severe', hospitDelai: '30j', c2s: true } },
      { libelle: t('Patient de plus de 80 ans : GL1, ou G et MSH'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '81-plus', hospitMotif: 'severe', hospitDelai: '30j' }, s2Autre: true },
      { libelle: t('En visite justifiée, premier patient vu'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'severe', hospitDelai: '30j', ...VISITE_JUSTIFIEE }, s2Autre: true },
      { libelle: t('Au-delà de 30 jours, hors insuffisance cardiaque'), reponses: { actes: ['apres-hospit'], relation: 'mt', age: '26-79', hospitMotif: 'severe', hospitDelai: '45j' }, sans: ['MSH'] },
    ],
    conditions: [
      B('MSH : le médecin traitant, en consultation ou en visite, dans les 30 jours après une hospitalisation avec notion de sévérité (complication, comorbidités), en court séjour ou en psychiatrie, pour une intervention chirurgicale ou une pathologie chronique grave. Le patient est polypathologique, son autonomie altérée demande un suivi médical rapproché et la coordination avec au moins un intervenant paramédical.', MSH),
      B('MIC : le médecin traitant, au cabinet ou à domicile, en présence des aidants habituels, pour un insuffisant cardiaque polypathologique et polymédicamenté, hospitalisé en court séjour pour une décompensation, avant la fin du 2e mois après sa sortie.', MIC),
      B('Les deux se cotent à tarif opposable, en secteur 1 ou en OPTAM ; en secteur 2 sans OPTAM, seulement pour un bénéficiaire de la complémentaire santé solidaire.', MSH_C2S, MSH_OPPOSABLE),
      B('Une seule des deux par séjour hospitalier ; et une seule de GL1, MIC ou MSH pour une même hospitalisation.', MSH_UN_SEJOUR, GL1),
      B('Si tu remplaces le médecin traitant : l’outil les ajoute, le remplaçant « adopte la situation du remplacé » et « Son activité est assimilée à celle du médecin remplacé au regard de la facturation à l’Assurance maladie » (convention, article 10-4) ; lecture à confirmer, signalée en « À vérifier ».', REMPLACANT),
    ],
    pieges: [
      B('Les coter pour le patient d’un autre médecin traitant : elles sont réservées au médecin traitant du patient.', MSH, MIC),
      B('Coter la MSH au-delà de 30 jours : passé ce délai, plus de MSH. La MIC (insuffisance cardiaque) va jusqu’à la fin du 2e mois ; la GL1 (patient de plus de 80 ans), dans les 45 jours après la sortie ; sinon, G.', MSH, MIC, GL1),
      B('Plus de 80 ans : la GL1 (consultation longue de sortie d’hospitalisation, dans les 45 jours ; « une fois par an et par patient », précise le mémo d’ameli) est possible aussi. Une seule des trois pour la même hospitalisation ; quand deux sont possibles, l’outil montre les deux cotations, sans choisir.', GL1, MEMO_GL1),
      B('À domicile, la nuit ou le dimanche : avec la MSH ou la MIC, pas de MDN ni de MDD.', MSH_UN_SEJOUR),
      B('En téléconsultation, ou pour le patient d’un associé : la TCG ouvre droit aux majorations d’une consultation de référence, mais la MSH et la MIC accompagnent une consultation « longue et complexe », et « Les consultations complexes, très complexes […] ne rentrent pas dans le champ de la téléconsultation » (mémo d’ameli) ; et l’associé n’est considéré comme médecin traitant, dans le parcours de soins, que « Lorsque le médecin traitant désigné est indisponible ». Deux lectures : l’outil ne les ajoute pas.', MSH, MIC, TCG_MAJORATIONS, TELECONSULTATION_COMPLEXES, MT_ASSIMILES),
      B('Ajouter un ECG ou un autre acte technique : le texte ne dit pas si une consultation qui porte la MSH ou la MIC reste la consultation de référence ; l’outil ne couvre pas ce cas.', ECG_POINT_3, REFERENCE),
    ],
    caisse: [
      B('Le dossier montre le séjour : MSH, une intervention chirurgicale ou une pathologie chronique grave diagnostiquée ou décompensée ; MIC, une décompensation de l’insuffisance cardiaque en court séjour.', MSH, MIC),
      B('MIC : le texte décrit ce que tu fais (information du patient, efficacité et tolérance du traitement, plan de soins avec le cardiologue correspondant).', MIC),
    ],
    faq: [
      Q('Qui peut coter la MSH ?', 'Le médecin traitant du patient, à tarif opposable, en secteur 1 ou en OPTAM ; en secteur 2 sans OPTAM, seulement pour un patient bénéficiaire de la complémentaire santé solidaire (NGAP, article 15.5). Si tu remplaces le médecin traitant, le remplaçant « adopte la situation du remplacé » (convention, article 10-4) : l’outil l’ajoute, lecture à confirmer, signalée en « À vérifier ».', MSH, MSH_C2S, REMPLACANT),
      Q('Dans quel délai après la sortie ?', 'MSH : dans les 30 jours suivant l’hospitalisation. MIC : avant la fin du 2e mois suivant la sortie. GL1, pour un patient de plus de 80 ans : dans les 45 jours.', MSH, MIC, GL1),
      Q('MSH, MIC ou GL1 ?', 'Une seule pour une même hospitalisation (décision de l’UNCAM du 29 octobre 2024, GL1 ; NGAP, article 15.5). Quand deux sont possibles, l’outil montre les deux cotations avec leurs conditions, sans choisir pour toi.', GL1, MSH_UN_SEJOUR),
      Q('Et en visite à domicile ?', 'La MSH vaut pour une consultation ou une visite, la MIC au cabinet ou à domicile. En visite justifiée, la ligne porte VG, MD et la majoration. Les consultations à domicile avec MSH ou MIC ne se facturent ni avec la MDN, ni avec la MDD, qui s’applique « à partir du samedi midi pour la visite à domicile justifiée ».', MSH, MIC, MSH_UN_SEJOUR, MDD_SAMEDI),
    ],
    voisines: ['consultation-longue', 'visite-a-domicile', 'personne-agee'],
    preRempli: { actes: ['apres-hospit'] },
  },
  {
    slug: 'inscription-medecin-traitant',
    codes: ['IMT'],
    titre: t('Cotation IMT : inscription médecin traitant en ALD'),
    h1: t('Cotation de l’inscription comme médecin traitant (IMT)'),
    fil: 'Inscription médecin traitant',
    description: t('L’IMT se cote une fois, quand un patient en ALD exonérante te déclare médecin traitant : à la place de G, sans MEG ni MCG, ses pièges et des exemples.'),
    partage: 'IMT : inscription comme médecin traitant',
    texteLe: TEXTE_VAGUE_2,
    reponse: { actes: ['imt'], imtAld: true, relation: 'choisit' },
    phrase: { codes: ['IMT'], cumul: B('À la place de la consultation G, une seule fois par patient, à tarif opposable.', IMT, IMT_MEMO) },
    associations: [
      { libelle: t('Patient en ALD qui te déclare médecin traitant'), reponses: { actes: ['imt'], imtAld: true, relation: 'choisit' }, sans: ['G'] },
      { libelle: t('Patient qui n’est pas en ALD exonérante'), reponses: { actes: ['imt'], imtAld: false, relation: 'choisit' }, sans: ['IMT'] },
      { libelle: t('Enfant de moins de 6 ans : pas de MEG'), reponses: { actes: ['imt'], imtAld: true, relation: 'choisit', age: '0-5' }, sans: ['MEG'] },
      { libelle: t('Avec un ECG : seul l’acte le plus élevé'), reponses: { actes: ['ecg', 'imt'], imtAld: true, relation: 'choisit' }, sans: ['DEQP003'] },
      { libelle: t('Adressé par le SAS : pas de SNP'), reponses: { actes: ['imt'], imtAld: true, relation: 'choisit', adresse: 'sas' }, sans: ['SNP'] },
    ],
    conditions: [
      B('L’IMT est la consultation initiale d’inscription d’un médecin en tant que médecin traitant pour un patient relevant d’une ALD exonérante.', IMT_LIGNE),
      B('Elle se facture quand tu es déclaré médecin traitant d’un patient en affection longue durée ouvrant droit à une exonération du ticket modérateur, à tarif opposable, une seule fois par patient.', IMT, IMT_MEMO),
      B('La déclaration de choix du médecin traitant se fait lors d’une consultation physique, en ligne avec l’accord du patient ou sur le formulaire cosigné ; elle ne peut pas être réalisée en téléconsultation.', MT_DECLARATION),
      B('C’est une consultation très complexe : pas de majoration de coordination (MCG), pas de MEG pour l’enfant de moins de 6 ans.', IMT_TRES_COMPLEXE),
    ],
    pieges: [
      B('La coter pour un patient qui n’est pas en ALD exonérante : la consultation reste G.', IMT),
      B('La coter deux fois pour le même patient : elle n’est facturable qu’une seule fois par patient.', IMT, IMT_MEMO),
      B('Ajouter la MEG ou la MCG : l’IMT n’y ouvre pas droit.', IMT_TRES_COMPLEXE),
      B('En téléconsultation : la déclaration doit être faite en consultation physique, et les consultations très complexes n’entrent pas dans le champ de la téléconsultation. L’outil met la TCG seule.', MT_DECLARATION, TELECONSULTATION_COMPLEXES),
      B('Ajouter un ECG ou la SNP : l’IMT n’est pas la consultation de référence, seul l’acte le plus élevé est noté ; et la SNP ne se cumule pas avec « les consultations complexes et très complexes du champ des soins non programmés ».', REFERENCE, ART_11_A, SNP_NON_CUMUL),
      B('À domicile : le texte de l’IMT parle d’une consultation et ne dit rien du lieu ; l’outil ne couvre pas ce cas. La visite longue (VL) vaut pour la première visite au domicile d’un patient qui va entrer dans ta patientèle médecin traitant, en incapacité de se déplacer pour raison médicale, en ALD exonérante ou âgé de plus de 80 ans.', IMT, VL_D),
      B('Ajouter la MOP pour un patient de plus de 80 ans qui te choisit aujourd’hui : elle vaut pour les patients dont tu n’es pas le médecin traitant, et le changement prend effet à la date de signature du formulaire. Le texte ne dit pas si elle t’est encore ouverte : l’outil ne l’ajoute pas.', MOP, MT_CHANGEMENT),
    ],
    caisse: [
      B('La déclaration de choix du médecin traitant, en ligne ou sur le formulaire cosigné par le patient et toi.', MT_DECLARATION),
      B('Le changement de médecin traitant prend effet à la date de signature du formulaire.', MT_CHANGEMENT),
    ],
    faq: [
      Q('Quand coter l’IMT ?', 'Quand un patient en affection longue durée exonérante te déclare médecin traitant : la consultation se cote IMT, à la place de G, à tarif opposable (NGAP, article 18.2).', IMT),
      Q('Combien de fois ?', 'Une seule fois par patient (NGAP, article 18.2). L’acte de l’outil est la première consultation comme médecin traitant : à ne cocher qu’une fois pour ce patient.', IMT, IMT_MEMO),
      Q('Peut-on l’ajouter à la MEG ou à la MCG ?', 'Non. Consultation très complexe, elle ne se cumule pas avec une majoration de coordination et n’ouvre pas droit à la MEG (NGAP, article 18.2).', IMT_TRES_COMPLEXE),
      Q('Et en téléconsultation ?', 'Non : la déclaration de choix du médecin traitant s’effectue lors d’une consultation physique (convention, article 18-2), et les consultations très complexes n’entrent pas dans le champ de la téléconsultation.', MT_DECLARATION, TELECONSULTATION_COMPLEXES),
    ],
    voisines: ['personne-agee', 'teleconsultation', 'dossier-mdph'],
    preRempli: { actes: ['imt'] },
  },
  {
    slug: 'examens-obligatoires-enfant',
    codes: ['COE', 'COD', 'COB'],
    titre: t('Cotation COE : examens obligatoires de l’enfant'),
    h1: t('Cotation des examens obligatoires de l’enfant (COE, COD, COB)'),
    fil: 'Examens obligatoires de l’enfant',
    description: t('COE pour les trois examens du nourrisson (8 premiers jours, 9e ou 10e mois, 24e ou 25e mois), COD avant 6 ans, COB après : MEG, certificat, exemples.'),
    partage: 'COE, COD, COB : examens obligatoires de l’enfant',
    texteLe: TEXTE_VAGUE_2,
    reponse: { actes: ['examen-enfant'], examenEnfant: 'coe-8-10m', age: '0-5' },
    phrase: { codes: ['COE'], cumul: B('À la place de la consultation G, à tarif opposable, sans la MEG.', COE_MEG) },
    associations: [
      { libelle: t('Examen du 9e ou du 10e mois'), reponses: { actes: ['examen-enfant'], examenEnfant: 'coe-8-10m', age: '0-5' }, sans: ['G', 'MEG'] },
      { libelle: t('Examen des huit premiers jours'), reponses: { actes: ['examen-enfant'], examenEnfant: 'coe-8j', age: '0-5' } },
      { libelle: t('Examen du 24e ou du 25e mois'), reponses: { actes: ['examen-enfant'], examenEnfant: 'coe-23-25m', age: '0-5' } },
      { libelle: t('Autre examen obligatoire, avant 6 ans'), reponses: { actes: ['examen-enfant'], examenEnfant: 'autre', age: '0-5' }, sans: ['MEG'] },
      { libelle: t('Autre examen obligatoire, de 6 à 15 ans'), reponses: { actes: ['examen-enfant'], examenEnfant: 'autre', age: '6-15' } },
    ],
    conditions: [
      B('COE : les trois consultations du nourrisson pour les examens obligatoires, dans les huit jours suivant la naissance, du jour des 8 mois à la veille des 10 mois, du jour des 23 mois à la veille des 25 mois, par le pédiatre ou le généraliste.', COE),
      B('Pour les autres examens obligatoires de l’enfant, le généraliste facture COD avant 6 ans et COB à partir de 6 ans, en secteur 1, en OPTAM, ou en secteur 2 au tarif opposable.', COD_COB),
      B('Les COE se facturent à tarif opposable ; les consultations obligatoires de l’enfant ne se cumulent pas avec la MEG.', COE_MEG),
      B('L’examen des huit premiers jours est pris en charge au titre de l’assurance maternité, les suivants au titre de l’assurance maladie.', COE_MATERNITE),
    ],
    pieges: [
      B('Ajouter la MEG : les consultations obligatoires de l’enfant ne se cumulent pas avec elle.', COE_MEG),
      B('Coter une COE hors de ses trois fenêtres (les huit jours suivant la naissance, du jour des 8 mois à la veille des 10 mois, du jour des 23 mois à la veille des 25 mois), avant comme après : ce n’est pas un examen du nourrisson ; selon l’âge, COD ou COB si c’est un autre examen obligatoire, sinon G.', COE, COE_MEMO, COD_COB),
      B('En secteur 2 sans OPTAM, avec dépassement : le généraliste facture COV avant 6 ans et COA ensuite, des codes que l’outil ne couvre pas (il compte au tarif opposable).', COD_COB),
      B('Ajouter un ECG ou un autre acte technique : l’examen obligatoire n’est pas la consultation de référence, seul l’acte le plus élevé est noté.', REFERENCE, ART_11_A, ECG_POINT_3),
      B('À domicile ou en téléconsultation : le texte parle de consultations, il ne dit rien du lieu ; l’outil ne couvre pas ce cas.', COE),
    ],
    caisse: [
      B('Les résultats de l’examen dans le carnet de santé ; le cas échéant, le certificat de santé de l’âge de l’enfant, adressé dans les huit jours au médecin de la PMI du département.', COE_CERTIFICAT),
      B('Le mémo d’ameli rappelle les codes : COD pour les moins de 6 ans, COB pour les 6 ans et plus, pour les autres examens obligatoires.', COE_MEMO),
    ],
    faq: [
      Q('Quand coter une COE ?', 'Pour les trois examens obligatoires du nourrisson : dans les huit jours après la naissance, du jour des 8 mois à la veille des 10 mois, du jour des 23 mois à la veille des 25 mois (NGAP, article 14.9).', COE),
      Q('COE et MEG ?', 'Non : les consultations obligatoires de l’enfant ne sont pas cumulables avec la MEG du médecin généraliste (NGAP, article 14.9). La COE se facture à tarif opposable.', COE_MEG),
      Q('Et les autres examens obligatoires ?', 'Le généraliste facture COD pour les enfants de moins de 6 ans, COB à partir de 6 ans ; en secteur 2 sans OPTAM avec dépassement, COV et COA (décision de l’UNCAM du 29 octobre 2024).', COD_COB),
      Q('Qui prend en charge l’examen des huit jours ?', 'L’assurance maternité ; les examens suivants sont pris en charge au titre de l’assurance maladie (NGAP, article 14.9).', COE_MATERNITE),
      Q('Faut-il envoyer le certificat de santé ?', 'Le cas échéant, oui : établi sur l’imprimé du carnet de santé, il s’adresse dans les huit jours au médecin responsable de la PMI du département de résidence des parents (NGAP, article 14.9).', COE_CERTIFICAT),
    ],
    voisines: ['sante-sexuelle-jeunes', 'ecg', 'teleconsultation'],
    preRempli: { actes: ['examen-enfant'], age: '0-5' },
  },
  {
    slug: 'personne-agee',
    codes: ['MOP'],
    titre: t('Cotation MOP : majoration personne âgée de plus de 80 ans'),
    h1: t('Cotation de la majoration personne âgée (MOP)'),
    fil: 'Personne âgée (MOP)',
    description: t('La MOP, patient de plus de 80 ans, secteur 1 ou OPTAM : quand le généraliste non médecin traitant la cote, les deux lectures du texte, les pièges.'),
    partage: 'MOP : patient de plus de 80 ans',
    texteLe: TEXTE_VAGUE_2,
    reponse: { age: '81-plus', relation: 'sans-mt' },
    phrase: { codes: ['MOP'], s2Autre: true, cumul: B('En sus de la consultation, de la téléconsultation ou de la visite d’un patient de plus de 80 ans, en secteur 1 ou en OPTAM : « pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l’absence du médecin traitant » (NGAP, article 15.2.5). Pour un patient sans médecin traitant, toutes les lectures la donnent.', MOP) },
    associations: [
      { libelle: t('Patient de 81 ans sans médecin traitant, au cabinet'), reponses: { age: '81-plus', relation: 'sans-mt' }, s2Autre: true },
      { libelle: t('Le même, en visite justifiée'), reponses: { age: '81-plus', relation: 'sans-mt', ...VISITE_JUSTIFIEE }, s2Autre: true },
      { libelle: t('Le même, avec un ECG : la MOP reste sur la consultation'), reponses: { age: '81-plus', relation: 'sans-mt', actes: ['ecg'] }, s2Autre: true },
      { libelle: t('80 ans, pas encore 81 : la MOP à vérifier'), reponses: { age: '80', relation: 'sans-mt' }, sans: ['MOP'] },
      { libelle: t('Patient d’un autre médecin traitant, de passage'), reponses: { age: '81-plus', relation: 'autre-mt' }, sans: ['MOP'], s2Autre: true },
    ],
    conditions: [
      B('La MOP s’ajoute aux consultations, téléconsultations ou visites des patients âgés de plus de 80 ans.', MOP),
      B('Elle est réservée aux médecins en secteur à honoraires opposables et à ceux qui ont adhéré à l’OPTAM ou à l’OPTAM-ACO : en secteur 2 sans OPTAM, pas de MOP.', MOP, TARIF_NOTE_6),
      B('Elle bénéficie aux médecins pour les patients dont ils ne sont pas le médecin traitant, et aux généralistes en l’absence du médecin traitant. Pour un patient sans médecin traitant, toutes les lectures la donnent.', MOP),
    ],
    pieges: [
      B('La coter pour ton propre patient : tu en es le médecin traitant, elle ne s’applique pas.', MOP),
      B('Le patient de 80 ans, pas encore 81 : le texte dit « plus de 80 ans ». Il ne dit pas si c’est dès 80 ans ou à partir de 81 ans : l’outil laisse la MOP hors de la ligne et donne les deux lectures en « À vérifier ».', MOP),
      B('Le remplaçant, pour un patient du remplacé : il voit le patient en l’absence du médecin traitant, mais il adopte aussi la situation du remplacé et son activité est assimilée à la sienne. Deux lectures : l’outil les donne en « À vérifier ».', MOP, REMPLACANT),
      B('Le patient d’un autre médecin traitant, de passage, ou d’un associé : la seconde phrase du texte se lit comme un ajout ou comme une restriction. L’outil laisse la MOP hors de la ligne et donne les lectures.', MOP, MT_ASSIMILES),
      B('Le patient qui te choisit aujourd’hui comme médecin traitant : la MOP vaut pour les patients dont tu n’es pas le médecin traitant, et le changement prend effet à la date de signature du formulaire. Le texte ne dit pas si elle t’est encore ouverte : l’outil ne l’ajoute pas.', MOP, MT_CHANGEMENT),
      B('La mettre sur un acte de la CCAM : une majoration de la NGAP ne s’applique pas à un acte technique, elle reste sur la consultation.', ART_11_A),
    ],
    caisse: [
      B('La MOP se saisit en plus de la consultation (G), de la téléconsultation (TCG) ou de la visite (VG).', MOP),
      B('Si tu remplaces, ton secteur est celui du remplacé : tu adoptes sa situation.', REMPLACANT),
    ],
    faq: [
      Q('Qui peut coter la MOP ?', 'Un médecin en secteur 1 ou en OPTAM, pour un patient de plus de 80 ans dont il n’est pas le médecin traitant, ou, pour un généraliste, en l’absence du médecin traitant (NGAP, article 15.2.5). Cette seconde phrase se lit comme un ajout ou comme une restriction : pour le patient d’un autre médecin traitant, de passage, l’outil n’ajoute pas la MOP et donne les deux lectures.', MOP),
      Q('À partir de quel âge ?', 'Le texte dit « plus de 80 ans ». À 81 ans et plus, aucun doute. À 80 ans, pas encore 81, il se lit de deux façons : l’outil n’ajoute pas la MOP et donne les deux lectures.', MOP),
      Q('En téléconsultation ou en visite ?', 'Oui : elle est facturable en sus des consultations, téléconsultations ou visites (NGAP, article 15.2.5).', MOP),
      Q('Je remplace : MOP pour les patients du médecin remplacé ?', 'Deux lectures. Tu vois le patient en l’absence de son médecin traitant ; mais tu adoptes la situation du remplacé, et ton activité est assimilée à la sienne pour la facturation (convention, article 10-4). L’outil ne tranche pas : il donne les deux lectures en « À vérifier ».', MOP, REMPLACANT),
    ],
    voisines: ['sortie-hospitalisation', 'consultation-longue', 'visite-a-domicile'],
    preRempli: { age: '81-plus' },
  },
  {
    slug: 'sante-sexuelle-jeunes',
    codes: ['CCP'],
    titre: t('Cotation CCP : santé sexuelle et contraception des jeunes'),
    h1: t('Cotation de la consultation de santé sexuelle et de contraception (CCP)'),
    fil: 'Santé sexuelle (CCP)',
    description: t('La CCP, consultation de santé sexuelle, de contraception et de prévention des moins de 26 ans : une fois par patient, à la place de G, l’anonymat.'),
    partage: 'CCP : santé sexuelle et contraception',
    texteLe: TEXTE_VAGUE_2,
    reponse: { actes: ['ccp'], age: '16-25' },
    phrase: { codes: ['CCP'], cumul: B('À la place de la consultation G, une seule fois par patient de moins de 26 ans.', CCP, CCP_UNE_FOIS) },
    associations: [
      { libelle: t('Patiente ou patient de 16 à 25 ans'), reponses: { actes: ['ccp'], age: '16-25' }, sans: ['G'] },
      { libelle: t('Moins de 16 ans'), reponses: { actes: ['ccp'], age: '6-15' } },
      { libelle: t('26 ans ou plus : une consultation G'), reponses: { actes: ['ccp'], age: '26-79' }, sans: ['CCP'] },
      { libelle: t('Avec la pose d’un implant : seul l’acte le plus élevé'), reponses: { actes: ['implant', 'ccp'], implantGeste: 'pose', age: '16-25' }, sans: ['QZLA004'] },
      { libelle: t('Adressée par le SAS : pas de SNP'), reponses: { actes: ['ccp'], age: '16-25', relation: 'autre-mt', adresse: 'sas' }, sans: ['SNP'] },
    ],
    conditions: [
      B('La CCP est la consultation de santé sexuelle, de contraception et de prévention, réservée aux jeunes de moins de 26 ans.', CCP),
      B('Elle peut être réalisée par un généraliste, un gynécologue, un pédiatre ou une sage-femme, et ne se facture qu’une seule fois par patient.', CCP_UNE_FOIS),
      B('Le mémo d’ameli la dit facturée à tarif opposable ; tu y donnes des informations sur la contraception et les infections sexuellement transmissibles, conseilles, prescris et expliques la méthode choisie.', CCP_MEMO),
      B('Tu informes du droit à l’anonymat et respectes la décision du patient, au besoin avec un NIR anonyme.', CCP_ANONYMAT),
    ],
    pieges: [
      B('La coter une deuxième fois pour le même patient : une seule CCP par patient ; les consultations suivantes sont des G.', CCP_UNE_FOIS),
      B('Ajouter une majoration de coordination : consultation complexe, la CCP ne se cumule pas avec elle.', CCP_COMPLEXE),
      B('En téléconsultation : les consultations complexes n’entrent pas dans le champ de la téléconsultation. L’outil met la TCG, si le parcours est respecté.', TELECONSULTATION_COMPLEXES),
      B('Ajouter un acte technique (implant, stérilet, ECG) : la CCP n’est pas la consultation de référence, seul l’acte le plus élevé est noté. Avec un frottis ou une biopsie, l’outil ne couvre pas le cas.', REFERENCE, ART_11_A),
      B('Adressée par le SAS : la SNP ne se cumule pas avec « les consultations complexes et très complexes du champ des soins non programmés ».', SNP_NON_CUMUL),
    ],
    caisse: [
      B('Si le patient demande l’anonymat : le NIR anonyme que donne le mémo d’ameli, un pour la mineure, un pour le mineur.', CCP_MEMO, CCP_ANONYMAT),
      B('La CCP ne se facture qu’une fois : l’acte de l’outil est la première consultation de santé sexuelle, à ne cocher qu’une fois pour ce patient.', CCP_UNE_FOIS),
    ],
    faq: [
      Q('Qui peut bénéficier de la CCP ?', 'Les jeunes de moins de 26 ans, filles et garçons (NGAP, article 14.8). À 26 ans et plus, la consultation se cote G.', CCP),
      Q('Combien de fois par patient ?', 'Une seule fois par patient (NGAP, article 14.8). Les consultations suivantes sont des consultations G.', CCP_UNE_FOIS),
      Q('Comment respecter l’anonymat ?', 'Tu informes du droit à l’anonymat et respectes la décision du patient, en utilisant le cas échéant un NIR anonyme (NGAP, article 14.8) ; le mémo d’ameli en donne deux, pour la mineure et pour le mineur.', CCP_ANONYMAT, CCP_MEMO),
      Q('CCP et pose d’implant le même jour ?', 'La CCP n’est pas la consultation de référence : seul l’acte dont les honoraires sont les plus élevés est noté (NGAP, article 11 A). L’outil compare et garde le plus élevé.', ART_11_A, REFERENCE),
    ],
    voisines: ['frottis', 'examens-obligatoires-enfant', 'teleconsultation'],
    preRempli: { actes: ['ccp'], age: '16-25' },
  },
  {
    slug: 'soins-non-programmes',
    codes: ['SNP', 'MRT', 'SHE', 'MVR'],
    titre: t('Cotation SNP, MRT, SHE : soins non programmés et SAS'),
    h1: t('Cotation des soins non programmés : SAS et 15 (SNP, MRT, SHE)'),
    fil: 'Soins non programmés',
    description: t('SNP quand le SAS t’adresse un patient dont tu n’es pas le médecin traitant, MRT quand le 15 t’envoie le tien, SHE de 19 h à 21 h, MVR en visite.'),
    partage: 'SNP, MRT, SHE : soins non programmés',
    texteLe: TEXTE_VAGUE_2,
    reponse: { adresse: 'sas', relation: 'autre-mt' },
    phrase: { codes: ['SNP'], cumul: B('En sus de la consultation, quand le régulateur du SAS t’adresse un patient qui n’est pas de ta patientèle médecin traitant, vu dans les 48 heures.', SNP, SNP_NON_CUMUL) },
    associations: [
      { libelle: t('SAS : patient d’un autre médecin traitant'), reponses: { adresse: 'sas', relation: 'autre-mt' } },
      { libelle: t('SAS : vu entre 19 h et 20 h'), reponses: { adresse: 'sas', relation: 'autre-mt', heure: '19-20' }, sans: ['MHP'] },
      { libelle: t('SAS : ton propre patient'), reponses: { adresse: 'sas', relation: 'mt' }, sans: ['SNP'] },
      { libelle: t('Le 15 te demande de voir ton patient'), reponses: { adresse: '15', relation: 'mt' }, sans: ['SNP'] },
      { libelle: t('SAS : visite dans les 24 heures'), reponses: { adresse: 'sas', relation: 'autre-mt', ...VISITE_JUSTIFIEE, justifiee: false, sas24h: true } },
    ],
    conditions: [
      B('SNP : la consultation faite sous 48 heures par le médecin correspondant, non médecin traitant, sollicité par le médecin régulateur du SAS ; entre 19 h et 21 h, il facture en sus la SHE.', SNP),
      B('Vingt SNP par semaine au plus, par médecin.', SNP_LIMITE),
      B('MRT : la consultation en urgence du médecin traitant, dans les 48 heures après la demande du centre de régulation médicale des urgences, pendant ses horaires habituels de consultation ; à tarif opposable, quel que soit le secteur. Entre 19 h et 21 h, la SHE s’ajoute.', MRT, MRT_NON_CUMUL, MRT_SHE),
      B('MVR : la visite au domicile dans les 24 heures après l’appel de la régulation du SAS, à tarif opposable ; elle se cumule avec SNP et SHE.', MVR),
    ],
    pieges: [
      B('Coter la SNP pour un patient de ta patientèle médecin traitant : elle en est exclue. Pour ton patient envoyé par le 15, c’est la MRT.', SNP_NON_CUMUL, MRT),
      B('SNP avec la MCG, une majoration d’urgence (MU comprise) ou de permanence des soins, ou la MHP : elles ne se cumulent pas.', SNP_NON_CUMUL),
      B('SNP avec une consultation complexe ou très complexe : le texte exclut « les consultations complexes et très complexes du champ des soins non programmés » ; l’outil n’ajoute pas la SNP à la CCP, la COE, la MPH, l’IMT ou la visite longue, la consultation seule.', SNP_NON_CUMUL),
      B('MRT et SNP ensemble, ou MRT avec une majoration de permanence des soins, d’urgence ou la MHP : pas de cumul.', MRT_NON_CUMUL),
      B('Le patient d’un associé, adressé par le SAS : la SNP exclut la patientèle médecin traitant, et « Lorsque le médecin traitant désigné est indisponible », un médecin de même spécialité du même cabinet ou de la même maison de santé pluriprofessionnelle peut être considéré comme médecin traitant dans le parcours de soins, « dès lors qu’ils se sont enregistrés » auprès de l’Assurance maladie comme exerçant dans ce cadre. Deux lectures : l’outil laisse la SNP hors de la ligne.', SNP_NON_CUMUL, MT_ASSIMILES),
    ],
    caisse: [
      B('MRT : tu dois pouvoir attester avoir été appelé par la régulation médicale.', MRT_ATTESTER),
      B('SNP : l’outil rappelle la limite de vingt par semaine et le délai de 48 heures.', SNP_LIMITE, SNP),
    ],
    faq: [
      Q('SNP ou MRT ?', 'SNP quand le régulateur du SAS t’adresse un patient qui n’est pas de ta patientèle médecin traitant (NGAP, article 14.1.3). MRT quand le centre de régulation des urgences te demande de voir ton propre patient : consultation dans les 48 heures, pendant les horaires habituels de tes consultations, à tarif opposable, quel que soit le secteur (NGAP, article 22-2). Jamais les deux.', SNP, MRT, MRT_NON_CUMUL),
      Q('Combien de SNP par semaine ?', 'Vingt au plus, par médecin (NGAP, article 14.1.3).', SNP_LIMITE),
      Q('Et entre 19 h et 21 h ?', 'La SHE s’ajoute, en sus de la SNP (demande du SAS) ou de la MRT (demande de la régulation médicale) (NGAP, articles 14.1.3 et 22-2).', SNP, MRT_SHE),
      Q('La SNP se cumule-t-elle avec la MHP ?', 'Non. La SNP et la SHE ne se cumulent ni avec la MHP, ni avec les majorations d’urgence ou de permanence des soins, ni avec la MCG (NGAP, article 14.1.3).', SNP_NON_CUMUL),
    ],
    voisines: ['visite-a-domicile', 'teleconsultation', 'inscription-medecin-traitant'],
    preRempli: { adresse: 'sas' },
  },
  {
    slug: 'teleconsultation',
    codes: ['TCG', 'TE2', 'RQD'],
    titre: t('Cotation téléconsultation TCG et téléexpertise TE2'),
    h1: t('Cotation de la téléconsultation et de la téléexpertise (TCG, TE2, RQD)'),
    fil: 'Téléconsultation',
    description: t('TCG pour la téléconsultation du généraliste dans le parcours de soins, TE2 et RQD pour la téléexpertise : les règles, les non-cumuls, des exemples.'),
    partage: 'TCG, TE2 : téléconsultation et téléexpertise',
    texteLe: TEXTE_VAGUE_2,
    reponse: { lieu: 'teleconsultation', relation: 'mt' },
    phrase: { codes: ['TCG'], cumul: B('La téléconsultation du généraliste, dans le respect du parcours de soins : le patient est orienté par son médecin traitant quand ce n’est pas toi.', TCG_PARCOURS, TCG_MEMO) },
    associations: [
      { libelle: t('Ton patient (tu es son médecin traitant)'), reponses: { lieu: 'teleconsultation', relation: 'mt' } },
      { libelle: t('Patient orienté par son médecin traitant'), reponses: { lieu: 'teleconsultation', relation: 'autre-mt', tcParcours: 'oriente' } },
      { libelle: t('Enfant de moins de 6 ans, ton patient'), reponses: { lieu: 'teleconsultation', relation: 'mt', age: '0-5' } },
      { libelle: t('La nuit, sans régulation : MHP, pas de MN'), reponses: { lieu: 'teleconsultation', relation: 'mt', heure: '21-24', tcRegulee: 'non' }, sans: ['MN'] },
      { libelle: t('Téléexpertise donnée, hors de la présence du patient'), reponses: { lieu: 'sans-patient', actes: ['teleexpertise-donnee'] } },
      { libelle: t('Demande de téléexpertise'), reponses: { lieu: 'sans-patient', actes: ['teleexpertise-demandee'] } },
    ],
    conditions: [
      B('La prise en charge de la téléconsultation suppose le respect cumulé de ses principes : le parcours de soins (le patient est orienté par son médecin traitant quand ce n’est pas lui qui la fait), l’alternance avec des consultations en présentiel, le territoire.', TCG_PARCOURS, TCG_ALTERNANCE, TCG_TERRITOIRE),
      B('Exceptions au parcours : moins de 16 ans, pas de médecin traitant ou médecin traitant indisponible dans un délai compatible, urgence, résidents d’établissement pour personnes âgées dépendantes ou pour adultes handicapés, patients écroués ; dans ces situations, le recours aux téléconsultations doit être organisé dans un cadre territorial (CPTS, ESP, ESS, MSP du territoire, ou organisation territoriale de téléconsultation validée).', TCG_EXCEPTIONS),
      B('La TCG ouvre droit aux majorations d’une consultation de référence, sauf la MCS et les majorations d’urgence (F, MM, MN).', TCG_MAJORATIONS, TCG_URGENCE),
      B('TE2 : la téléexpertise donnée, hors de la présence du patient, à tarif opposable, quatre par an au plus, par médecin requis, pour un même patient, sans cumul avec aucun autre acte ou majoration. RQD : la demande du médecin requérant, quatre par an au plus, par médecin requérant, pour un même patient, à tarif opposable.', TE2_HORS_PRESENCE, TE2_NON_CUMUL, TE2_LIMITE, RQD_LIMITE),
    ],
    pieges: [
      B('Le patient d’un autre médecin traitant qui ne l’a pas orienté, hors des exceptions : la téléconsultation n’est pas prise en charge.', TCG_PARCOURS, TCG_EXCEPTIONS),
      B('Ajouter une majoration d’urgence (F, MM, MN) : les codes de téléconsultation ne se cumulent pas avec elles.', TCG_MAJORATIONS, TCG_URGENCE),
      B('Coter en téléconsultation une consultation complexe ou très complexe (CCP, IMT, MPH) : elles n’entrent pas dans le champ de la téléconsultation ; la TCG seule.', TELECONSULTATION_COMPLEXES),
      B('Dépasser 20 % de ton activité conventionnée en téléconsultation sur l’année : c’est le seuil que fixe la convention ; les téléconsultations de ta patientèle médecin traitant et les téléexpertises n’y entrent pas.', TCG_SEUIL),
      B('Coter la TE2 pendant une consultation avec le patient : la téléexpertise se fait en dehors de sa présence.', TE2_HORS_PRESENCE),
    ],
    caisse: [
      B('TE2 : un compte-rendu, archivé dans ton dossier et transmis au professionnel requérant et au médecin traitant ; une réponse dans les 7 jours.', TE2_COMPTE_RENDU, TE2_DELAI),
      B('RQD : la demande rapportée dans le dossier médical du patient (et le DMP s’il est ouvert), après l’avoir informé et recueilli son consentement.', RQD_DOSSIER),
    ],
    faq: [
      Q('Puis-je téléconsulter un patient dont je ne suis pas le médecin traitant ?', 'Oui, s’il est orienté par son médecin traitant, ou s’il relève d’une exception au parcours de soins (moins de 16 ans, pas de médecin traitant ou médecin traitant indisponible dans le délai compatible avec son état de santé, urgence…) ; dans ces situations, le recours aux téléconsultations « doit être organisé dans un cadre territorial » (CPTS, ESP, MSP… ; convention, articles 87-3 et 87-4). Et « seul un médecin du même territoire que le patient peut réaliser la téléconsultation », sauf exceptions (NGAP, article 14.9.3).', TCG_PARCOURS, TCG_EXCEPTIONS, TCG_TERRITOIRE),
      Q('Quelles majorations avec la TCG ?', 'Celles d’une consultation de référence (MEG, MOP…), sauf la MCS et les majorations d’urgence F, MM et MN (NGAP, article 14.9.3). La MOP, elle, vaut expressément pour les téléconsultations.', TCG_MAJORATIONS, MOP),
      Q('Y a-t-il une limite de téléconsultations ?', 'La convention fixe un seuil de 20 % du volume d’activité conventionnée sur l’année civile ; les téléconsultations du médecin traitant pour sa patientèle et les téléexpertises n’entrent pas dans ce compte (article 87-7).', TCG_SEUIL),
      Q('Comment coter une téléexpertise ?', 'Le médecin requis cote TE2, hors de la présence du patient, quatre fois par an au plus, par médecin requis, pour un même patient, à tarif opposable ; le médecin qui la demande cote RQD, quatre fois par an au plus, par médecin requérant, pour un même patient, à tarif opposable (NGAP, articles 14.9.4 et 14.9.6).', TE2_HORS_PRESENCE, TE2_LIMITE, TE2_NON_CUMUL, RQD_LIMITE),
    ],
    voisines: ['soins-non-programmes', 'personne-agee', 'inscription-medecin-traitant'],
    preRempli: { lieu: 'teleconsultation' },
  },
  /* ——— La troisième vague (MIGRATION.md § 9.jn, 15 décembre 2026) : les codes dont les cas
     (docs/cotations/validation-cas-complement.html) ont été validés le 15 décembre 2026. Pas le RDV (cas en attente,
     G + RDV en question), ni l’EPG (« cotation epg » : 10 recherches par mois). ——— */
  {
    slug: 'avis-de-consultant',
    codes: ['APC', 'APV'],
    titre: t('Cotation APC : avis ponctuel de consultant du généraliste'),
    h1: t('Cotation de l’avis ponctuel de consultant (APC, APV)'),
    fil: 'Avis ponctuel de consultant',
    description: t('L’APC se cote à la place de G quand le médecin traitant du patient te demande explicitement ton avis : la règle des 4 mois, l’APV, les cumuls, des exemples.'),
    partage: 'APC : avis ponctuel de consultant',
    texteLe: TEXTE_VAGUE_3,
    reponse: { actes: ['avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'oui' },
    phrase: { codes: ['APC'], cumul: B('À la place de la consultation G, à la demande explicite du médecin traitant du patient, à qui tu adresses tes conclusions.', APC_PRINCIPE, APC_CHAMP, APC_CONCLUSIONS) },
    associations: [
      { libelle: t('Demandé par son médecin traitant, au cabinet'), reponses: { actes: ['avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'oui' } },
      { libelle: t('Adressé par son médecin traitant avec un retour écrit : pas de MCG'), reponses: { actes: ['avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'oui', adresseParMt: true }, sans: ['MCG'] },
      { libelle: t('En visite justifiée : APV, la MD à vérifier'), reponses: { actes: ['avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'oui', ...VISITE_JUSTIFIEE }, sans: ['MD'] },
      { libelle: t('Avec une biopsie de peau : la biopsie à 50 %'), reponses: { actes: ['biopsie', 'avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'oui' } },
      { libelle: t('Sans demande de son médecin traitant : une consultation G'), reponses: { actes: ['avis-consultant'], relation: 'autre-mt', avisDemandeMt: 'non' }, sans: ['APC'] },
      { libelle: t('Ton propre patient : pas d’avis ponctuel'), reponses: { actes: ['avis-consultant'], relation: 'mt' }, sans: ['APC'] },
    ],
    conditions: [
      B('L’avis ponctuel de consultant est un avis donné par un médecin spécialiste à la demande explicite du médecin traitant. Il est accessible aux médecins spécialistes qualifiés en médecine générale par l’Ordre des médecins, agissant à titre de consultants.', APC_PRINCIPE, APC_CHAMP),
      B('Tu ne dois pas avoir reçu le patient dans les 4 mois précédant l’avis, ni le revoir dans les 4 mois suivants pour la même pathologie.', APC_QUATRE_MOIS),
      B('Tu adresses au médecin traitant tes conclusions et propositions thérapeutiques ; tu t’engages à ne pas donner au patient de soins continus et à laisser au médecin traitant la charge de surveiller l’application de tes prescriptions.', APC_CONCLUSIONS),
      B('APC pour une consultation au cabinet, APV pour une visite au domicile du malade ; la page des tarifs d’ameli leur donne une même ligne, hors gériatre, psychiatre ou neurologue.', APC_APV, APC_TARIF),
      B('Ses honoraires ne se cumulent pas avec ceux d’autres actes faits dans le même temps, sauf des exceptions, dont l’électrocardiogramme, le prélèvement cervicovaginal (JKHD001, pris en charge seulement dans le cadre du dépistage du cancer du col utérin) et une liste de biopsies, parmi lesquelles la biopsie dermoépidermique (QZHA001).', APC_NON_CUMUL),
      B('L’avis ponctuel de consultant n’entre pas dans le champ de la téléconsultation.', TELECONSULTATION_COMPLEXES),
    ],
    pieges: [
      B('Le coter pour ton propre patient, ou pour un patient sans médecin traitant : l’avis se donne à la demande explicite du médecin traitant. L’outil met la consultation G.', APC_PRINCIPE, APC_CHAMP),
      B('Le coter sans demande explicite de son médecin traitant : pas d’avis ponctuel, l’outil met la consultation G.', APC_PRINCIPE),
      B('Suivre le patient : l’avis est ponctuel. Pas de soins continus, ne pas le revoir dans les 4 mois suivants pour la même pathologie ; et pas d’avis ponctuel dans une prise en charge protocolisée (soins itératifs) ni dans une séquence de soins qui fait intervenir plusieurs intervenants l’un après l’autre sans passage par le médecin traitant.', APC_QUATRE_MOIS, APC_CONCLUSIONS, APC_PROTOCOLISEES),
      B('Ajouter une majoration (nuit, dimanche, enfant…) ou des frais de déplacement : ses honoraires « ne se cumulent pas avec ceux d’autres actes effectués dans le même temps ». Deux lectures : une majoration ou une indemnité n’est pas un acte, elle s’ajoute ; ou rien ne s’ajoute. L’outil ne les ajoute pas et donne les deux lectures en « À vérifier ».', APC_NON_CUMUL),
      B('Avec un ECG ou un frottis : ce sont des exceptions au non-cumul, mais « dans ce cas, l’acte technique est tarifé à 50% de sa valeur » se lit pour les biopsies seules ou pour toutes les exceptions. L’outil ne couvre pas ce cas ; avec une biopsie de peau, il met la biopsie à 50 %.', APC_NON_CUMUL),
      B('Le patient d’un associé : la NGAP réserve l’avis à la demande explicite du médecin traitant et ne dit rien d’un associé du même cabinet. L’outil ne couvre pas ce cas.', APC_CHAMP, APC_PRINCIPE),
    ],
    caisse: [
      B('Tes conclusions et propositions thérapeutiques, adressées au médecin traitant.', APC_CONCLUSIONS),
      B('Besoin d’un bilan complémentaire par un autre professionnel de santé : le texte permet de revoir le patient lors d’une nouvelle consultation ; la première est cotée en avis ponctuel, et la seconde « est valorisée par une CS ».', APC_DEROGATION_A),
    ],
    faq: [
      Q('Un généraliste peut-il coter l’APC ?', 'Oui : l’avis ponctuel de consultant est accessible aux « médecins spécialistes qualifiés en médecine générale par l’Ordre des médecins, agissant à titre de consultants, à la demande explicite du médecin traitant » (NGAP, article 18 B). Pas pour ton propre patient.', APC_CHAMP),
      Q('APC ou APV ?', 'APC pour une consultation au cabinet, APV pour une visite au domicile du malade (NGAP, article 18 B). En visite, la MD et les indemnités de déplacement se lisent de deux façons : l’outil ne les ajoute pas et donne les deux lectures.', APC_APV, APC_NON_CUMUL),
      Q('Combien de fois pour un même patient ?', 'L’avis est ponctuel : tu ne dois pas avoir reçu le patient dans les 4 mois précédant l’avis, ni le revoir dans les 4 mois suivants pour la même pathologie (NGAP, article 18 B).', APC_QUATRE_MOIS),
      Q('Peut-on y ajouter un acte technique ?', 'Ses honoraires ne se cumulent pas avec ceux d’autres actes faits dans le même temps, sauf des exceptions, dont l’électrocardiogramme, le frottis de dépistage et des biopsies (NGAP, article 18 B). Avec une biopsie de peau, l’outil met l’APC et la biopsie à 50 % ; avec un ECG ou un frottis, le texte se lit de deux façons, et l’outil ne couvre pas ce cas.', APC_NON_CUMUL),
      Q('Et en téléconsultation ?', 'Non : « Les consultations complexes, très complexes et l’avis ponctuel de consultant, par leur nature, ne rentrent pas dans le champ de la téléconsultation » (mémo d’ameli sur la télémédecine).', TELECONSULTATION_COMPLEXES),
    ],
    voisines: ['teleconsultation', 'ecg', 'visite-a-domicile'],
    preRempli: { actes: ['avis-consultant'] },
  },
  {
    slug: 'consultations-complexes-enfant',
    codes: ['CSO', 'CTE', 'CSE', 'ASE'],
    titre: t('Cotation CSO, CTE, CSE, ASE : consultations de l’enfant'),
    h1: t('Cotation des consultations complexes et très complexes de l’enfant (CSO, CTE, CSE, ASE)'),
    fil: 'Consultations complexes de l’enfant',
    description: t('CSO pour l’enfant de 3 à 12 ans en risque d’obésité, CTE pour un repérage, CSE pour l’enfant autiste, ASE à l’entrée en protection de l’enfance : les règles.'),
    partage: 'CSO, CTE, CSE, ASE : consultations de l’enfant',
    texteLe: TEXTE_VAGUE_3,
    reponse: { actes: ['cso'], relation: 'mt', age: '6-15', enfant3a12: 'oui' },
    phrase: { codes: ['CSO'], cumul: B('À la place de la consultation G, à tarif opposable, par le médecin traitant d’un enfant de 3 à 12 ans inclus en risque avéré d’obésité ; deux fois par an au plus.', CSO, CSO_DEUX_FOIS, COMPLEXES_MEG) },
    associations: [
      { libelle: t('CSO : enfant de 3 à 12 ans, son médecin traitant'), reponses: { actes: ['cso'], relation: 'mt', age: '6-15', enfant3a12: 'oui' } },
      { libelle: t('CTE : repérage chez un enfant de moins de 6 ans, pas de MEG'), reponses: { actes: ['cte'], relation: 'mt', age: '0-5' }, sans: ['MEG'] },
      { libelle: t('CSE : suivi annuel d’un enfant autiste'), reponses: { actes: ['cse'], relation: 'mt', age: '6-15' } },
      { libelle: t('ASE : bilan à l’entrée dans la protection de l’enfance'), reponses: { actes: ['ase'], age: '6-15' } },
      { libelle: t('CTE, enfant sans médecin traitant adressé par le SAS : pas de SNP'), reponses: { actes: ['cte'], relation: 'sans-mt', age: '0-5', adresse: 'sas' }, sans: ['SNP'] },
      { libelle: t('CSO pour l’enfant d’un autre médecin traitant : une consultation G'), reponses: { actes: ['cso'], relation: 'autre-mt', age: '6-15', enfant3a12: 'oui' }, sans: ['CSO'] },
    ],
    conditions: [
      B('CSO : consultation complexe réalisée par le médecin traitant de l’enfant, réservée aux enfants de 3 à 12 ans inclus et en risque avéré d’obésité sur la base du suivi de la courbe de corpulence ; pas plus de deux fois par an et par enfant.', CSO, CSO_DEUX_FOIS),
      B('CTE : consultation très complexe du médecin généraliste ou du pédiatre, pour confirmer ou infirmer un risque de trouble du neuro-développement (TND) chez un enfant présentant des signes inhabituels du développement, à partir de signes d’alerte selon les recommandations HAS, ou un risque de trouble de la relation précoce parents-enfant. Quel que soit le motif, une seule consultation de repérage CTE par enfant.', CTE_TND, CTE_RELATION, CTE_UNE_SEULE),
      B('Pour le repérage d’un TND, le médecin doit être en capacité de réaliser et interpréter les tests de repérage par le biais d’une formation spécifique.', CTE_FORMATION),
      B('CSE : consultation annuelle complexe de suivi d’un enfant autiste, par le médecin généraliste, le pédiatre ou le psychiatre, en lien avec les professionnels de deuxième ligne. Elle « ne peut être facturée qu’une seule fois par an par un médecin généraliste, pédiatre ou psychiatre » : une par an pour chaque médecin, ou une par an pour l’enfant ; le texte se lit des deux façons.', CSE, CSE_UNE_FOIS),
      B('ASE : le bilan de santé et de prévention obligatoire prévu à l’entrée du mineur dans le dispositif de protection de l’enfance, par le médecin généraliste ou le pédiatre.', ASE),
      B('Toutes se facturent à tarif opposable ; elles n’ouvrent pas droit aux majorations pédiatriques ni à la MEG, ne se cumulent pas avec les majorations de coordination, ni entre elles.', COMPLEXES_MEG, TRES_COMPLEXES_MEG, COMPLEXES_NON_CUMUL, TRES_COMPLEXES_NON_CUMUL),
    ],
    pieges: [
      B('La CSO pour l’enfant d’un autre médecin traitant : elle est réalisée par le médecin traitant de l’enfant. L’outil met la consultation G.', CSO),
      B('La CSO pour l’enfant d’un associé : l’associé n’est considéré comme médecin traitant que « dans le cadre du parcours de soins », lorsque le médecin traitant désigné est indisponible. Deux lectures : la CSO lui est ouverte dans ce cas, ou elle reste celle du seul médecin traitant désigné. L’outil ne l’ajoute pas et le signale en « À vérifier ».', CSO, MT_ASSIMILES),
      B('Ajouter la MEG pour un enfant de moins de 6 ans, ou une majoration de coordination : ces consultations n’y ouvrent pas droit.', COMPLEXES_MEG, TRES_COMPLEXES_MEG),
      B('Une seconde CTE pour le même enfant : une seule par enfant, que le repérage porte sur un TND ou sur la relation précoce parents-enfant.', CTE_UNE_SEULE),
      B('Ajouter un ECG ou un autre acte : seul l’acte dont les honoraires sont les plus élevés est noté, et les consultations complexes et très complexes ne se cumulent pas entre elles ; l’outil ne couvre pas ces paires.', ART_11_A, COMPLEXES_NON_CUMUL, TRES_COMPLEXES_NON_CUMUL),
      B('En téléconsultation : les consultations complexes et très complexes n’entrent pas dans le champ de la téléconsultation. L’outil met la TCG, si le parcours est respecté.', TELECONSULTATION_COMPLEXES),
      B('L’ASE ou la CSE d’un patient de 16 ans ou plus : l’ASE est celle de l’entrée du mineur, et la CSE vise un enfant sans que la NGAP écrive jusqu’à quel âge. De 16 à 25 ans, l’outil ne les ajoute pas et le signale en « À vérifier ».', ASE, CSE),
    ],
    caisse: [
      B('Sur la feuille de soins, le code prestation transmis est CCX pour la CSO, la CSE et l’ASE, CCE pour la CTE ; la CSE, l’ASE et la CTE donnent lieu à l’inscription de leur code dans le dossier médical du patient.', CSO_DEUX_FOIS, CSE_UNE_FOIS, ASE_CCX, CSE_RETOUR, CTE_CCE),
      B('CTE : si tu n’es pas le médecin traitant de l’enfant, un retour au médecin traitant désigné pour son suivi, par courrier ou voie électronique sécurisée ; CSE : « le cas échéant », le même retour.', CTE_CCE, CSE_RETOUR),
      B('CTE : le cas échéant, tu engages le parcours de bilan et d’intervention précoce et adresses la famille à la structure pluriprofessionnelle chargée de le coordonner, ou orientes vers la 2e ligne.', CTE_CCE),
      B('ASE : le bilan repère les besoins en termes de prévention et de soins, inscrits dans le projet pour l’enfant (PPE).', ASE),
    ],
    faq: [
      Q('Qui peut coter la CSO ?', 'Le médecin traitant de l’enfant, pour un enfant de 3 à 12 ans inclus en risque avéré d’obésité sur la base du suivi de la courbe de corpulence, deux fois par an au plus, à tarif opposable (NGAP, article 15.8).', CSO, CSO_DEUX_FOIS, COMPLEXES_MEG),
      Q('Combien de CTE par enfant ?', 'Une seule : « Quel que soit le motif médical de la consultation, une seule consultation de repérage CTE peut être facturée par enfant » (NGAP, article 15.9).', CTE_UNE_SEULE),
      Q('Une CSE par an : pour qui ?', 'Elle « ne peut être facturée qu’une seule fois par an par un médecin généraliste, pédiatre ou psychiatre » (NGAP, article 15.8). Deux lectures : une par an pour chaque médecin, ou une par an pour l’enfant, quel que soit le médecin. Si une autre a été facturée cette année pour cet enfant, vérifie avant de la coter.', CSE_UNE_FOIS),
      Q('Avec la MEG ?', 'Non : ces consultations n’ouvrent pas droit aux majorations pédiatriques ni à la MEG, et ne se cumulent pas avec les majorations de coordination (NGAP, articles 15.8 et 15.9).', COMPLEXES_MEG, TRES_COMPLEXES_MEG),
      Q('Quel code prestation transmettre ?', 'CCX pour la CSO, la CSE et l’ASE ; CCE pour la CTE (NGAP, articles 15.8 et 15.9).', CSO_DEUX_FOIS, CSE_UNE_FOIS, ASE_CCX, CTE_CCE),
    ],
    voisines: ['examens-obligatoires-enfant', 'sante-sexuelle-jeunes', 'inscription-medecin-traitant'],
    preRempli: { age: '6-15' },
  },
];

/** Le chemin d'une page d'acte. */
export const cheminDeLaPage = (slug: string) => `/outils/cotations/${slug}`;

/** Les textes du gabarit des pages d'actes (src/pages/outils/cotations/[acte].astro). */
export const TEXTES_PAGE = {
  s1: 'en secteur 1 ou OPTAM',
  s2: 'en secteur 2 sans OPTAM',
  colonneS1: 'Secteur 1 ou OPTAM',
  colonneS2: 'Secteur 2 sans OPTAM',
  vigueur: (depuis: string, verifie: string) => t(`En vigueur depuis le ${depuis} · vérifié le ${verifie}`),
  /** « Relu par » en deux morceaux, comme au moyeu : le nom, entre les deux, est un lien vers sa fiche (§ 9.jl). */
  reluParAvant: 'Relu par ',
  reluParApres: (le: string) => `, le ${le}.`,
  bouton: 'Coter ma consultation',
  associationsTitre: 'Les associations courantes',
  associationsNote: t('Calculées par l’outil, au tarif opposable, en métropole. Chaque ligne est ce que rend l’assistant pour cette situation.'),
  colonnes: { situation: 'Situation', cotation: 'Cotation', total: 'Total' },
  ou: 'ou',
  /** Les codes qui ne s'ajoutent pas, sous la cotation d'une ligne. */
  sans: (codes: string) => t(`non noté : ${codes}`),
  /** La cotation du secteur 2 sans OPTAM, quand ses codes ne sont pas ceux du secteur 1 (`s2Autre`, § 9.jm). */
  enS2: (lignes: string) => t(`secteur 2 sans OPTAM : ${lignes}`),
  conditionsTitre: 'Les conditions',
  piegesTitre: 'Les pièges',
  caisseTitre: 'Ce qu’on saisit, ce que la caisse peut demander',
  source: (n: number) => `Texte ${n}`,
  assistantTitre: 'Coter ta consultation',
  assistantChapo: t('L’assistant, déjà réglé pour cet acte : réponds aux questions, la cotation suit, ligne par ligne, avec le texte de chaque règle.'),
  textesTitre: 'Les textes',
  textesChapo: t('Chaque règle de cette page vient de l’un de ces extraits, recopiés mot pour mot avec leur page ou leur article. Le numéro d’une règle renvoie à son texte.'),
  version: (v: string) => `Version : ${v}`,
  lire: 'Lire le texte',
  faqTitre: 'Questions fréquentes',
  voisinesTitre: 'Les actes voisins',
  moyeu: 'Tous les codes et leurs tarifs',
};
