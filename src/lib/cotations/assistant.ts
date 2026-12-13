/**
 * Cotations (plan 2, tâche 5) : ce que l'îlot « Ma consultation » calcule sans dessiner. Les réponses au
 * montage (adresse du moyeu, réponses d'une page d'acte, secteur retenu sur l'appareil, date du jour et jour
 * tiré de la date), la date changée, la suggestion de nuit (un appui, jamais appliquée seule), la recherche
 * d'un acte, les trois groupes de questions et ce que l'événement `cotations_contexte` emporte.
 * Plan : docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 5) ; conception :
 * docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6).
 *
 * TypeScript pur, sans DOM ni horloge : l'îlot lit l'heure, l'adresse et `localStorage`, et passe ce qu'il a
 * lu. Tout ce qui n'est pas une réponse valide est ignoré (le défaut n'ajoute jamais d'argent).
 */
import { estDate, Q_SECTEUR, reponseValide } from './moteur.ts';
import { depuisAdresse } from './etat.ts';
import { jourDeLaDate, natureDu } from './dates.ts';
import { SYNONYMES } from '../../data/cotations/synonymes.ts';
import type { Base, Condition, Iso, Question, Reponses, Valeur } from './types.ts';

type BaseIlot = Omit<Base, 'releves'>;

/** Les huit actes les plus fréquents, en pastilles (libellé court ; la base garde le libellé entier). */
export const ACTES_FREQUENTS: readonly { valeur: string; libelle: string }[] = [
  { valeur: 'ecg', libelle: 'ECG' },
  { valeur: 'frottis', libelle: 'Frottis' },
  { valeur: 'diu', libelle: 'Stérilet' },
  { valeur: 'suture', libelle: 'Suture' },
  { valeur: 'articulaire', libelle: 'Infiltration' },
  { valeur: 'examen-enfant', libelle: "Examen de l'enfant" },
  { valeur: 'dossier', libelle: 'Dossier MDPH ou APA' },
  { valeur: 'visite-longue', libelle: 'Visite longue' },
];

/**
 * Libellés courts des contrôles segmentés (la base garde le libellé entier, lu sous le contrôle quand il
 * précise quelque chose). « Téléconsultation » doit tenir à 320 px.
 */
export const LIBELLES_COURTS: Record<string, Record<string, string>> = {
  lieu: { cabinet: 'Cabinet', domicile: 'Domicile', teleconsultation: 'Téléconsultation', 'sans-patient': 'Sans le patient' },
  territoire: { metropole: 'Métropole', drom: 'Outre-mer' },
};

export { jourDeLaDate };

/**
 * Les réponses au montage de l'îlot. Ordre : les réponses de la page d'acte (`preRempli`), puis celles de
 * l'adresse (le moyeu seul la lit), qui l'emportent ; le secteur retenu sur l'appareil s'il n'est pas donné ;
 * la date du jour si aucune date valide n'est donnée. `jour` n'est tiré de la date que si la date est donnée
 * (par la page ou par le lien) et le jour non : avec la date du jour, il reste au défaut, et
 * `suggestionDuJour` propose le jour d'un appui (jamais d'argent tiré de l'horloge).
 * `jourDonne` : la réponse à `jour` vient d'ailleurs que de la date (elle ne suivra plus la date).
 */
export function reponsesAuMontage({ base, aujourdhui, preRempli, adresse, secteurRetenu }: {
  base: Pick<BaseIlot, 'questions'>; aujourdhui: Iso; preRempli?: Reponses; adresse?: string | null; secteurRetenu?: string | null;
}): { reponses: Reponses; jourDonne: boolean } {
  const reponses: Reponses = { ...(preRempli ?? {}), ...(adresse ? depuisAdresse(base, adresse) : {}) };
  const secteur = base.questions.find((q) => q.id === Q_SECTEUR);
  if (reponses[Q_SECTEUR] === undefined && secteur && secteurRetenu && reponseValide(secteur, secteurRetenu) !== undefined) {
    reponses[Q_SECTEUR] = secteurRetenu;
  }
  const jourDonne = reponses.jour !== undefined;
  if (!estDate(reponses.dateActe)) {
    reponses.dateActe = aujourdhui;
  } else if (!jourDonne) {
    reponses.jour = jourDeLaDate(reponses.dateActe);
  }
  return { reponses, jourDonne };
}

