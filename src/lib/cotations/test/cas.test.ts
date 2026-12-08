/**
 * Cotations (MIGRATION.md § 9.io) : chaque cas de `outils/cotations/cas/` (cas d'école, écrits d'après la carte et les
 * textes) et de `outils/cotations/cas-chemin/` (cas de chemin, instantanés du moteur) rejoué contre la vraie base `BASE`.
 * `npm run test:cotations`. Plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 7).
 *
 * Comparé : le statut, les lignes (code et montant, sans ordre), le total, les codes de « Ne pas ajouter » (sans ordre), le
 * nombre d'« À vérifier », et les alternatives (sans ordre : les lignes et le total de chacune, et ses « Ne pas ajouter » et
 * son nombre d'« À vérifier » quand le cas les écrit). Un écart se tranche sur la carte et le texte (consigne-cas.md,
 * « Rejouer et trancher ») ; un cas de chemin se régénère (`node outils/cotations/cas-chemin.mjs`), son écart se relit.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coter } from '../moteur.ts';
import { BASE } from '../../../data/cotations/base.ts';
import type { Resultat } from '../types.ts';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const DOSSIERS = ['outils/cotations/cas', 'outils/cotations/cas-chemin'];

interface LigneAttendue { code: string; montant: number }
interface Alternative { lignes: LigneAttendue[]; total: number; nePasAjouter?: string[]; aVerifier?: number }
interface Attendu { statut: string; lignes?: LigneAttendue[]; total?: number; nePasAjouter?: string[]; aVerifier?: number; alternatives?: Alternative[] }

const lignes = (l: LigneAttendue[]) => l.map((x) => `${x.code}=${x.montant.toFixed(2)}`).sort().join(' + ') || '-';
const codes = (l: string[]) => [...l].sort().join(',');

/** Ce qui sépare l'attendu du résultat (vide : le cas passe). Un champ absent de l'attendu n'est pas comparé. */
export function ecarts(a: Attendu, r: Resultat): string[] {
  const d: string[] = [];
  if (r.statut !== a.statut) d.push(`statut ${a.statut} ≠ ${r.statut}`);
  if (lignes(a.lignes ?? []) !== lignes(r.lignes)) d.push(`lignes ${lignes(a.lignes ?? [])} ≠ ${lignes(r.lignes)}`);
  if (Math.round((a.total ?? 0) * 100) !== Math.round(r.total * 100)) d.push(`total ${a.total ?? 0} ≠ ${r.total}`);
  if (a.nePasAjouter && codes(a.nePasAjouter) !== codes(r.nePasAjouter.map((x) => x.code))) d.push(`« Ne pas ajouter » [${codes(a.nePasAjouter)}] ≠ [${codes(r.nePasAjouter.map((x) => x.code))}]`);
  if (a.aVerifier !== undefined && a.aVerifier !== r.aVerifier.length) d.push(`« À vérifier » ${a.aVerifier} ≠ ${r.aVerifier.length}`);
  // Les alternatives : chacune de l'attendu trouve la sienne (mêmes lignes), et elles sont autant.
  const attendues = a.alternatives ?? [];
  if (attendues.length !== r.alternatives.length) d.push(`alternatives ${attendues.length} ≠ ${r.alternatives.length} (${r.alternatives.map((x) => lignes(x.lignes)).join(' | ')})`);
  for (const alt of attendues) {
    const y = r.alternatives.find((x) => lignes(x.lignes) === lignes(alt.lignes));
    if (!y) {
      d.push(`alternative ${lignes(alt.lignes)} absente`);
      continue;
    }
    if (Math.round(alt.total * 100) !== Math.round(y.total * 100)) d.push(`alternative ${lignes(alt.lignes)} : total ${alt.total} ≠ ${y.total}`);
    if (alt.nePasAjouter && codes(alt.nePasAjouter) !== codes(y.nePasAjouter.map((x) => x.code))) d.push(`alternative ${lignes(alt.lignes)} : « Ne pas ajouter » [${codes(alt.nePasAjouter)}] ≠ [${codes(y.nePasAjouter.map((x) => x.code))}]`);
    if (alt.aVerifier !== undefined && alt.aVerifier !== y.aVerifier.length) d.push(`alternative ${lignes(alt.lignes)} : « À vérifier » ${alt.aVerifier} ≠ ${y.aVerifier.length}`);
  }
  return d;
}

const fichiers = DOSSIERS.flatMap((d) =>
  existsSync(join(RACINE, d)) ? readdirSync(join(RACINE, d)).filter((f) => f.endsWith('.json')).sort().map((f) => `${d}/${f}`) : [],
);

test('les cas d’école sont là (plus de 300, dont des courants), et chaque fichier de cas est une liste', () => {
  const ecole = fichiers.filter((f) => f.startsWith('outils/cotations/cas/'));
  const cas = ecole.flatMap((f) => JSON.parse(readFileSync(join(RACINE, f), 'utf8')));
  assert.ok(cas.length >= 300, `${cas.length} cas d'école`);
  assert.ok(cas.filter((c: { courant: boolean }) => c.courant).length >= 50);
});

for (const fichier of fichiers) {
  test(`rejoués contre la base : ${fichier}`, () => {
    const cas = JSON.parse(readFileSync(join(RACINE, fichier), 'utf8')) as { id: string; reponses: Record<string, never>; attendu: Attendu }[];
    assert.ok(Array.isArray(cas) && cas.length > 0, fichier);
    const faux = cas.flatMap((c) => {
      const d = ecarts(c.attendu, coter(BASE, c.reponses));
      return d.length ? [`${c.id} : ${d.join(' ; ')}`] : [];
    });
    assert.deepEqual(faux, [], `${faux.length} cas sur ${cas.length} ne donnent pas leur attendu :\n${faux.join('\n')}`);
  });
}

test('le comparateur voit chaque écart (statut, lignes, total, « Ne pas ajouter », « ? », alternatives)', () => {
  const [h2] = JSON.parse(readFileSync(join(RACINE, 'outils/cotations/cas/h-consultations-longues.json'), 'utf8')).filter((c: { id: string }) => c.id === 'h2-gl1-ou-msh');
  const r = coter(BASE, h2.reponses);
  assert.deepEqual(ecarts(h2.attendu, r), []);
  const change = (f: (a: Attendu) => void) => {
    const a = structuredClone(h2.attendu) as Attendu;
    f(a);
    return ecarts(a, r).length;
  };
  assert.equal(change((a) => (a.statut = 'ok')), 1);
  assert.equal(change((a) => (a.lignes = [{ code: 'G', montant: 30 }])), 1);
  assert.equal(change((a) => (a.total = 30)), 1);
  assert.equal(change((a) => (a.nePasAjouter = ['G'])), 1);
  assert.equal(change((a) => (a.aVerifier = 2)), 1);
  assert.equal(change((a) => a.alternatives!.pop()), 1);
  assert.equal(change((a) => (a.alternatives![0].lignes[0].montant = 31)), 1);
  assert.equal(change((a) => (a.alternatives![1].total = 61)), 1);
  assert.equal(change((a) => (a.alternatives![1].nePasAjouter = ['XX'])), 1);
  assert.equal(change((a) => (a.alternatives![1].aVerifier = 9)), 1);
  assert.equal(change((a) => delete a.alternatives), 1);
});
