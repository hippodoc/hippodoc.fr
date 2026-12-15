/**
 * Cotations (MIGRATION.md § 9.ir ; plan 2, tâche 2) : la garde de publication. Aucune page des cotations
 * ne se construit avant que le propriétaire ait validé les cas courants (arrêt B), sauf
 * `COTATIONS_APERCU=1` dans l'environnement du build. `cotationsPubliees` lit les cas d'un dossier
 * (`outils/cotations/cas/` par défaut) ; `refusDePublication` est le contrôle de `verify-site.mjs`
 * (« cotations : publication »), essayé ici sur des inventaires de build faits à la main.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  COURANTS_MINIMUM, cotationsIndexees, cotationsPubliees, DATE_DU_RENDU, etatDePublication, etatDesCas, gardeDeLaBase, PUBLICATION_COTATIONS, marqueursDeLaBase, MESSAGE_PUBLICATION, refusDeTraces, refusDePublication, refusDuCompte, textesDeDist,
} from '../publication.ts';

/** Le minimum de cas courants (56 le 13 décembre 2026, 131 depuis le 15 décembre : MIGRATION.md § 9.jn). */
const M = COURANTS_MINIMUM;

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
  const d = dossier([...courants(M - 1, '2026-12-20'), cas('b', false, null)], [cas('c', true, null)]);
  assert.deepEqual(etatDesCas(d), { courants: M, valides: M - 1 });
  assert.equal(cotationsPubliees({}, d), false);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '0' }, d), false);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: 'oui' }, d), false, 'seul « 1 » ouvre l\'aperçu');
});

/** Une date de publication posée et atteinte. */
const POSEE = { publication: '2026-12-20', aujourdhui: '2026-12-20' };

/** `n` cas courants, validés ou non. */
const courants = (n: number, valide: string | null, prefixe = 'k') => Array.from({ length: n }, (_, i) => cas(`${prefixe}${i}`, true, valide));

test('les cas courants validés (COURANTS_MINIMUM) : publié (les cas non courants ne comptent pas)', () => {
  assert.equal(COURANTS_MINIMUM, 131);
  const d = dossier([...courants(M - 2, '2026-12-20'), cas('b', false, null)], courants(2, '2026-12-21', 'm'));
  assert.deepEqual(etatDesCas(d), { courants: M, valides: M });
  assert.equal(cotationsPubliees({}, d, POSEE), true);
  assert.equal(cotationsPubliees({}, dossier(courants(M + 4, '2026-12-20')), POSEE), true, 'le propriétaire peut ajouter des cas');
});

test('un cas courant de moins que le minimum, tous validés : pas publié (un cas retiré ou passé à courant: false n\'ouvre pas la garde)', () => {
  const d = dossier(courants(M - 1, '2026-12-20'), [cas('x', false, null)]);
  assert.deepEqual(etatDesCas(d), { courants: M - 1, valides: M - 1 });
  assert.equal(cotationsPubliees({}, d, POSEE), false);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '1' }, d), true, 'l\'aperçu reste un aperçu');
});

test('verify-site : moins de COURANTS_MINIMUM cas courants, refus (garde ouverte ou non) ; autant ou plus, rien', () => {
  const refus = refusDuCompte({ courants: M - 1, valides: M - 1 });
  assert.equal(refus.length, 1);
  assert.match(refus[0], new RegExp(`^cotations : ${M - 1} cas courants, au moins ${M}`));
  assert.deepEqual(refusDuCompte({ courants: M, valides: 0 }), []);
  assert.deepEqual(refusDuCompte({ courants: M + 1, valides: M + 1 }), []);
});

test('non validé, avec COTATIONS_APERCU=1 : publié (l\'aperçu de travail)', () => {
  const d = dossier([cas('a', true, null)]);
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '1' }, d), true);
});

test('aucun cas courant : pas publié (la garde ne s\'ouvre pas à vide)', () => {
  assert.equal(cotationsPubliees({}, dossier([cas('a', false, null)]), POSEE), false);
  assert.equal(cotationsPubliees({}, dossier(), POSEE), false);
});

