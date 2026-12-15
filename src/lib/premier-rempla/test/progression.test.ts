/** « Mon premier rempla » : `npm run test:premier-rempla`. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compte, lireCoches, lireProfil, plusGrandProfil, reglesDuProfil, visibles } from '../progression.ts';
import { ETAPES } from '../../../data/premierRempla.ts';

const ids = (l: { id: string }[]) => l.map((e) => e.id);
const avant = ETAPES.filter((e) => e.moment === 'avant');

test('interne au RSPM : la licence et le service simplifié, ni le tableau de l’Ordre ni le guichet', () => {
  const v = ids(visibles(avant, 'interne', 'rspm'));
  assert.ok(v.includes('licence'));
  assert.ok(v.includes('urssaf-rspm'));
  assert.ok(v.includes('carmf-rspm'));
  assert.ok(!v.includes('inscription-ordre'));
  assert.ok(!v.includes('tableau-dj'));
  assert.ok(!v.includes('urssaf-pamc'));
  assert.ok(!v.includes('carmf-pamc'));
});

test('thésé : l’inscription au tableau à la place de la licence', () => {
  const v = ids(visibles(avant, 'these', 'pamc'));
  assert.ok(v.includes('inscription-ordre'));
  assert.ok(!v.includes('licence'));
  assert.ok(v.includes('urssaf-pamc'));
});

test('docteur junior : la licence et le tableau spécial', () => {
  const v = ids(visibles(avant, 'dj', 'rspm'));
  assert.ok(v.includes('licence'));
  assert.ok(v.includes('tableau-dj'));
});

test('régime pas encore choisi : les deux URSSAF et les deux CARMF', () => {
  const v = ids(visibles(avant, 'interne', 'indecis'));
  for (const id of ['urssaf-rspm', 'urssaf-pamc', 'carmf-rspm', 'carmf-pamc']) assert.ok(v.includes(id), id);
});

test('chaque étape a un id unique, un titre, un quand et un texte', () => {
  assert.equal(new Set(ids(ETAPES)).size, ETAPES.length);
  for (const e of ETAPES) {
    assert.ok(e.titre && e.texte, e.id);
    if (e.moment === 'avant') assert.ok(e.quand, e.id);
    assert.ok(e.statuts.length > 0, e.id);
  }
});

test('cases gardées : JSON cassé, autre forme ou id inconnu s’ignorent', () => {
  const tous = ids(ETAPES);
  assert.equal(lireCoches(null, tous).size, 0);
  assert.equal(lireCoches('{', tous).size, 0);
  assert.equal(lireCoches('{"licence":true}', tous).size, 0);
  assert.equal(lireCoches('[1,null]', tous).size, 0);
  assert.deepEqual([...lireCoches('["licence","inconnu","rcp"]', tous)], ['licence', 'rcp']);
});

test('le compte ne porte que sur les étapes affichées', () => {
  const v = visibles(avant, 'interne', 'rspm');
  const coches = new Set(['licence', 'urssaf-pamc']);
  assert.deepEqual(compte(coches, v), { faites: 1, total: v.length });
});

test('les règles du profil masquent les étapes hors profil', () => {
  const css = reglesDuProfil();
  assert.match(css, /#pr-these:checked/);
  assert.match(css, /data-statuts~="these"/);
  assert.match(css, /#pr-rspm:checked/);
  assert.match(css, /data-regimes~="rspm"/);
});

test('profil gardé : seules des valeurs connues, sinon le défaut', () => {
  assert.deepEqual(lireProfil(null), { statut: 'interne', regime: 'indecis' });
  assert.deepEqual(lireProfil('{'), { statut: 'interne', regime: 'indecis' });
  assert.deepEqual(lireProfil('{"statut":"these","regime":"pamc"}'), { statut: 'these', regime: 'pamc' });
  assert.deepEqual(lireProfil('{"statut":"chef","regime":"rspm"}'), { statut: 'interne', regime: 'rspm' });
});

test('revue : la dispense CARMF dit ses trois conditions', () => {
  const p = ETAPES.find((e) => e.id === 'carmf-pamc')!.piege!;
  assert.match(p, /que des remplacements/);
  assert.match(p, /CFE/);
  assert.match(p, /15 000/);
});

test('revue : la déclaration initiale de CFE et la note de rétrocession sont dans la liste', () => {
  const cfe = ETAPES.find((e) => e.id === 'cfe');
  assert.ok(cfe && /1447-C-SD/.test(cfe.texte) && /31 décembre/.test(cfe.quand + cfe.texte));
  const note = ETAPES.find((e) => e.id === 'note-retrocession');
  assert.ok(note && note.moment === 'chaque' && /261, 4, 1°/.test(note.texte));
  assert.match(ETAPES.find((e) => e.id === 'urssaf-pamc')!.texte, /« remplaçant »/);
});

test('revue : le plus grand nombre de démarches d’un profil (preuve de /outils)', () => {
  const avantes = ETAPES.filter((e) => e.moment === 'avant');
  const max = Math.max(...(['interne', 'dj', 'these'] as const).flatMap((s) => (['rspm', 'pamc'] as const).map((r) => visibles(avantes, s, r).length)));
  assert.equal(plusGrandProfil(avantes), max);
  assert.ok(plusGrandProfil(avantes) < avantes.length);
});
