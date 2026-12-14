/**
 * Cotations (MIGRATION.md § 9.iy, « l'aide-mémoire », 14 décembre 2026) : l'aide-mémoire de l'îlot, sans écran ni
 * données. Ce que l'îlot reçoit (les types : `AideMemoire`, calculé à la construction par `aideMemoireDeLaBase`,
 * src/lib/cotations/aide-memoire-construction.ts), et ce qu'il en fait : l'état d'une ligne (ajoutée ou non), les
 * réponses après « Ajouter » et après « Annuler », la question où mener une ligne qui n'ajoute rien, le montant dans le
 * secteur du médecin, les événements de mesure. TypeScript pur, sans horloge, sans base : rien d'ici ne porte une règle.
 */
import type { Reponses, Valeur } from './types.ts';

/** Un code d'une ligne : ses montants (secteur 1 ou OPTAM, secteur 2), la condition du tableau du moyeu et ses relevés. */
export interface CodeDeLaLigne {
  code: string;
  /** `null` : aucun tarif dans ce secteur (MOP, MIS, PIV en secteur 2 ; JKGD004 nulle part). */
  s1: number | null;
  s2: number | null;
  /** L'unité quand ce n'est pas l'acte (« le km »). */
  unite?: string;
  /** Le libellé de la CCAM, quand la ligne a plusieurs codes de la CCAM (pose, changement, retrait). */
  libelle?: string;
  condition: string;
}

/** Plus de `MAX_CODES_DETAILLES` codes : une ligne de montants, et la condition commune, ou `null` (« voir les sources »). */
export interface ResumeDeLaLigne {
  codes: string[];
  s1: [number, number] | null;
  s2: [number, number] | null;
  condition: string | null;
}

export interface LigneIlot {
  id: string;
  libelle: string;
  sorte: 'situation' | 'acte' | 'question';
  /** Ce qu'« Ajouter » pose (les actes, une sous-question que la situation tranche) ; vide pour une ligne qui mène à une question. */
  reponses: Reponses;
  /** Pour le serveur, après « Ajouter » : où amener le médecin (`questionDeLaSituation`). */
  demande: { codes: string[]; question?: string; actes?: string[] };
  /** La question où mène une ligne sans acte, et celle où mener tant qu'elle ne se pose pas. */
  question?: string;
  repli?: string;
  sansMesure?: true;
  /** Les codes un par un (au plus `MAX_CODES_DETAILLES`), ou leur résumé. */
  codes: CodeDeLaLigne[];
  resume?: ResumeDeLaLigne;
  /** Les relevés de la ligne (« Sources ») : ceux des conditions de ses codes, sans doublon. */
  releves: string[];
}

export interface GroupeIlot { id: string; titre: string; lignes: LigneIlot[] }
export type AideMemoire = GroupeIlot[];

/** Le nombre de lignes : « N cotations à penser ». */
export const compteDesLignes = (a: AideMemoire): number => a.reduce((n, g) => n + g.lignes.length, 0);

/** Les actes qu'une ligne coche. */
export const actesDeLaLigne = (l: Pick<LigneIlot, 'reponses'>): string[] => (Array.isArray(l.reponses.actes) ? l.reponses.actes : []);

/** Une ligne qui coche un acte : « Ajouter » ; sinon « Répondre » (elle mène à une question). */
export const ajoutable = (l: Pick<LigneIlot, 'reponses'>): boolean => actesDeLaLigne(l).length > 0;

/** La ligne est-elle déjà dans les réponses (tous ses actes cochés) ? */
export function estAjoutee(reponses: Reponses, l: Pick<LigneIlot, 'reponses'>): boolean {
  const actes = actesDeLaLigne(l);
  const coches = Array.isArray(reponses.actes) ? reponses.actes : [];
  return actes.length > 0 && actes.every((a) => coches.includes(a));
}

/**
 * « Ajouter » : les actes de la ligne ajoutés à ceux cochés (rien ne se décoche), ses autres réponses posées (« de 3 à
 * 12 ans » de la CSO), tout le reste gardé. Les réponses d'avant ne sont pas modifiées. (Même règle que `avecLaSituation`.)
 */
