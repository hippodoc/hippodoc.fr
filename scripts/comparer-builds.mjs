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
 *   blocs JSON-LD `BreadcrumbList` ; `entete` : `<header class="hd">` entier (barre, liste « Outils gratuits »,
 *   tiroir) ; `pied` : `<footer class="ft">` entier. Pour ces deux-là, la liste avant / après dit les liens
 *   (adresse, `data-ph`, libellé).
 * `--renommes` : un fichier de `_astro/` dont seule l'empreinte du nom change (`guide.AbC123xy.css` →
 *   `guide.ZyX987ab.css`) est apparié à son ancien nom et signalé (contenu identique ou changé) ; une page
 *   qui ne diffère que par ces noms n'est pas une différence.
 * Sortie 1 s'il reste une différence que les options n'expliquent pas.
 *
 * ⚠️ Angle mort : un bloc retiré l'est en entier. Ce script prouve que RIEN D'AUTRE ne change ; il ne dit pas
 * que le bloc retiré est juste. Le contenu du fil se vérifie par `verify-site.mjs` (« 4 unvicies » : maillons,
 * positions, adresses ; § 9.in), celui de l'en-tête et du pied par « 4 quater bis » (`MESURE_ENTETE_PIED`, les
 * mêmes liens sur toutes les pages) et « 4 novodecies » ; tous se lisent dans la liste avant / après que ce
 * script imprime. Un nouveau bloc aura besoin du même contrôle de son contenu.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

/** Les blocs qu'on peut retirer : un nom, et une fonction qui rend la page sans eux. */
const LD = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const NAV_FIL = /<nav aria-label="Fil d(?:'|&#39;|&#x27;)Ariane"[^>]*>[\s\S]*?<\/nav>/g;
const ENTETE = /<header\b[^>]*\sclass="hd\b[^"]*"[\s\S]*?<\/header>/g;
const PIED = /<footer\b[^>]*\sclass="ft\b[^"]*"[\s\S]*?<\/footer>/g;
/** Les liens d'un bloc : adresse, `data-ph`, libellé (texte sans balises). */
const liensDe = (bloc) => [...bloc.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)]
  .map(([, at, t]) => `${at.match(/\shref="([^"]*)"/)?.[1] ?? ''} [${at.match(/\sdata-ph="([^"]*)"/)?.[1] ?? ''}] ${t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()}`);
const blocDeLiens = (motif) => ({
  retirer: (h) => h.replace(motif, ''),
  texte: (h) => h.match(motif)?.join('\n') ?? '',
  decrire: (h) => {
    const a = liensDe(h.match(motif)?.[0] ?? '');
    return [['liens', `${a.length} : ${a.join(' ; ')}`]];
  },
  // Avant / après en clair : les liens retirés et ajoutés, chacun avec le lien qui le suit (sa place).
  ecart: (ha, hb) => {
    const a = liensDe(ha.match(motif)?.[0] ?? ''), b = liensDe(hb.match(motif)?.[0] ?? '');
    const lignes = [`${a.length} → ${b.length} liens`];
    const multi = (l) => l.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map());
    const ma = multi(a), mb = multi(b);
    b.forEach((x, i) => { if ((ma.get(x) ?? 0) < (mb.get(x) ?? 0)) { lignes.push(`+ ${x}   (avant : ${b[i + 1] ?? 'fin'})`); mb.set(x, mb.get(x) - 1); } });
    a.forEach((x) => { if ((mb.get(x) ?? 0) < (ma.get(x) ?? 0)) { lignes.push(`- ${x}`); ma.set(x, ma.get(x) - 1); } });
    const memeOrdre = a.filter((x) => b.includes(x)).join('\n') === b.filter((x) => a.includes(x)).join('\n');
    lignes.push(memeOrdre ? 'les autres liens : mêmes, dans le même ordre' : 'ATTENTION : les autres liens ont changé d’ordre');
    return lignes.join('\n    ');
  },
});
const BLOCS = {
  /* L'en-tête du site (Header.astro : barre, liste « Outils gratuits », tiroir) et le pied (Footer.astro, sans
     le micro-script du tiroir, qui le suit et ne se modifie pas). Tâche 7 du plan 3 : le menu. */
  entete: blocDeLiens(ENTETE),
  pied: blocDeLiens(PIED),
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
// Le même changement sur plusieurs pages (l'en-tête, le pied) s'imprime une fois, avec ses pages.
const changements = new Map();
for (const f of blocsChanges) {
  const ha = avecNouveauxNoms(readFileSync(join(avant, f), 'utf8')), hb = readFileSync(join(apres, f), 'utf8');
  for (const n of sans) {
    if (BLOCS[n].ecart) {
      if (BLOCS[n].texte(ha) === BLOCS[n].texte(hb)) continue;
      const cle = `  ${n} : ${BLOCS[n].ecart(ha, hb)}`;
      changements.set(cle, [...(changements.get(cle) ?? []), f]);
      continue;
    }
    const da = BLOCS[n].decrire(ha), db = BLOCS[n].decrire(hb);
    const texte = da.flatMap(([nom, v], i) => (v !== db[i][1] ? [`  ${n} · ${nom} avant : ${v}\n  ${n} · ${nom} après : ${db[i][1]}`] : [])).join('\n');
    if (texte) changements.set(texte, [...(changements.get(texte) ?? []), f]);
  }
}
for (const [texte, pages] of changements) {
  console.log(`\n${pages.length} page(s) : ${pages.length > 6 ? `${pages.slice(0, 3).join(', ')} … ${pages.at(-1)}` : pages.join(', ')}\n${texte}`);
}
console.log(`\n${new Set([...A, ...B]).size} fichiers comparés ; ${paires.size} renommé(s) ; ${parNoms} page(s) ou fichier(s) qui ne diffèrent que par ces noms ; ${sans.length ? `${blocsChanges.length} page(s) dont seuls changent : ${sans.join(', ')} ; ` : ''}${echecs} différence(s) non expliquée(s)`);
process.exit(echecs ? 1 : 0);