/**
 * Le lien du moyeu ne porte pas de date mais porte un `jour` (relecture finale, I5) : la date retenue est
 * celle du jour, et le jour reçu peut ne pas lui aller (`signalDuJourDuLien`).
 */
export function lienSansDate(base: Pick<BaseIlot, 'questions'>, adresse: string | null | undefined): boolean {
  if (!adresse) return false;
  const lien = depuisAdresse(base, adresse);
  return lien.jour !== undefined && !estDate(lien.dateActe);
}

/** Le message discret de `nouvelleJournee`, affiché et annoncé. */
export const NOUVELLE_JOURNEE = 'Nouvelle journée : jour et heure remis à zéro.';

/**
 * Le retour sur l'onglet un autre jour (relecture finale, I5 : `visibilitychange` et focus) : un acte daté de
 * l'ancien aujourd'hui (la date pré-remplie) passe au nouveau, et `jour` et `heure` reviennent à leur
 * défaut (une nuit ou un dimanche ne survit pas au lendemain). Un acte daté d'un autre jour, à la main ou
 * par un lien, ne bouge pas. Les réponses d'avant ne sont pas modifiées.
 */
export function nouvelleJournee(reponses: Reponses, ancien: Iso, nouveau: Iso): { reponses: Reponses; remis: boolean } {
  if (ancien === nouveau || reponses.dateActe !== ancien) return { reponses, remis: false };
  const r: Reponses = { ...reponses, dateActe: nouveau };
  delete r.jour;
  delete r.heure;
  return { reponses: r, remis: true };
}

/** Combien de temps une heure de nuit répondue tient, en millisecondes : six heures (plan 3, tâche 1). */
export const DUREE_HEURE_DE_NUIT = 6 * 60 * 60 * 1000;

/**
 * Une heure de nuit répondue (toute tranche autre que « de 8 h à 19 h ») pour un acte daté d'aujourd'hui ne tient
 * que `DUREE_HEURE_DE_NUIT` (plan 3, tâche 1) : au-delà, au retour sur l'onglet, `jour` et `heure` reviennent à
 * leur défaut, avec le message de la nouvelle journée (`NOUVELLE_JOURNEE`), comme au lendemain. `repondueA` : quand
 * l'heure a été répondue (ou reçue), en millisecondes ; `null`, rien ne bouge. Un acte daté d'un autre jour, à la
 * main ou par un lien, ne bouge pas. Les réponses d'avant ne sont pas modifiées.
 */
export function heureDeNuitEchue(reponses: Reponses, aujourdhui: Iso, repondueA: number | null, maintenant: number): { reponses: Reponses; remis: boolean } {
  if (repondueA === null || reponses.heure === undefined || reponses.heure === 'jour' || reponses.dateActe !== aujourdhui) return { reponses, remis: false };
  if (maintenant - repondueA <= DUREE_HEURE_DE_NUIT) return { reponses, remis: false };
  const r: Reponses = { ...reponses };
  delete r.jour;
  delete r.heure;
  return { reponses: r, remis: true };
}

/**
 * L'horloge relue (plan 3, tâche 1) : au retour sur l'onglet ET au début de chaque réponse (un onglet resté ouvert
 * et au premier plan plus de six heures), la nouvelle journée d'abord (`nouvelleJournee`, quand `aujourdhui` a
 * changé), sinon l'heure de nuit échue (`heureDeNuitEchue`). `remis` : l'îlot le dit par `NOUVELLE_JOURNEE`.
 */
export function horlogeRelue(reponses: Reponses, ancien: Iso, aujourdhui: Iso, heureRepondueA: number | null, maintenant: number): { reponses: Reponses; remis: boolean } {
  const jour = nouvelleJournee(reponses, ancien, aujourdhui);
  if (jour.remis) return jour;
  return heureDeNuitEchue(reponses, aujourdhui, heureRepondueA, maintenant);
}

