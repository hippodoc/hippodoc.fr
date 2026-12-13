/**
 * Cotations (MIGRATION.md § 9.ir, § 9.iv ; plan 2, tâche 2 et relecture finale) : la garde de publication
 * (arrêt B). Deux conditions, distinctes : la VALIDATION (le propriétaire a validé les cas courants,
 * `outils/cotations/cas/*.json`, `courant: true`, `valideParMedecin: { le: 'AAAA-MM-JJ' }`, feuille
 * `docs/cotations/validation-cas-courants.html`) et la PUBLICATION (`PUBLICATION_COTATIONS`, une date que le
 * propriétaire pose quand il a relu la liste « Ce qui reste au propriétaire » de § 9.iv ; `null` tant qu'il
 * ne l'a pas fait). Les pages se publient (construites, indexées, au sitemap) seulement quand les deux sont là
 * et que la date est atteinte le jour de la construction (`DATE_DU_RENDU`).
 *
 * `COTATIONS_APERCU=1` dans l'environnement du build les construit sans les publier (page de travail :
 * `noindex`, hors sitemap, « en préparation » dans `/outils` et absentes de `llms.txt`) ; ignoré quand
 * `VERCEL_ENV` vaut « production ».
 *
 * `etatDePublication()` : « fermee », « apercu » ou « publiee » ; `cotationsPubliees()` : les pages se
 * construisent (aperçu ou publication) ; `cotationsIndexees()` : elles sont publiées. Seul le build les
 * appelle (`getStaticPaths`, astro.config.mjs…), jamais l'îlot. `refusDePublication()` : le contrôle de
 * `scripts/verify-site.mjs` (« cotations : publication »), sur l'inventaire du build.
 *
 * Le dossier des cas se lit depuis le répertoire de travail (`process.cwd()`) : `astro build` et
 * `verify-site.mjs` se lancent à la racine du dépôt, et le module, mis en paquet par Astro, ne sait plus
 * où il était.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';

export const DOSSIER_DES_CAS = join(process.cwd(), 'outils/cotations/cas');

/**
 * La date de publication des cotations (« AAAA-MM-JJ »), que le propriétaire pose quand les 56 cas courants
 * sont validés et qu'il a relu la liste de § 9.iv (CLAUDE.md, « Les cotations ») ; `null` : pas de
 * publication. Une date à venir garde les pages fermées jusqu'à ce jour-là (date de la construction).
 * Posée le 13 décembre 2026, décision du propriétaire (MIGRATION.md § 9.iv).
 */
export const PUBLICATION_COTATIONS: string | null = '2026-12-13';

/**
 * La date de la construction (« AAAA-MM-JJ », UTC), lue une fois : celle que montrent les pages des
 * cotations (tableau du moyeu, exemples des pages d'actes) et celle à laquelle se compare
 * `PUBLICATION_COTATIONS`. Les deux pages la partagent (une seule horloge par module).
 */
export const DATE_DU_RENDU: string = new Date().toISOString().slice(0, 10);

/** Une date « AAAA-MM-JJ » qui existe au calendrier. */
export function estDateIso(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const [a, m, j] = v.split('-').map(Number);
  const d = new Date(Date.UTC(a, m - 1, j));
  return d.getUTCFullYear() === a && d.getUTCMonth() === m - 1 && d.getUTCDate() === j;
}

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

/** Les cas courants du dossier, et combien portent une date de validation « AAAA-MM-JJ » qui existe. */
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
      if (estDateIso(le)) valides++;
    }
  }
  return { courants, valides };
}

export type EtatDePublication = 'fermee' | 'apercu' | 'publiee';

export interface OptionsDePublication {
  /** La date de publication (défaut : `PUBLICATION_COTATIONS`). */
  publication?: string | null;
  /** Le jour de la construction (défaut : `DATE_DU_RENDU`). */
  aujourdhui?: string;
}

