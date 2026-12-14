/**
 * Cotations : les repères outre-mer du moyeu `/outils/cotations` (MIGRATION.md § 9.iy, « Repères outre-mer »).
 *
 * L'outil ne cote que la métropole (règle `hors-champ-drom` de la base). En attendant de couvrir les
 * départements et régions d'outre-mer, le moyeu montre, en lecture seule, les tarifs de référence que la page
 * « Tarifs conventionnels des médecins généralistes et spécialistes » d'ameli (`ameli-tarifs-mg`, rang 3, datée
 * du 3 décembre 2026) donne pour l'outre-mer, code par code, pour les codes NGAP de la base. Aucune
 * règle, aucun calcul : le moteur et l'assistant ne lisent pas ce fichier.
 *
 * - Un montant par groupe de territoires, dans l'ordre des colonnes de la page : « Guadeloupe Martinique »,
 *   « Guyane Réunion », « Mayotte ». `null` : la page n'écrit pas de montant (la garde régulée à Mayotte :
 *   « (3) », note `ameli-tarifs-mg-p-24-note-3`).
 * - Chaque ligne cite le relevé de sa ligne de la page (`outils/cotations/releves/ameli-tarifs-mg.json`), qui
 *   écrit les quatre colonnes. `refusDesReperes` (src/lib/cotations/drom.ts) arrête la construction du moyeu si
 *   un relevé manque, si un montant d'ici n'est pas celui du relevé, si la colonne Métropole du relevé n'est
 *   pas le tarif de la base, ou si un code NGAP de la base n'a pas sa ligne ici.
 * - Le libellé est celui de la base (rien d'écrit ici) ; l'ordre est celui du tableau du moyeu (`TABLEAU`).
 * - Les actes de la CCAM n'y sont pas : l'annexe 24 donne un coefficient de majoration pour l'outre-mer, pas
 *   un montant, et la base n'écrit pas un montant tiré d'un coefficient (consigne de relevé, règle 2).
 */

/** Les groupes de territoires, dans l'ordre des colonnes de la page d'ameli. */
export const TERRITOIRES = [
  { id: 'antilles', titre: 'Guadeloupe, Martinique', court: 'Guadeloupe Martinique' },
  { id: 'guyane-reunion', titre: 'Guyane, La Réunion', court: 'Guyane Réunion' },
  { id: 'mayotte', titre: 'Mayotte', court: 'Mayotte' },
] as const;

/** Les montants d'une ligne, colonne par colonne ; `null` : la page n'en écrit pas. */
export type MontantsOutreMer = readonly [number | null, number | null, number | null];

export interface RepereOutreMer {
  code: string;
  montants: MontantsOutreMer;
  /** Les relevés de la ligne de la page (CTE en a deux, une ligne par repérage, aux mêmes montants). */
  releves: string[];
}

/** Le document dont viennent les montants. */
export const DOCUMENT_DES_REPERES = 'ameli-tarifs-mg';
/** La note de la page sur la garde régulée à Mayotte, lue par la note sous le tableau. */
export const NOTE_MAYOTTE = 'ameli-tarifs-mg-p-24-note-3';
/** La note de l'annexe 24 de la CCAM : un coefficient pour l'outre-mer, pas un montant. */
export const NOTE_CCAM = 'ameli-ccam-annexe-24-p-260-note-1';

const R = (code: string, montants: MontantsOutreMer, ...releves: string[]): RepereOutreMer => ({ code, montants, releves });