/** La date de l'acte changée : `jour` la suit tant que le médecin ne l'a pas donné lui-même. */
export function avecDate(reponses: Reponses, date: string, jourDonne: boolean): Reponses {
  const r: Reponses = { ...reponses, dateActe: date };
  if (!jourDonne && estDate(date)) r.jour = jourDeLaDate(date);
  return r;
}

/** La tranche de la question `heure` où tombe une heure locale. */
export function trancheDeLHeure(heures: number, minutes: number): '0-6' | '6-8' | 'jour' | '19-20' | '20-21' | '21-24' {
  const m = heures * 60 + minutes;
  if (m < 6 * 60) return '0-6';
  if (m < 8 * 60) return '6-8';
  if (m < 19 * 60) return 'jour';
  if (m < 20 * 60) return '19-20';
  if (m < 21 * 60) return '20-21';
  return '21-24';
}

/** « 23 h 40 », « 0 h 05 ». */
export const heureEnClair = (heures: number, minutes: number) => `${heures} h ${String(minutes).padStart(2, '0')}`;

/**
 * La suggestion « Il est 23 h 40 : nuit ? » : seulement si l'acte est daté d'aujourd'hui, que la question de
 * l'heure est posée et sans réponse, et que l'heure locale n'est pas « de 8 h à 19 h ». Un appui la répond ;
 * elle ne répond jamais seule (aucune majoration tirée de l'horloge).
 */
export function suggestionDeNuit(maintenant: { heures: number; minutes: number }, reponses: Reponses, aujourdhui: Iso, heureUtile: boolean): { tranche: string; badge: string; texte: string } | null {
  if (!heureUtile || reponses.heure !== undefined || reponses.dateActe !== aujourdhui) return null;
  const tranche = trancheDeLHeure(maintenant.heures, maintenant.minutes);
  if (tranche === 'jour') return null;
  const quoi = tranche === '19-20' ? 'de 19 h à 20 h' : 'nuit';
  const heure = heureEnClair(maintenant.heures, maintenant.minutes);
  return { tranche, badge: `il est ${heure}`, texte: `Il est ${heure} : ${quoi} ?` };
}

/**
 * La suggestion du jour (ronde 1 de la tâche 5) : avec la date du jour et sans réponse au jour, si
 * aujourd'hui est un samedi, un dimanche ou un jour férié national, l'option qui lui va, d'un appui (le
 * samedi : avant ou après midi selon l'heure locale). Elle ne répond jamais seule.
 */
export function suggestionDuJour(base: Pick<BaseIlot, 'questions'>, maintenant: { heures: number; minutes: number }, reponses: Reponses, aujourdhui: Iso, jourUtile: boolean): { reponse: string; badge: string; texte: string } | null {
  if (!jourUtile || reponses.jour !== undefined || reponses.dateActe !== aujourdhui) return null;
  const nature = natureDu(aujourdhui);
  if (nature === undefined || nature === 'ouvre') return null;
  const reponse = nature === 'samedi' ? (maintenant.heures < 12 ? 'samedi-matin' : 'samedi-aprem') : 'dimanche-ferie';
  const libelle = base.questions.find((q) => q.id === 'jour')?.options?.find((o) => o.valeur === reponse)?.libelle;
  if (!libelle) return null;
  const nom = nature === 'ferie' ? 'un jour férié' : nature;
  return { reponse, badge: "aujourd'hui", texte: `Nous sommes ${nom} : ${libelle} ?` };
}

/** Les actes qu'une condition demande d'avoir cochés (pas ceux qu'elle exclut). */
function actesCoches(c: Condition, nie = false, vus: string[] = []): string[] {
  if ('contient' in c && c.q === 'actes' && !nie) vus.push(c.contient);
  else if ('tous' in c) c.tous.forEach((x) => actesCoches(x, nie, vus));
  else if ('un' in c) c.un.forEach((x) => actesCoches(x, nie, vus));
  else if ('non' in c) actesCoches(c.non, !nie, vus);
  return vus;
}

