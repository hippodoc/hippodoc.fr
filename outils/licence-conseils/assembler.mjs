#!/usr/bin/env node
/**
 * Assemble les fiches (`fiches/*.json`) dans `src/data/licenceConseils.ts`, après contrôle
 * (MIGRATION.md § 9.ia). Refuse d'écrire si :
 * - un champ manque ou n'a pas le bon type ; une région n'est pas dans REGIONS ; un slug est
 *   en double ou mal écrit ;
 * - un e-mail, un téléphone ou une URL d'une fiche n'apparaît dans aucun relevé (`releves/*.json`) :
 *   rien de ce qu'on affiche comme coordonnée ne doit venir d'ailleurs que d'un site officiel lu.
 *
 *   node outils/licence-conseils/assembler.mjs          # contrôle et écrit
 *   node outils/licence-conseils/assembler.mjs --sec    # contrôle seulement
 */
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = resolve(ici, '../..');
const sec = process.argv.includes('--sec');

const releves = readdirSync(join(ici, 'releves')).filter((f) => f.endsWith('.json')).map((f) => readFileSync(join(ici, 'releves', f), 'utf8')).join('\n');
const sansEspaces = (t) => t.replace(/[\s  .]/g, '');
const relevesTel = sansEspaces(releves);
const relevesBas = releves.toLowerCase();

const fiches = readdirSync(join(ici, 'fiches'))
  .filter((f) => f.endsWith('.json'))
  .sort()
  .flatMap((f) => JSON.parse(readFileSync(join(ici, 'fiches', f), 'utf8')));

const libLicence = readFileSync(join(racine, 'src/lib/licence-conseils.ts'), 'utf8');
const REGIONS = [...libLicence.matchAll(/^\s+'([^']+)',$/gm)].map((m) => m[1]);

const TEXTE = ['slug', 'ville', 'aVille', 'region', 'departement', 'duDepartement', 'nomConseil', 'site', 'envoi', 'action', 'verifieLe'];
const TEXTE_OU_NUL = ['pageLicence', 'email', 'formulaire', 'telephone', 'adresse', 'dateFin', 'delai', 'frais', 'renouvellement', 'docteurJunior', 'disponibilite'];
const ACTIONS = ['mail', 'monespace', 'courrier', 'rdv', 'page'];

const erreurs = [];
const vus = new Set();
for (const f of fiches) {
  const nom = f.slug ?? JSON.stringify(f).slice(0, 40);
  for (const k of TEXTE) if (typeof f[k] !== 'string' || !f[k].trim()) erreurs.push(`${nom} : ${k} manque`);
  for (const k of TEXTE_OU_NUL) if (!(f[k] === null || typeof f[k] === 'string')) erreurs.push(`${nom} : ${k} doit être un texte ou null`);
  for (const k of ['facs', 'aSavoir', 'sources']) if (!Array.isArray(f[k])) erreurs.push(`${nom} : ${k} doit être un tableau`);
  if (!(f.pieces === null || (Array.isArray(f.pieces) && f.pieces.length))) erreurs.push(`${nom} : pieces doit être une liste ou null`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug ?? '')) erreurs.push(`${nom} : slug mal écrit`);
  if (vus.has(f.slug)) erreurs.push(`${nom} : slug en double`);
  vus.add(f.slug);
  if (!REGIONS.includes(f.region)) erreurs.push(`${nom} : région inconnue « ${f.region} »`);
  if (!ACTIONS.includes(f.action)) erreurs.push(`${nom} : action inconnue « ${f.action} »`);
  if (f.action === 'mail' && !f.email) erreurs.push(`${nom} : action mail sans e-mail`);
  if (f.action === 'rdv' && !f.telephone) erreurs.push(`${nom} : action rdv sans téléphone`);
  if (f.action === 'courrier' && !f.formulaire) erreurs.push(`${nom} : action courrier sans questionnaire (prendre « page »)`);
  if (!f.facs?.length) erreurs.push(`${nom} : aucune faculté`);
  // Coordonnées : chacune doit venir d'un relevé.
  if (f.email && !relevesBas.includes(f.email.toLowerCase())) erreurs.push(`${nom} : e-mail absent des relevés (${f.email})`);
  if (f.telephone && !relevesTel.includes(sansEspaces(f.telephone))) erreurs.push(`${nom} : téléphone absent des relevés (${f.telephone})`);
  for (const u of [f.site, f.pageLicence, f.formulaire, ...(f.sources ?? [])].filter(Boolean)) {
    const sansFin = u.replace(/\/$/, '');
    if (!releves.includes(sansFin)) erreurs.push(`${nom} : URL absente des relevés (${u})`);
    if (!/^https:\/\//.test(u)) erreurs.push(`${nom} : URL non https (${u})`);
  }
  // Un texte affiché : pas de mot en anglais qui soit une classe Tailwind courante.
  const tout = JSON.stringify(f);
  for (const mot of [' flex', ' hidden', ' block ', ' table ', ' fixed', ' absolute', ' underline', ' contents']) if (tout.includes(mot)) erreurs.push(`${nom} : mot « ${mot.trim()} » (Tailwind)`);
}

console.log(`${fiches.length} fiches, ${fiches.reduce((n, f) => n + (f.facs?.length ?? 0), 0)} facultés`);
if (erreurs.length) {
  console.error(`✗ ${erreurs.length} erreur(s) :\n- ${erreurs.join('\n- ')}`);
  process.exit(1);
}
console.log('✓ fiches valides, coordonnées toutes présentes dans les relevés');
if (sec) process.exit(0);

const cible = join(racine, 'src/data/licenceConseils.ts');
const source = readFileSync(cible, 'utf8');
const debut = source.indexOf('export const CONSEILS_LICENCE');
if (debut < 0) throw new Error('CONSEILS_LICENCE introuvable');
const tri = [...fiches].sort((a, b) => a.ville.localeCompare(b.ville, 'fr'));
writeFileSync(cible, `${source.slice(0, debut)}export const CONSEILS_LICENCE: ConseilLicence[] = ${JSON.stringify(tri, null, 2)};\n`);
console.log(`✓ écrit : src/data/licenceConseils.ts (${tri.length} conseils)`);