export const REPERES_OUTRE_MER: RepereOutreMer[] = [
  // Consultations et visites
  R('G', [36, 36, 36], 'ameli-tarifs-mg-p-2-g'),
  R('VG', [36, 36, 36], 'ameli-tarifs-mg-p-2-vg'),
  R('TCG', [29.6, 29.6, 29.6], 'ameli-tarifs-mg-p-6-tcg'),
  R('GL1', [72, 72, 72], 'ameli-tarifs-mg-p-8-gl1'),
  R('GL2', [72, 72, 72], 'ameli-tarifs-mg-p-9-gl2'),
  R('GL3', [72, 72, 72], 'ameli-tarifs-mg-p-9-gl3'),
  R('VL', [72, 72, 72], 'ameli-tarifs-mg-p-8-vl'),
  R('VSP', [72, 72, 72], 'ameli-tarifs-mg-p-8-vsp'),
  R('IMT', [72, 72, 72], 'ameli-tarifs-mg-p-8-imt'),
  R('MPH', [72, 72, 72], 'ameli-tarifs-mg-p-9-mph'),
  R('CCP', [57, 57, 57], 'ameli-tarifs-mg-p-7-ccp'),
  R('RDV', [31.5, 31.5, 31.5], 'ameli-tarifs-mg-p-11-rdv'),
  R('EPG', [36, 36, 36], 'ameli-tarifs-mg-p-11-epg'),
  R('APC', [72, 72, 72], 'ameli-tarifs-mg-p-3-apc'),
  R('APV', [72, 72, 72], 'ameli-tarifs-mg-p-3-apc'),
  R('CSO', [57, 57, 57], 'ameli-tarifs-mg-p-7-cso'),
  R('CSE', [57, 57, 57], 'ameli-tarifs-mg-p-7-8-cse'),
  R('ASE', [57, 57, 57], 'ameli-tarifs-mg-p-7-ase'),
  R('CTE', [72, 72, 72], 'ameli-tarifs-mg-p-9-cte-tnd', 'ameli-tarifs-mg-p-9-cte-relation'),
  R('COD', [41, 41, 41], 'ameli-tarifs-mg-p-4-cod'),
  R('COB', [36, 36, 36], 'ameli-tarifs-mg-p-4-cob'),
  R('COE', [72, 72, 74], 'ameli-tarifs-mg-p-5-coe'),
  R('TE2', [27.6, 27.6, 27.6], 'ameli-tarifs-mg-p-6-te2'),
  R('RQD', [12, 12, 12], 'ameli-tarifs-mg-p-7-rqd'),
  // Majorations
  R('MEG', [5, 5, 5], 'ameli-tarifs-mg-p-14-meg'),
  R('MOP', [5, 5, 5], 'ameli-tarifs-mg-p-14-15-mop'),
  R('MCG', [5, 5, 5], 'ameli-tarifs-mg-p-15-mcg'),
  R('MUT', [5, 5, 5], 'ameli-tarifs-mg-p-15-mut'),
  R('MCU', [15, 15, 15], 'ameli-tarifs-mg-p-15-mcu'),
  R('MRT', [15, 15, 15], 'ameli-tarifs-mg-p-15-mrt'),
  R('SNP', [15, 15, 15], 'ameli-tarifs-mg-p-23-snp'),
  R('SHE', [5, 5, 5], 'ameli-tarifs-mg-p-14-she'),
  R('MVR', [10, 10, 10], 'ameli-tarifs-mg-p-14-mvr'),
  R('MD', [10, 10, 10], 'ameli-tarifs-mg-p-21-22-md'),
  R('MDN', [45, 45, 45], 'ameli-tarifs-mg-p-22-mdn'),
  R('MDI', [50, 50, 50], 'ameli-tarifs-mg-p-22-mdi'),
  R('MDD', [29.1, 29.1, 29.1], 'ameli-tarifs-mg-p-22-mdd'),
  R('MDM', [15, 15, 15], 'ameli-tarifs-mg-p-22-mdm'),
  R('MU', [22.91, 23.26, 23.26], 'ameli-tarifs-mg-p-23-mu'),
  R('F', [19.06, 19.06, 19.06], 'ameli-tarifs-mg-p-22-23-f'),
  R('MN', [35, 35, 35], 'ameli-tarifs-mg-p-22-mn'),
  R('MM', [40, 40, 40], 'ameli-tarifs-mg-p-22-mm'),
  R('MHP', [5, 5, 5], 'ameli-tarifs-mg-p-14-mhp'),
  R('CRN', [42.5, 42.5, null], 'ameli-tarifs-mg-p-20-crn'),
  R('CRM', [51.5, 51.5, null], 'ameli-tarifs-mg-p-21-crm'),
  R('CRD', [26.5, 26.5, null], 'ameli-tarifs-mg-p-21-crd'),
  R('CRS', [26.5, 26.5, null], 'ameli-tarifs-mg-p-21-crs'),
  R('VRN', [52.5, 52.5, null], 'ameli-tarifs-mg-p-20-21-vrn'),
  R('VRM', [66, 66, null], 'ameli-tarifs-mg-p-21-vrm'),
  R('VRD', [36.5, 36.5, null], 'ameli-tarifs-mg-p-21-vrd'),
  R('VRS', [36.5, 36.5, null], 'ameli-tarifs-mg-p-21-vrs'),
  R('MSH', [27.6, 27.6, 27.6], 'ameli-tarifs-mg-p-16-msh'),
  R('MIC', [27.6, 27.6, 27.6], 'ameli-tarifs-mg-p-15-16-mic'),
  R('MIS', [30, 30, 30], 'ameli-tarifs-mg-p-18-19-mis'),
  R('PIV', [30, 30, 30], 'ameli-tarifs-mg-p-19-piv'),
  // Indemnités de déplacement
  R('ID', [3.85, 4.2, 4.2], 'ameli-tarifs-mg-p-23-id'),
  R('IK', [0.75, 0.8, 0.8], 'ameli-tarifs-mg-p-23-ik'),
  R('IKM', [1.2, 1.3, 1.3], 'ameli-tarifs-mg-p-23-ikm'),
];
