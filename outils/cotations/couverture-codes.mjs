#!/usr/bin/env node
/**
 * Cotations (plan 3, tâche 2 ; MIGRATION.md § 9.iy) : la liste des codes de la page des tarifs d'ameli
 * (`ameli-tarifs-mg` au registre), tirée du PDF enregistré, pour la garde de couverture
 * (`test/couverture.test.mjs` : chaque code de la page a un verdict dans `couverture.md`).
 *
 *   node outils/cotations/couverture-codes.mjs          # écrit couverture-codes.json
 *   node outils/cotations/couverture-codes.mjs --sec    # n'écrit rien ; sortie 1 si le fichier n'est pas à jour
 *
 * La lecture : `pdftotext -layout` (poppler), puis chaque ligne qui commence par un code suivi de « : »
 * (« G : », « APC (ou APV à domicile) : », « IC, ICS : », « CP 0,8 : », « TC 2 : »), et la ligne « Z pour les
 * stomatologistes » (la seule sans « : »). Un code qui revient (CS, TCS, MN, ID…) n'est compté qu'une fois.
 * Déterministe : même PDF, même liste. Le fichier écrit porte l'empreinte du PDF lu : l'essai refuse une liste
 * tirée d'un autre fichier que celui du registre. Une nouvelle page des tarifs (contrôle mensuel,
 * `controle-mensuel.md`) : la ranger au registre, relancer ce script, donner un verdict à chaque code nouveau.
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = dirname(fileURLToPath(import.meta.url));
export const DOCUMENT = 'ameli-tarifs-mg';
export const SORTIE = join(ICI, 'couverture-codes.json');

/** Les codes d'un texte tiré par `pdftotext -layout`, dans l'ordre de la page, sans doublon. */
export function codesDuTexte(texte) {
  const codes = [];
  const ajoute = (c) => { if (!codes.includes(c)) codes.push(c); };
  for (const ligne of texte.split('\n')) {
    const m = ligne.match(/^\s*([A-Z][A-Z0-9]*)((?:, [A-Z][A-Z0-9]*)*)(?: (?:\d,\d|\d))?(?: \(ou ([A-Z]+) à domicile\))? :/);
    if (m) {
      ajoute(m[1]);
      for (const c of m[2].split(',').map((x) => x.trim()).filter(Boolean)) ajoute(c);
      if (m[3]) ajoute(m[3]);
    } else if (/^\s*Z pour les stomatologistes/.test(ligne)) ajoute('Z');
  }
  return codes;
}

/** Les verdicts admis dans `couverture.md`. */
export const VERDICTS = ['dans la base', 'à ajouter', 'hors champ'];

/**
 * Les lignes du tableau de `couverture.md` : `| Code | Verdict | Ce que dit le texte | Source | Remarque |`.
 * Rend `{ lignes: Map<code, { verdict, texte, source, remarque }>, erreurs }`.
 */
export function lireCouverture(md) {
  const lignes = new Map();
  const erreurs = [];
  for (const brute of md.split('\n')) {
    const m = brute.match(/^\|\s*([A-Z][A-Z0-9]*)\s*\|(.*)\|\s*$/);
    if (!m) continue;
    const [verdict, texte, source, remarque = ''] = m[2].split('|').map((x) => x.trim());
    const code = m[1];
    if (lignes.has(code)) erreurs.push(`couverture.md : le code ${code} a deux lignes`);
    else lignes.set(code, { verdict, texte, source, remarque });
  }
  return { lignes, erreurs };
}

/**
 * Les écarts entre la liste des codes de la page des tarifs, `couverture.md` et la base : un code sans ligne,
 * un verdict inconnu, une ligne sans texte cité ou sans source, un code « dans la base » absent de la base, un
 * code de la base marqué autrement.
 */
export function ecartsDeCouverture({ codes, md, codesDeLaBase }) {
  const { lignes, erreurs } = lireCouverture(md);
  const ecarts = [...erreurs];
  const base = new Set(codesDeLaBase);
  for (const code of codes) {
    const l = lignes.get(code);
    if (!l) { ecarts.push(`couverture.md : le code ${code} de la page des tarifs n'a pas de verdict`); continue; }
    if (!VERDICTS.includes(l.verdict)) ecarts.push(`couverture.md : verdict inconnu « ${l.verdict} » pour ${code} (${VERDICTS.join(', ')})`);
    if (!l.texte || !l.source) ecarts.push(`couverture.md : ${code} sans texte cité ou sans source`);
    if (l.verdict === 'dans la base' && !base.has(code)) ecarts.push(`couverture.md : ${code} est « dans la base », mais la base ne l'a pas`);
    if (l.verdict !== 'dans la base' && base.has(code)) ecarts.push(`couverture.md : ${code} est dans la base, mais marqué « ${l.verdict} »`);
  }
  for (const code of lignes.keys()) if (!codes.includes(code)) ecarts.push(`couverture.md : ${code} n'est pas un code de la page des tarifs`);
  return ecarts;
}

/** La liste à écrire, lue dans le PDF du registre. */
export function listeDuRegistre() {
  const registre = JSON.parse(readFileSync(join(ICI, 'sources', 'index.json'), 'utf8'));
  const doc = registre.find((d) => d.id === DOCUMENT);
  const chemin = join(ICI, 'sources', doc.fichier);
  const empreinte = createHash('sha256').update(readFileSync(chemin)).digest('hex');
  const texte = execFileSync('pdftotext', ['-layout', chemin, '-'], { encoding: 'utf8' });
  return { document: DOCUMENT, version: doc.version, empreinte, codes: codesDuTexte(texte) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  if (args.some((a) => a !== '--sec')) { console.error('option inconnue'); process.exit(2); }
  const texte = `${JSON.stringify(listeDuRegistre(), null, 2)}\n`;
  if (args.includes('--sec')) {
    let actuel = '';
    try { actuel = readFileSync(SORTIE, 'utf8'); } catch { /* absent */ }
    if (actuel !== texte) { console.error('couverture-codes.json n\'est pas à jour : node outils/cotations/couverture-codes.mjs'); process.exit(1); }
    console.log('couverture-codes.json à jour');
  } else {
    writeFileSync(SORTIE, texte);
    console.log(`couverture-codes.json : ${JSON.parse(texte).codes.length} codes`);
  }
}
