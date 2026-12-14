/**
 * Cotations : les repères outre-mer du moyeu (src/data/cotations/drom.ts). Chaque montant a son relevé, et le
 * texte du relevé l'écrit, colonne par colonne ; `refusDesReperes` refuse un montant faussé, un relevé absent,
 * un code oublié.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cellulesDuReleve, lignesOutreMer, montantDeCellule, refusDesReperes, relevesParId } from '../drom.ts';
import { NOTE_CCAM, NOTE_MAYOTTE, REPERES_OUTRE_MER, TERRITOIRES } from '../../../data/cotations/drom.ts';
import { TABLEAU, UNITES } from '../../../data/cotations/moyeu.ts';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const lire = (f: string) => JSON.parse(readFileSync(join(RACINE, f), 'utf8'));
const MOTEUR = lire('src/data/cotations/moteur.json');
const RELEVES = relevesParId(lire('outils/cotations/releves/ameli-tarifs-mg.json'), lire('outils/cotations/releves/ameli-ccam-annexe-24.json'));

/** « 36,00 », « 29,60 », « 12 » : un montant tel que la page l'écrit (deux décimales, ou aucune). */
const ecrit = (m: number) => [m.toFixed(2).replace('.', ','), ...(Number.isInteger(m) ? [String(m)] : [])];

test('la base réelle : aucun refus', () => {
  assert.deepEqual(refusDesReperes(MOTEUR, RELEVES, REPERES_OUTRE_MER), []);
});

test('chaque montant a son relevé, et le texte du relevé écrit ce montant dans sa colonne', () => {
  for (const r of REPERES_OUTRE_MER) {
    assert.ok(r.releves.length > 0, `${r.code} sans relevé`);
    for (const id of r.releves) {
      const rel = RELEVES[id];
      assert.ok(rel, `${r.code} : relevé ${id} absent`);
      assert.equal(rel.document, 'ameli-tarifs-mg');
      const c = cellulesDuReleve(rel.extrait);
      assert.ok(c, `${id} : quatre colonnes de montants`);
      r.montants.forEach((m, i) => {
        if (m === null) assert.equal(c.outreMer[i], '(3)', `${r.code}, ${TERRITOIRES[i].court}`);
        else {
          assert.ok(ecrit(m).includes(c.outreMer[i]), `${r.code}, ${TERRITOIRES[i].court} : ${m} ici, « ${c.outreMer[i]} » au relevé`);
          assert.ok(ecrit(m).some((t) => rel.extrait.includes(` ${t}`)), `${id} n'écrit pas ${m}`);
        }
      });
    }
  }
});

test('chaque code NGAP de la base a son repère ; aucun acte de la CCAM', () => {
  const ngap = MOTEUR.codes.filter((c: { nomenclature: string }) => c.nomenclature === 'NGAP').map((c: { code: string }) => c.code).sort();
  assert.deepEqual(REPERES_OUTRE_MER.map((r) => r.code).sort(), ngap);
});

test('les notes citées existent : la garde régulée à Mayotte, le coefficient de la CCAM', () => {
  assert.match(RELEVES[NOTE_MAYOTTE].extrait, /n’est pas appliqué à Mayotte/);
  assert.match(RELEVES[NOTE_CCAM].extrait, /^\(1\) Coefficients de majoration pour les Antilles/);
  for (const r of REPERES_OUTRE_MER.filter((x) => x.montants.includes(null))) assert.match(r.code, /^(CR|VR)[NMDS]$/);
});

test('refusDesReperes : un montant faussé, un null de trop, un relevé absent, un code oublié, un code CCAM', () => {
  const sans = (code: string) => REPERES_OUTRE_MER.filter((r) => r.code !== code);
  const avec = (code: string, autre: Partial<(typeof REPERES_OUTRE_MER)[number]>) => REPERES_OUTRE_MER.map((r) => (r.code === code ? { ...r, ...autre } : r));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, avec('G', { montants: [36, 37, 36] })).some((x) => /G : Guyane Réunion, 37 ici, « 36,00 »/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, avec('COE', { montants: [72, 72, 72] })).some((x) => /COE : Mayotte/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, avec('CRN', { montants: [42.5, 42.5, 42.5] })).some((x) => /CRN : Mayotte, 42.5 ici, « \(3\) »/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, avec('G', { releves: ['inconnu'] })).some((x) => /relevé inconnu, qui n'existe pas/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, avec('G', { releves: ['ameli-tarifs-mg-p-2-vg'] })).some((x) => /ne nomme pas ce code/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, sans('MEG')).some((x) => /MEG est un code NGAP de la base sans repère/.test(x)));
  assert.ok(refusDesReperes(MOTEUR, RELEVES, [...REPERES_OUTRE_MER, { code: 'DEQP003', montants: [1, 1, 1], releves: ['ameli-tarifs-mg-p-2-g'] }]).some((x) => /DEQP003 est un acte de la CCAM/.test(x)));
  const { [NOTE_CCAM]: _, ...sansNote } = RELEVES;
  assert.ok(refusDesReperes(MOTEUR, sansNote, REPERES_OUTRE_MER).some((x) => /la note .* manque/.test(x)));
});

test('montantDeCellule et lignesOutreMer : rangées comme le tableau du moyeu, libellés de la base', () => {
  assert.equal(montantDeCellule('29,60'), 29.6);
  assert.equal(montantDeCellule('12'), 12);
  assert.equal(montantDeCellule('(3)'), null);
  const groupes = lignesOutreMer(MOTEUR, TABLEAU, REPERES_OUTRE_MER, UNITES);
  assert.deepEqual(groupes.map((g) => g.id), ['consultations', 'majorations', 'indemnites']);
  const ordre = TABLEAU.flatMap((g) => g.lignes.map((l) => l.code)).filter((c) => REPERES_OUTRE_MER.some((r) => r.code === c));
  assert.deepEqual(groupes.flatMap((g) => g.lignes.map((l) => l.code)), ordre);
  const g = groupes[0].lignes.find((l) => l.code === 'G');
  assert.equal(g?.libelle, MOTEUR.codes.find((c: { code: string }) => c.code === 'G').libelle);
  assert.equal(groupes[2].lignes.find((l) => l.code === 'IK')?.unite, 'le km');
});

test('les textes du bloc : aucun mot interdit, apostrophe typographique, insécable avant « : »', async () => {
  const { TEXTES, CHANGEMENTS } = await import('../../../data/cotations/moyeu.ts');
  const { MOTS_INTERDITS } = await import('../../../../outils/cotations/assembler.mjs');
  const r = TEXTES.reperes;
  const textes = [r.titre, r.chapo('3 décembre 2026'), r.mgFranceAvant, r.mgFrance, r.noteTiret, r.noteCcam, r.sourceAvant, r.sourceLien, r.sourceApres('3 décembre 2026'),
    TEXTES.nonCouvertOutreMer.avant, TEXTES.nonCouvertOutreMer.lien, TEXTES.nonCouvertOutreMer.apres, ...CHANGEMENTS.map((c) => c.texte)];
  for (const t of textes) {
    for (const re of MOTS_INTERDITS as RegExp[]) assert.ok(!re.test(t.replace(/ /g, ' ')), `« ${t} » (${re})`);
    assert.ok(!/'/.test(t), `apostrophe droite : « ${t} »`);
    assert.ok(!/ [:;?!]/.test(t), `espace ordinaire avant une ponctuation haute : « ${t} »`);
  }
  // Le chapô dit les trois limites et renvoie à la CPAM.
  assert.match(r.chapo('x'), /règles de cumul.*indemnités kilométriques.*majorations locales.*CPAM/s);
});
