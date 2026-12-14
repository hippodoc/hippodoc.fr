/**
 * Cotations (plan 2, tâche 3) : les jours fériés et ce que la date de l'acte fait dire à l'assistant.
 * Plan : docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 3, « Review Focus » 2).
 *
 * TypeScript pur, sans horloge : la date du jour (`aujourdhui`) est une entrée que l'îlot passe.
 * `jourSuggere` pré-remplit la question `jour` d'après la date ; le médecin peut toujours la changer
 * (le pont et les jours fériés d'Alsace-Moselle ne se devinent pas). `signalDuJour` dit quand la réponse
 * contredit la date (« du lundi au vendredi » un dimanche) ; `signauxDeDate`, quand la date sort de ce que
 * la base sait (après sa vérification, valeur annoncée échue, avant 2026 : carte J2).
 */
import { estDate } from './moteur.ts';
import type { Base, Iso, Valeur } from './types.ts';

const iso = (annee: number, mois: number, jour: number): Iso =>
  `${String(annee).padStart(4, '0')}-${String(mois).padStart(2, '0')}-${String(jour).padStart(2, '0')}`;

/** Le jour `n` jours après la date donnée (calendrier grégorien, en UTC : aucune heure ni fuseau). */
function plus(annee: number, mois: number, jour: number, n: number): Iso {
  const d = new Date(Date.UTC(annee, mois - 1, jour + n));
  return iso(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
}

/** Le dimanche de Pâques (algorithme anonyme grégorien, dit de Meeus-Jones-Butcher) : [mois, jour]. */
function paques(annee: number): [number, number] {
  const a = annee % 19;
  const b = Math.floor(annee / 100);
  const c = annee % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31);
  const jour = ((h + l - 7 * m + 114) % 31) + 1;
  return [mois, jour];
}

/**
 * Les onze jours fériés nationaux de l'année, dans l'ordre : 1er janvier, lundi de Pâques, 1er et 8 mai,
 * Ascension, lundi de Pentecôte, 14 juillet, 15 août, 1er et 11 novembre, 25 décembre. Ni le vendredi saint
 * ni le 26 décembre (Alsace-Moselle), que le médecin choisit lui-même.
 */
export function joursFeries(annee: number): Iso[] {
  const [mp, jp] = paques(annee);
  return [
    iso(annee, 1, 1),
    plus(annee, mp, jp, 1),
    iso(annee, 5, 1),
    iso(annee, 5, 8),
    plus(annee, mp, jp, 39),
    plus(annee, mp, jp, 50),
    iso(annee, 7, 14),
    iso(annee, 8, 15),
    iso(annee, 11, 1),
    iso(annee, 11, 11),
    iso(annee, 12, 25),
  ].sort();
}

type Nature = 'ouvre' | 'samedi' | 'dimanche' | 'ferie';

/** Le jour de la semaine (0 : dimanche, 6 : samedi) d'une date qui existe. */
function semaine(date: Iso): number {
  const [annee, mois, jour] = date.split('-').map(Number);
  return new Date(Date.UTC(annee, mois - 1, jour)).getUTCDay();
}

/** Ce qu'est le jour, d'après le seul calendrier national ; `undefined` pour une date qui n'existe pas. */
export function natureDu(date: Iso): Nature | undefined {
  if (!estDate(date)) return undefined;
  if (joursFeries(Number(date.slice(0, 4))).includes(date)) return 'ferie';
  const s = semaine(date);
  return s === 0 ? 'dimanche' : s === 6 ? 'samedi' : 'ouvre';
}

/**
 * La réponse à `jour` que la date suggère : « dimanche ou jour férié », « samedi » (l'îlot laisse choisir
 * avant ou après midi), sinon « du lundi au vendredi ». Le pont et l'Alsace-Moselle ne se devinent pas ;
 * une date qui n'existe pas donne le défaut, qui n'ajoute rien.
 */
export function jourSuggere(date: Iso): 'ouvre' | 'samedi' | 'dimanche-ferie' {
  const nature = natureDu(date);
  return nature === 'dimanche' || nature === 'ferie' ? 'dimanche-ferie' : nature === 'samedi' ? 'samedi' : 'ouvre';
}

/**
 * La réponse à `jour` que l'assistant tire de la date (tâche 5) : celle de `jourSuggere`, et le samedi le
 * matin, qui n'ajoute rien (le médecin choisit l'après-midi).
 */
export function jourDeLaDate(date: Iso): 'ouvre' | 'samedi-matin' | 'dimanche-ferie' {
  const j = jourSuggere(date);
  return j === 'samedi' ? 'samedi-matin' : j;
}

const NOMS: Record<Exclude<Nature, 'ouvre'>, string> = { samedi: 'un samedi', dimanche: 'un dimanche', ferie: 'un jour férié' };

/**
 * La réponse à `jour` contredit-elle la date ? Seulement deux cas, sûrs : « du lundi au vendredi » un
 * samedi, un dimanche ou un jour férié national ; « samedi » un autre jour qu'un samedi (férié ou non). Un dimanche ou
 * jour férié choisi en semaine (Alsace-Moselle) et un pont ne se signalent jamais.
 */
