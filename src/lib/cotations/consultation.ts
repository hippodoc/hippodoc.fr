/**
 * Cotations : l'assistant « Ma consultation » au cabinet, devant le patient (MIGRATION.md § 9.iy, « l'assistant en
 * consultation », 14 décembre 2026). Ce qui se calcule sans dessiner : la ligne du contexte qui replie la date, le
 * territoire, le jour et l'heure ; le secteur dit en clair ; la réponse qu'une autre donne (la tranche du rendez-vous
 * prévention donne l'âge) ; « Mes cas fréquents », gardés sur l'appareil.
 *
 * TypeScript pur, sans DOM ni horloge : l'îlot lit l'heure et `localStorage`, et passe ce qu'il a lu. Rien ici ne
 * répond à la place du médecin : la ligne dit ses réponses (ou les défauts), une suggestion de l'horloge reste une
 * suggestion qu'il touche, et un cas fréquent ne remet que ce qu'il avait lui-même coché (les actes et le lieu).
 */
import { estDate, reponseValide } from './moteur.ts';
import { dateEnClair } from './dates.ts';
import type { Base, Iso, Question, Reponses, Valeur } from './types.ts';

type BaseIlot = Omit<Base, 'releves'>;

/** Les questions repliées dans la ligne du contexte : elles changent rarement (deux scénarios sur huit, audit d'usage). */
export const QUESTIONS_REPLIEES: readonly string[] = ['dateActe', 'territoire', 'jour', 'heure'];

const JOURS: Record<string, string> = {
  ouvre: 'en semaine',
  'samedi-matin': 'samedi matin',
  'samedi-aprem': 'samedi après-midi',
  pont: 'veille ou lendemain de férié',
  'dimanche-ferie': 'dimanche ou férié',
};
const HEURES: Record<string, string> = {
  jour: '8 h-19 h',
  '19-20': '19 h-20 h',
  '20-21': '20 h-21 h',
  '21-24': '21 h-minuit',
  '0-6': 'minuit-6 h',
  '6-8': '6 h-8 h',
};
const TERRITOIRES: Record<string, string> = { metropole: 'métropole', drom: 'outre-mer' };

export interface PartieDuResume {
  /** La question résumée. */
  id: string;
  texte: string;
  /** La réponse diffère du défaut (la nuit, le dimanche, une autre date, l'outre-mer) : la ligne la marque. */
  change: boolean;
}

const valeur = (q: Question | undefined, reponses: Reponses): Valeur | undefined => (q ? reponseValide(q, reponses[q.id]) ?? q.defaut : undefined);

/**
 * La ligne du contexte : « Aujourd'hui · en semaine · 8 h-19 h · métropole ». La date (« Aujourd'hui » quand l'acte
 * est daté du jour), puis le jour, l'heure et le territoire, dans cet ordre, chacun seulement s'il est une question
 * utile (`utiles`). Une réponse qui diffère du défaut est marquée (`change`) : un lien reçu, une nuit ou un dimanche
 * répondus se voient dans la ligne.
 */
export function resumeDuContexte(base: Pick<BaseIlot, 'questions'>, reponses: Reponses, aujourdhui: Iso, utiles: readonly string[]): PartieDuResume[] {
  const q = (id: string) => base.questions.find((x) => x.id === id);
  const parties: PartieDuResume[] = [];
  const date = reponses.dateActe;
  parties.push(
    estDate(date)
      ? { id: 'dateActe', texte: date === aujourdhui ? 'Aujourd’hui' : `Le ${dateEnClair(date)}`, change: date !== aujourdhui }
      : { id: 'dateActe', texte: 'Date à préciser', change: true },
  );
  for (const [id, textes] of [['jour', JOURS], ['heure', HEURES], ['territoire', TERRITOIRES]] as const) {
    if (!utiles.includes(id)) continue;
    const question = q(id);
    const v = valeur(question, reponses);
    if (typeof v !== 'string' || !textes[v]) continue;
    parties.push({ id, texte: textes[v], change: v !== question?.defaut });
  }
  return parties;
}

/** Le secteur dit en clair, sous le titre du résultat (audit d'usage, R2 : le montant affiché dépend de lui). */
export function secteurEnClair(secteur: Valeur | undefined): string {
  return secteur === 's1' ? 'Secteur 1, ou secteur 2 avec OPTAM' : 'Secteur 2 sans OPTAM · tarif opposable';
}

/** Les libellés courts des deux secteurs, en tête de l'assistant (la base garde le libellé entier). */
export const SECTEURS_COURTS: Record<string, string> = { s1: '1 ou OPTAM', s2: '2 sans OPTAM' };

/**
 * La tranche du rendez-vous prévention dit l'âge du patient sans ambiguïté (audit d'usage, R9 : l'âge n'est plus
 * demandé deux fois) : « de 18 à 25 ans » est dans « de 16 à 25 ans », les trois autres dans « de 26 à 79 ans ».
 */
export const AGE_DE_LA_TRANCHE: Readonly<Record<string, string>> = { '18-25': '16-25', '45-50': '26-79', '60-65': '26-79', '70-75': '26-79' };

/**
 * Les réponses après une réponse du médecin, avec celle qu'elle donne d'elle-même : la tranche du rendez-vous
 * prévention répond à l'âge (une tranche de l'arrêté tient dans une seule tranche d'âge de l'outil). Rien d'autre ;
 * les réponses d'avant ne sont pas modifiées.
 */
export function avecLesReponsesDonnees(reponses: Reponses, id: string, v: Valeur | undefined): Reponses {
  if (id === 'rdvTranche' && typeof v === 'string' && AGE_DE_LA_TRANCHE[v]) return { ...reponses, age: AGE_DE_LA_TRANCHE[v] };
  return reponses;
}

