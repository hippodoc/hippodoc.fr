/**
 * Cotations (MIGRATION.md § 9.ir) : les tests du générateur des cas de chemin (`outils/cotations/cas-chemin.mjs`, tâche 7),
 * sur les dossiers d'essai de l'assembleur (`fixtures/`, tout y est fictif). `npm run test:cotations`.
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assembler, sansNegatifRequis } from '../assembler.mjs';
import { chercherCasDeChemin, convient, ecartsCasDeChemin, ecrireCasDeChemin, instantane } from '../cas-chemin.mjs';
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

// ——— Plan 2, tâche 1 ———

test('une règle d’une période à venir (à partir du 1er janvier 2027) : son cas positif est daté dans sa période, un jour ouvré', () => {
  const d = dossier();
  ajouterRegle(d, { id: 'verification-essai-2027', type: 'verification', depuis: '2027-01-01', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: 'enfant' }] } });
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual([r.mortes, r.sansNegatif], [[], []]);
  const cas = [...r.parFiche.values()].flat().filter((c) => c.regle === 'verification-essai-2027');
  // Le 1er janvier 2027 est férié (un vendredi), le 2 un samedi : le lundi 4.
  assert.deepEqual(cas.map((c) => [c.sens, c.reponses.dateActe]), [['negatif', '2027-01-04'], ['positif', '2027-01-04']]);
  ecrireCasDeChemin(d, r.parFiche);
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: false }).erreurs, []);
});

test('un cas d’école mal écrit : le générateur s’arrête sur le refus de l’assembleur, sans rien chercher', () => {
  const d = dossier();
  writeFileSync(join(d, 'cas', 'zz-mal-ecrit.json'), JSON.stringify([{ id: 'cas-sans-reponses', titre: 'Essai', courant: false, negatif: false,
    attendu: { statut: 'ok', lignes: [], total: 0, nePasAjouter: [], aVerifier: 0 }, sources: ['exemple-texte-officiel-art-1'], valideParMedecin: null }]));
  assert.throws(() => chercherCasDeChemin({ dossier: d }), /cas « cas-sans-reponses » \(cas\/zz-mal-ecrit\.json\) : reponses manque/);
});

test('cas-chemin/ comparé à ce que le générateur écrirait : à jour, puis un fichier changé, un fichier de trop, un fichier manquant', () => {
  const d = dossier('bon-chemin');
  const r = chercherCasDeChemin({ dossier: d });
  assert.deepEqual(ecartsCasDeChemin(d, r.parFiche), ['majorations.json : absent']);
  ecrireCasDeChemin(d, r.parFiche);
  assert.deepEqual(ecartsCasDeChemin(d, r.parFiche), []);
  const f = join(d, 'cas-chemin', 'majorations.json');
  writeFileSync(f, readFileSync(f, 'utf8').replace('"positif"', '"positif" '));
  writeFileSync(join(d, 'cas-chemin', 'zz-vieux.json'), '[]\n');
  assert.deepEqual(ecartsCasDeChemin(d, r.parFiche), ['majorations.json : différent', 'zz-vieux.json : en trop']);
});

test('sansNegatifRequis : une seule définition, celle de l’assembleur (une condition qui ne lit rien, sans quantité)', () => {
  const r = (x) => ({ id: 'essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [], raison: 'Essai', ...x });
  assert.equal(sansNegatifRequis(r({ type: 'verification', si: { toujours: true } })), true);
  assert.equal(sansNegatifRequis(r({ type: 'verification', si: { q: 'lieu', egal: 'cabinet' } })), false);
  assert.equal(sansNegatifRequis(r({ type: 'association', code: 'T2', taux: 0.5, si: { ligne: 'T1' } })), false);
  assert.equal(sansNegatifRequis(r({ type: 'ajout', code: 'IKX', si: { toujours: true }, quantite: { q: 'distance', moins: 2, allerRetour: false } })), false);
});

test('le jour de l’acte et la réponse « jour » concordent : jours ouvrés, samedis, dimanches et fériés, ponts', () => {
  const de = (iso) => ['ouvre', 'samedi-matin', 'dimanche-ferie', 'pont'].filter((j) => convient(j, iso));
  assert.deepEqual(
    ['2026-01-01', '2026-01-02', '2026-01-05', '2026-03-02', '2026-03-07', '2026-03-08', '2026-05-14', '2026-05-15', '2026-07-13', '2026-07-14', '2027-01-01', '2027-01-04', '2027-05-06', '2027-05-07'].map((d) => [d, de(d)]),
    [['2026-01-01', ['dimanche-ferie']], ['2026-01-02', ['pont']], ['2026-01-05', ['ouvre']], ['2026-03-02', ['ouvre']], ['2026-03-07', ['samedi-matin']],
      ['2026-03-08', ['dimanche-ferie']], ['2026-05-14', ['dimanche-ferie']], ['2026-05-15', ['pont']], ['2026-07-13', ['pont']], ['2026-07-14', ['dimanche-ferie']],
      ['2027-01-01', ['dimanche-ferie']], ['2027-01-04', ['ouvre']], ['2027-05-06', ['dimanche-ferie']], ['2027-05-07', ['pont']]],
  );
});
