/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur », 14 décembre 2026) : ce que l'îlot reçoit de la base,
 * et rien de plus. Depuis ce jour, le moteur ne tourne plus dans le navigateur : il cote dans une fonction de Vercel
 * (`/api/cotations/coter`, src/lib/cotations/serveur.ts), et la base sourcée (règles, conditions, relevés) ne se
 * télécharge plus. L'îlot garde de quoi dessiner et chercher :
 * - les questions (libellés, options, aides, précisions, défauts, bornes), sans leurs relevés ;
 * - les codes et leurs libellés (ceux que le tableau du moyeu affiche déjà) ;
 * - pour chaque acte, les codes qu'il peut mettre sur la ligne (la recherche les lit : « ECG » trouve DEQP003),
 *   calculés ici, à la construction ;
 * - les dates d'entrée en vigueur des valeurs annoncées (`prevue`), pour le signal « une valeur annoncée est entrée en
 *   vigueur » (`signauxDeDate`), sans la valeur ni la règle.
 * La date de vérification (`verifieLe`) passe par les propriétés de l'îlot, pas par ce module.
 *
 * Servi par le greffon de Vite `gardeDeLaBase` (src/lib/cotations/publication.ts) sous le nom
 * `virtual:cotations/ilot`, calculé depuis `moteur.json` à la construction : il ne peut pas se désaccorder de la base.
 * Garde fermée, l'îlot reçoit `ILOT_VIDE`. TypeScript pur, sans DOM ni horloge.
 */
import { codesDesActes } from './recherche.ts';
import { datesPrevues } from './dates.ts';
import type { Base, Code, Question } from './types.ts';

export interface Ilot {
  questions: Question[];
  codes: Pick<Code, 'code' | 'libelle'>[];
  codesDesActes: Record<string, string[]>;
  datesPrevues: string[];
}

export const ILOT_VIDE: Ilot = { questions: [], codes: [], codesDesActes: {}, datesPrevues: [] };

/** Ce que l'îlot reçoit d'une base (`moteur.json`) : voir l'en-tête. Les relevés des questions sont retirés. */
export function pourLIlot(base: Omit<Base, 'releves'>): Ilot {
  return {
    questions: base.questions.map((q) => ({ ...q, sources: [] })),
    codes: base.codes.map((c) => ({ code: c.code, libelle: c.libelle })),
    codesDesActes: codesDesActes(base),
    datesPrevues: datesPrevues(base),
  };
}
