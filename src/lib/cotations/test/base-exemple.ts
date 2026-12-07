/**
 * Cotations (MIGRATION.md § 9.io) : une base d'EXEMPLE, fictive, pour tester le moteur sans contenu
 * médical. Aucun de ces codes, tarifs ni règles n'existe : ils ne servent qu'à mettre le moteur à
 * l'épreuve (changement de tarif daté, règle prévue, hors champ, deux bases vraies à la fois,
 * exclusions en chaîne, association à 50 %, question qui n'apparaît qu'à domicile).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md ; plan :
 * docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2).
 *
 * Ce qu'elle contient, et que les tests attendent :
 * - A1 (base au cabinet) : 25 € jusqu'au 31 décembre 2025, 30 € à partir du 1er janvier 2026, et
 *   32,50 € « prévus » au 1er juillet 2026 (jamais appliqués) ; aucun tarif avant 2024.
 * - A2 (base à domicile) : 40 € en secteur 1, 35 € en secteur 2 (le secteur ne compte qu'à domicile).
 * - M1 (enfant) 5 €, 4 € en secteur 2 (un tarif de secteur passe avant celui de « tous ») ; M2
 *   (urgence, à domicile seulement, écrite avec « non » : l'urgence n'est pas « non ») 10 € ; une
 *   règle prévue ajouterait M2 en tout lieu.
 * - A2 porte un modificateur fictif (« X »), pour vérifier que la saisie d'une ligne est une copie.
 * - T1 47,73 €, T2 33,41 € ; T2 à 50 % avec T1 : 16,705 €, soit 16,71 € (le calcul naïf en virgule
 *   flottante donne 16,70 €).
 * - Exclusions en chaîne : T1 retire M1 (priorité 3 ; 4 à domicile, par une seconde règle), M1
 *   retire M2 (priorité 2), M2 retire T2 (priorité 5 : « Ne pas ajouter » suit la priorité, pas
 *   l'ordre des lignes).
 * - Des doublons qui ne doivent rien à l'ordre des règles : deux bases pour A1 (la plus prioritaire
 *   donne la raison), deux ajouts de M1, deux exclusions de M1 par T1, deux vérifications.
 * - MT (majoration du médecin traitant, fictive) 3 € jusqu'au 30 juin 2026, puis plus de tarif (un
 *   tarif qui finit sans successeur) : ajoutée au cabinet pour un patient suivi ;
 *   « ne pas ajouter » pour un patient du médecin remplacé, qu'une règle l'ajoute (cabinet) ou non
 *   (domicile) ; MT retire T1.
 * - L'association de T2 et la vérification de T2 lisent les lignes (condition « ligne ») : T1 retiré,
 *   T2 reste à plein tarif ; T2 à 50 % porte le code d'association « 2 ».
 * - « double » rend vraies les deux bases ; « teleconsultation » n'en rend aucune ; « drom » est hors
 *   champ.
 *
 * `BASE_EXEMPLE_DISTANCE` (tâche 4b) : la même, plus une question numérique et une ligne à quantité,
 * à part pour que les attentes sur la base d'exemple ne changent pas :
 * - `distance` (nombre entier de 0 à 300, défaut 0), juste sous l'urgence ;
 * - IKX (indemnité fictive) 0,61 € l'unité, ajoutée à domicile en quantité 2 × (distance − 2) : 7 donne
 *   10, soit 6,10 € ; 2 ou moins, aucune ligne.
 */
import type { Base } from '../types.ts';

const DEPUIS = '2020-01-01';