/**
 * L'état des pages des cotations :
 * - « publiee » : au moins `COURANTS_MINIMUM` cas courants, tous validés à une date « AAAA-MM-JJ », ET
 *   `publication` posée et atteinte (`publication <= aujourdhui`) ;
 * - « apercu » : sinon, si `env.COTATIONS_APERCU` vaut exactement « 1 » et que `env.VERCEL_ENV` n'est pas
 *   « production » ;
 * - « fermee » : sinon.
 * Une date de publication mal écrite arrête la construction (jamais un « non » silencieux).
 */
export function etatDePublication(
  env: Record<string, string | undefined> = process.env,
  dossier: string = DOSSIER_DES_CAS,
  { publication = PUBLICATION_COTATIONS, aujourdhui = DATE_DU_RENDU }: OptionsDePublication = {},
): EtatDePublication {
  if (publication !== null && !estDateIso(publication)) {
    throw new Error(`cotations : PUBLICATION_COTATIONS (${publication}) n'est pas une date AAAA-MM-JJ (src/lib/cotations/publication.ts)`);
  }
  const { courants, valides } = etatDesCas(dossier);
  const validees = courants >= COURANTS_MINIMUM && valides === courants;
  if (validees && publication !== null && publication <= aujourdhui) return 'publiee';
  if (env.COTATIONS_APERCU === '1' && env.VERCEL_ENV !== 'production') return 'apercu';
  return 'fermee';
}

/** Les pages des cotations se construisent-elles ? Oui en aperçu et une fois publiées. */
export function cotationsPubliees(env: Record<string, string | undefined> = process.env, dossier: string = DOSSIER_DES_CAS, options: OptionsDePublication = {}): boolean {
  return etatDePublication(env, dossier, options) !== 'fermee';
}

/** Les pages des cotations sont-elles publiées (indexées, au sitemap, en ligne dans `/outils`) ? */
export function cotationsIndexees(env: Record<string, string | undefined> = process.env, dossier: string = DOSSIER_DES_CAS, options: OptionsDePublication = {}): boolean {
  return etatDePublication(env, dossier, options) === 'publiee';
}

/** Le contrôle du compte, pour `verify-site.mjs` : moins de `COURANTS_MINIMUM` cas courants est une faute, garde ouverte ou non. */
export function refusDuCompte({ courants }: EtatDesCas): string[] {
  return courants < COURANTS_MINIMUM
    ? [`cotations : ${courants} cas courants, au moins ${COURANTS_MINIMUM} attendus (un cas courant ne se retire pas, et ne repasse pas à courant: false : CLAUDE.md, « Les cotations »)`]
    : [];
}

/**
 * Le contrôle de `verify-site.mjs`. `sitemap` : les chemins du sitemap (« /outils/cotations ») ;
 * `fichiers` : les fichiers de `dist/` (« /outils/cotations/index.html »). Garde fermée (`publiees` faux) :
 * toute adresse qui commence par /outils/cotations, au sitemap ou dans dist/, est refusée. Aperçu
 * (`publiees` vrai, `indexees` faux) : aucune au sitemap. Publiées (`indexees`, par défaut `publiees`) :
 * chaque page construite sous /outils/cotations est au sitemap. Rend les refus, préfixés « cotations : ».
 */
export function refusDePublication({ publiees, indexees = publiees, sitemap, fichiers }: { publiees: boolean; indexees?: boolean; sitemap: Iterable<string>; fichiers: Iterable<string> }): string[] {
  const dessous = (chemin: string) => chemin.startsWith(PREFIXE);
  const auSitemap = [...sitemap].filter(dessous).sort();
  const construits = [...fichiers].filter(dessous).sort();
  if (!publiees) {
    const refus: string[] = [];
    if (auSitemap.length > 0) refus.push(`cotations : ${auSitemap.length} adresse(s) au sitemap (${auSitemap.join(', ')}) : ${MESSAGE_PUBLICATION}`);
    if (construits.length > 0) refus.push(`cotations : ${construits.length} fichier(s) dans dist/ (${construits.join(', ')}) : ${MESSAGE_PUBLICATION}`);
    return refus;
  }
  if (!indexees) {
    return auSitemap.length > 0 ? [`cotations : aperçu, ${auSitemap.length} adresse(s) au sitemap (${auSitemap.join(', ')}) : un aperçu reste hors du sitemap`] : [];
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
