/**
 * La date de la construction et `depuis()` (src/lib/date-du-rendu.ts), et le fil des outils qui en dépend
 * (src/lib/fil-des-outils.ts ; plan 3 des cotations, tâche 6). Rangé avec les essais des cotations : la garde
 * de publication lit la même horloge, et ce dossier n'est pas lu par Tailwind.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DATE_DU_RENDU, dateDuBuild, dateDuBuildDansLeHtml, dateDuRendu, depuis, estDateIso } from '../../date-du-rendu.ts';
import { existsSync, readFileSync } from 'node:fs';
import { cotationsIndexees, DATE_DU_RENDU as DATE_DES_COTATIONS } from '../publication.ts';
import { elementsDuFil, FIL_DES_OUTILS_LE, filParLesOutils, MAILLON_OUTILS } from '../../fil-des-outils.ts';

const MIDI = new Date('2026-12-14T12:00:00Z');

test('dateDuRendu : la date UTC de la construction, sans variable', () => {
  assert.equal(dateDuRendu({}, MIDI), '2026-12-14');
  assert.equal(dateDuRendu({}, new Date('2026-12-19T23:59:59Z')), '2026-12-19');
  assert.equal(dateDuRendu({}, new Date('2026-12-20T00:00:00Z')), '2026-12-20');
  assert.equal(dateDuRendu({ DATE_DU_RENDU: '' }, MIDI), '2026-12-14', 'une variable vide ne force rien');
});

test('DATE_DU_RENDU dans l’environnement force la date, jamais en production', () => {
  assert.equal(dateDuRendu({ DATE_DU_RENDU: '2026-12-20' }, MIDI), '2026-12-20');
  assert.equal(dateDuRendu({ DATE_DU_RENDU: '2026-12-20', VERCEL_ENV: 'preview' }, MIDI), '2026-12-20');
  assert.equal(dateDuRendu({ DATE_DU_RENDU: '2026-12-20', VERCEL_ENV: 'production' }, MIDI), '2026-12-14');
});

test('une date forcée mal écrite arrête la construction', () => {
  for (const v of ['20/12/2026', '2026-12-32', '2026-2-1', 'demain']) {
    assert.throws(() => dateDuRendu({ DATE_DU_RENDU: v }, MIDI), /^Error: DATE_DU_RENDU/, v);
  }
});

test('une seule horloge : la garde des cotations lit la même date', () => {
  assert.ok(estDateIso(DATE_DU_RENDU));
  assert.equal(DATE_DES_COTATIONS, DATE_DU_RENDU);
  assert.equal(DATE_DU_RENDU, dateDuRendu(process.env));
});

test('depuis : vrai le jour même et après, faux la veille', () => {
  assert.equal(depuis('2026-12-20', '2026-12-19'), false);
  assert.equal(depuis('2026-12-20', '2026-12-20'), true);
  assert.equal(depuis('2026-12-20', '2026-12-21'), true);
  assert.equal(depuis('2027-01-06', '2026-12-31'), false);
  assert.equal(depuis('2027-01-06', '2027-01-06'), true);
  assert.equal(depuis('2026-12-20'), DATE_DU_RENDU >= '2026-12-20', 'par défaut, la date de la construction');
});

test('depuis : une date mal écrite arrête la construction', () => {
  assert.throws(() => depuis('20/12/2026', '2026-12-20'), /^Error: depuis\(20\/12\/2026\)/);
  assert.throws(() => depuis('2026-02-30', '2026-12-20'), /^Error: depuis/);
  assert.throws(() => depuis('2026-12-20', 'hier'), /^Error: depuis/);
});

test('le fil des outils : le 20 décembre 2026', () => {
  assert.equal(FIL_DES_OUTILS_LE, '2026-12-20');
  assert.equal(filParLesOutils('2026-12-19'), false);
  assert.equal(filParLesOutils('2026-12-20'), true);
  assert.equal(filParLesOutils(), depuis(FIL_DES_OUTILS_LE));
});

test('elementsDuFil : rien ne change avant, « Outils gratuits » après Accueil ensuite', () => {
  const S = 'https://www.hippodoc.fr';
  const maillons = [
    { name: 'Accueil', item: S },
    { name: 'Licence de remplacement', item: `${S}/licence-remplacement` },
    { name: 'Lille', item: `${S}/licence-remplacement/lille` },
  ];
  const avant = elementsDuFil(maillons, S, false);
  assert.equal(
    JSON.stringify(avant),
    JSON.stringify(maillons.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, item: m.item }))),
    'avant la date : la sortie d’avant, clé pour clé',
  );
  const apres = elementsDuFil(maillons, S, true);
  assert.deepEqual(apres.map((e) => [e.position, e.name, e.item]), [
    [1, 'Accueil', S],
    [2, MAILLON_OUTILS.nom, `${S}/outils`],
    [3, 'Licence de remplacement', `${S}/licence-remplacement`],
    [4, 'Lille', `${S}/licence-remplacement/lille`],
  ]);
  assert.ok(apres.every((e) => !e.item.endsWith('/')), 'aucune barre finale (§ 9.in)');
});

// ——— verify-site.mjs lit la date du build, pas l'horloge du contrôle ———

const ilot = (date: string) => `<astro-island props="{&quot;pageActe&quot;:[0,false],&quot;dateDuRendu&quot;:[0,&quot;${date}&quot;],&quot;x&quot;:[0,1]}"></astro-island>`;

test('dateDuBuildDansLeHtml : la propriété de l’îlot, échappée ou non', () => {
  assert.equal(dateDuBuildDansLeHtml(ilot('2026-12-20')), '2026-12-20');
  assert.equal(dateDuBuildDansLeHtml('{"dateDuRendu":[0,"2026-12-19"]}'), '2026-12-19');
  assert.equal(dateDuBuildDansLeHtml(ilot('2026-12-20') + ilot('2026-12-20')), '2026-12-20', 'la même date deux fois');
  assert.equal(dateDuBuildDansLeHtml('<p>dateDuRendu 2026-12-20</p>'), null);
  assert.equal(dateDuBuildDansLeHtml(''), null);
});

test('dateDuBuildDansLeHtml : une date illisible ou deux dates arrêtent le contrôle', () => {
  assert.throws(() => dateDuBuildDansLeHtml(ilot('2026-13-01')), /n'est pas une date/);
  assert.throws(() => dateDuBuildDansLeHtml(ilot('2026-12-19') + ilot('2026-12-20')), /plusieurs dates/);
});

test('dateDuBuild : la date du build d’abord, l’horloge sans moyeu, la variable qui ne dit pas la date du build est refusée', () => {
  assert.deepEqual(dateDuBuild(ilot('2026-12-19'), {}, '2026-12-20'), { date: '2026-12-19', source: 'build', refus: [] });
  assert.deepEqual(dateDuBuild(null, {}, '2026-12-20'), { date: '2026-12-20', source: 'horloge', refus: [] });
  assert.deepEqual(dateDuBuild(ilot('2026-12-20'), { DATE_DU_RENDU: '2026-12-20' }, '2026-12-14').refus, []);
  const r = dateDuBuild(ilot('2026-12-14'), { DATE_DU_RENDU: '2026-12-20' }, '2026-12-20');
  assert.equal(r.date, '2026-12-14');
  assert.match(r.refus[0], /^DATE_DU_RENDU=2026-12-20 .* le build est du 2026-12-14/);
  assert.deepEqual(dateDuBuild(ilot('2026-12-14'), { DATE_DU_RENDU: '2026-12-20', VERCEL_ENV: 'production' }, '2026-12-14').refus, [], 'ignorée en production');
});

test('dateDuBuild : un moyeu construit sans date arrête le contrôle, jamais l’horloge à sa place', () => {
  const sansDate = [
    '<astro-island props="{&quot;dateDuRendu&quot;:[0,null]}"></astro-island>',
    '<astro-island props="{&quot;pageActe&quot;:[0,false]}"></astro-island>',
    '<main>moyeu</main>',
    '',
  ];
  for (const html of sansDate) {
    assert.throws(() => dateDuBuild(html, {}, '2026-12-20'), /ne porte pas sa date de construction/, html);
  }
});

test('le moyeu construit porte sa date (si dist/ est là)', { skip: !existsSync('dist/outils/cotations/index.html') }, () => {
  assert.ok(estDateIso(dateDuBuildDansLeHtml(readFileSync('dist/outils/cotations/index.html', 'utf8'))));
});

// ——— Le menu (plan 3, tâche 7) : « Cotations » le 7 janvier 2027, le lendemain du bilan, cotations publiées ———
import { MENU_AVEC_COTATIONS, MENU_COTATIONS_LE, menuAvecCotations } from '../../menu-outils.ts';

test('menu : « Cotations » le 7 janvier 2027, et seulement si les cotations sont publiées', () => {
  assert.equal(MENU_COTATIONS_LE, '2027-01-07');
  assert.equal(menuAvecCotations('2027-01-06', true), false, 'la veille : le jour du bilan, le menu ne change pas');
  assert.equal(menuAvecCotations('2027-01-07', true), true, 'le jour même');
  assert.equal(menuAvecCotations('2027-03-01', true), true);
  assert.equal(menuAvecCotations('2027-01-07', false), false, 'garde des cotations fermée : pas de lien vers une page absente');
  // Le dépôt, sans l'environnement du moment (COTATIONS_APERCU, VERCEL_ENV…) : un environnement vide.
  assert.equal(menuAvecCotations('2027-01-07', cotationsIndexees({}, undefined, { aujourdhui: '2027-01-07' })), true, 'le dépôt : cotations publiées depuis le 13 décembre 2026');
  assert.equal(MENU_AVEC_COTATIONS, menuAvecCotations(DATE_DU_RENDU));
});
