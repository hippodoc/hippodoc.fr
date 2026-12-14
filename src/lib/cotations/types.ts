/**
 * Cotations (MIGRATION.md § 9.ir) : les types de la base et du moteur.
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 5 la base, § 6 l'assistant) ;
 * plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 2).
 *
 * La base est déclarative : des questions, des codes aux tarifs datés, des règles datées. Le moteur
 * (`moteur.ts`) en déduit la ligne de facturation ; il ne connaît aucun code ni aucun tarif.
 * Lu par Vite et par `node --test` (types effacés à l'exécution) : imports relatifs avec `.ts`,
 * `import type`, ni `enum`, ni `namespace`.
 *
 * Les conventions que la base doit tenir (décidées le 7 décembre 2026, plan, tâche 2) :
 * - l'ordre de `Base.questions` est l'ordre d'affichage, et une question ne dépend que des réponses
 *   au-dessus d'elle (contexte, patient, actes, puis la sous-question de chaque acte) ;
 * - 'dateActe' et 'secteur' sont des identifiants réservés, lus par le moteur lui-même ;
 * - l'identifiant d'une règle est unique dans toute la base (il départage deux règles de même
 *   priorité : sans lui, le résultat dépendrait de l'ordre des règles) ;
 * - un tarif a au plus deux décimales, un taux au plus six ; deux tarifs d'un même code et d'un même
 *   secteur ne se chevauchent pas dans le temps ;
 * - une base mal formée (identifiant en double, exclusions en cycle, règle sans `code` ou sans
 *   `taux`, condition « ligne » hors d'une association ou d'une vérification, quantité lue sur une
 *   question qui n'est pas un nombre) fait lever une erreur au moteur : l'assembleur la refuse avant.
 */

export type Iso = string; // 'AAAA-MM-JJ'
export type Valeur = string | boolean | number | string[];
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
 * celle qui n'ajoute jamais d'argent. Une question `nombre` attend un nombre entier de `min` à `max`
 * (bornes comprises, entières ; elle seule les porte) ; son défaut est entre les deux.
 */
export interface Question { id: string; libelle: string; type: 'choix' | 'oui-non' | 'date' | 'actes' | 'nombre';
  /** Pour `choix` et `actes` seulement. */
  /** Pour `choix` et `actes` seulement. `precision` : le libellé entier d'une option au libellé court (affiché sous les
   *  choix quand elle est cochée). */
  options?: { valeur: string; libelle: string; precision?: string }[];
  /** Pour `nombre` seulement, et alors tous deux : les bornes entières, comprises. */
  min?: number;
  max?: number;
  defaut: Valeur; aide?: string; sources: string[] }

/**
 * Une condition sur les réponses. `egal` : même valeur (une liste : mêmes éléments, sans ordre) ;
 * `dans` : une réponse texte parmi la liste ; `contient` : une réponse liste qui contient la valeur ;
 * `plusDe` : une réponse nombre strictement supérieure. Une question sans réponse (ou d'une autre
 * forme) ne vérifie aucune de ces quatre formes.
 * `ligne` : le code est sur la ligne, exclusions faites. Elle ne se lit qu'après les exclusions,
 * donc seulement dans une règle d'association ou de vérification ; elle ne lit aucune question.
 */
export type Condition =
  | { q: string; egal: Valeur } | { q: string; dans: string[] } | { q: string; contient: string } | { q: string; plusDe: number }
  | { tous: Condition[] } | { un: Condition[] } | { non: Condition } | { toujours: true }
  | { ligne: string };

/** Un tarif daté : celui du secteur de la réponse 'secteur', sinon celui de « tous ». */
export interface Tarif extends Datee { secteur: 's1' | 's2' | 'tous'; montant: number }

/**
 * Un code et ce qu'on en saisit dans le logiciel. `saisie.codePrestation` : le code prestation à
 * transmettre quand il n'est pas le code lui-même (« CCE » pour la MPH, NGAP art. 15.9 ; l'assembleur
 * le cherche dans un relevé du code). `saisie.association` (le code d'association de la CCAM) ne
 * s'écrit pas dans la base : le moteur le pose sur la ligne, depuis la règle d'association.
 * `sources` : les relevés où se lit son libellé (l'assembleur l'y cherche).
 */