/**
 * Une question qu'une autre, plus bas, donne d'elle-même : ne pas y amener le médecin quand l'autre est à répondre
 * (après le rendez-vous prévention, la tranche, pas l'âge).
 */
export const DONNEE_PAR: Readonly<Record<string, string>> = { age: 'rdvTranche' };

/**
 * Où « Patient suivant » amène le médecin (décision du coordinateur du 14 décembre 2026) : la PREMIÈRE question qu'il a
 * effacée dans « La consultation » (avant l'âge, dans l'ordre de la page : l'adresse du SAS), sinon `null`, le haut de
 * « Le patient ». Une question effacée : répondue avant, sans réponse après.
 */
export function premiereEffaceeDuContexte(base: Pick<BaseIlot, 'questions'>, avant: Reponses, apres: Reponses): string | null {
  const ordre = base.questions.map((q) => q.id);
  const fin = ordre.indexOf('age');
  return ordre.slice(0, fin < 0 ? ordre.length : fin).find((id) => avant[id] !== undefined && apres[id] === undefined) ?? null;
}

// ——— « Mes cas fréquents » (audit d'usage, R10 ; décision du propriétaire du 14 décembre 2026) ———

/** La clé de `localStorage` : les derniers cas du médecin, sur cet appareil seulement. */
export const CAS_FREQUENTS = 'hippodoc.cotations.cas';
/** Combien de cas sont gardés : les cinq derniers, distincts. */
export const CAS_MAX = 5;

/** Un cas gardé : les actes cochés et le lieu, rien d'autre (ni âge, ni relation, ni garde, ni adresse, ni secteur,
 *  ni montant, ni date). */
export interface CasFrequent { actes: string[]; lieu: string }

const memeCas = (a: CasFrequent, b: CasFrequent) => a.lieu === b.lieu && a.actes.length === b.actes.length && a.actes.every((x) => b.actes.includes(x));

/** Le cas à garder d'une cotation obtenue : `null` quand il n'y a rien à rappeler (au cabinet, sans acte). */
export function casDe(base: Pick<BaseIlot, 'questions'>, reponses: Reponses): CasFrequent | null {
  const qLieu = base.questions.find((q) => q.id === 'lieu');
  const qActes = base.questions.find((q) => q.type === 'actes');
  const lieu = valeur(qLieu, reponses);
  const actes = (Array.isArray(reponses.actes) ? reponses.actes : []).filter((a) => qActes?.options?.some((o) => o.valeur === a));
  if (typeof lieu !== 'string' || (actes.length === 0 && lieu === qLieu?.defaut)) return null;
  return { actes: [...actes], lieu };
}

/** Le cas ajouté en tête, sans doublon (mêmes actes, même lieu), cinq au plus. La liste d'avant n'est pas modifiée. */
export function avecLeCas(liste: CasFrequent[], cas: CasFrequent): CasFrequent[] {
  return [cas, ...liste.filter((x) => !memeCas(x, cas))].slice(0, CAS_MAX);
}

/**
 * Les cas lus sur l'appareil : seulement les actes et le lieu que la base connaît encore (un acte retiré, un champ de
 * plus, un texte illisible s'ignorent), sans doublon, cinq au plus.
 */
export function lireLesCas(base: Pick<BaseIlot, 'questions'>, texte: string | null | undefined): CasFrequent[] {
  if (!texte) return [];
  let lu: unknown;
  try {
    lu = JSON.parse(texte);
  } catch {
    return [];
  }
  if (!Array.isArray(lu)) return [];
  const qLieu = base.questions.find((q) => q.id === 'lieu');
  const actes = new Set(base.questions.find((q) => q.type === 'actes')?.options?.map((o) => o.valeur) ?? []);
  const lieux = new Set(qLieu?.options?.map((o) => o.valeur) ?? []);
  let liste: CasFrequent[] = [];
  for (const x of lu) {
    if (!x || typeof x !== 'object') continue;
    const { actes: a, lieu } = x as Record<string, unknown>;
    if (typeof lieu !== 'string' || !lieux.has(lieu) || !Array.isArray(a)) continue;
    const garde = a.filter((v): v is string => typeof v === 'string' && actes.has(v));
    if (garde.length !== a.length) continue;
    if (garde.length === 0 && lieu === qLieu?.defaut) continue;
    if (!liste.some((c) => memeCas(c, { actes: garde, lieu }))) liste = [...liste, { actes: garde, lieu }];
  }
  return liste.slice(0, CAS_MAX);
}

/** Ce qu'un appui sur un cas pré-remplit, comme une situation : ses actes et son lieu, jamais plus. */
export const reponsesDuCas = (cas: CasFrequent): Reponses => ({ actes: [...cas.actes], lieu: cas.lieu });

const LIEUX_COURTS: Record<string, string> = { cabinet: 'Cabinet', domicile: 'Domicile', teleconsultation: 'Téléconsultation', 'sans-patient': 'Sans le patient' };

/** Le nom d'un cas : « Domicile · ECG + Suture » ; au cabinet, les actes seuls. `courts` : les libellés courts des actes. */
export function libelleDuCas(base: Pick<BaseIlot, 'questions'>, cas: CasFrequent, courts: Readonly<Record<string, string>>): string {
  const options = base.questions.find((q) => q.type === 'actes')?.options ?? [];
  const actes = cas.actes.map((a) => courts[a] ?? (options.find((o) => o.valeur === a)?.libelle ?? a).split(' (')[0]);
  const lieu = cas.lieu === 'cabinet' && actes.length > 0 ? [] : [LIEUX_COURTS[cas.lieu] ?? cas.lieu];
  return [...lieu, actes.join(' + ')].filter((x) => x !== '').join(' · ');
}
