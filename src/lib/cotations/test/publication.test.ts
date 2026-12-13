/**
 * Cotations (MIGRATION.md § 9.ir ; plan 2, tâche 2) : la garde de publication. Aucune page des cotations
 * ne se construit avant que le propriétaire ait validé les cas courants (arrêt B), sauf
 * `COTATIONS_APERCU=1` dans l'environnement du build. `cotationsPubliees` lit les cas d'un dossier
 * (`outils/cotations/cas/` par défaut) ; `refusDePublication` est le contrôle de `verify-site.mjs`
 * (« cotations : publication »), essayé ici sur des inventaires de build faits à la main.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { cotationsPubliees, etatDesCas, MESSAGE_PUBLICATION, refusDePublication } from '../publication.ts';

const cas = (id: string, courant: boolean, valide: string | null) => ({
  id, titre: id, courant, negatif: false, reponses: {}, attendu: { statut: 'ok' }, sources: [], valideParMedecin: valide === null ? null : { le: valide },
});

/** Un dossier de cas : un fichier par tableau donné. */
function dossier(...fichiers: object[][]): string {
  const d = mkdtempSync(join(tmpdir(), 'cotations-publication-'));
  fichiers.forEach((f, i) => writeFileSync(join(d, `${String.fromCharCode(97 + i)}.json`), JSON.stringify(f)));
  writeFileSync(join(d, 'lisez-moi.txt'), 'pas un cas');
  return d;
}

test('un cas courant non validé : pas publié', () => {
  const d = dossier([cas('a', true, '2026-12-20'), cas('b', false, null)], [cas('c', true, null)]);
  assert.deepEqual(etatDesCas(d), { courants: 2, valides: 1 });
  assert.equal(cotationsPubliees({}, d), false);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '0' }, d), false);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: 'oui' }, d), false, 'seul « 1 » ouvre l\'aperçu');
});

test('tous les cas courants validés : publié (les cas non courants ne comptent pas)', () => {
  const d = dossier([cas('a', true, '2026-12-20'), cas('b', false, null)], [cas('c', true, '2026-12-21')]);
  assert.deepEqual(etatDesCas(d), { courants: 2, valides: 2 });
  assert.equal(cotationsPubliees({}, d), true);
});

test('non validé, avec COTATIONS_APERCU=1 : publié (l\'aperçu de travail)', () => {
  const d = dossier([cas('a', true, null)]);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '1' }, d), true);
});

test('aucun cas courant : pas publié (la garde ne s\'ouvre pas à vide)', () => {
  assert.equal(cotationsPubliees({}, dossier([cas('a', false, null)])), false);
  assert.equal(cotationsPubliees({}, dossier()), false);
});

test('un valideParMedecin sans date ne vaut pas validation', () => {
  const sansDate = { ...cas('a', true, null), valideParMedecin: { le: '' } };
  assert.equal(cotationsPubliees({}, dossier([sansDate])), false);
});

test('un fichier de cas qui n\'est pas un tableau : erreur, pas un « non » silencieux', () => {
  const d = mkdtempSync(join(tmpdir(), 'cotations-publication-'));
  writeFileSync(join(d, 'a.json'), '{"id":"x"}');
  assert.throws(() => cotationsPubliees({}, d), /^Error: cotations : .*a\.json/);
});

test('le dossier des cas du dépôt : 56 cas courants, la garde est fermée tant qu\'ils ne sont pas validés', () => {
  const { courants, valides } = etatDesCas();
  assert.equal(courants, 56);
  assert.equal(cotationsPubliees({}), valides === courants);
});

// ——— Le contrôle de verify-site.mjs ———

const SANS_COTATIONS = { sitemap: ['/', '/outils', '/simulateur'], fichiers: ['/index.html', '/outils/index.html', '/simulateur/index.html'] };

test('verify-site : garde fermée, aucune page des cotations : rien à redire', () => {
  assert.deepEqual(refusDePublication({ publiees: false, ...SANS_COTATIONS }), []);
});

test('verify-site : garde fermée, une page des cotations dans dist/ : refus, avec le message', () => {
  const refus = refusDePublication({
    publiees: false,
    sitemap: SANS_COTATIONS.sitemap,
    fichiers: [...SANS_COTATIONS.fichiers, '/outils/cotations/index.html', '/outils/cotations/ecg/index.html'],
  });
  assert.equal(refus.length, 1);
  assert.match(refus[0], /^cotations : /);
  assert.ok(refus[0].includes(MESSAGE_PUBLICATION), refus[0]);
  assert.ok(refus[0].includes('/outils/cotations/ecg/index.html'), refus[0]);
});

test('verify-site : garde fermée, une adresse des cotations dans le sitemap seulement : refus', () => {
  const refus = refusDePublication({ publiees: false, sitemap: [...SANS_COTATIONS.sitemap, '/outils/cotations'], fichiers: SANS_COTATIONS.fichiers });
  assert.equal(refus.length, 1);
  assert.ok(refus[0].includes('sitemap'), refus[0]);
  assert.ok(refus[0].includes(MESSAGE_PUBLICATION), refus[0]);
});

test('verify-site : garde fermée, un fichier des cotations qui n\'est pas une page (relevés) : refus aussi', () => {
  const refus = refusDePublication({ publiees: false, sitemap: SANS_COTATIONS.sitemap, fichiers: [...SANS_COTATIONS.fichiers, '/outils/cotations/releves.json'] });
  assert.equal(refus.length, 1);
});

test('verify-site : garde ouverte, pages dans le sitemap : rien à redire', () => {
  assert.deepEqual(refusDePublication({
    publiees: true,
    sitemap: [...SANS_COTATIONS.sitemap, '/outils/cotations', '/outils/cotations/ecg'],
    fichiers: [...SANS_COTATIONS.fichiers, '/outils/cotations/index.html', '/outils/cotations/ecg/index.html', '/outils/cotations/releves.json'],
  }), []);
});

test('verify-site : garde ouverte, une page construite hors du sitemap : refus', () => {
  const refus = refusDePublication({
    publiees: true,
    sitemap: [...SANS_COTATIONS.sitemap, '/outils/cotations'],
    fichiers: [...SANS_COTATIONS.fichiers, '/outils/cotations/index.html', '/outils/cotations/ecg/index.html'],
  });
  assert.equal(refus.length, 1);
  assert.match(refus[0], /^cotations : .*sitemap.*\/outils\/cotations\/ecg$/);
});

test('verify-site : toute adresse qui commence par /outils/cotations compte (fermé par défaut)', () => {
  assert.equal(refusDePublication({ publiees: false, sitemap: ['/outils/cotations-ngap'], fichiers: [] }).length, 1);
  assert.deepEqual(refusDePublication({ publiees: false, sitemap: ['/outils/cotisations'], fichiers: ['/outils/cotisations/index.html'] }), []);
});