/**
 * Les codes que chaque acte peut mettre sur la ligne, tirés des règles de base et d'ajout ; sans les
 * majorations ni les indemnités (MD, IK, M ne désignent pas un acte), dans l'ordre alphabétique.
 */
export function codesDesActes(base: Pick<BaseIlot, 'regles' | 'codes'>): Record<string, string[]> {
  const nature = new Map(base.codes.map((c) => [c.code, c.nature]));
  const parActe: Record<string, Set<string>> = {};
  for (const r of base.regles) {
    if ((r.type !== 'base' && r.type !== 'ajout') || r.code === undefined) continue;
    const n = nature.get(r.code);
    if (n === 'majoration' || n === 'indemnite') continue;
    for (const a of actesCoches(r.si)) (parActe[a] ??= new Set()).add(r.code);
  }
  return Object.fromEntries(Object.entries(parActe).map(([a, s]) => [a, [...s].sort()]));
}

/** Minuscules, sans accents ni apostrophe typographique. */
const normaliser = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, ' ').toLowerCase();
const mots = (t: string) => normaliser(t).split(/[^a-z0-9]+/).filter((m) => m !== '');

const index = new WeakMap<object, { valeur: string; mots: string[] }[]>();

/**
 * Les actes de la base que trouve une recherche : chaque mot cherché commence un mot du libellé, d'un
 * synonyme (`SYNONYMES`) ou d'un code de l'acte. Dans l'ordre de la base ; rien pour une recherche vide.
 */
export function chercherActes(base: Pick<BaseIlot, 'questions' | 'regles' | 'codes'>, texte: string): string[] {
  const cherches = mots(texte);
  if (cherches.length === 0) return [];
  let entrees = index.get(base.questions);
  if (!entrees) {
    const codes = codesDesActes(base);
    const options = base.questions.find((q) => q.type === 'actes')?.options ?? [];
    entrees = options.map((o) => ({ valeur: o.valeur, mots: mots([o.libelle, ...(SYNONYMES[o.valeur] ?? []), ...(codes[o.valeur] ?? [])].join(' ')) }));
    index.set(base.questions, entrees);
  }
  return entrees.filter((e) => cherches.every((c) => e.mots.some((m) => m.startsWith(c)))).map((e) => e.valeur);
}

/**
 * Les questions affichées en trois groupes, sans changer leur ordre (celui de la base, qui garantit que rien
 * ne bouge au-dessus d'un appui) : le contexte (jusqu'à l'âge), le patient (jusqu'aux actes), les actes et
 * ce qui les suit.
 */
export function groupesDeQuestions(questions: Question[]): { contexte: Question[]; patient: Question[]; actes: Question[] } {
  const g = { contexte: [] as Question[], patient: [] as Question[], actes: [] as Question[] };
  let groupe: keyof typeof g = 'contexte';
  for (const q of questions) {
    if (q.id === 'age' && groupe === 'contexte') groupe = 'patient';
    if (q.type === 'actes') groupe = 'actes';
    g[groupe].push(q);
  }
  return g;
}

/**
 * La valeur qu'un contrôle montre cochée : la réponse valide, sinon le défaut ; aucune pour un défaut « à
 * préciser » (rien n'est coché tant que le médecin n'a pas répondu).
 */
export function valeurAffichee(q: Question, reponses: Reponses): Valeur | undefined {
  const v = reponseValide(q, reponses[q.id]) ?? q.defaut;
  return v === 'a-preciser' ? undefined : v;
}

/** Ce que l'événement `cotations_contexte` emporte : où, quel jour, quelle heure, de garde ou non. Rien du patient. */
export function contexteMesure(base: Pick<BaseIlot, 'questions'>, reponses: Reponses): { lieu: Valeur; jour: Valeur; heure: Valeur; garde: Valeur } {
  const v = (id: string) => {
    const q = base.questions.find((x) => x.id === id);
    return q ? reponseValide(q, reponses[id]) ?? q.defaut : '';
  };
  return { lieu: v('lieu'), jour: v('jour'), heure: v('heure'), garde: v('garde') };
}
