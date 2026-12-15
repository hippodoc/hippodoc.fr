/**
 * « Mon premier rempla » : quelles étapes s'affichent pour un profil, les cases gardées sur l'appareil, le
 * compte. Sans import d'alias (les essais le lisent avec `node --test`).
 */

type Statut = 'interne' | 'dj' | 'these';
type Regime = 'rspm' | 'pamc' | 'indecis';
interface EtapeDuProfil { id: string; statuts: Statut[]; regimes?: ('rspm' | 'pamc')[] }

/** La clé de `localStorage` : un tableau JSON des `id` cochés. */
export const CLE = 'hippodoc-premier-rempla';

/** Les étapes du profil. Une étape sans `regimes` vaut pour tous ; « pas encore choisi » montre les deux régimes. */
export function visibles<E extends EtapeDuProfil>(etapes: E[], statut: Statut, regime: Regime): E[] {
  return etapes.filter((e) => e.statuts.includes(statut) && (!e.regimes || regime === 'indecis' || e.regimes.includes(regime)));
}

/** Les cases gardées. Tout ce qui n'est pas un tableau de chaînes connues s'ignore. */
export function lireCoches(brut: string | null, ids: string[]): Set<string> {
  if (!brut) return new Set();
  try {
    const v: unknown = JSON.parse(brut);
    if (!Array.isArray(v)) return new Set();
    return new Set(v.filter((x): x is string => typeof x === 'string' && ids.includes(x)));
  } catch {
    return new Set();
  }
}

/** La clé du profil gardé : `{ statut, regime }`. */
export const CLE_PROFIL = 'hippodoc-premier-rempla-profil';

/** Le profil gardé. Une valeur inconnue reprend le défaut (interne, régime pas encore choisi). */
export function lireProfil(brut: string | null): { statut: Statut; regime: Regime } {
  const p = { statut: 'interne' as Statut, regime: 'indecis' as Regime };
  if (!brut) return p;
  try {
    const v = JSON.parse(brut) as { statut?: unknown; regime?: unknown };
    if (v && ['interne', 'dj', 'these'].includes(v.statut as string)) p.statut = v.statut as Statut;
    if (v && ['rspm', 'pamc', 'indecis'].includes(v.regime as string)) p.regime = v.regime as Regime;
  } catch {
    /* illisible : le défaut */
  }
  return p;
}

/** Le plus grand nombre de démarches qu'un profil voit (un régime choisi) : la preuve de /outils. */
export function plusGrandProfil<E extends EtapeDuProfil>(etapes: E[]): number {
  const statuts: Statut[] = ['interne', 'dj', 'these'];
  return Math.max(...statuts.flatMap((s) => (['rspm', 'pamc'] as const).map((r) => visibles(etapes, s, r).length)));
}

export function compte(coches: Set<string>, etapes: { id: string }[]): { faites: number; total: number } {
  return { faites: etapes.filter((e) => coches.has(e.id)).length, total: etapes.length };
}

/**
 * Les règles CSS du profil, sans script : une étape porte `data-statuts` et, si elle en dépend,
 * `data-regimes` ; les radios sont `#pr-interne`, `#pr-dj`, `#pr-these`, `#pr-rspm`, `#pr-pamc`, `#pr-indecis`.
 */
export function reglesDuProfil(): string {
  const statuts: Statut[] = ['interne', 'dj', 'these'];
  const regimes = ['rspm', 'pamc'] as const;
  return [
    ...statuts.map((s) => `.pr:has(#pr-${s}:checked) [data-statuts]:not([data-statuts~="${s}"]) { display: none; }`),
    ...regimes.map((r) => `.pr:has(#pr-${r}:checked) [data-regimes]:not([data-regimes~="${r}"]) { display: none; }`),
  ].join('\n');
}
