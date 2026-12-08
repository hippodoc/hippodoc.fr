/**
 * Cotations (MIGRATION.md § 9.io) : les tests du générateur des cas de chemin (`outils/cotations/cas-chemin.mjs`, tâche 7),
 * sur les dossiers d'essai de l'assembleur (`fixtures/`, tout y est fictif). `npm run test:cotations`.
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assembler } from '../assembler.mjs';
import { chercherCasDeChemin, ecrireCasDeChemin, instantane } from '../cas-chemin.mjs';
import { coter } from '../../../src/lib/cotations/moteur.ts';

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), 'fixtures');
const temporaires = [];
after(() => temporaires.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** `bon/`, puis le calque `nom`, sans cas de chemin : le générateur part des seuls cas d'école. */
function dossier(nom = 'bon') {
  const tmp = mkdtempSync(join(tmpdir(), 'cotations-chemin-'));
  temporaires.push(tmp);
  cpSync(join(FIXTURES, 'bon'), tmp, { recursive: true });
  if (nom !== 'bon') cpSync(join(FIXTURES, nom), tmp, { recursive: true, force: true });
  rmSync(join(tmp, 'cas-chemin'), { recursive: true, force: true });
  writeFileSync(join(tmp, 'package.json'), '{ "type": "module" }\n');
  return tmp;
}
const lireJson = (chemin) => JSON.parse(readFileSync(chemin, 'utf8'));
function ajouterRegle(d, regle) {
  const f = join(d, 'fiches', 'zz-essai.json');
  const fiche = existsSync(f) ? lireJson(f) : { regles: [] };
  fiche.regles.push({ depuis: '2026-01-01', statut: 'en-vigueur', sources: ['exemple-texte-officiel-art-3'], raison: 'Essai', ...regle });
  writeFileSync(f, JSON.stringify(fiche));
}

test('bon : les cas d’école exercent tout, aucun cas de chemin', () => {
  const r = chercherCasDeChemin({ dossier: dossier() });
  assert.equal(r.trouves, 0);
  assert.deepEqual([r.mortes, r.sansNegatif], [[], []]);
});

test('une règle que plus aucun cas d’école ne rend vraie : son cas positif, écrit, rejoué, accepté ; deux passages, les mêmes fichiers', () => {
  const d = dossier('bon-chemin'); // bon/ sans le cas d'école de juillet
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual([r.trouves, r.mortes, r.sansNegatif], [1, [], []]);
  ecrireCasDeChemin(d, r.parFiche);
  assert.deepEqual(readdirSync(join(d, 'cas-chemin')), ['majorations.json']);
  const [c] = lireJson(join(d, 'cas-chemin', 'majorations.json'));
  // Le cas attendu du dossier d'essai `bon-chemin` est cette sortie même.
  assert.deepEqual(c, lireJson(join(FIXTURES, 'bon-chemin', 'cas-chemin', 'majorations.json'))[0]);
  assert.deepEqual([c.id, c.regle, c.sens, c.attenduDe], ['p-verification-age-2026-07-01', 'verification-age-2026-07-01', 'positif', 'moteur']);
  // La règle vaut à partir du 1er juillet 2026 : la date du cas est un lundi de juillet ; l'attendu est la sortie du moteur.
  assert.equal(c.reponses.dateActe, '2026-07-06');
  assert.deepEqual(c.attendu, instantane(coter(r.base, c.reponses)));
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: false }).erreurs, []);
  const premier = readFileSync(join(d, 'cas-chemin', 'majorations.json'));
  ecrireCasDeChemin(d, chercherCasDeChemin({ dossier: d }).parFiche);
  assert.equal(Buffer.compare(premier, readFileSync(join(d, 'cas-chemin', 'majorations.json'))), 0);
});

test('une règle vraie dans les cas d’école mais jamais fausse en répondant à ce qu’elle lit : son cas négatif change une réponse', () => {
  const d = dossier();
  // Vraie pour un enfant au cabinet ; les cas d'école d'enfants sont au cabinet ou à domicile (V1)…
  ajouterRegle(d, { id: 'verification-essai-enfant-cabinet', type: 'verification', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: 'enfant' }, { q: 'patient', egal: 'suivi' }, { q: 'region', egal: 'metropole' }] } });
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual([r.mortes, r.sansNegatif], [[], []]);
  ecrireCasDeChemin(d, r.parFiche);
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: false }).erreurs, []);
});

test('une règle morte (aucun jeu ne la rend vraie) et une règle jamais fausse sont signalées, et l’assembleur les refuse', () => {
  const d = dossier();
  ajouterRegle(d, { id: 'verification-essai-morte', type: 'verification', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'lieu', egal: 'domicile' }] } });
  ajouterRegle(d, { id: 'verification-essai-toujours', type: 'verification', si: { un: [{ q: 'lieu', egal: 'cabinet' }, { non: { q: 'lieu', egal: 'cabinet' } }] } });
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual(r.mortes, ['verification-essai-morte']);
  assert.deepEqual(r.sansNegatif, ['verification-essai-toujours']);
  ecrireCasDeChemin(d, r.parFiche);
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: false }).erreurs, [
    'cotations : règle « verification-essai-morte » (fiches/zz-essai.json) : aucun cas ne la rend vraie (cas positif)',
    'cotations : règle « verification-essai-toujours » (fiches/zz-essai.json) : aucun cas ne la rend fausse en répondant à « lieu » (cas négatif)',
  ]);
});

test('un cas de chemin trouvé pour une règle de ligne : la règle qui pose le code met la ligne', () => {
  const d = dossier();
  // Vraie quand ZZZZ902 est à 50 % avec ZZZZ901 au cabinet : il faut cocher les deux actes.
  ajouterRegle(d, { id: 'verification-essai-deux-actes-cabinet', type: 'verification', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { ligne: 'ZZZZ902' }, { ligne: 'MT' }] } });
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual([r.mortes, r.sansNegatif], [[], []]);
  const cas = [...r.parFiche.values()].flat();
  assert.ok(cas.some((c) => c.id === 'p-verification-essai-deux-actes-cabinet' && c.attendu.lignes.some((l) => l.code === 'ZZZZ902')), JSON.stringify(cas));
});
