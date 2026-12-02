#!/usr/bin/env node
/**
 * Les pages des conseils ont-elles changé depuis le relevé ? (MIGRATION.md § 9.ia)
 * Lit la page licence de chaque conseil (sinon son site), en garde le texte, et le compare à
 * l'empreinte enregistrée dans `empreintes.json`. Une page changée, introuvable ou qui ne
 * répond plus : sa fiche est à relire (relevé, puis `assembler.mjs`).
 *
 *   node outils/licence-conseils/controle-pages.mjs         # compare
 *   node outils/licence-conseils/controle-pages.mjs --maj   # enregistre les empreintes du jour
 *
 * À lancer chaque mois, et sans faute en octobre (renouvellements du 30 novembre).
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const source = readFileSync(resolve(ici, '../../src/data/licenceConseils.ts'), 'utf8');
const conseils = JSON.parse(source.slice(source.indexOf('= [') + 2).replace(/;\s*$/, ''));
const fichier = join(ici, 'empreintes.json');
const avant = existsSync(fichier) ? JSON.parse(readFileSync(fichier, 'utf8')) : {};
const maj = process.argv.includes('--maj');

const texte = (html) =>
  html
    .replace(/<(script|style|noscript)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const apres = {};
let changes = 0;
for (const c of conseils) {
  const url = c.pageLicence ?? c.site;
  let etat;
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (verification de liens)' }, signal: AbortSignal.timeout(20000) });
    etat = r.ok ? createHash('sha1').update(texte(await r.text())).digest('hex').slice(0, 16) : `HTTP ${r.status}`;
  } catch (e) {
    etat = `injoignable (${e.cause?.code ?? e.name})`;
  }
  apres[c.slug] = { url, etat };
  const prec = avant[c.slug];
  const change = !prec || prec.url !== url || prec.etat !== etat;
  if (change) changes++;
  console.log(`${change ? '✗' : '✓'} ${c.slug.padEnd(26)} ${etat}${prec && change ? ` (avant : ${prec.etat})` : ''}  ${url}`);
}
if (maj) {
  writeFileSync(fichier, `${JSON.stringify(apres, null, 2)}\n`);
  console.log(`empreintes enregistrées (${conseils.length})`);
} else {
  console.log(changes ? `${changes} page(s) à relire` : 'aucune page changée');
  process.exit(changes ? 1 : 0);
}
