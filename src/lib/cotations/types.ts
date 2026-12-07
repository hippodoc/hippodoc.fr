/**
 * Cotations (MIGRATION.md § 9.io) : les types de la base et du moteur.
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 5 la base, § 6 l'assistant) ;
 * plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2).
 *
 * La base est déclarative : des questions, des codes aux tarifs datés, des règles datées. Le moteur
 * (`moteur.ts`) en déduit la ligne de facturation ; il ne connaît aucun code ni aucun tarif.
 * Lu par Vite et par `node --test` (types effacés à l'exécution) : imports relatifs avec `.ts`,
 * `import type`, ni `enum`, ni `namespace`.
 */

export type Iso = string; // 'AAAA-MM-JJ'
export type Valeur = string | boolean | string[];
/** Les réponses du médecin, par identifiant de question, dont 'dateActe' (Iso) et 'actes' (ids). */
export type Reponses = Record<string, Valeur>;

/**
 * Une valeur datée : elle vaut du jour `depuis` inclus au jour `jusquAu` exclu (le jour de `jusquAu`,
 * c'est déjà la valeur suivante). Une valeur `prevue` (publiée, pas encore en vigueur) n'est jamais
 * appliquée par le moteur. `sources` : les relevés qui la fondent.
 */
export interface Datee { depuis: Iso; jusquAu?: Iso; statut: 'en-vigueur' | 'prevue'; sources: string[] }

/**
 * Une question. L'ordre de `Base.questions` est l'ordre d'affichage, et il compte : une question
 * n'est utile que selon les réponses AU-DESSUS d'elle (`questionsUtiles`, dans `moteur.ts`). Deux
 * identifiants sont lus par le moteur lui-même : 'dateActe' (la date de l'acte, toujours utile) et
 * 'secteur' ('s1' ou 's2', qui choisit le tarif). `defaut` : la valeur d'une question cachée, et
 * celle qui n'ajoute jamais d'argent.
 */
export interface Question { id: string; libelle: string; type: 'choix' | 'oui-non' | 'date' | 'actes';
  options?: { valeur: string; libelle: string }[]; defaut: Valeur; aide?: string; sources: string[] }

/**
 * Une condition sur les réponses. `egal` : même valeur (une liste : mêmes éléments, sans ordre) ;
 * `dans` : une réponse texte parmi la liste ; `contient` : une réponse liste qui contient la valeur.
 * Une question sans réponse ne vérifie aucune de ces trois formes.
 */
export type Condition =
  | { q: string; egal: Valeur } | { q: string; dans: string[] } | { q: string; contient: string }
  | { tous: Condition[] } | { un: Condition[] } | { non: Condition } | { toujours: true };

/** Un tarif daté : celui du secteur de la réponse 'secteur', sinon celui de « tous ». */
export interface Tarif extends Datee { secteur: 's1' | 's2' | 'tous'; montant: number }

/** Un code et ce qu'on en saisit dans le logiciel. */
export interface Code { code: string; nomenclature: 'NGAP' | 'CCAM'; libelle: string;
  nature: 'acte' | 'majoration' | 'forfait' | 'indemnite'; tarifs: Tarif[];
  saisie: { activite?: string; phase?: string; modificateurs?: string[]; parcours?: string; tiersPayantObligatoire?: boolean } }

/**
 * Une règle datée, qui s'applique quand `si` est vraie :
 * - `base` : le code de la ligne (`code`) ; deux bases vraies donnent deux résultats (alternatives) ;
 * - `ajout` : un code de plus (`code`) ;
 * - `exclusion` : quand `garde` et `retire` sont tous deux sur la ligne, `retire` en sort et va dans
 *   « Ne pas ajouter » ;
 * - `association` : le code `code` est compté au `taux` donné (0,5 : à moitié) ;
 * - `verification` : `raison` va dans « À vérifier » (un point contesté, un texte muet) ;
 * - `hors-champ` : le cas sort du périmètre, `raison` dit pourquoi.
 * `priorite` (0 par défaut) départage, et ordonne « Ne pas ajouter » et « À vérifier ».
 */
export interface Regle extends Datee { id: string;
  type: 'base' | 'ajout' | 'exclusion' | 'association' | 'verification' | 'hors-champ';
  si: Condition; code?: string; garde?: string; retire?: string; taux?: number;
  raison: string; priorite?: number }

export interface Base { questions: Question[]; codes: Code[]; regles: Regle[]; verifieLe: Iso }

/** Une ligne du résultat : montant en euros, arrondi au centime (demi vers le haut) de tarif × taux. */
export interface Ligne { code: string; libelle: string; taux: number; montant: number; raison: string; sources: string[]; saisie: Code['saisie'] }

/**
 * Le résultat de `coter`. `ok` : des lignes et leur total. `hors-champ` : aucune ligne, la raison dans
 * `aVerifier`. `non-couvert` : aucune ligne ; soit il manque quelque chose (`manque` : les questions
 * qui décident de la base, 'tarif:<code>' pour un code sans tarif à la date, 'dateActe'), soit deux
 * cotations sont possibles (`alternatives`, un résultat complet chacune, et `aVerifier` qui demande
 * laquelle). `dateValeurs` : la date de l'acte, à laquelle tarifs et règles sont pris.
 */
export interface Resultat { statut: 'ok' | 'non-couvert' | 'hors-champ'; lignes: Ligne[]; total: number;
  nePasAjouter: { code: string; raison: string; sources: string[] }[];
  aVerifier: { question: string; sources: string[] }[];
  alternatives: Resultat[]; manque: string[]; dateValeurs: Iso }
