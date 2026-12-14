/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer », en tête de l'assistant. Une situation
 * dite avec les mots de la consultation, jamais de l'argent ; un appui pré-remplit seulement ce qu'elle dit (un acte,
 * une sous-question qu'elle tranche), puis mène à la question suivante ou au résultat. Le médecin répond au reste.
 * L'ordre est celui de l'affichage, les plus fréquentes d'abord. Une situation n'est affichée que si ses `codes` sont
 * tous dans la base (`situationsDeLaBase`, src/lib/cotations/situations.ts). Les libellés passent `MOTS_INTERDITS`
 * de l'assembleur (essai `situations.test.ts`).
 *
 * - `reponses` : les réponses que la situation fixe ; jamais le lieu, le jour, l'heure, la garde, l'adresse ni une
 *   urgence (aucun contexte de majoration), jamais le secteur.
 * - `question` : la question où amener le médecin quand la situation ne tranche rien (l'adresse, l'âge) ; sinon, la
 *   première question utile, sans réponse, que l'acte fait paraître, ou le résultat.
 * - `id` : fait le `data-ph` (`cotations_situation_<id>`) et l'événement `cotations_situation` (pas pour une situation
 *   `sansMesure`) ; neutre (la valeur de
 *   l'acte, un code ou `age-80`), jamais un mot clinique ; il ne change pas, et un `id` retiré ne se réutilise pas.
 */
import type { Reponses } from '../../lib/cotations/types.ts';

export interface Situation {
  id: string;
  libelle: string;
  reponses: Reponses;
  /** Les codes que la situation peut faire paraître : tous dans la base, ou la situation n'est pas affichée. */
  codes: string[];
  question?: string;
  /** Le choix dit l'âge du patient : aucune mesure n'en part (`ph-no-capture` sur le bouton ; `evenementsDeLaSituation`
   *  n'émet ni `cotations_situation` ni `cotations_acte`). */
  sansMesure?: true;
}

export const SITUATIONS: Situation[] = [
  { id: 'apres-hospit', libelle: 'Sorti de l’hôpital il y a moins de deux mois', reponses: { actes: ['apres-hospit'] }, codes: ['GL1', 'MSH', 'MIC'] },
  { id: 'sas', libelle: 'Adressé par le SAS ou le 15', reponses: {}, codes: ['SNP', 'MRT'], question: 'adresse' },
  { id: 'age-80', libelle: '80 ans et plus', reponses: {}, codes: ['MOP', 'GL1', 'GL2', 'GL3'], question: 'age', sansMesure: true },
  { id: 'ccp', libelle: 'Moins de 26 ans : contraception, santé sexuelle ou prévention', reponses: { actes: ['ccp'] }, codes: ['CCP'], question: 'age' },
  { id: 'rdv', libelle: 'L’âge d’un rendez-vous prévention : 18-25, 45-50, 60-65 ou 70-75 ans', reponses: { actes: ['rdv'] }, codes: ['RDV'] },
  { id: 'imt', libelle: 'Première fois médecin traitant d’un patient en ALD', reponses: { actes: ['imt'] }, codes: ['IMT'], question: 'relation' },
  { id: 'dossier', libelle: 'Dossier MDPH ou APA', reponses: { actes: ['dossier'] }, codes: ['MPH', 'GL3'] },
  { id: 'apc', libelle: 'Un médecin traitant te demande un avis ponctuel', reponses: { actes: ['avis-consultant'] }, codes: ['APC'], question: 'relation' },
  { id: 'cso', libelle: 'Enfant de 3 à 12 ans en risque avéré d’obésité', reponses: { actes: ['cso'], enfant3a12: 'oui' }, codes: ['CSO'], question: 'age' },
  { id: 'cte', libelle: 'Repérage d’un trouble du neuro-développement chez un enfant', reponses: { actes: ['cte'] }, codes: ['CTE'], question: 'age' },
  { id: 'cse', libelle: 'Consultation annuelle de suivi d’un enfant autiste', reponses: { actes: ['cse'] }, codes: ['CSE'], question: 'age' },
  { id: 'epg', libelle: 'Examen médical d’un futur coparent', reponses: { actes: ['epg'] }, codes: ['EPG'] },
];
