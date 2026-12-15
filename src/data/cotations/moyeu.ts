/**
 * Cotations (plan 2, tâche 6) : les textes du moyeu `/outils/cotations` (conception :
 * docs/superpowers/specs/2026-12-07-cotations-design.md, § 6 « Le moyeu » et § 8).
 *
 * - `TABLEAU` : le tableau des codes, par groupe, dans l'ordre d'affichage. Le libellé, le tarif et la
 *   date viennent de la base (`src/data/cotations/moteur.json`) ; ici, la condition en une ligne de chaque
 *   code, avec les relevés qui la disent (`outils/cotations/releves/`, identifiants de `releves.json`).
 *   Écrites d'après les relevés et la carte (`outils/cotations/carte.md`), jamais de mémoire. La page
 *   refuse de se construire si un code de la base manque ici, si un code d'ici n'est pas dans la base, ou
 *   si un relevé cité n'existe pas (`refusDuMoyeu`, src/lib/cotations/moyeu.ts) ; les essais
 *   (src/lib/cotations/test/moyeu.test.ts) refusent aussi les mots interdits de l'assembleur.
 * - `CHANGEMENTS` : l'historique (« Voir l'historique », sous la ligne « Base vérifiée le … » de « Comment on vérifie »), les seuls changements
 *   qui touchent la facturation (un tarif, une règle, un code), datés, écrits à la main
 *   (avec leurs relevés) ; la page y ajoute les contrôles du journal `outils/cotations/sources/controles.json`
 *   à `baseAJour: true`.
 * - `RELU_PAR` : le médecin qui a validé les cas courants, nommé avec son accord écrit (§ 10 de la
 *   conception). `null` tant qu'il n'a pas validé ; même renseigné, la page ne le montre que si tous les
 *   cas courants portent leur validation (`relecture`).
 * - `PAGES_D_ACTES` : les pages d'actes (tâche 7) vers lesquelles une ligne renvoie, le code dans le texte
 *   du lien.
 * - Textes : tutoiement, apostrophe typographique ; `typographier` pose les espaces insécables (avant
 *   « : », « ; », « ? », « ! », après « « », et entre un nombre et son unité).
 */
import type { Iso } from '../../lib/cotations/types.ts';