test('un valideParMedecin sans date ne vaut pas validation', () => {
  const sansDate = { ...cas('a', true, null), valideParMedecin: { le: '' } };
  assert.equal(cotationsPubliees({}, dossier([...courants(M - 1, '2026-12-20'), sansDate]), POSEE), false);
});

test('valideParMedecin.le doit être une date AAAA-MM-JJ qui existe', () => {
  for (const le of ['20/12/2026', '2026-12-2', '2026-02-30', 'oui', '2026-13-01']) {
    const d = dossier([...courants(M - 1, '2026-12-20'), cas('z', true, le)]);
    assert.deepEqual(etatDesCas(d), { courants: M, valides: M - 1 }, le);
    assert.equal(etatDePublication({}, d, POSEE), 'fermee', le);
  }
  const nombre = { ...cas('z', true, null), valideParMedecin: { le: 20261220 } };
  assert.equal(etatDesCas(dossier([nombre])).valides, 0);
});

// ——— Validation et publication : deux conditions (relecture finale, I4) ———

test('sans date de publication (null) : rien ne se publie, même validé', () => {
  const valides = dossier(courants(M, '2026-12-20'));
  assert.equal(etatDePublication({}, valides, { publication: null }), 'fermee');
  assert.equal(etatDePublication({}, valides, { publication: null, aujourdhui: '2027-06-01' }), 'fermee');
  assert.equal(cotationsPubliees({}, valides, { publication: null }), false);
});

test('validé, date posée : publié le jour même et après, pas avant', () => {
  const d = dossier(courants(M, '2026-12-20'));
  assert.equal(etatDePublication({}, d, { publication: '2027-01-06', aujourdhui: '2027-01-05' }), 'fermee');
  assert.equal(etatDePublication({}, d, { publication: '2027-01-06', aujourdhui: '2027-01-06' }), 'publiee');
  assert.equal(etatDePublication({}, d, { publication: '2027-01-06', aujourdhui: '2027-03-01' }), 'publiee');
  assert.equal(cotationsIndexees({}, d, { publication: '2027-01-06', aujourdhui: '2027-01-06' }), true);
});

test('date posée, cas non validés : rien ne se publie', () => {
  const d = dossier([...courants(M - 1, '2026-12-20'), cas('z', true, null)]);
  assert.equal(etatDePublication({}, d, POSEE), 'fermee');
  assert.equal(etatDePublication({ COTATIONS_APERCU: '1' }, d, POSEE), 'apercu');
});

test('une date de publication mal écrite arrête la construction', () => {
  const d = dossier(courants(M, '2026-12-20'));
  for (const publication of ['06/01/2027', '2027-1-6', '2027-02-30', '']) {
    assert.throws(() => etatDePublication({}, d, { publication, aujourdhui: '2027-06-01' }), /^Error: cotations : PUBLICATION_COTATIONS/, publication);
  }
});

test('le jour de la construction par défaut : DATE_DU_RENDU, la date UTC du build', () => {
  assert.match(DATE_DU_RENDU, /^\d{4}-\d{2}-\d{2}$/);
  const d = dossier(courants(M, '2026-12-20'));
  assert.equal(etatDePublication({}, d, { publication: DATE_DU_RENDU }), 'publiee');
});

test('COTATIONS_APERCU : un aperçu (construit, pas publié), jamais en production', () => {
  const d = dossier([cas('a', true, null)]);
  assert.equal(etatDePublication({ COTATIONS_APERCU: '1' }, d), 'apercu');
  assert.equal(etatDePublication({ COTATIONS_APERCU: '1', VERCEL_ENV: 'preview' }, d), 'apercu');
  assert.equal(etatDePublication({ COTATIONS_APERCU: '1', VERCEL_ENV: 'production' }, d), 'fermee');
  assert.equal(cotationsPubliees({ COTATIONS_APERCU: '1' }, d), true, 'construites');
  assert.equal(cotationsIndexees({ COTATIONS_APERCU: '1' }, d), false, 'pas publiées');
  // Publiées pour de bon : l'aperçu n'y change rien.
  const v = dossier(courants(M, '2026-12-20'));
  assert.equal(etatDePublication({ COTATIONS_APERCU: '1', VERCEL_ENV: 'production' }, v, POSEE), 'publiee');
});

