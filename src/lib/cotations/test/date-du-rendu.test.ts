/**
 * La date de la construction et `depuis()` (src/lib/date-du-rendu.ts), et le fil des outils qui en dépend
 * (src/lib/fil-des-outils.ts ; plan 3 des cotations, tâche 6). Rangé avec les essais des cotations : la garde
 * de publication lit la même horloge, et ce dossier n'est pas lu par Tailwind.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DATE_DU_RENDU, dateDuRendu, depuis, estDateIso } from '../../date-du-rendu.ts';
import { DATE_DU_RENDU as DATE_DES_COTATIONS } from '../publication.ts';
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