/** Espaces insécables, sans changer un mot. */
export const typographier = (t: string) =>
  t
    .replace(/ ([?!:;»])/g, '\u00a0$1')
    .replace(/« /g, '«\u00a0')
    .replace(/(\d) (?=(?:h|heures|ans|jours|mois|km|cm|lignes|paquets|%|€)(?![\p{L}]))/gu, '$1\u00a0')
    .replace(/(\b\d{1,2}|1er) (?=(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\b)/gu, '$1\u00a0');

export interface LigneDuTableau {
  code: string;
  /** Une ligne, factuelle. */
  condition: string;
  /** Au moins un relevé qui la dit. */
  releves: string[];
}

export interface GroupeDuTableau {
  id: string;
  titre: string;
  lignes: LigneDuTableau[];
}

const L = (code: string, condition: string, ...releves: string[]): LigneDuTableau => ({ code, condition: typographier(condition), releves });

const ART_11_A = 'ameli-ngap-p-15-art-11-a';
const URGENCE = 'ameli-ngap-p-24-art-14-urgence';
const GARDE = 'ameli-ngap-p-90-art-22-3';
const CUMUL_ARTICULAIRE = 'jo-decision-uncam-2024-10-29-art-5-iv-9';
const CUMUL_DIU = 'jo-decision-uncam-2024-10-29-art-5-iv-10';
const SUTURE = 'Plaies additionnées par siège et par type ; avec la consultation, seul le plus élevé est noté';
const PLAIES = 'ameli-ccam-complete-l-27464';

export const TABLEAU: GroupeDuTableau[] = [
  {
    id: 'consultations',
    titre: 'Consultations et visites',
    lignes: [
      L('G', 'Consultation de référence du généraliste, au cabinet, à tarif opposable', 'jo-convention-2024-06-04-p-122-art-74-reference'),
      L('VG', 'Visite de référence du généraliste, au domicile du patient', 'jo-convention-2024-06-04-p-122-art-74-reference', 'ameli-ngap-p-226-annexe-2-vg'),
      L('TCG', 'Téléconsultation ; le patient est orienté par son médecin traitant quand ce n’est pas toi, sauf exceptions', 'jo-convention-2024-06-04-p-134-art-87-3', 'jo-convention-2024-06-04-p-134-135-art-87-4'),
      L('GL1', 'Médecin traitant, patient de plus de 80 ans, dans les 45 jours après sa sortie d’hospitalisation ; une fois par an ; une seule de GL1, MIC ou MSH par hospitalisation', 'jo-decision-uncam-2024-10-29-art-7-viii-a', 'ameli-memo-facturation-mg-p-6-gl1'),
      L('GL2', 'Médecin traitant, déprescription pour un patient de plus de 80 ans qui a au moins 10 lignes de traitement, sur un bilan de médication réalisé en pharmacie', 'jo-decision-uncam-2024-10-29-art-7-viii-b'),
      L('GL3', 'Médecin traitant, dossier d’APA d’un patient de plus de 80 ans ; GL3 ou MPH, pas les deux', 'jo-decision-uncam-2024-10-29-art-7-viii-c'),
      L('VL', 'Médecin traitant : maladie neurodégénérative en ALD, ou 80 ans et plus en ALD ; ou première visite d’un patient qui ne peut pas se déplacer et veut te déclarer médecin traitant (ALD ou plus de 80 ans) ; 4 par an au plus', 'ameli-ngap-p-43-art-15-2-3-a', 'ameli-ngap-p-44-art-15-2-3-c', 'ameli-ngap-p-44-art-15-2-3-d', 'ameli-ngap-p-44-art-15-2-3-quatre-vl'),
      L('VSP', 'Au domicile d’un patient en soins palliatifs, par le médecin traitant', 'ameli-ngap-p-43-art-15-2-3-b'),
      L('IMT', 'Le patient en ALD te déclare médecin traitant ; une seule fois par patient, à tarif opposable', 'ameli-ngap-p-83-art-18-2'),
      L('MPH', 'Premier certificat complet de la MDPH, passage de dossier d’un handicap sévère, ou dossier d’APA', 'ameli-ngap-p-68-art-15-9-a-mph-1', 'ameli-ngap-p-69-art-15-9-a-mph-2', 'jo-convention-2024-06-04-p-126-art-78-1-mph-apa'),
      L('CCP', 'Santé sexuelle, contraception et prévention, patient de moins de 26 ans ; une fois par patient', 'ameli-ngap-p-31-art-14-8', 'ameli-ngap-p-31-art-14-8-une-fois'),
      L('RDV', 'Rendez-vous prévention, de 18 à 25, 45 à 50, 60 à 65 ou 70 à 75 ans ; une fois par tranche d’âge ; sans majoration ; en plus, une seule consultation, un frottis ou un ECG, pour un besoin repéré', 'jo-arrete-2026-07-28-rdv-prevention-art-3', 'jo-arrete-2026-07-28-rdv-prevention-art-5-vi', 'jo-arrete-2026-07-28-rdv-prevention-art-5-iv', 'jo-arrete-2026-07-28-rdv-prevention-art-6', 'jo-arrete-2026-07-28-rdv-prevention-art-6-un-seul'),
      L('EPG', 'Examen médical du futur coparent, au cabinet, comme une consultation de référence à tarif opposable ; aucune majoration', 'ameli-ngap-p-123-titre-xi-ch-2-epg', 'ameli-ngap-p-123-titre-xi-ch-2-epg-reference', 'ameli-ngap-p-123-titre-xi-ch-2-epg-non-cumul'),
      L('APC', 'Avis ponctuel de consultant, à la demande explicite du médecin traitant du patient ; patient non vu dans les 4 mois avant, ni revu dans les 4 mois après pour la même pathologie ; conclusions écrites au médecin traitant', 'ameli-ngap-p-80-art-18-b-champ-a', 'ameli-ngap-p-78-art-18-b-4-mois', 'ameli-ngap-p-78-art-18-b-conclusions'),
      L('APV', 'Le même avis ponctuel de consultant, en visite au domicile du patient', 'ameli-ngap-p-81-art-18-b-apc-apv', 'ameli-ngap-p-80-art-18-b-champ-a'),
      L('CSO', 'Médecin traitant, enfant de 3 à 12 ans inclus en risque avéré d’obésité ; deux fois par an au plus ; à tarif opposable', 'ameli-ngap-p-55-art-15-8-cso', 'ameli-ngap-p-55-art-15-8-cso-deux-fois', 'ameli-ngap-p-54-art-15-8-a-a-meg-coordination'),
      L('CSE', 'Suivi annuel d’un enfant autiste, une fois par an par médecin ; retour au médecin traitant si ce n’est pas toi ; à tarif opposable', 'ameli-ngap-p-56-art-15-8-cse', 'ameli-ngap-p-56-art-15-8-cse-une-fois', 'ameli-ngap-p-56-art-15-8-cse-retour'),
      L('ASE', 'Bilan de santé et de prévention à l’entrée du mineur dans le dispositif de protection de l’enfance ; à tarif opposable', 'ameli-ngap-p-54-art-15-8-ase', 'ameli-ngap-p-54-art-15-8-ase-ccx'),
      L('CTE', 'Repérage d’un trouble du neuro-développement (formation spécifique) ou de la relation précoce parents-enfant ; une seule par enfant ; à tarif opposable', 'ameli-ngap-p-71-art-15-9-a-cte-tnd', 'ameli-ngap-p-71-art-15-9-a-cte-relation', 'ameli-ngap-p-71-art-15-9-a-cte-une-seule', 'ameli-ngap-p-71-art-15-9-a-cte-formation'),
      L('COD', 'Examen obligatoire de l’enfant de moins de 6 ans, hors examens du nourrisson (COE)', 'jo-decision-uncam-2024-10-29-art-7-vii-b'),
      L('COB', 'Examen obligatoire de l’enfant à partir de 6 ans', 'jo-decision-uncam-2024-10-29-art-7-vii-b'),
      L('COE', 'Examen obligatoire du nourrisson : 8 premiers jours, entre 8 et 10 mois, entre 23 et 25 mois', 'ameli-ngap-p-32-art-14-9-coe'),
      L('TE2', 'Téléexpertise donnée, hors de la présence du patient ; rien ne s’y ajoute', 'ameli-ngap-p-36-art-14-9-4-hors-presence', 'ameli-ngap-p-37-art-14-9-4-non-cumul'),
      L('RQD', 'Demande de téléexpertise, consentement du patient recueilli ; 4 par an et par patient au plus', 'ameli-ngap-p-39-art-14-9-6-dossier', 'ameli-ngap-p-39-40-art-14-9-6-limite'),
    ],
  },
  {
    id: 'majorations',
    titre: 'Majorations',
    lignes: [
      L('MEG', 'Enfant jusqu’à la veille de ses 6 ans, consultation ou visite du généraliste', 'ameli-ngap-p-31-art-14-7'),
      L('MOP', 'Patient de plus de 80 ans, « pour les patients dont ils ne sont pas le médecin traitant et pour les médecins généralistes en l’absence du médecin traitant » (NGAP) ; secteur 1 ou OPTAM', 'ameli-ngap-p-48-art-15-2-5'),
      L('MCG', 'Patient adressé par son médecin traitant, avec un retour d’information vers lui', 'jo-decision-uncam-2024-10-29-art-7-i'),
      L('MUT', 'Médecin traitant qui adresse à un autre spécialiste pour une intervention sous 4 jours ouvrés', 'ameli-ngap-p-27-28-art-14-1-6'),
      L('MCU', 'Médecin correspondant sollicité par le médecin traitant, un urgentiste ou le régulateur du 15, consultation dans les 4 jours ouvrés', 'ameli-ngap-p-27-28-art-14-1-6'),
      L('MRT', 'Médecin traitant, à la demande de la régulation des urgences, dans les 48 heures, pendant les horaires habituels de ses consultations', 'ameli-ngap-p-89-90-art-22-2-mrt'),
      L('SNP', 'Adressé par le régulateur du SAS, vu sous 48 heures, patient hors de ta patientèle médecin traitant ; 20 par semaine au plus ; pas avec une consultation complexe ou très complexe (CCP, COE, MPH, IMT, VL, VSP)', 'ameli-ngap-p-26-art-14-1-3', 'ameli-ngap-p-26-art-14-1-3-limite', 'ameli-ngap-p-26-art-14-1-3-non-cumul', 'ameli-ngap-p-32-art-14-8-consultation-complexe', 'ameli-ngap-p-80-art-18-b-c', 'ameli-ngap-p-67-68-art-15-9-a-mph', 'ameli-ngap-p-83-art-18-2-tres-complexe', 'ameli-ngap-p-43-art-15-2-3-titre'),
      L('SHE', 'Entre 19 h et 21 h, à la demande du SAS (avec SNP) ou de la régulation (avec MRT)', 'ameli-ngap-p-26-art-14-1-3', 'ameli-ngap-p-90-art-22-2-she'),
      L('MVR', 'Visite dans les 24 heures après l’appel de la régulation du SAS, à tarif opposable', 'ameli-ngap-p-27-art-14-1-5'),
      L('MD', 'Visite justifiée : l’état du patient ne lui permet pas de venir au cabinet', 'ameli-ngap-p-28-art-14-2'),
      L('MDN', 'Visite justifiée, de 20 h à minuit ou de 6 h à 8 h, demande reçue entre 19 h et 7 h', 'ameli-tarifs-mg-p-22-mdn', 'ameli-ngap-p-29-art-14-2-1', 'ameli-ngap-p-24-art-14-nuit'),
      L('MDI', 'Visite justifiée, de minuit à 6 h, demande reçue entre 19 h et 7 h', 'ameli-tarifs-mg-p-22-mdi', 'ameli-ngap-p-29-art-14-2-1', 'ameli-ngap-p-24-art-14-nuit'),
      L('MDD', 'Visite justifiée, le dimanche ou un jour férié, et dès le samedi midi', 'ameli-ngap-p-29-art-14-2-1', 'jo-convention-2024-06-04-p-188-annexe-1-art-2-note-2'),
      L('MDM', 'Visite justifiée, quand le domicile du patient ou le cabinet est en zone de montagne', 'ameli-ngap-p-29-art-14-2-5'),
      L('MU', 'Consultations interrompues pour partir sur-le-champ, à la demande du 15 ou du patient', 'ameli-ngap-p-25-art-14-1'),
      L('F', 'Urgence au sens de la NGAP, le dimanche ou un jour férié', URGENCE, 'ameli-tarifs-mg-p-22-23-f'),
      L('MN', 'Urgence au sens de la NGAP, de 20 h à minuit ou de 6 h à 8 h, demande reçue entre 19 h et 7 h', URGENCE, 'ameli-tarifs-mg-p-22-mn', 'ameli-ngap-p-24-art-14-nuit'),
      L('MM', 'Urgence au sens de la NGAP, de minuit à 6 h, demande reçue entre 19 h et 7 h', URGENCE, 'ameli-tarifs-mg-p-22-mm', 'ameli-ngap-p-24-art-14-nuit'),
      L('MHP', 'Consultation ou visite non régulée aux horaires de la permanence des soins, à tarif opposable', 'ameli-ngap-p-91-art-22-4'),
      L('CRN', 'Garde régulée, au cabinet, de 20 h à minuit ou de 6 h à 8 h', GARDE),
      L('CRM', 'Garde régulée, au cabinet, de minuit à 6 h', GARDE),
      L('CRD', 'Garde régulée, au cabinet, le dimanche ou un jour férié', GARDE),
      L('CRS', 'Garde régulée, au cabinet, le samedi, le lundi veille ou le vendredi lendemain d’un jour férié', GARDE),
      L('VRN', 'Garde régulée, en visite, de 20 h à minuit ou de 6 h à 8 h', GARDE),
      L('VRM', 'Garde régulée, en visite, de minuit à 6 h', GARDE),
      L('VRD', 'Garde régulée, en visite, le dimanche ou un jour férié', GARDE),
      L('VRS', 'Garde régulée, en visite, le samedi, le lundi veille ou le vendredi lendemain d’un jour férié', GARDE),
      L('MSH', 'Médecin traitant, dans les 30 jours après une hospitalisation avec notion de sévérité ; secteur 1 ou OPTAM, ou secteur 2 pour un patient bénéficiaire de la C2S', 'ameli-ngap-p-52-53-art-15-5-b', 'ameli-ngap-p-51-art-15-5-c2s'),
      L('MIC', 'Médecin traitant, insuffisant cardiaque hospitalisé, avant la fin du 2e mois après sa sortie ; secteur 1 ou OPTAM, ou secteur 2 pour un patient bénéficiaire de la C2S', 'ameli-ngap-p-52-art-15-5-a', 'ameli-ngap-p-51-art-15-5-c2s'),
      L('MIS', 'Après l’annonce d’une pathologie grave ; une seule fois par patient ; secteur 1 ou OPTAM', 'ameli-ngap-p-74-art-15-9-b-mis', 'ameli-ngap-p-74-art-15-9-b-mis-une-fois', 'ameli-ngap-p-72-art-15-9-b-secteur'),
      L('PIV', 'Après l’annonce d’une infection par le VIH ; une seule fois par patient ; secteur 1 ou OPTAM', 'ameli-ngap-p-75-art-15-9-b-piv', 'ameli-ngap-p-75-art-15-9-b-piv-une-fois', 'ameli-ngap-p-72-art-15-9-b-secteur'),
    ],
  },
  {
    id: 'indemnites',
    titre: 'Indemnités de déplacement',
    lignes: [
      L('ID', 'Acte à domicile autre que la visite du généraliste', 'ameli-tarifs-mg-p-23-id', 'ameli-ngap-p-18-art-13-a-visite'),
      L('IK', 'Plus de 2 km en plaine, hors de l’agglomération ; 2 km déduits à l’aller et au retour ; pour une visite, seulement si elle ouvre droit à la MD ou à la MU', 'ameli-ngap-p-19-art-13-c', 'ameli-ngap-p-19-art-13-c-1', 'ameli-ngap-p-19-art-13-c-mu-md'),
      L('IKM', 'Cabinet et domicile en zone de montagne (un seul des deux : à vérifier) ; plus de 1 km hors de l’agglomération, 1 km déduit à l’aller et au retour ; pour une visite, seulement si elle ouvre droit à la MD ou à la MU', 'ameli-ngap-p-19-art-13-c', 'ameli-ngap-p-21-art-13-c-4', 'ameli-ngap-p-19-art-13-c-1', 'ameli-ngap-p-19-art-13-c-mu-md'),
    ],
  },
  {
    id: 'actes-techniques',
    titre: 'Actes techniques (CCAM)',
    lignes: [
      L('DEQP003', 'Cumulable à 100 % avec la consultation ou la visite de référence ; avec un autre acte technique, plus de consultation (point 3 ; deux lectures quand l’autre acte a son propre cumul : à vérifier)', 'ameli-ccam-livres-1-3-p-20-art-iii-3-a-3', 'ameli-ccam-livres-1-3-p-20-art-iii-3-a-5', 'ameli-ccam-livres-1-3-p-20-21-art-iii-3-a-6', CUMUL_ARTICULAIRE, CUMUL_DIU, 'jo-decision-uncam-2024-10-29-art-5-iv-11'),
      L('JKHD001', 'Frottis de dépistage du cancer du col : cumulable à 100 % avec la consultation', 'ameli-ccam-livres-1-3-p-20-art-iii-3-a-5'),
      L('QZHA001', 'Cumulable à 50 % avec la consultation', 'ameli-ccam-livres-1-3-p-20-21-art-iii-3-a-6'),
      L('JKLD001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_DIU),
      L('JKKD001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_DIU),
      L('JKGD001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_DIU),
      L('JKGD004', 'Sans tarif dans la CCAM : avec la consultation, seule la consultation est notée', 'ameli-ccam-complete-l-18827', ART_11_A),
      L('QZLA004', 'Implant contraceptif ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-28169', ART_11_A),
      L('QZGA002', 'Avec la consultation, seul le plus élevé est noté', ART_11_A),
      L('GLQP012', 'Dépistage de la BPCO : plus de 40 ans, plus de 20 paquets par an, à risque au questionnaire de la HAS, médecin formé à la spirométrie ; cumulable à 100 %, une fois par an', 'jo-decision-uncam-2024-10-29-art-5-iv-11'),
      L('MZLB001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('NZLB001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('LHLB001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('MZHB002', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('NZHB002', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('MZJB001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('NZJB001', 'Cumulable à 100 % avec la consultation de référence à tarif opposable', CUMUL_ARTICULAIRE),
      L('QZJA002', SUTURE, PLAIES, ART_11_A),
      L('QZJA017', SUTURE, PLAIES, ART_11_A),
      L('QZJA015', SUTURE, PLAIES, ART_11_A),
      L('QZJA016', SUTURE, PLAIES, ART_11_A),
      L('QZJA012', SUTURE, PLAIES, ART_11_A),
      L('QZJA001', SUTURE, PLAIES, ART_11_A),
      L('QAJA013', SUTURE, PLAIES, ART_11_A),
      L('QAJA005', SUTURE, PLAIES, ART_11_A),
      L('QAJA002', SUTURE, PLAIES, ART_11_A),
      L('QAJA004', SUTURE, PLAIES, ART_11_A),
      L('QAJA006', SUTURE, PLAIES, ART_11_A),
      L('QAJA012', SUTURE, PLAIES, ART_11_A),
      L('QCJA001', SUTURE, PLAIES, ART_11_A),
      L('YYYY490', 'Supplément de l’ECG fait au domicile du patient, en sus et à plein tarif ; « en dehors de tout établissement de soins »', 'ameli-ccam-complete-l-30613', 'ameli-ccam-complete-l-30598', 'ameli-ccam-livres-1-3-p-22-art-iii-3-b-1-supplements'),
      L('CAGD001', 'Bouchon de cérumen ou corps étranger du conduit auditif ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-3569', ART_11_A),
      L('CAGD002', 'Bouchon épidermique du conduit auditif ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-3571', ART_11_A),
      L('AHLB006', 'Infiltration du canal carpien : pas dans les dérogations de cumul ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-1477', ART_11_A, CUMUL_ARTICULAIRE),
      L('ALQP003', 'Test d’évaluation d’une dépression, selon les recommandations de la HAS ; diagnostic initial, éventuel examen annuel de contrôle ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-448', 'ameli-ccam-complete-l-439', ART_11_A),
      L('ALQP006', 'Test d’évaluation d’un déficit cognitif, selon les recommandations de la HAS ; diagnostic initial, éventuel examen annuel de contrôle ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-442', 'ameli-ccam-complete-l-439', ART_11_A),
      L('CDRP002', 'Dépistage de la surdité avant l’âge de 3 ans ; avec la consultation, seul le plus élevé est noté ; avec l’examen de la vision, à 100 % (code 1), la vision à 50 % (code 2)', 'ameli-ccam-complete-l-3484', ART_11_A, 'ameli-ccam-livres-1-3-p-22-art-iii-3-b-1', 'ameli-ccam-livres-1-3-p-25-art-iii-3-codes-1-2'),
      L('BLQP010', 'Examen de la vision binoculaire ; avec la consultation, seul le plus élevé est noté ; avec le dépistage de la surdité, à 50 %, sans la consultation', 'ameli-ccam-complete-l-2030', ART_11_A, 'ameli-ccam-livres-1-3-p-22-art-iii-3-b-1', 'ameli-ccam-livres-1-3-p-25-art-iii-3-codes-1-2'),
      L('MADP001', 'Contention d’une fracture de la clavicule, avec ou sans réduction ; pas l’immobilisation provisoire avant une chirurgie', 'ameli-ccam-complete-l-22769', 'ameli-ccam-complete-l-22770', ART_11_A),
      L('MEEP002', 'Réduction orthopédique d’une luxation de l’épaule ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-23363', ART_11_A),
      L('MFEP001', 'Réduction d’une pronation douloureuse, chez l’enfant ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-23549', ART_11_A),
      L('MZMP001', 'Contention souple d’une articulation du membre supérieur, hors fracture ; pas l’immobilisation provisoire avant une chirurgie', 'ameli-ccam-complete-l-24344', 'ameli-ccam-complete-l-24340', ART_11_A),
      L('MGMP001', 'Attelle du poignet ou de la main, hors fracture ; pas l’immobilisation provisoire avant une chirurgie', 'ameli-ccam-complete-l-24357', 'ameli-ccam-complete-l-24340', ART_11_A),
      L('NFMP001', 'Contention souple du genou, hors fracture ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-26595', 'ameli-ccam-complete-l-26592', ART_11_A),
      L('NFMP002', 'Attelle du genou, hors fracture ; pas l’immobilisation provisoire avant une chirurgie', 'ameli-ccam-complete-l-26614', 'ameli-ccam-complete-l-26592', ART_11_A),
      L('NGMP001', 'Contention souple de la cheville ou du pied, ou semelle plâtrée, hors fracture ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-26597', 'ameli-ccam-complete-l-26592', ART_11_A),
      L('NGMP002', 'Attelle de la cheville, hors fracture ; pas l’immobilisation provisoire avant une chirurgie', 'ameli-ccam-complete-l-26616', 'ameli-ccam-complete-l-26592', ART_11_A),
      L('MJPA010', 'Panaris superficiel ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-24175', ART_11_A),
      L('EGFA007', 'Thrombose hémorroïdaire ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-8093', ART_11_A),
      L('QAGA003', 'Corps étranger superficiel de la peau du visage ou des mains ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-27519', ART_11_A),
      L('GABD002', 'Tamponnement nasal antérieur ; avec la consultation, seul le plus élevé est noté', 'ameli-ccam-complete-l-10348', ART_11_A),
      L('M', 'Modificateur des soins d’urgence au cabinet ; aussi pour une suture en urgence à domicile', 'ameli-ccam-livres-1-3-p-17-art-iii-2-m'),
    ],
  },
];

/** L'unité d'un tarif, quand ce n'est pas l'acte : « 0,61 € le km ». */
export const UNITES: Record<string, string> = { IK: 'le km', IKM: 'le km' };

/**
 * Les pages d'actes (tâche 7, `src/data/cotations/pages.ts`) : code → adresse et texte du lien (le code y
 * figure). Écrit à la main ; les essais (src/lib/cotations/test/pages.test.ts) le tiennent aligné sur les
 * codes de chaque page.
 */
const lien = (slug: string) => (code: string) => ({ href: `/outils/cotations/${slug}`, texte: `${code}\u00a0: pièges et exemples` });
export const PAGES_D_ACTES: Record<string, { href: string; texte: string }> = Object.fromEntries(
  ([
    ['ecg', ['DEQP003']],
    ['consultation-longue', ['GL1', 'GL2', 'GL3']],
    ['frottis', ['JKHD001']],
    ['visite-longue', ['VL', 'VSP']],
    ['dossier-mdph', ['MPH']],
    ['visite-a-domicile', ['VG', 'MD', 'MDM', 'IK', 'IKM']],
    // La deuxième vague (§ 9.jm).
    ['sortie-hospitalisation', ['MSH', 'MIC']],
    ['inscription-medecin-traitant', ['IMT']],
    ['examens-obligatoires-enfant', ['COE', 'COD', 'COB']],
    ['personne-agee', ['MOP']],
    ['sante-sexuelle-jeunes', ['CCP']],
    ['soins-non-programmes', ['SNP', 'MRT', 'SHE', 'MVR']],
    ['teleconsultation', ['TCG', 'TE2', 'RQD']],
    // La troisième vague (§ 9.jn).
    ['avis-de-consultant', ['APC', 'APV']],
    ['consultations-complexes-enfant', ['CSO', 'CTE', 'CSE', 'ASE']],
  ] as const).flatMap(([slug, codes]) => codes.map((c) => [c, lien(slug)(c)])),
);

export interface Changement { le: Iso; texte: string; releves?: string[] }

/**
 * L'historique : les changements qui touchent la facturation (un tarif, une règle, un code), le plus récent d'abord.
 * Les contrôles mensuels sans nouvelle n'y entrent pas : ils avancent seulement la date de « Base vérifiée le … »
 * (`verifieLe` de la base). Retouche du 14 décembre 2026 (MIGRATION.md § 9.iy).
 */
export const CHANGEMENTS: Changement[] = [
  // Les repères outre-mer (MIGRATION.md § 9.iy, « Repères outre-mer ») : lecture seule, l'assistant n'en sait rien.
  {
    le: '2026-12-14',
    texte: typographier('Repères outre-mer : les tarifs de référence de l’Assurance Maladie en Guadeloupe, en Martinique, en Guyane, à La Réunion et à Mayotte, pour les 58 codes NGAP du tableau, sous le tableau des codes. L’assistant ne cote pas encore l’outre-mer.'),
    releves: ['ameli-tarifs-mg-p-2-g', 'ameli-tarifs-mg-p-5-coe', 'ameli-tarifs-mg-p-24-note-3'],
  },
  // Les actes des plaquettes de MG France (MIGRATION.md § 9.iy, « actes ajoutés d'après les plaquettes de MG France »).
  {
    le: '2026-12-14',
    texte: typographier('Vingt actes de la CCAM ajoutés, au cabinet, en semaine de 8 h à 20 h : bouchon d’oreille (CAGD001, CAGD002), infiltration du canal carpien (AHLB006), tests d’évaluation d’une dépression et d’un déficit cognitif (ALQP003, ALQP006), dépistage de la surdité et vision binoculaire de l’enfant (CDRP002, BLQP010), contentions, attelles et réductions (MADP001, MEEP002, MFEP001, MZMP001, MGMP001, NFMP001, NFMP002, NGMP001, NGMP002), panaris, thrombose hémorroïdaire, corps étranger et tamponnement nasal (MJPA010, EGFA007, QAGA003, GABD002). Et le supplément de l’ECG fait chez le patient (YYYY490), qui manquait.'),
    releves: ['ameli-ccam-annexe-24-p-30-cagd001', 'ameli-ccam-annexe-24-p-17-alqp003', 'ameli-ccam-annexe-24-p-33-cdrp002', 'ameli-ccam-annexe-24-p-194-madp001', 'ameli-ccam-complete-l-30612', 'ameli-ccam-livres-1-3-p-22-art-iii-3-b-1-supplements'],
  },
  // Plan 3, tâche 2b : les codes « à ajouter » de la couverture.
  {
    le: '2026-12-14',
    texte: typographier('Six codes ajoutés : l’avis ponctuel de consultant du généraliste (APC, APV) et quatre consultations de l’enfant, le suivi de l’obésité (CSO), de l’enfant autiste (CSE), l’entrée en protection de l’enfance (ASE) et le repérage des troubles du neuro-développement (CTE).'),
    releves: ['ameli-ngap-p-80-art-18-b-champ-a', 'ameli-ngap-p-55-art-15-8-cso', 'ameli-ngap-p-56-art-15-8-cse', 'ameli-ngap-p-54-art-15-8-ase', 'ameli-ngap-p-71-art-15-9-a-cte-tnd'],
  },
  // Plan 3, tâche 2 : la page des tarifs rapprochée de la base, code par code (outils/cotations/couverture.md).
  {
    le: '2026-12-13',
    texte: typographier('Deux codes ajoutés : le rendez-vous prévention (RDV, arrêtés du 28 mai 2024 et du 28 juillet 2026) et l’examen médical du futur coparent (EPG).'),
    releves: ['jo-arrete-2026-07-28-rdv-prevention-art-5-i', 'ameli-ngap-p-123-titre-xi-ch-2-epg'],
  },
  // Le point de départ : la base du plan 1 (MIGRATION.md § 9.ir) part des tarifs en vigueur au 1er janvier 2026.
  { le: '2026-01-01', texte: typographier('Point de départ : les tarifs de la NGAP et de la CCAM en vigueur à cette date.') },
];

/**
 * Le médecin qui a relu et validé les cas courants, avec son accord écrit (13 décembre 2026, MIGRATION.md
 * § 9.iv) ; `null` d'ici là. Le nom est une clé de `AUTEURS` (src/lib/site.ts) : la page le lie à sa fiche
 * de /qui-sommes-nous, et le JSON-LD le porte en `reviewedBy`.
 */
export const RELU_PAR: { nom: string; le: Iso } | null = { nom: 'Dr. Ryan Goburdhun', le: '2026-12-13' };

// ——— Les textes de la page ———

export const TEXTES = {
  /** Le chapô, sous le `<h1>` (audit SEO du 14 décembre 2026, A2 ; MIGRATION.md § 9.jl) : ce que fait l'outil, dit une fois. */
  chapo: typographier(
    'Coche les actes de ta consultation : l’outil donne ta cotation de médecin généraliste en codes NGAP et CCAM, avec ce qui se cumule, les majorations, le montant selon ton secteur et le texte officiel de chaque règle. Gratuit, sans compte ; cas courants relus par un médecin.',
  ),
  /** Les liens vers les pages d'actes, en tête de la feuille du tableau (audit SEO, B2 ; § 9.jl). */
  fichesTitre: 'Les fiches par acte',
  tableauTitre: 'Les codes et leurs tarifs',
  /** Le nom de la liste des groupes, sous le chapô (le tableau est long au téléphone). */
  groupesNav: 'Les groupes de codes',
  groupeLien: (titre: string, n: number) => `${titre} (${n})`,
  /** Le libellé du pli d'un groupe, au téléphone (plan 3, tâche 1). */
  groupePli: (n: number) => `Les ${n} codes`,
  /** `n` codes ; `depuis` : la date d'effet commune, en clair. */
  tableauChapo: (n: number, depuis: string) =>
    typographier(
      `Les ${n} codes de la NGAP et de la CCAM que l’outil connaît, au tarif opposable, en métropole, en vigueur depuis le ${depuis}. S1 : secteur 1, ou secteur 2 avec OPTAM ou OPTAM-ACO. S2 : secteur 2 sans OPTAM, au tarif opposable.`,
    ),
  colonnes: { code: 'Code', acte: 'Acte et condition', tarif: 'Tarif' },
  sansTarif: 'Aucun tarif',
  depuis: (date: string) => `depuis le ${date}`,
  prevu: (montant: string, date: string) => `prévu\u00a0: ${montant} au ${date}`,
  suivant: (montant: string, date: string) => `${montant} à partir du ${date}`,
  historique: 'Voir l’historique',
  verificationTitre: 'Comment on vérifie',
  verificationChapo: (n: number) =>
    typographier(
      `Chaque code, chaque montant et chaque règle vient d’un texte officiel, recopié mot pour mot avec sa page ou son article : ${n} extraits en tout. Quand deux textes divergent, le rang le plus haut l’emporte ; quand un texte se lit de deux façons, l’outil montre les deux lectures.`,
    ),
  rangsTitre: 'Les sources, par rang',
  rangs: [
    'Le Journal officiel : la convention médicale du 4 juin 2024, les arrêtés et les décisions de l’UNCAM.',
    'La NGAP et la CCAM de l’Assurance Maladie.',
    'Les tableaux de tarifs et les mémos de facturation de l’Assurance Maladie.',
    'Pour recouper seulement, jamais seule source : les présentations des URPS, les communiqués de l’Assurance Maladie, les autres outils.',
  ].map(typographier),
  /** `verifieLe` et `jusquAu` en clair. */
  dates: (verifieLe: string, jusquAu: string) =>
    typographier(`Base vérifiée le ${verifieLe} sur le Journal officiel, la NGAP et la CCAM. Le Journal officiel est relu chaque mois ; dernier contrôle : textes parus jusqu’au ${jusquAu}.`),
  nonCouvertTitre: 'Ce que l’outil ne couvre pas',
  nonCouvert: [
    'Les dépassements d’honoraires : en secteur 2, l’outil donne le tarif opposable.',
    'Les autres spécialités que la médecine générale.',
    'Les actes datés d’avant le 1er janvier 2026.',
    'La CCAM entière : seulement les actes techniques fréquents en médecine générale, ceux du tableau.',
  ].map(typographier),
  /** La première ligne de « Ce que l'outil ne couvre pas » : le lien (`#reperes-outre-mer`) entre les deux morceaux. */
  nonCouvertOutreMer: {
    avant: typographier('Les départements et régions d’outre-mer : l’assistant ne les cote pas. Leurs tarifs de référence sont dans les '),
    lien: 'repères outre-mer',
    apres: ', plus haut.',
  },
  /** Les repères outre-mer (src/data/cotations/drom.ts), sous le tableau des codes. */
  reperes: {
    titre: 'Repères outre-mer',
    saut: 'Repères outre-mer',
    /** `date` : la date de la page d'ameli, en clair. */
    chapo: (date: string) =>
      typographier(
        `Les tarifs de référence de l’Assurance Maladie en Guadeloupe, en Martinique, en Guyane, à La Réunion et à Mayotte, au tarif opposable, recopiés de sa page des tarifs conventionnels datée du ${date}. L’assistant ne cote pas encore l’outre-mer : il ne calcule ni les règles de cumul ni les déplacements pour ces territoires. Vérifie auprès de ta CPAM.`,
      ),
    mgFranceAvant: typographier('Des exemples de cotations courantes en outre-mer : '),
    mgFrance: 'la plaquette DROM de MG France',
    pli: (n: number) => `Les ${n} codes`,
    colonnes: { code: 'Code', acte: 'Acte' },
    sansMontant: '—',
    /** Sous le tableau : le tiret, et la note (3) de la page. */
    noteTiret: typographier('— : la page n’écrit pas de montant. La permanence des soins ambulatoire conventionnelle ne s’applique pas à Mayotte (note de la page).'),
    noteCcam: typographier('Les actes techniques de la CCAM n’y sont pas : pour l’outre-mer, l’annexe 24 de la CCAM donne un coefficient de majoration du tarif de métropole, pas un montant, et l’outil n’écrit que des montants recopiés.'),
    sourceAvant: typographier('Source : Assurance Maladie, '),
    sourceLien: typographier('« Tarifs conventionnels des médecins généralistes et spécialistes »'),
    sourceApres: (date: string) => typographier(`, page datée du ${date}, tableaux « Actes/consultations » et « Majorations/indemnités ». Montants recoupés avec la plaquette DROM de MG France ; en cas d’écart, l’Assurance Maladie l’emporte.`),
  },
  /** « Relu par » en deux morceaux : le nom, entre les deux, est un lien vers sa fiche. */
  protection:
    'Cette base (règles, conditions, cas et sources rassemblés par Hippodoc) est protégée au titre du droit des producteurs de bases de données (code de la propriété intellectuelle, articles L341-1 et suivants) : toute extraction ou réutilisation d\u2019une partie substantielle est interdite sans accord écrit.',
  reluParAvant: 'Cas courants relus et validés par ',
  reluParApres: (le: string) => `, le ${le}.`,
  faqTitre: 'Questions fréquentes',
};

/** Trois à cinq vraies questions (conception, § 8), chacune avec ses sources dans le texte. */
export const FAQ_MOYEU: { question: string; reponse: string }[] = [
  {
    question: 'D’où vient la cotation que donne l’outil ?',
    reponse:
      'Il applique les règles de la NGAP et de la CCAM en vigueur à la date de l’acte. Chaque code, chaque montant et chaque règle vient d’un texte officiel, que tu peux ouvrir sous chaque ligne du résultat. Les réglages de départ (cabinet, jour ouvré, pas d’urgence) n’ajoutent aucune majoration, et quand deux cotations sont possibles, l’outil montre les deux avec leurs conditions, sans choisir pour toi.',
  },
  {
    question: 'Que veut dire « À vérifier » ?',
    reponse:
      'Un point que l’outil ne peut pas trancher seul : une condition que toi seul connais (« Première CCP de ce patient ? »), ou un texte qui se lit de deux façons. Dans ce second cas, il donne les deux lectures avec leurs textes, et la ligne ne compte que ce que les deux lectures facturent.',
  },
  {
    question: 'Je suis en secteur 2 : ces tarifs sont-ils les miens ?',
    reponse:
      'Oui, si tu factures au tarif opposable. Pour les actes techniques, la CCAM a deux grilles, secteur 1 ou OPTAM d’un côté, secteur 2 sans OPTAM de l’autre : l’outil te demande ton secteur quand il change le montant. Certaines majorations (MOP, MIS, PIV, et MSH ou MIC hors C2S) sont réservées au secteur 1 et à l’OPTAM : l’outil te le dit sur la ligne. Pour les consultations, un médecin de secteur 2 sans OPTAM qui respecte le tarif opposable facture les mêmes codes. Avec un dépassement d’honoraires, la consultation se facture avec d’autres lettres-clés (C au lieu de G, d’après le mémo secteur 2 de l’Assurance Maladie) : l’outil ne les couvre pas.',
  },
  {
    question: 'Je suis remplaçant : je réponds pour moi ou pour le médecin remplacé ?',
    reponse:
      'Pour le médecin que tu remplaces. Tu adoptes sa situation, et ton activité est assimilée à la sienne pour la facturation (convention médicale, article 10-4) : choisis son secteur, et pour un patient dont il est le médecin traitant, réponds « le mien, ou celui du médecin que je remplace ». Tu factures alors comme lui, sans majoration de coordination (convention, articles 10-4 et 18-3) ; quand un texte se lit autrement pour le remplaçant, l’outil le signale en « À vérifier ».',
  },
].map((q) => ({ question: typographier(q.question), reponse: typographier(q.reponse) }));
