/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : ce que l'îlot reçoit de la base (ilot.ts) et le
 * greffon qui le sert (`gardeDeLaBase`) : aucune règle, aucune condition, aucun relevé dans le navigateur ; la base
 * elle-même refusée côté navigateur ; le premier calcul fait côté serveur seulement. Puis le contrôle de verify-site
 * (`refusDuClient`) et, s'il y a un build, le `dist/` du dernier build.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { ILOT_VIDE, pourLIlot } from '../ilot.ts';
import { codesDesActes, chercherActes, rechercheRapide } from '../recherche.ts';
import { datesPrevues, signauxDeDate } from '../dates.ts';
import { gardeDeLaBase, ILOT_VIRTUEL, marqueursDeLaBase, MARQUEUR_DES_CONDITIONS, PREMIER_CALCUL_VIRTUEL, refusDuClient, textesDeDist } from '../publication.ts';
import { SITUATIONS } from '../../../data/cotations/situations.ts';
import type { Base } from '../types.ts';

const MOTEUR = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8')) as Omit<Base, 'releves'>;
const RELEVES = JSON.parse(readFileSync('src/data/cotations/releves.json', 'utf8'));
const MARQUEURS = marqueursDeLaBase(MOTEUR, RELEVES);
const ILOT = pourLIlot(MOTEUR);

test('îlot : ni règle, ni condition, ni relevé ; les questions et les codes de la base', () => {
  const texte = JSON.stringify(ILOT);
  assert.deepEqual(Object.keys(ILOT).sort(), ['codes', 'codesDesActes', 'datesPrevues', 'questions']);
  assert.deepEqual(refusDuClient({ fichiers: [['/_astro/ilot.js', texte]], marqueurs: MARQUEURS }), []);
  for (const id of Object.keys(RELEVES)) assert.ok(!texte.includes(`"${id}"`), `relevé ${id}`);
  for (const r of MOTEUR.regles) assert.ok(!texte.includes(`"${r.id}"`), `règle ${r.id}`);
  assert.deepEqual(ILOT.questions.map((q) => q.id), MOTEUR.questions.map((q) => q.id));
  assert.ok(ILOT.questions.every((q) => q.sources.length === 0));
  assert.deepEqual(ILOT.codes, MOTEUR.codes.map((c) => ({ code: c.code, libelle: c.libelle })));
  assert.deepEqual(ILOT.codesDesActes, codesDesActes(MOTEUR));
  assert.deepEqual(ILOT.datesPrevues, datesPrevues(MOTEUR));
  // Le poids, compressé : ce que l'îlot reçoit à la place de moteur.json.
  const octets = gzipSync(texte, { level: 9 }).length;
  assert.ok(octets < 20_000, `${octets} octets en gzip -9`);
});

test('îlot : la recherche et les signaux de date rendent la même chose qu\'avec la base entière', () => {
  for (const t of ['ecg', 'sortie', 'bilan prév', 'suture', 'MSH', 'DEQP003', 'garde', 'nuit', 'VG', 'C2S', 'SAS', 'enfant', 'mdph', 'xyz']) {
    assert.deepEqual(chercherActes(ILOT, t), chercherActes(MOTEUR, t), t);
    assert.deepEqual(rechercheRapide(ILOT, SITUATIONS, t), rechercheRapide(MOTEUR, SITUATIONS, t), t);
  }
  for (const [date, jour] of [['2026-03-02', '2026-12-14'], ['2027-03-01', '2027-03-01'], ['2025-12-31', '2026-12-14']]) {
    assert.deepEqual(signauxDeDate({ verifieLe: MOTEUR.verifieLe, datesPrevues: ILOT.datesPrevues }, date, jour), signauxDeDate(MOTEUR, date, jour));
  }
});