export interface Code { code: string; nomenclature: 'NGAP' | 'CCAM'; libelle: string;
  nature: 'acte' | 'majoration' | 'forfait' | 'indemnite'; tarifs: Tarif[];
  saisie: { activite?: string; phase?: string; modificateurs?: string[]; parcours?: string; tiersPayantObligatoire?: boolean;
    codePrestation?: string; association?: string };
  sources: string[] }

/**
 * Une règle datée, qui s'applique quand `si` est vraie :
 * - `base` : le code de la ligne (`code`) ; deux bases vraies donnent deux résultats (alternatives) ;
 * - `ajout` : un code de plus (`code`). Avec `quantite`, une ligne à quantité : la réponse à la
 *   question `nombre` `q`, moins `moins`, deux fois si `allerRetour` ; une quantité nulle ou négative
 *   ne fait pas de ligne (et rien dans « Ne pas ajouter ») ;
 * - `exclusion` : quand `garde` et `retire` sont tous deux sur la ligne, `retire` en sort et va dans
 *   « Ne pas ajouter ». `plusEleve` (« seul l'acte le plus élevé ») ne change rien au calcul : il
 *   demande à l'assembleur de vérifier que le tarif de `garde` n'est jamais plus bas que celui de
 *   `retire` ;
 * - `ne-pas-ajouter` : `code` va dans « Ne pas ajouter » avec `raison`, qu'une règle l'ajoute ou non
 *   (s'il est sur la ligne, il en sort, et ne retire plus rien) ;
 * - `association` : le code `code`, s'il est sur la ligne, est compté au `taux` donné (0,5 : à
 *   moitié) et porte `codeAssociation` dans ce qu'on saisit ;
 * - `verification` : `raison` va dans « À vérifier » (un point contesté, un texte muet) ;
 * - `hors-champ` : le cas sort du périmètre, `raison` dit pourquoi.
 * Seules l'association et la vérification se lisent après les exclusions, et peuvent donc tester
 * une ligne (condition `ligne`). `priorite` (0 par défaut) départage, et ordonne « Ne pas ajouter »
 * et « À vérifier ».
 */
export interface Regle extends Datee { id: string;
  type: 'base' | 'ajout' | 'exclusion' | 'ne-pas-ajouter' | 'association' | 'verification' | 'hors-champ';
  si: Condition; code?: string; quantite?: { q: string; moins: number; allerRetour: boolean }; garde?: string; retire?: string;
  plusEleve?: true; taux?: number; codeAssociation?: string; raison: string; priorite?: number }

/**
 * Un relevé, tel que la base le porte pour l'afficher : l'extrait mot pour mot, l'endroit, la version
 * du document lu et son titre, l'adresse où le lire (`null` pour un document fourni sans page en
 * ligne). Registre et relevés : `outils/cotations/` (README, consigne-releve.md).
 */
export interface Releve { document: string; titreDocument: string; localisation: string; adresse: string | null; extrait: string; version: string }

/**
 * La base. `releves` : exactement les relevés que citent ses questions, codes, tarifs et règles, par
 * identifiant ; le moteur ne les lit pas, l'assistant les montre (« un appui ouvre l'extrait »).
 * `verifieLe` : la date de relevé la plus récente parmi eux.
 */
export interface Base { questions: Question[]; codes: Code[]; regles: Regle[]; releves: Record<string, Releve>; verifieLe: Iso }

/**
 * Une ligne du résultat : montant en euros, arrondi au centime (demi vers le haut) de tarif × taux, et
 * × `quantite` pour une ligne à quantité (seule à porter ce champ).
 */
export interface Ligne { code: string; libelle: string; taux: number; quantite?: number; montant: number; raison: string; sources: string[];
  saisie: Code['saisie'] }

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
