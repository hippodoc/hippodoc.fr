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