test('garde : le greffon sert l\'îlot (vide garde fermée), refuse la base au navigateur, calcule le premier calcul côté serveur seulement', () => {
  const ouverte = gardeDeLaBase(true, () => ILOT);
  const fermee = gardeDeLaBase(false, () => ILOT);
  const moteur = '/depot/src/data/cotations/moteur.json';
  const releves = '/depot/src/data/cotations/releves.json?import';
  // Les deux modules virtuels.
  const idIlot = ouverte.resolveId(ILOT_VIRTUEL);
  const idCalcul = ouverte.resolveId(PREMIER_CALCUL_VIRTUEL);
  assert.ok(idIlot?.startsWith('\0') && idCalcul?.startsWith('\0'));
  assert.equal(ouverte.resolveId('react'), null);
  const lire = (module: string | null) => JSON.parse(String(module).replace(/^export default /, '').replace(/;$/, ''));
  assert.deepEqual(lire(ouverte.load(idIlot as string, { ssr: false })), ILOT);
  assert.deepEqual(lire(fermee.load(idIlot as string, { ssr: false })), ILOT_VIDE);
  // La base, importée par un module du navigateur : la construction s'arrête, garde ouverte ou fermée.
  for (const g of [ouverte, fermee]) {
    assert.throws(() => g.load(moteur, { ssr: false }), /importé par un module du navigateur/);
    assert.throws(() => g.load(releves, { ssr: false }), /importé par un module du navigateur/);
  }
  // Côté serveur : la vraie base garde ouverte, une base vide garde fermée.
  assert.equal(ouverte.load(moteur, { ssr: true }), null);
  assert.deepEqual(JSON.parse(String(fermee.load(moteur, { ssr: true }))), { verifieLe: '', questions: [], codes: [], regles: [] });
  // Le premier calcul : `null` dans le navigateur, le moteur côté serveur.
  assert.match(String(ouverte.load(idCalcul as string, { ssr: false })), /return null/);
  const serveur = String(ouverte.load(idCalcul as string, { ssr: true }));
  assert.match(serveur, /import moteur from ".*src\/data\/cotations\/moteur\.json"/);
  assert.match(serveur, /calculer\(moteur, \{ reponses \}\)/);
});

test('verify-site : refusDuClient lit les morceaux JS et les JSON, pas les pages ; la forme d\'une condition suffit', () => {
  const regle = MOTEUR.regles.find((r) => r.id.length >= 24 && MARQUEURS.some((m) => m.nom === `règle ${r.id}`)) as { id: string };
  const fuite = `const r={id:"${regle.id}"};`;
  assert.equal(refusDuClient({ fichiers: [['/_astro/Assistant.x.js', fuite]], marqueurs: MARQUEURS }).length, 1);
  assert.equal(refusDuClient({ fichiers: [['/outils/cotations/index.html', fuite]], marqueurs: MARQUEURS }).length, 0);
  assert.equal(refusDuClient({ fichiers: [['/donnees.json', JSON.stringify(RELEVES)]], marqueurs: MARQUEURS }).length, 1);
  for (const condition of ['si:{q:"age",egal:"x"}', '"si":{"tous":[]}', 'si: { non: {} }', '\\"si\\":{\\"q\\":\\"lieu\\"']) {
    assert.ok(MARQUEUR_DES_CONDITIONS.motif.test(condition), condition);
    assert.equal(refusDuClient({ fichiers: [['/_astro/a.js', condition]], marqueurs: [] }).length, 1, condition);
  }
  for (const propre of ['if(si){q()}', 'const si = { quand: 1 }', 'aussi:{q:1}']) assert.equal(refusDuClient({ fichiers: [['/_astro/a.js', propre]], marqueurs: MARQUEURS }).length, 0, propre);
  // Un faux dist/ : la page qui écrit le résultat du build passe, le morceau qui porte la base non.
  const d = mkdtempSync(join(tmpdir(), 'cotations-client-'));
  mkdirSync(join(d, '_astro'));
  writeFileSync(join(d, 'index.html'), `<script type="application/json">${JSON.stringify({ sources: Object.keys(RELEVES).slice(0, 3) })}</script>`);
  writeFileSync(join(d, '_astro', 'Assistant.js'), `export default ${JSON.stringify(MOTEUR)}`);
  assert.deepEqual(refusDuClient({ fichiers: textesDeDist(d), marqueurs: MARQUEURS }).map((r) => r.split(' porte')[0]), ['cotations : /_astro/Assistant.js']);
});

test('verify-site : le dist/ du dernier build n\'envoie pas la base au navigateur', { skip: !existsSync('dist/index.html') && 'pas de build' }, () => {
  assert.deepEqual(refusDuClient({ fichiers: textesDeDist('dist'), marqueurs: MARQUEURS }), []);
});
