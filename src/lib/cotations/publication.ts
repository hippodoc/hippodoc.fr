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
import { extname, join, relative, sep } from 'node:path';

export const DOSSIER_DES_CAS = join(process.cwd(), 'outils/cotations/cas');

export const MESSAGE_PUBLICATION =
  "les pages des cotations ne se publient qu'après la validation des 56 cas courants (CLAUDE.md, « Les cotations »)";

/**
 * Le nombre de cas courants que le propriétaire valide (arrêt B) : la garde ne s'ouvre par validation
 * qu'avec au moins autant de cas courants, tous validés. Le propriétaire peut en ajouter, jamais en
 * retirer : un cas non validé qu'on retire, ou qu'on passe à `courant: false`, ne doit pas ouvrir la
 * garde. Monter ce nombre quand des cas courants s'ajoutent ; ne jamais le baisser.
 */
export const COURANTS_MINIMUM = 56;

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
 * au moins `COURANTS_MINIMUM`), ou si `env.COTATIONS_APERCU` vaut exactement « 1 ».
 */
export function cotationsPubliees(env: Record<string, string | undefined> = process.env, dossier: string = DOSSIER_DES_CAS): boolean {
  if (env.COTATIONS_APERCU === '1') return true;
  const { courants, valides } = etatDesCas(dossier);
  return courants >= COURANTS_MINIMUM && valides === courants;
}

/** Le contrôle du compte, pour `verify-site.mjs` : moins de `COURANTS_MINIMUM` cas courants est une faute, garde ouverte ou non. */
export function refusDuCompte({ courants }: EtatDesCas): string[] {
  return courants < COURANTS_MINIMUM
    ? [`cotations : ${courants} cas courants, au moins ${COURANTS_MINIMUM} attendus (un cas courant ne se retire pas, et ne repasse pas à courant: false : CLAUDE.md, « Les cotations »)`]
    : [];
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

// ——— La base ne sort pas dans le build tant que la garde est fermée ———

/**
 * Le greffon de Vite de `astro.config.mjs` (tâche 5). Astro met en paquet l'îlot d'une page même quand
 * cette page ne se construit pas (`getStaticPaths` vide : garde fermée) : sans lui, `moteur.json` sortait
 * dans `dist/_astro/` (constaté sur un essai, refusé par `refusDeTraces`). Garde fermée, l'import des deux
 * fichiers de la base coupée en deux (`src/data/cotations/moteur.json`, `releves.json`) reçoit une base
 * vide, qu'aucune page construite ne rend ; garde ouverte, rien ne change.
 */
export function gardeDeLaBase(publiees: boolean): { name: string; enforce: 'pre'; load: (id: string) => string | null } {
  return {
    name: 'cotations-garde-de-la-base',
    enforce: 'pre',
    load(id: string) {
      if (publiees) return null;
      const chemin = id.split('?')[0].split('\\').join('/');
      if (chemin.endsWith('/src/data/cotations/moteur.json')) return JSON.stringify({ verifieLe: '', questions: [], codes: [], regles: [] });
      if (chemin.endsWith('/src/data/cotations/releves.json')) return '{}';
      return null;
    },
  };
}

export interface Marqueur { nom: string; motif: RegExp }

const echapper = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * Un guillemet, échappé ou non : Vite peut écrire un gros JSON en `JSON.parse("{\\"verifieLe\\":…}")`,
 * où chaque guillemet est précédé d'une barre oblique inverse.
 */
const Q = `\\\\?["'\`]`;
/** Une chaîne écrite entre guillemets (JSON, littéral JS d'un morceau mis en paquet, ou JSON échappé). */
const entreGuillemets = (t: string) => new RegExp(`${Q}${echapper(t)}${Q}`);
/** Le premier, celui du milieu et le dernier. */
const troisDe = <T>(l: T[]) => (l.length === 0 ? [] : [...new Set([l[0], l[Math.floor(l.length / 2)], l[l.length - 1]])]);

/**
 * Ce qui trahit la base dans un fichier du build, qu'elle y soit copiée en JSON ou mise en module par
 * Vite (clés sans guillemets, `const verifieLe = "…"`, ou JSON échappé dans `JSON.parse("…")`) : la date de vérification écrite comme valeur de
 * `verifieLe`, trois identifiants de règle longs (24 signes au moins : aucun texte du site ne les
 * écrit) et trois identifiants de relevé, chacun entre guillemets.
 */
export function marqueursDeLaBase(moteur: { regles: { id: string }[]; verifieLe: string }, releves: Record<string, unknown>): Marqueur[] {
  return [
    { nom: `verifieLe ${moteur.verifieLe}`, motif: new RegExp(`verifieLe(?:${Q})?\\s*[:=]\\s*${Q}${echapper(moteur.verifieLe)}${Q}`) },
    ...troisDe(moteur.regles.map((r) => r.id).filter((id) => id.length >= 24)).map((id) => ({ nom: `règle ${id}`, motif: entreGuillemets(id) })),
    ...troisDe(Object.keys(releves)).map((id) => ({ nom: `relevé ${id}`, motif: entreGuillemets(id) })),
  ];
}

/** Les extensions lues comme texte dans `dist/` (pages, morceaux JS, JSON, feuilles…) ; les images ne se lisent pas. */
const TEXTES = new Set(['.html', '.js', '.mjs', '.cjs', '.json', '.xml', '.txt', '.css', '.map', '.svg', '.webmanifest']);

/** Les fichiers texte d'un dossier de build, `[chemin depuis la racine (« /_astro/x.js »), texte]`, rangés par chemin. */
export function textesDeDist(dist: string): [string, string][] {
  return readdirSync(dist, { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile() && TEXTES.has(extname(f.name).toLowerCase()))
    .map((f) => join(f.parentPath, f.name))
    .map((chemin): [string, string] => [`/${relative(dist, chemin).split(sep).join('/')}`, readFileSync(chemin, 'utf8')])
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
}

/** Garde fermée : un refus par fichier qui porte un marqueur de la base. Garde ouverte : rien. */
export function refusDeTraces({ publiees, fichiers, marqueurs }: { publiees: boolean; fichiers: Iterable<[string, string]>; marqueurs: Marqueur[] }): string[] {
  if (publiees) return [];
  return [...fichiers]
    .filter(([, texte]) => marqueurs.some((m) => m.motif.test(texte)))
    .map(([chemin]) => chemin)
    .sort()
    .map((chemin) => `cotations : la base est dans ${chemin} alors que la publication est fermée`);
}