export function signalDuJour(dateActe: Iso, jour: Valeur | undefined): { code: 'jour-ouvre' | 'pas-un-samedi'; texte: string } | null {
  const nature = natureDu(dateActe);
  if (nature === undefined) return null;
  if (jour === 'ouvre' && nature !== 'ouvre') {
    return { code: 'jour-ouvre', texte: `La date de l'acte tombe ${NOMS[nature]} : « du lundi au vendredi » ne lui correspond pas.` };
  }
  if ((jour === 'samedi-matin' || jour === 'samedi-aprem') && semaine(dateActe) !== 6) {
    return { code: 'pas-un-samedi', texte: "La date de l'acte n'est pas un samedi : vérifie le jour choisi." };
  }
  return null;
}

/**
 * Un lien sans date (relecture finale, I5) : la date de l'acte est celle du jour, et le `jour` du lien a pu
 * être choisi un autre jour (un lien d'un dimanche soir ouvert le lundi). Quand ce jour n'est pas celui que
 * la date donne (`jourSuggere` ; le samedi, matin ou après-midi), un signal le dit, y compris « dimanche ou
 * jour férié » un jour de semaine, que `signalDuJour` ne signale pas (Alsace-Moselle).
 */
export function signalDuJourDuLien(dateActe: Iso, jour: Valeur | undefined): { code: 'lien-sans-date'; texte: string } | null {
  if (jour === undefined || natureDu(dateActe) === undefined) return null;
  const famille = jour === 'samedi-matin' || jour === 'samedi-aprem' ? 'samedi' : jour;
  if (famille === jourSuggere(dateActe)) return null;
  return { code: 'lien-sans-date', texte: "Ce lien ne dit pas la date de l'acte : la date du jour est retenue, et le jour reçu ne lui correspond pas. Vérifie le jour." };
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

/** « 13 décembre 2026 », « 1er juillet 2026 ». */
export function dateEnClair(date: Iso): string {
  const [annee, mois, jour] = date.split('-').map(Number);
  return `${jour === 1 ? '1er' : jour} ${MOIS[mois - 1]} ${annee}`;
}

/**
 * La base est contrôlée chaque mois (le 3, `controle-sources.mjs` échoue au-delà de 35 jours) : un acte
 * daté de moins de 35 jours après `verifieLe` est dans le mois couvert, et ne se signale pas (ronde 1 de la
 * tâche 5 : sinon le signal s'affichait presque à chaque visite).
 */
export const MARGE_DE_VERIFICATION = 35;

/** La date `n` jours après une date ISO qui existe. */
function plusJours(date: Iso, n: number): Iso {
  const [annee, mois, jour] = date.split('-').map(Number);
  return plus(annee, mois, jour, n);
}

export type SignalDeDate = { code: 'apres-verification' | 'prevue-echue' | 'avant-2026'; texte: string };

/**
 * Ce que la date de l'acte et celle du jour font dire, dans cet ordre :
 * - `avant-2026` : l'acte est daté d'avant le 1er janvier 2026, hors de la base (carte J2) ;
 * - `apres-verification` : l'acte est daté de plus de `MARGE_DE_VERIFICATION` jours après `verifieLe` ;
 * - `prevue-echue` : une valeur annoncée (`prevue`, tarif ou règle) a une date d'entrée en vigueur passée
 *   (au plus `aujourdhui`) sans avoir été confirmée, et l'acte est daté de ce jour ou après (un acte
 *   d'avant n'est pas concerné : l'ancienne valeur vaut pour lui) ; un signal par date.
 * Une date de l'acte illisible ne fait rien dire (le moteur réclame la date).
 */
/** Les dates (« AAAA-MM-JJ ») où une valeur annoncée (tarif ou règle `prevue`) doit entrer en vigueur, sans doublon, rangées. */
export function datesPrevues(base: Pick<Base, 'codes' | 'regles'>): Iso[] {
  const dates = [...base.codes.flatMap((c) => c.tarifs), ...base.regles].filter((v) => v.statut === 'prevue').map((v) => v.depuis);
  return [...new Set(dates)].sort();
}

/**
 * La base que lisent les signaux : la date de vérification, et les valeurs annoncées, lues dans la base entière (à la
 * construction, dans les essais) ou déjà réduites à leurs dates (`datesPrevues`, l'îlot : src/lib/cotations/ilot.ts).
 */
export type BaseDesSignaux = Pick<Base, 'verifieLe'> & (Pick<Base, 'codes' | 'regles'> | { datesPrevues: Iso[] });

export function signauxDeDate(base: BaseDesSignaux, dateActe: Iso, aujourdhui: Iso): SignalDeDate[] {
  if (!estDate(dateActe)) return [];
  const signaux: SignalDeDate[] = [];
  if (dateActe < '2026-01-01') signaux.push({ code: 'avant-2026', texte: "L'outil couvre les actes depuis le 1er janvier 2026." });
  if (estDate(base.verifieLe) && dateActe > plusJours(base.verifieLe, MARGE_DE_VERIFICATION)) {
    signaux.push({
      code: 'apres-verification',
      texte: `Cette date est après la dernière vérification des textes (le ${dateEnClair(base.verifieLe)}) : un tarif ou une règle a pu changer depuis.`,
    });
  }
  const echues = ('datesPrevues' in base ? base.datesPrevues : datesPrevues(base)).filter((depuis) => depuis <= aujourdhui && depuis <= dateActe);
  for (const depuis of [...new Set(echues)].sort()) {
    signaux.push({
      code: 'prevue-echue',
      texte: `Une valeur annoncée est entrée en vigueur le ${dateEnClair(depuis)} et n'est pas encore confirmée ici : vérifie le montant.`,
    });
  }
  return signaux;
}
