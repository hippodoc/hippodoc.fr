/**
 * Compare deux dossiers de build (`dist/`), fichier par fichier : la preuve qu'un changement ne touche que ce
 * qu'il doit toucher (plan 3 des cotations, tâche 6 ; CLAUDE.md, « Changements datés » et « Vérification avant
 * push »).
 *
 *   node scripts/comparer-builds.mjs <avant> <apres> [--sans=fil] [--renommes]
 *
 * Sans option : tout fichier ajouté, retiré ou différent (octet pour octet) est une différence.
 * `--sans=<blocs>` (liste séparée par des virgules, `BLOCS` plus bas) : retire ces blocs des deux côtés de
 *   chaque page avant de comparer, et liste les pages dont seuls ces blocs changent, avec leur texte avant et
 *   après. Aujourd'hui `fil` : le fil d'Ariane à l'écran (`<nav aria-label="Fil d'Ariane">…</nav>`) et les
 *   blocs JSON-LD `BreadcrumbList`. La tâche du menu y ajoutera l'en-tête et le pied (une entrée de `BLOCS`).
 * `--renommes` : un fichier de `_astro/` dont seule l'empreinte du nom change (`guide.AbC123xy.css` →
 *   `guide.ZyX987ab.css`) est apparié à son ancien nom et signalé (contenu identique ou changé) ; une page
 *   qui ne diffère que par ces noms n'est pas une différence.
 * Sortie 1 s'il reste une différence que les options n'expliquent pas.
 *
 * ⚠️ Angle mort : un bloc retiré l'est en entier. Ce script prouve que RIEN D'AUTRE ne change ; il ne dit pas
 * que le bloc retiré est juste. Le contenu du fil se vérifie par `verify-site.mjs` (« 4 unvicies » : maillons,
 * positions, adresses ; § 9.in) et se lit dans la liste avant / après que ce script imprime. Un nouveau bloc
 * aura besoin du même contrôle de son contenu.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/** Les blocs qu'on peut retirer : un nom, et une fonction qui rend la page sans eux. */
const LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const NAV_FIL = /<nav aria-label="Fil d(?:'|&#39;|&#x27;)Ariane"[^>]*>[\s\S]*?<\/nav>/g;
const BLOCS = {
  fil: {
    retirer: (h) => h.replace(NAV_FIL, '').replace(LD, (m, j) => { try { return JSON.parse(j)['@type'] === 'BreadcrumbList' ? '' : m; } catch { return m; } }),
    decrire: (h) => {
      const ecran = h.match(NAV_FIL)?.[0]?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() ?? '(pas de fil à l’écran)';
      const ld = [...h.matchAll(LD)].map(([, j]) => { try { return JSON.parse(j); } catch { return null; } }).find((b) => b?.['@type'] === 'BreadcrumbList');
      const schema = ld ? ld.itemListElement.map((e) => `${e.position}. ${e.name} → ${e.item}`).join(' | ') : '(pas de BreadcrumbList)';
      const liens = [...(h.match(NAV_FIL)?.[0] ?? '').matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).join(' ');
      return [['écran', ecran], ['liens', liens || '(aucun)'], ['schéma', schema]];
    },
  },
};

const args = process.argv.slice(2);
const [avant, apres] = args.filter((a) => !a.startsWith('--'));
if (!avant || !apres) { console.error('usage : node scripts/comparer-builds.mjs <avant> <apres> [--sans=fil] [--renommes]'); process.exit(2); }
const sans = (args.find((a) => a.startsWith('--sans='))?.slice(7).split(',').filter(Boolean)) ?? [];
for (const b of sans) if (!BLOCS[b]) { console.error(`bloc inconnu : ${b} (connus : ${Object.keys(BLOCS).join(', ')})`); process.exit(2); }
const renommes = args.includes('--renommes');

const fichiers = (d) => new Set(readdirSync(d, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => relative(d, join(f.parentPath, f.name)).split(sep).join('/')));
const A = fichiers(avant), B = fichiers(apres);

// Les fichiers de _astro/ dont seule l'empreinte change : appariés par nom sans empreinte, s'il n'y a qu'un candidat de chaque côté.
const EMPREINTE = /^(_astro\/.+)\.[A-Za-z0-9_-]{8}\.([a-z0-9]+)$/;
const cle = (f) => f.match(EMPREINTE)?.slice(1).join('.*.') ?? null;
const paires = new Map(); // ancien → nouveau
if (renommes) {
  const seuls = (X, Y) => [...X].filter((f) => !Y.has(f) && cle(f));
  const parCle = (l) => l.reduce((m, f) => m.set(cle(f), [...(m.get(cle(f)) ?? []), f]), new Map());
  const a = parCle(seuls(A, B)), b = parCle(seuls(B, A));
  for (const [k, l] of a) if (l.length === 1 && b.get(k)?.length === 1) paires.set(l[0], b.get(k)[0]);
}
const nouveaux = new Set(paires.values());
const avecNouveauxNoms = (t) => { for (const [x, y] of paires) t = t.split(x.replace(/^_astro\//, '')).join(y.replace(/^_astro\//, '')); return t; };

let echecs = 0;
const blocsChanges = [];
let parNoms = 0;
for (const [x, y] of paires) {
  const memes = readFileSync(join(avant, x)).equals(readFileSync(join(apres, y)));
  console.log(`renommé : ${x} → ${y} (contenu ${memes ? 'identique' : 'changé'})`);
}
for (const f of [...new Set([...A, ...B])].sort()) {
  if (paires.has(f) || nouveaux.has(f)) continue;
  if (!A.has(f) || !B.has(f)) { console.log(`${A.has(f) ? 'retiré' : 'ajouté'} : ${f}`); echecs++; continue; }
  const a = readFileSync(join(avant, f)), b = readFileSync(join(apres, f));
  if (a.equals(b)) continue;
  const texte = /\.(html|xml|txt|json|css|js|mjs|webmanifest|svg)$/.test(f);
  if (!texte) { console.log(`diffère : ${f}`); echecs++; continue; }
  const ta = avecNouveauxNoms(a.toString('utf8')), tb = b.toString('utf8');
  if (ta === tb) { parNoms++; continue; }
  const net = (t) => sans.reduce((h, n) => BLOCS[n].retirer(h), t);
  if (sans.length && f.endsWith('.html') && net(ta) === net(tb)) { blocsChanges.push(f); continue; }
  console.log(`diffère${sans.length ? ` hors de ${sans.join(', ')}` : ''} : ${f}`);
  echecs++;
}
for (const f of blocsChanges) {
  const ha = avecNouveauxNoms(readFileSync(join(avant, f), 'utf8')), hb = readFileSync(join(apres, f), 'utf8');
  console.log(`\n${f}`);
  for (const n of sans) {
    const da = BLOCS[n].decrire(ha), db = BLOCS[n].decrire(hb);
    da.forEach(([nom, v], i) => { if (v !== db[i][1]) console.log(`  ${nom.padEnd(6)} avant : ${v}\n  ${nom.padEnd(6)} après : ${db[i][1]}`); });
  }
}
console.log(`\n${new Set([...A, ...B]).size} fichiers comparés ; ${paires.size} renommé(s) ; ${parNoms} page(s) ou fichier(s) qui ne diffèrent que par ces noms ; ${sans.length ? `${blocsChanges.length} page(s) dont seuls changent : ${sans.join(', ')} ; ` : ''}${echecs} différence(s) non expliquée(s)`);
process.exit(echecs ? 1 : 0);
