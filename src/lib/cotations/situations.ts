/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer » (src/data/cotations/situations.ts), sans
 * écran. Quelles situations afficher (celles dont les codes sont dans la base ; sur une page d'acte, celles qui vont
 * avec son acte), ce qu'un appui pré-remplit, et où il amène le médecin. TypeScript pur, sans horloge.
 */
import { coter, questionsUtiles } from './moteur.ts';
import { presenter } from './presentation.ts';
import type { Base, Condition, Iso, Reponses, Valeur } from './types.ts';
import type { Situation } from '../../data/cotations/situations.ts';
import { DONNEE_PAR } from './consultation.ts';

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

/** Les questions qu'une condition lit sans la nier (une règle « base » ou « ajout » d'un code les demande). */
function luesSansNegation(c: Condition, vus: Set<string>, nie = false): Set<string> {
  if ('q' in c && !nie) vus.add(c.q);
  if ('tous' in c) c.tous.forEach((x) => luesSansNegation(x, vus, nie));
  if ('un' in c) c.un.forEach((x) => luesSansNegation(x, vus, nie));
  if ('non' in c) luesSansNegation(c.non, vus, !nie);
  return vus;
}

/** Les actes qu'une condition demande d'avoir cochés (sans négation). */
function actesDemandes(c: Condition, vus: Set<string>, nie = false): Set<string> {
  if ('contient' in c && c.q === 'actes' && !nie) vus.add(c.contient);
  if ('tous' in c) c.tous.forEach((x) => actesDemandes(x, vus, nie));
  if ('un' in c) c.un.forEach((x) => actesDemandes(x, vus, nie));
  if ('non' in c) actesDemandes(c.non, vus, !nie);
  return vus;
}

interface Demandes { parCode: Map<string, Set<string>>; parActes: { actes: Set<string>; lues: Set<string> }[] }
const memoire = new WeakMap<object, Demandes>();
/**
 * Par code : les questions que ses règles de base et d'ajout demandent ; par règle qui demande des actes cochés (de
 * tout type) : ces actes et les questions qu'elle demande (gardés par base).
 */
function questionsDemandees(base: Pick<BaseIlot, 'regles'>): Demandes {
  let m = memoire.get(base.regles);
  if (!m) {
    m = { parCode: new Map(), parActes: [] };
    for (const r of base.regles) {
      const lues = luesSansNegation(r.si, new Set());
      if ((r.type === 'base' || r.type === 'ajout') && r.code !== undefined) {
        if (!m.parCode.has(r.code)) m.parCode.set(r.code, new Set());
        lues.forEach((q) => m?.parCode.get(r.code as string)?.add(q));
      }
      const actes = actesDemandes(r.si, new Set());
      if (actes.size > 0) m.parActes.push({ actes, lues });
    }
    memoire.set(base.regles, m);
  }
  return m;
}

/** Les questions où l'on n'amène jamais le médecin après une situation : les actes (il vient d'y répondre) et le secteur
 *  (en tête de l'assistant, retenu sur l'appareil). */
const JAMAIS_AMENE = new Set(['actes', 'secteur']);

/**
 * Où amener le médecin après un appui (audit d'usage, R8 : la première question à répondre DANS L'ORDRE DE LA PAGE, pas
 * la plus basse) : la question de la situation (l'adresse, l'âge) si elle est affichée ; sinon la première question
 * utile, du patient ou des actes (à partir de l'âge), sans réponse du médecin, que les règles de base et d'ajout des
 * codes de la situation demandent (l'âge et la relation pour GL1, puis le motif et le délai) ; une question qu'une autre
 * donne d'elle-même est sautée tant que l'autre est à répondre (`DONNEE_PAR` : l'âge, après le rendez-vous prévention) ;
 * sinon `null`, le résultat. Les réponses ne sont pas modifiées : rien n'est répondu à la place du médecin.
 */
export function questionDeLaSituation(base: BaseIlot, reponses: Reponses, s: Pick<Situation, 'question' | 'codes'> & Partial<Pick<Situation, 'reponses'>>): string | null {
  const utiles = questionsUtiles(base as Base, reponses).map((q) => q.id);
  if (s.question) return utiles.includes(s.question) ? s.question : null;
  const ordre = base.questions.map((q) => q.id);
  const debut = ordre.indexOf('age');
  const { parCode, parActes } = questionsDemandees(base);
  const demandees = new Set(s.codes.flatMap((c) => [...(parCode.get(c) ?? [])]));
  // Une sous-question d'un acte de la situation, encore « à préciser » (le geste, la plaie, le frottis de dépistage) :
  // sous les actes, une règle qui demande l'acte la demande aussi, sans négation.
  // Seulement les règles dont tous les actes demandés sont cochés (le frottis seul n'amène pas à la tranche d'âge du
  // rendez-vous prévention, qu'une règle du frottis AVEC le rendez-vous demande).
  const sesActes = Array.isArray(s.reponses?.actes) ? s.reponses.actes : [];
  const coches = new Set(Array.isArray(reponses.actes) ? reponses.actes : []);
  const deSesActes = new Set(
    parActes.filter((x) => sesActes.some((a) => x.actes.has(a)) && [...x.actes].every((a) => coches.has(a))).flatMap((x) => [...x.lues]),
  );
  const sousQuestion = (id: string) => ordre.indexOf(id) > ordre.indexOf('actes') && deSesActes.has(id) && base.questions[ordre.indexOf(id)].defaut === 'a-preciser';
  return utiles.find((id) => {
    if (ordre.indexOf(id) < debut || JAMAIS_AMENE.has(id) || reponses[id] !== undefined) return false;
    if (!demandees.has(id) && !sousQuestion(id)) return false;
    const autre = DONNEE_PAR[id];
    return !(autre && utiles.includes(autre) && reponses[autre] === undefined);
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