export const BASE_EXEMPLE: Base = {
  verifieLe: '2026-12-07',
  // Les sources de cet exemple ne renvoient à aucun relevé : le moteur ne lit pas `releves`.
  releves: {},
  questions: [
    { id: 'dateActe', libelle: "Date de l'acte", type: 'date', defaut: '', sources: [] },
    {
      id: 'region',
      libelle: 'Région',
      type: 'choix',
      options: [
        { valeur: 'metropole', libelle: 'Métropole' },
        { valeur: 'drom', libelle: 'DROM' },
      ],
      defaut: 'metropole',
      sources: ['exemple-perimetre'],
    },
    {
      id: 'lieu',
      libelle: 'Où',
      type: 'choix',
      options: [
        { valeur: 'cabinet', libelle: 'Cabinet' },
        { valeur: 'domicile', libelle: 'Domicile' },
        { valeur: 'double', libelle: 'Les deux à la fois (exemple)' },
        { valeur: 'teleconsultation', libelle: 'Téléconsultation (non couverte ici)' },
      ],
      defaut: 'cabinet',
      sources: ['exemple-lieu'],
    },
    {
      id: 'urgence',
      libelle: 'Urgence ?',
      type: 'oui-non',
      defaut: false,
      aide: "Ne compte qu'à domicile, dans cet exemple.",
      sources: ['exemple-m2'],
    },
    {
      id: 'age',
      libelle: 'Patient',
      type: 'choix',
      options: [
        { valeur: 'adulte', libelle: 'Adulte' },
        { valeur: 'enfant', libelle: 'Enfant' },
      ],
      defaut: 'adulte',
      sources: ['exemple-m1'],
    },
    {
      id: 'patient',
      libelle: 'Ce patient est…',
      type: 'choix',
      options: [
        { valeur: 'passage', libelle: 'De passage' },
        { valeur: 'traitant', libelle: 'Me choisit comme médecin traitant' },
        { valeur: 'remplace', libelle: 'Du médecin remplacé' },
      ],
      defaut: 'passage',
      sources: ['exemple-mt'],
    },
    {
      id: 'actes',
      libelle: 'Actes',
      type: 'actes',
      options: [
        { valeur: 't1', libelle: 'Acte technique 1' },
        { valeur: 't2', libelle: 'Acte technique 2' },
      ],
      defaut: [],
      sources: [],
    },
    {
      id: 'secteur',
      libelle: 'Secteur',
      type: 'choix',
      options: [
        { valeur: 's1', libelle: 'Secteur 1' },
        { valeur: 's2', libelle: 'Secteur 2' },
      ],
      defaut: 's1',
      sources: ['exemple-secteur'],
    },
  ],
  codes: [
    {
      code: 'A1',
      sources: ['exemple-libelle-a1'],
      nomenclature: 'NGAP',
      libelle: 'Consultation au cabinet (fictive)',
      nature: 'acte',
      saisie: {},
      tarifs: [
        { secteur: 'tous', montant: 25, depuis: '2024-01-01', jusquAu: '2026-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-a1-2024'] },
        { secteur: 'tous', montant: 30, depuis: '2026-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-a1-2026'] },
        { secteur: 'tous', montant: 32.5, depuis: '2026-07-01', statut: 'prevue', sources: ['exemple-tarif-a1-prevu'] },
      ],
    },
    {
      code: 'A2',
      sources: ['exemple-libelle-a2'],
      nomenclature: 'NGAP',
      libelle: 'Visite à domicile (fictive)',
      nature: 'acte',
      saisie: { modificateurs: ['X'] },
      tarifs: [
        { secteur: 's1', montant: 40, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-a2-s1'] },
        { secteur: 's2', montant: 35, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-a2-s2'] },
      ],
    },
    {
      code: 'M1',
      sources: ['exemple-libelle-m1'],
      nomenclature: 'NGAP',
      libelle: 'Majoration enfant (fictive)',
      nature: 'majoration',
      saisie: {},
      tarifs: [
        { secteur: 'tous', montant: 5, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-m1'] },
        { secteur: 's2', montant: 4, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-m1-s2'] },
      ],
    },
    {
      code: 'M2',
      sources: ['exemple-libelle-m2'],
      nomenclature: 'NGAP',
      libelle: "Majoration d'urgence (fictive)",
      nature: 'majoration',
      saisie: {},
      tarifs: [{ secteur: 'tous', montant: 10, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-m2'] }],
    },
    {
      code: 'MT',
      sources: ['exemple-libelle-mt'],
      nomenclature: 'NGAP',
      libelle: 'Majoration du médecin traitant (fictive)',
      nature: 'majoration',
      saisie: {},
      tarifs: [{ secteur: 'tous', montant: 3, depuis: '2024-01-01', jusquAu: '2026-07-01', statut: 'en-vigueur', sources: ['exemple-tarif-mt'] }],
    },
    {
      code: 'T1',
      sources: ['exemple-libelle-t1'],
      nomenclature: 'CCAM',
      libelle: 'Acte technique 1 (fictif)',
      nature: 'acte',
      saisie: { activite: '1', phase: '0' },
      tarifs: [{ secteur: 'tous', montant: 47.73, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-t1'] }],
    },
    {
      code: 'T2',
      sources: ['exemple-libelle-t2'],
      nomenclature: 'CCAM',
      libelle: 'Acte technique 2 (fictif)',
      nature: 'acte',
      saisie: { activite: '1', phase: '0' },
      tarifs: [{ secteur: 'tous', montant: 33.41, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-t2'] }],
    },
  ],
  regles: [
    {
      id: 'hors-champ-drom',
      type: 'hors-champ',
      si: { q: 'region', egal: 'drom' },
      raison: 'Les DROM sont hors du champ de cet exemple.',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-perimetre'],
    },
    {
      id: 'base-cabinet',
      type: 'base',
      si: { q: 'lieu', dans: ['cabinet', 'double'] },
      code: 'A1',
      raison: 'Consultation au cabinet',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-a1'],
    },
    {
      id: 'base-cabinet-enfant',
      type: 'base',
      si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: 'enfant' }] },
      code: 'A1',
      raison: "Consultation de l'enfant au cabinet",
      priorite: 1,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-a1-enfant'],
    },
    {
      id: 'base-domicile',
      type: 'base',
      si: { q: 'lieu', dans: ['domicile', 'double'] },
      code: 'A2',
      raison: 'Visite à domicile',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-a2'],
    },
    {
      id: 'ajout-m1-enfant',
      type: 'ajout',
      si: { q: 'age', egal: 'enfant' },
      code: 'M1',
      raison: 'Patient enfant',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-m1'],
    },
    {
      id: 'ajout-m1-acte-enfant',
      type: 'ajout',
      si: { tous: [{ q: 'age', egal: 'enfant' }, { q: 'actes', contient: 't2' }] },
      code: 'M1',
      raison: "Acte technique 2 chez l'enfant",
      priorite: 1,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-m1-acte'],
    },
    {
      id: 'ajout-m2-urgence-domicile',
      type: 'ajout',
      si: { tous: [{ q: 'lieu', egal: 'domicile' }, { non: { q: 'urgence', egal: false } }] },
      code: 'M2',
      raison: 'Urgence à domicile',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-m2'],
    },
    {
      id: 'ajout-m2-urgence-partout',
      type: 'ajout',
      si: { q: 'urgence', egal: true },
      code: 'M2',
      raison: 'Urgence en tout lieu (prévue)',
      depuis: '2026-07-01',
      statut: 'prevue',
      sources: ['exemple-m2-prevu'],
    },
    {
      id: 'ajout-mt',
      type: 'ajout',
      si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'patient', dans: ['traitant', 'remplace'] }] },
      code: 'MT',
      raison: 'Patient suivi au cabinet',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-mt'],
    },
    {
      id: 'ne-pas-ajouter-mt-remplace',
      type: 'ne-pas-ajouter',
      si: { q: 'patient', egal: 'remplace' },
      code: 'MT',
      raison: 'Patient du médecin remplacé : pas de majoration du médecin traitant',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-ne-pas-ajouter-mt'],
    },
    {
      id: 'ajout-t1',
      type: 'ajout',
      si: { q: 'actes', contient: 't1' },
      code: 'T1',
      raison: 'Acte technique 1',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-t1'],
    },
    {
      id: 'ajout-t2',
      type: 'ajout',
      si: { q: 'actes', contient: 't2' },
      code: 'T2',
      raison: 'Acte technique 2',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-t2'],
    },
    {
      id: 'exclusion-mt-t1',
      type: 'exclusion',
      si: { toujours: true },
      garde: 'MT',
      retire: 'T1',
      raison: 'T1 ne se cumule pas avec MT',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-exclusion-mt-t1'],
    },
    {
      id: 'exclusion-t1-m1',
      type: 'exclusion',
      si: { toujours: true },
      garde: 'T1',
      retire: 'M1',
      raison: 'M1 ne se cumule pas avec T1',
      priorite: 3,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-exclusion-t1-m1'],
    },
    {
      id: 'exclusion-t1-m1-domicile',
      type: 'exclusion',
      si: { q: 'lieu', egal: 'domicile' },
      garde: 'T1',
      retire: 'M1',
      raison: 'À domicile, M1 ne se cumule jamais avec T1',
      priorite: 4,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-exclusion-t1-m1-domicile'],
    },
    {
      id: 'exclusion-m1-m2',
      type: 'exclusion',
      si: { toujours: true },
      garde: 'M1',
      retire: 'M2',
      raison: 'M2 ne se cumule pas avec M1',
      priorite: 2,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-exclusion-m1-m2'],
    },
    {
      id: 'exclusion-m2-t2',
      type: 'exclusion',
      si: { toujours: true },
      garde: 'M2',
      retire: 'T2',
      raison: 'T2 ne se cumule pas avec M2',
      priorite: 5,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-exclusion-m2-t2'],
    },
    {
      id: 'association-t2',
      type: 'association',
      si: { tous: [{ ligne: 'T1' }, { ligne: 'T2' }] },
      code: 'T2',
      taux: 0.5,
      codeAssociation: '2',
      raison: 'Second acte technique de la séance',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-association'],
    },
    {
      id: 'verification-t2',
      type: 'verification',
      si: { ligne: 'T2' },
      raison: "L'acte technique 2 a-t-il été fait dans la même séance ?",
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-verification'],
    },
    {
      id: 'verification-enfant',
      type: 'verification',
      si: { q: 'age', egal: 'enfant' },
      raison: "L'enfant a-t-il moins de six ans ?",
      priorite: 1,
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-verification-enfant'],
    },
  ],
};

export const BASE_EXEMPLE_DISTANCE: Base = {
  ...BASE_EXEMPLE,
  questions: [
    ...BASE_EXEMPLE.questions.slice(0, 4),
    { id: 'distance', libelle: 'Distance, aller', type: 'nombre', min: 0, max: 300, defaut: 0, sources: ['exemple-distance'] },
    ...BASE_EXEMPLE.questions.slice(4),
  ],
  codes: [
    ...BASE_EXEMPLE.codes,
    {
      code: 'IKX',
      sources: ['exemple-libelle-ikx'],
      nomenclature: 'NGAP',
      libelle: 'Indemnité de déplacement (fictive)',
      nature: 'indemnite',
      saisie: {},
      tarifs: [{ secteur: 'tous', montant: 0.61, depuis: '2024-01-01', statut: 'en-vigueur', sources: ['exemple-tarif-ikx'] }],
    },
  ],
  regles: [
    ...BASE_EXEMPLE.regles,
    {
      id: 'ajout-ikx',
      type: 'ajout',
      si: { q: 'lieu', egal: 'domicile' },
      code: 'IKX',
      quantite: { q: 'distance', moins: 2, allerRetour: true },
      raison: 'Déplacement (fictif)',
      depuis: DEPUIS,
      statut: 'en-vigueur',
      sources: ['exemple-ikx'],
    },
  ],
};
