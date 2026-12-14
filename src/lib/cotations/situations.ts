/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer » (src/data/cotations/situations.ts), sans
 * écran. Quelles situations afficher (celles dont les codes sont dans la base ; sur une page d'acte, celles qui vont
 * avec son acte), ce qu'un appui pré-remplit, et où il amène le médecin. TypeScript pur, sans horloge.
 */
import { coter, questionsUtiles } from './moteur.ts';
import { presenter } from './presentation.ts';
import type { Base, Iso, Reponses, Valeur } from './types.ts';
import type { Situation } from '../../data/cotations/situations.ts';

type BaseIlot = Omit<Base, 'releves'>;

/** Les situations dont chaque code est dans la base (une base vide, garde fermée : aucune). */
export function situationsDeLaBase<S extends Situation>(base: Pick<BaseIlot, 'codes'>, liste?: S[]): S[] {
  const codes = new Set(base.codes.map((c) => c.code));
  return (liste ?? ([] as S[])).filter((s) => s.codes.length > 0 && s.codes.every((c) => codes.has(c)));
}

/**
 * Les réponses après un appui : les actes de la situation ajoutés à ceux cochés (rien ne se décoche) ; ses autres
 * réponses posées, et elles remplacent celle que le médecin aurait déjà donnée à la même question (« de 3 à 12 ans »
 * de la CSO) ; toutes les autres réponses du médecin gardées. Les réponses d'avant ne sont pas modifiées.
 */
export function avecLaSituation(reponses: Reponses, s: Pick<Situation, 'reponses'>): Reponses {
  const r: Reponses = { ...reponses };
  for (const [id, v] of Object.entries(s.reponses)) {
    if (id === 'actes' && Array.isArray(v)) {
      const avant = Array.isArray(r.actes) ? r.actes : [];
      r.actes = [...avant, ...v.filter((a) => !avant.includes(a))];
    } else r[id] = Array.isArray(v) ? [...v] : (v as Valeur);
  }
  return r;
}

/** La situation est-elle déjà toute dite par ces réponses (l'acte de la page) ? */
const dejaDite = (reponses: Reponses, s: Situation) =>
  Object.keys(s.reponses).length > 0 &&
  Object.entries(s.reponses).every(([id, v]) => [v].flat().every((x) => [reponses[id]].flat().includes(x)));

/**
 * Les situations à montrer : sur le moyeu (`preRempli` absent), toutes ; sur une page d'acte, celles qui, ajoutées à
 * son acte, donnent une cotation ou une réponse à compléter le jour `date` (jamais un hors champ ni deux actes à
 * corriger), et qui ajoutent quelque chose à la page (le dossier MDPH ne revient pas sur sa page).
 */
export function situationsPourLaPage<S extends Situation>(base: BaseIlot, liste: S[], preRempli: Reponses | undefined, date: Iso): S[] {
  if (!preRempli) return liste;
  return liste.filter((s) => {
    if (dejaDite(preRempli, s)) return false;
    const etat = presenter(base, coter(base as Base, avecLaSituation({ ...preRempli, dateActe: date }, s))).etat;
    return etat === 'cotation' || etat === 'a-completer';
  });
}

/**
 * Où amener le médecin après un appui : la question de la situation (l'adresse, l'âge) si elle est affichée ; sinon la
 * première question que l'acte fait paraître (entre les actes et le choix d'une majoration) et qui n'a pas de réponse ;
 * sinon `null`, le résultat.
 */
export function questionDeLaSituation(base: BaseIlot, reponses: Reponses, s: Pick<Situation, 'question'>): string | null {
  const utiles = questionsUtiles(base as Base, reponses).map((q) => q.id);
  if (s.question) return utiles.includes(s.question) ? s.question : null;
  const ordre = base.questions.map((q) => q.id);
  const debut = ordre.indexOf('actes');
  const fin = ordre.indexOf('choixMajoration');
  return utiles.find((id) => {
    const i = ordre.indexOf(id);
    return i > debut && (fin < 0 || i < fin) && reponses[id] === undefined;
  }) ?? null;
}

/**
 * Le saut en attente (une situation choisie, qui attend le calcul pour amener le médecin à sa question) après un
 * événement de l'îlot : une réponse du médecin l'annule (le focus ne saute jamais en retard), une situation le pose.
 */
export function sautApresReponse<T>(enAttente: T | null, evenement: 'reponse' | 'situation'): T | null {
  return evenement === 'reponse' ? null : enAttente;
}

export type EvenementDeSituation = ['cotations_situation', { situation: string }] | ['cotations_acte', { acte: string }];

/**
 * Les événements de mesure d'un appui sur une situation (relecture finale du plan 3) : `cotations_situation`
 * ({ situation: id }) si l'appui vient de la liste (pas de la recherche d'un acte), puis `cotations_acte` pour chaque
 * acte qu'il coche et que le médecin n'avait pas coché. Une situation `sansMesure` (elle dit l'âge du patient :
 * `age-80`) n'émet RIEN : ni son identifiant, ni un acte.
 */
export function evenementsDeLaSituation(
  avant: Reponses,
  apres: Reponses,
  s: Pick<Situation, 'id' | 'sansMesure'>,
  estUneSituation = true,
): EvenementDeSituation[] {
  if (s.sansMesure) return [];
  const evenements: EvenementDeSituation[] = estUneSituation ? [['cotations_situation', { situation: s.id }]] : [];
  const deja = Array.isArray(avant.actes) ? avant.actes : [];
  for (const acte of Array.isArray(apres.actes) ? apres.actes : []) if (!deja.includes(acte)) evenements.push(['cotations_acte', { acte }]);
  return evenements;
}
