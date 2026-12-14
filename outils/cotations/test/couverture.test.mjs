/**
 * Cotations (plan 3, tâche 2 ; MIGRATION.md § 9.iy) : la garde de couverture, prise par `npm run test:cotations`.
 * Chaque code de la page des tarifs d'ameli (`ameli-tarifs-mg`) a un verdict dans `outils/cotations/couverture.md` ;
 * un code « dans la base » y est vraiment (`src/data/cotations/moteur.json`), et un code de la base n'est pas marqué
 * autrement. La liste des codes (`couverture-codes.json`) est tirée du PDF du registre par `couverture-codes.mjs` :
 * l'essai refuse une liste dont l'empreinte n'est pas celle du registre, et, quand `pdftotext` est là, une liste qui
 * n'est plus celle que le script tire du PDF.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DOCUMENT, codesDuTexte, ecartsDeCouverture, listeDuRegistre } from '../couverture-codes.mjs';

const ici = dirname(fileURLToPath(import.meta.url));
const dossier = join(ici, '..');
const lire = (chemin) => readFileSync(chemin, 'utf8');
const liste = JSON.parse(lire(join(dossier, 'couverture-codes.json')));
const registre = JSON.parse(lire(join(dossier, 'sources', 'index.json')));
const doc = registre.find((d) => d.id === DOCUMENT);
const moteur = JSON.parse(lire(join(dossier, '..', '..', 'src', 'data', 'cotations', 'moteur.json')));
const md = lire(join(dossier, 'couverture.md'));

const pdftotext = (() => {
  try { execFileSync('pdftotext', ['-v'], { stdio: 'ignore' }); return true; } catch { return false; }
})();

test('la liste des codes vient du PDF du registre (même empreinte, même version)', () => {
  assert.equal(liste.document, DOCUMENT);
  assert.equal(liste.empreinte, doc.empreinte);
  assert.equal(liste.version, doc.version);
  const fichier = readFileSync(join(dossier, 'sources', doc.fichier));
  assert.equal(createHash('sha256').update(fichier).digest('hex'), liste.empreinte);
});

test('la liste est celle que le script tire du PDF', { skip: !pdftotext && 'pdftotext absent' }, () => {
  assert.deepEqual(listeDuRegistre(), liste);
});

test('chaque code de la page des tarifs a un verdict, et les verdicts suivent la base', () => {
  assert.ok(liste.codes.length >= 140, `${liste.codes.length} codes seulement`);
  assert.deepEqual(ecartsDeCouverture({ codes: liste.codes, md, codesDeLaBase: moteur.codes.map((c) => c.code) }), []);
});

test('la garde refuse un code sans verdict, un verdict faux, un « dans la base » absent de la base', () => {
  const base = ['G', 'RDV'];
  const md0 = '| Code | Verdict | Ce que dit le texte | Source | Remarque |\n|---|---|---|---|---|\n| G | dans la base | « G : … » | TAR p. 2 | |\n';
  assert.deepEqual(ecartsDeCouverture({ codes: ['G'], md: md0, codesDeLaBase: ['G'] }), []);
  assert.match(ecartsDeCouverture({ codes: ['G', 'XYZ'], md: md0, codesDeLaBase: base }).join('\n'), /XYZ de la page des tarifs n'a pas de verdict/);
  assert.match(ecartsDeCouverture({ codes: ['G'], md: md0.replace('dans la base', 'peut-être'), codesDeLaBase: ['G'] }).join('\n'), /verdict inconnu/);
  assert.match(ecartsDeCouverture({ codes: ['G'], md: md0, codesDeLaBase: [] }).join('\n'), /G est « dans la base », mais la base ne l'a pas/);
  assert.match(ecartsDeCouverture({ codes: ['G'], md: md0.replace('dans la base', 'hors champ'), codesDeLaBase: ['G'] }).join('\n'), /G est dans la base, mais marqué « hors champ »/);
  assert.match(ecartsDeCouverture({ codes: ['G'], md: md0 + md0.split('\n')[2] + '\n', codesDeLaBase: ['G'] }).join('\n'), /deux lignes/);
});

test('la lecture des codes : variantes de la page', () => {
  const texte = [
    'G : consultation   30,00', 'APC (ou APV à domicile) : avis', 'IC, ICS : IVG', 'CP 0,8 : prise en charge',
    'TC 2 : acte', 'Z pour les stomatologistes   1,33', '   MN : majoration', 'G : encore', 'Guadeloupe   Guyane',
  ].join('\n');
  assert.deepEqual(codesDuTexte(texte), ['G', 'APC', 'APV', 'IC', 'ICS', 'CP', 'TC', 'Z', 'MN']);
});