export function avecLaLigne(reponses: Reponses, l: Pick<LigneIlot, 'reponses'>): Reponses {
  const r: Reponses = { ...reponses };
  for (const [id, v] of Object.entries(l.reponses)) {
    if (id === 'actes' && Array.isArray(v)) {
      const avant = Array.isArray(r.actes) ? r.actes : [];
      r.actes = [...avant, ...v.filter((a) => !avant.includes(a))];
    } else r[id] = Array.isArray(v) ? [...v] : (v as Valeur);
  }
  return r;
}

/**
 * « Annuler » : les actes de la ligne décochés, et ses autres réponses retirées si elles sont encore celles qu'elle a
 * posées (une réponse que le médecin a changée depuis reste). Le reste gardé.
 */
export function sansLaLigne(reponses: Reponses, l: Pick<LigneIlot, 'reponses'>): Reponses {
  const r: Reponses = { ...reponses };
  for (const [id, v] of Object.entries(l.reponses)) {
    if (id === 'actes' && Array.isArray(v)) {
      const avant = Array.isArray(r.actes) ? r.actes : [];
      r.actes = avant.filter((a) => !v.includes(a));
    } else if (JSON.stringify(r[id]) === JSON.stringify(v)) delete r[id];
  }
  return r;
}

/**
 * La question où mène une ligne qui n'ajoute rien (« Répondre ») : la sienne si elle se pose, sinon sa question de
 * repli si elle se pose (la garde ne se pose qu'un dimanche, un jour férié ou la nuit : le jour), sinon `null` (la
 * ligne le dit). `utiles` : les questions affichées. Jamais une réponse.
 */
export function questionDeLaLigne(l: Pick<LigneIlot, 'question' | 'repli'>, utiles: readonly string[]): string | null {
  if (l.question && utiles.includes(l.question)) return l.question;
  if (l.repli && utiles.includes(l.repli)) return l.repli;
  return null;
}

/** Le montant d'un code dans le secteur du médecin (`s1` ou `s2` ; tout autre : `s2`, le défaut). */
export const montantDuSecteur = (c: Pick<CodeDeLaLigne, 's1' | 's2'>, secteur: Valeur | undefined): number | null => (secteur === 's1' ? c.s1 : c.s2);
export const bornesDuSecteur = (r: Pick<ResumeDeLaLigne, 's1' | 's2'>, secteur: Valeur | undefined): [number, number] | null => (secteur === 's1' ? r.s1 : r.s2);

export type EvenementDeLigne =
  | ['cotations_situation', { situation: string }]
  | ['cotations_acte', { acte: string }]
  | ['cotations_memo', { ligne: string }];

/**
 * Les événements d'un appui sur une ligne (« Ajouter » ou « Répondre ») : une ligne de situation garde ceux de sa
 * situation (`cotations_situation`, la série continue), une autre ligne émet `cotations_memo` ({ ligne: id }) ; puis
 * `cotations_acte` pour chaque acte qu'elle coche et que le médecin n'avait pas coché (la même série qu'une case cochée à
 * la main). Une ligne `sansMesure` (elle dit l'âge du patient : `age-80`, `meg`) n'émet RIEN.
 */
export function evenementsDeLaLigne(avant: Reponses, apres: Reponses, l: Pick<LigneIlot, 'id' | 'sorte' | 'sansMesure'>): EvenementDeLigne[] {
  if (l.sansMesure) return [];
  const evenements: EvenementDeLigne[] = [l.sorte === 'situation' ? ['cotations_situation', { situation: l.id }] : ['cotations_memo', { ligne: l.id }]];
  const deja = Array.isArray(avant.actes) ? avant.actes : [];
  for (const acte of Array.isArray(apres.actes) ? apres.actes : []) if (!deja.includes(acte)) evenements.push(['cotations_acte', { acte }]);
  return evenements;
}

/** Le `data-ph` d'une ligne : celui de la situation (série continue) ou `cotations_memo_<id>`. */
export const phDeLaLigne = (l: Pick<LigneIlot, 'id' | 'sorte'>): string => (l.sorte === 'situation' ? `cotations_situation_${l.id}` : `cotations_memo_${l.id}`);