test('un fichier de cas qui n\'est pas un tableau : erreur, pas un « non » silencieux', () => {
  const d = mkdtempSync(join(tmpdir(), 'cotations-publication-'));
  writeFileSync(join(d, 'a.json'), '{"id":"x"}');
  assert.throws(() => cotationsPubliees({}, d), /^Error: cotations : .*a\.json/);
});

test('le dépôt : 131 cas courants validés (56 le 13 décembre 2026, 75 le 15 décembre 2026), publication posée le 13 décembre (MIGRATION.md § 9.iv, § 9.jn)', () => {
  const { courants, valides } = etatDesCas();
  assert.equal(courants, 131);
  assert.equal(valides, 131);
  assert.equal(PUBLICATION_COTATIONS, '2026-12-13');
  assert.equal(etatDePublication({}, undefined, { aujourdhui: '2026-12-12' }), 'fermee', 'la veille');
  assert.equal(etatDePublication({}, undefined, { aujourdhui: '2026-12-13' }), 'publiee', 'le jour même');
  assert.equal(cotationsIndexees({}), DATE_DU_RENDU >= '2026-12-13');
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

test('verify-site : aperçu (construit, pas publié), une adresse des cotations au sitemap : refus ; hors sitemap : rien', () => {
  const fichiers = [...SANS_COTATIONS.fichiers, '/outils/cotations/index.html', '/outils/cotations/ecg/index.html'];
  assert.deepEqual(refusDePublication({ publiees: true, indexees: false, sitemap: SANS_COTATIONS.sitemap, fichiers }), []);
  const refus = refusDePublication({ publiees: true, indexees: false, sitemap: [...SANS_COTATIONS.sitemap, '/outils/cotations'], fichiers });
  assert.equal(refus.length, 1);
  assert.match(refus[0], /^cotations : aperçu, 1 adresse\(s\) au sitemap \(\/outils\/cotations\)/);
});

test('verify-site : toute adresse qui commence par /outils/cotations compte (fermé par défaut)', () => {
  assert.equal(refusDePublication({ publiees: false, sitemap: ['/outils/cotations-ngap'], fichiers: [] }).length, 1);
  assert.deepEqual(refusDePublication({ publiees: false, sitemap: ['/outils/cotisations'], fichiers: ['/outils/cotisations/index.html'] }), []);
});

// ——— La base ne sort pas dans le build tant que la garde est fermée ———

const MOTEUR = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const RELEVES = JSON.parse(readFileSync('src/data/cotations/releves.json', 'utf8'));
const MARQUEURS = marqueursDeLaBase(MOTEUR, RELEVES);

/** Un faux dist/ : une page propre, une image, et les fichiers donnés. */
function fauxDist(fichiers: Record<string, string>): string {
  const d = mkdtempSync(join(tmpdir(), 'cotations-dist-'));
  mkdirSync(join(d, '_astro'));
  writeFileSync(join(d, 'index.html'), '<!doctype html><html lang="fr"><title>Accueil</title><p>Les cotations du médecin.</p></html>');
  writeFileSync(join(d, '_astro', 'image.webp'), Buffer.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0]));
  for (const [chemin, texte] of Object.entries(fichiers)) {
    mkdirSync(join(d, chemin, '..'), { recursive: true });
    writeFileSync(join(d, chemin), texte);
  }
  return d;
}

test('les marqueurs de la base : la date de vérification et des identifiants que seule la base porte', () => {
  assert.ok(MARQUEURS.length >= 5, MARQUEURS.map((m) => m.nom).join(', '));
  assert.ok(MARQUEURS.some((m) => m.nom.includes(MOTEUR.verifieLe)));
});

