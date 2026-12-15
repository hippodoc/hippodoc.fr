/**
 * Le total des aides de l'interne : une fourchette mensuelle, d'après les cases cochées (page
 * /outils/aides-internes ; MIGRATION.md § 9.jd). TypeScript pur, testé par `node --test`
 * (`test/total.test.ts`) ; l'îlot `TotalAides.tsx` l'affiche.
 *
 * Ce que compte chaque aide affichée, en euros bruts par mois :
 * - `mensuel` : un montant fixe (bas et haut de la fourchette) ;
 * - `fourchette` : un montant qui dépend de la situation (abonnement : 0 à 104 €, plafond du décret ;
 *   forfait mobilités : 100 à 300 € par an, soit 8 à 25 € par mois) ;
 * - `parGarde` : multiplié par le nombre de gardes en plus coché (« 4 ou plus » : le total devient
 *   « au moins ») ;
 * - `caf` : rien de chiffré, mais le total le signale (APL, prime d'activité).
 * Les règles d'affichage (`si`, `saufSi`) sont celles des cartes (feuille écrite par
 * `reglesDuQuestionnaire`) : une aide compte si et seulement si sa carte est affichée.
 */

export interface AidePourTotal {
  id: string;
  si: Record<string, boolean>;
  saufSi?: Record<string, boolean>[];
  mensuel?: number;
  fourchette?: [number, number];
  parGarde?: number;
  /** Remboursement d'abonnement : `taux` du prix saisi, au plus `plafond` (sinon, la fourchette). */
  selonPrix?: { taux: number; plafond: number };
  caf?: boolean;
}

/** Les réponses : les cases cochées (identifiants sans `q-`) et le nombre de gardes en plus. */
export interface Reponses {
  coches: ReadonlySet<string>;
  /** 1 à 4 ; 4 vaut « 4 ou plus ». */
  gardes: number;
  /** Prix mensuel de l'abonnement saisi (0 ou absent : inconnu). */
  prixAbonnement?: number;
}

export const GARDES_MAX = 4;

const reunies = (r: Record<string, boolean>, coches: ReadonlySet<string>) =>
  Object.entries(r).every(([q, v]) => coches.has(q) === v);

export function estAffichee(a: AidePourTotal, coches: ReadonlySet<string>): boolean {
  return reunies(a.si, coches) && !(a.saufSi ?? []).some((e) => reunies(e, coches));
}

export interface Total {
  bas: number;
  haut: number;
  /** « 4 gardes ou plus » : le haut n'est pas borné. */
  auMoins: boolean;
  /** Une aide de la CAF est affichée. */
  caf: boolean;
  /** Le nombre d'aides affichées. */
  nombre: number;
}

export function calculer(aides: AidePourTotal[], r: Reponses): Total {
  let bas = 0;
  let haut = 0;
  let auMoins = false;
  let caf = false;
  let nombre = 0;
  const gardes = Math.min(Math.max(Math.round(r.gardes) || 1, 1), GARDES_MAX);
  for (const a of aides) {
    if (!estAffichee(a, r.coches)) continue;
    nombre++;
    if (a.mensuel) {
      bas += a.mensuel;
      haut += a.mensuel;
    }
    if (a.selonPrix && r.prixAbonnement && r.prixAbonnement > 0) {
      const m = Math.min(r.prixAbonnement * a.selonPrix.taux, a.selonPrix.plafond);
      bas += m;
      haut += m;
    } else if (a.fourchette) {
      bas += a.fourchette[0];
      haut += a.fourchette[1];
    }
    if (a.parGarde) {
      bas += a.parGarde * gardes;
      haut += a.parGarde * gardes;
      if (gardes === GARDES_MAX) auMoins = true;
    }
    if (a.caf) caf = true;
  }
  return { bas: Math.round(bas), haut: Math.round(haut), auMoins, caf, nombre };
}

/** « 1 084 » : espace insécable des milliers (U+00A0, pas l'espace fine d'Intl, trop étroite dans la police). */
export const entier = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** « 84 € », « 84 à 213 € », « au moins 1 111 € ». */
export function montant(t: Total): string {
  if (t.auMoins) return `au moins ${entier(t.bas)} €`;
  return t.bas === t.haut ? `${entier(t.bas)} €` : `${entier(t.bas)} à ${entier(t.haut)} €`;
}
