/**
 * Cotations (MIGRATION.md § 9.ir ; plan 2, tâche 2) : la garde de publication (arrêt B). Aucune page
 * des cotations ne se construit avant que le propriétaire ait validé les cas courants
 * (`outils/cotations/cas/*.json`, `courant: true`, `valideParMedecin: { le }`, feuille
 * `docs/cotations/validation-cas-courants.html`), sauf `COTATIONS_APERCU=1` dans l'environnement du
 * build (page de travail, jamais en production).
 *
 * `cotationsPubliees()` : seules les pages l'appellent, au build (`getStaticPaths`) ; jamais l'îlot.
 * `refusDePublication()` : le contrôle de `scripts/verify-site.mjs` (« cotations : publication »), sur
 * l'inventaire du build.
 *
 * Le dossier des cas se lit depuis le répertoire de travail (`process.cwd()`) : `astro build` et
 * `verify-site.mjs` se lancent à la racine du dépôt, et le module, mis en paquet par Astro, ne sait plus
 * où il était.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export const DOSSIER_DES_CAS = join(process.cwd(), 'outils/cotations/cas');

export const MESSAGE_PUBLICATION =
  "les pages des cotations ne se publient qu'après la validation des 56 cas courants (CLAUDE.md, « Les cotations »)";

/** Le préfixe des adresses des cotations (le moyeu, les pages d'actes, les relevés à la demande). */
const PREFIXE = '/outils/cotations';

export interface EtatDesCas { courants: number; valides: number }

/** Les cas courants du dossier, et combien portent une date de validation. */
export function etatDesCas(dossier: string = DOSSIER_DES_CAS): EtatDesCas {
  let courants = 0;
  let valides = 0;
  for (const nom of readdirSync(dossier).filter((f) => f.endsWith('.json')).sort()) {
    const cas: unknown = JSON.parse(readFileSync(join(dossier, nom), 'utf8'));
    if (!Array.isArray(cas)) throw new Error(`cotations : ${join(dossier, nom)} n'est pas un tableau de cas`);
    for (const c of cas) {
      if (c?.courant !== true) continue;
      courants++;
      const le = c.valideParMedecin?.le;
      if (typeof le === 'string' && le !== '') valides++;
    }
  }
  return { courants, valides };
}

/**
 * Les pages des cotations se construisent-elles ? Oui si chaque cas courant est validé (et qu'il y en a
 * au moins un : la garde ne s'ouvre pas à vide), ou si `env.COTATIONS_APERCU` vaut exactement « 1 ».
 */
export function cotationsPubliees(env: Record<string, string | undefined> = process.env, dossier: string = DOSSIER_DES_CAS): boolean {
  if (env.COTATIONS_APERCU === '1') return true;
  const { courants, valides } = etatDesCas(dossier);
  return courants > 0 && valides === courants;
}

/**
 * Le contrôle de `verify-site.mjs`. `sitemap` : les chemins du sitemap (« /outils/cotations ») ;
 * `fichiers` : les fichiers de `dist/` (« /outils/cotations/index.html »). Garde fermée : toute adresse
 * qui commence par /outils/cotations, au sitemap ou dans dist/, est refusée. Garde ouverte : chaque page
 * construite sous /outils/cotations est au sitemap. Rend les refus, préfixés « cotations : ».
 */
export function refusDePublication({ publiees, sitemap, fichiers }: { publiees: boolean; sitemap: Iterable<string>; fichiers: Iterable<string> }): string[] {
  const dessous = (chemin: string) => chemin.startsWith(PREFIXE);
  const auSitemap = [...sitemap].filter(dessous).sort();
  const construits = [...fichiers].filter(dessous).sort();
  if (!publiees) {
    const refus: string[] = [];
    if (auSitemap.length > 0) refus.push(`cotations : ${auSitemap.length} adresse(s) au sitemap (${auSitemap.join(', ')}) : ${MESSAGE_PUBLICATION}`);
    if (construits.length > 0) refus.push(`cotations : ${construits.length} fichier(s) dans dist/ (${construits.join(', ')}) : ${MESSAGE_PUBLICATION}`);
    return refus;
  }
  const plan = new Set(auSitemap);
  const horsPlan = construits
    .filter((f) => f.endsWith('/index.html'))
    .map((f) => f.replace(/\/index\.html$/, ''))
    .filter((chemin) => !plan.has(chemin));
  return horsPlan.length > 0 ? [`cotations : page(s) construite(s) absente(s) du sitemap : ${horsPlan.join(', ')}`] : [];
}