test('verify-site : faux dist/ sans la base, rien ; textes lus (HTML, JS, JSON), images non', () => {
  const d = fauxDist({ '_astro/page.abc.js': 'export const a = "cotations";', 'blog/x/index.html': '<p>verifieLe</p>' });
  const textes = textesDeDist(d);
  assert.deepEqual(textes.map(([c]) => c).sort(), ['/_astro/page.abc.js', '/blog/x/index.html', '/index.html']);
  assert.deepEqual(refusDeTraces({ publiees: false, fichiers: textes, marqueurs: MARQUEURS }), []);
});

test('verify-site : un morceau JS qui porte la base (JSON mis en module par Vite), garde fermée : refus', () => {
  const regle = MOTEUR.regles.at(-1).id;
  const morceau = `const verifieLe = "${MOTEUR.verifieLe}";const regles=[{id:"${regle}"}];export default {verifieLe,regles};`;
  const d = fauxDist({ '_astro/moteur.Xy12.js': morceau });
  const refus = refusDeTraces({ publiees: false, fichiers: textesDeDist(d), marqueurs: MARQUEURS });
  assert.deepEqual(refus, ['cotations : la base est dans /_astro/moteur.Xy12.js alors que la publication est fermée']);
  assert.deepEqual(refusDeTraces({ publiees: true, fichiers: textesDeDist(d), marqueurs: MARQUEURS }), [], 'garde ouverte : la base peut sortir');
});

test('verify-site : moteur.json ou releves.json copiés tels quels dans dist/, garde fermée : refus', () => {
  const d = fauxDist({
    'outils/x/moteur.json': JSON.stringify(MOTEUR),
    'data/r.json': JSON.stringify(RELEVES),
  });
  const refus = refusDeTraces({ publiees: false, fichiers: textesDeDist(d), marqueurs: MARQUEURS });
  assert.deepEqual(refus, [
    'cotations : la base est dans /data/r.json alors que la publication est fermée',
    'cotations : la base est dans /outils/x/moteur.json alors que la publication est fermée',
  ]);
});

test('verify-site : la base échappée dans un JSON.parse("…") (forme de Vite pour un gros JSON), garde fermée : refus, un par fichier', () => {
  const echappe = (o: unknown) => `const e=JSON.parse(${JSON.stringify(JSON.stringify(o))});export{e as default};`;
  const d = fauxDist({ '_astro/moteur.Ab12.js': echappe(MOTEUR), '_astro/releves.Cd34.js': echappe(RELEVES) });
  for (const [chemin, texte] of textesDeDist(d).filter(([c]) => c.startsWith('/_astro/'))) {
    assert.ok(texte.includes('\\"'), `${chemin} : des guillemets échappés`);
    assert.ok(MARQUEURS.some((m) => m.motif.test(texte)), `${chemin} : un marqueur le voit`);
  }
  const refus = refusDeTraces({ publiees: false, fichiers: textesDeDist(d), marqueurs: MARQUEURS });
  assert.deepEqual(refus, [
    'cotations : la base est dans /_astro/moteur.Ab12.js alors que la publication est fermée',
    'cotations : la base est dans /_astro/releves.Cd34.js alors que la publication est fermée',
  ]);
  // Chaque marqueur, pas seulement l'un d'eux : la date dans le moteur échappé, un identifiant de règle, un de relevé.
  const moteurEchappe = echappe(MOTEUR);
  assert.ok(MARQUEURS.filter((m) => m.nom.startsWith('verifieLe') || m.nom.startsWith('règle')).every((m) => m.motif.test(moteurEchappe)));
  assert.ok(MARQUEURS.filter((m) => m.nom.startsWith('relevé')).every((m) => m.motif.test(echappe(RELEVES))));
});

/**
 * Ce que dit l'essai du dernier build quand son dist/ porte la base garde fermée (plan 3, tâche 1) : un dist/ d'aperçu
 * (`COTATIONS_APERCU=1 npm run build` : le moyeu construit en noindex) n'est pas une fuite, il faut seulement le
 * reconstruire ; sinon, la garde fuit. Vide quand il n'y a rien à refuser.
 */
