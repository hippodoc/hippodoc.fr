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

/** Un texte et ses relevés, typographié. */
const B = (texte: string, ...releves: string[]): Bloc => ({ texte: t(texte), releves });
const Q = (q: string, r: string, ...releves: string[]) => ({ q: t(q), r: t(r), releves });

/** La date des textes des pages : celle de leur dernier changement (le 15 décembre 2026 : « Relu par », titres et
    descriptions de l'audit SEO, MIGRATION.md § 9.jk ; écrites le 13 décembre 2026). */
const TEXTE_LE = '2026-12-15';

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
      Q('Après une hospitalisation : GL1, MSH ou MIC ?', 'Une seule des trois pour une même hospitalisation. Quand deux sont possibles (hospitalisation avec notion de sévérité, ou insuffisance cardiaque), l’outil montre les deux cotations avec leurs conditions, sans choisir pour toi.', GL1, MSH, MIC),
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
  /** « Relu par » en deux morceaux, comme au moyeu : le nom, entre les deux, est un lien vers sa fiche (§ 9.jk). */
  reluParAvant: 'Relu par ',
  reluParApres: (le: string) => `, le ${le}.`,
  bouton: 'Coter ma consultation',
  associationsTitre: 'Les associations courantes',
  associationsNote: t('Calculées par l’outil, au tarif opposable, en métropole. Chaque ligne est ce que rend l’assistant pour cette situation.'),
  colonnes: { situation: 'Situation', cotation: 'Cotation', total: 'Total' },
  ou: 'ou',
  /** Les codes qui ne s'ajoutent pas, sous la cotation d'une ligne. */
  sans: (codes: string) => t(`non noté : ${codes}`),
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