function conseilDuDernierBuild(dist: string, refus: string[]): string {
  if (refus.length === 0) return '';
  const moyeu = join(dist, 'outils/cotations/index.html');
  const apercu = existsSync(moyeu) && /<meta name="robots" content="noindex/.test(readFileSync(moyeu, 'utf8'));
  const faire = apercu
    ? `Le dist/ vient d'un aperçu (COTATIONS_APERCU=1 npm run build) : relance « npm run build » sans la variable (ou supprime dist/), puis « npm run test:cotations ». Ce n'est pas une fuite de la base.`
    : `Le dist/ porte la base alors que la garde est fermée : relance « npm run build » sans COTATIONS_APERCU, puis « node scripts/verify-site.mjs » ; si l'erreur reste, la garde fuit (gardeDeLaBase, astro.config.mjs).`;
  return `${faire}\n${refus.join('\n')}`;
}

test('l\'essai du dernier build dit quoi faire : un dist/ d\'aperçu se reconstruit, un autre dist/ est une fuite', () => {
  const page = (robots: string) => `<!doctype html><html lang="fr"><head>${robots}<title>Cotations</title></head></html>`;
  const apercu = fauxDist({ 'outils/cotations/index.html': page('<meta name="robots" content="noindex, nofollow">'), '_astro/moteur.js': JSON.stringify(MOTEUR) });
  const refus = refusDeTraces({ publiees: false, fichiers: textesDeDist(apercu), marqueurs: MARQUEURS });
  assert.ok(refus.length > 0);
  assert.match(conseilDuDernierBuild(apercu, refus), /^Le dist\/ vient d'un aperçu \(COTATIONS_APERCU=1 npm run build\) : relance « npm run build » sans la variable/);
  const fuite = fauxDist({ '_astro/moteur.js': JSON.stringify(MOTEUR) });
  assert.match(conseilDuDernierBuild(fuite, refus), /^Le dist\/ porte la base alors que la garde est fermée : relance « npm run build » sans COTATIONS_APERCU/);
  assert.equal(conseilDuDernierBuild(fuite, []), '');
});

test('verify-site : le dist/ du dernier build ne porte pas la base', { skip: !existsSync('dist/index.html') && 'pas de build' }, () => {
  const refus = refusDeTraces({ publiees: cotationsPubliees(), fichiers: textesDeDist('dist'), marqueurs: MARQUEURS });
  assert.deepEqual(refus, [], conseilDuDernierBuild('dist', refus));
});

test('garde fermée : l\'îlot reçoit une base vide à la construction, la vraie quand la garde est ouverte', () => {
  const fermee = gardeDeLaBase(false);
  const ouverte = gardeDeLaBase(true);
  const moteur = '/depot/src/data/cotations/moteur.json';
  const releves = '/depot/src/data/cotations/releves.json';
  // Garde fermée : les deux fichiers sont remplacés, jamais un autre.
  assert.deepEqual(JSON.parse(String(fermee.load(moteur))), { verifieLe: '', questions: [], codes: [], regles: [] });
  assert.deepEqual(JSON.parse(String(fermee.load(`${releves}?import`))), {});
  assert.equal(fermee.load('/depot/src/data/cotations/base.ts'), null);
  assert.equal(fermee.load('/depot/src/data/autre/moteur.json'), null);
  assert.equal(fermee.load('C:\\depot\\src\\data\\cotations\\moteur.json'), fermee.load(moteur));
  // Garde ouverte : rien n'est remplacé.
  assert.equal(ouverte.load(moteur), null);
  assert.equal(ouverte.load(releves), null);
  // Les marqueurs de la base ne sont pas dans la base vide.
  for (const texte of [fermee.load(moteur), fermee.load(releves)]) {
    assert.equal(marqueursDeLaBase(MOTEUR, RELEVES).some((m) => m.motif.test(String(texte))), false);
  }
});
