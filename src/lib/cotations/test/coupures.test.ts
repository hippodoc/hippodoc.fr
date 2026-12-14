/**
 * Cotations (plan 3, tâche 1) : les coupures des textes de la base dans l'îlot. Un nombre et son unité (« 6 h »,
 * « 48 heures »), un mot et le « ? » qui le suit ne se séparent pas en fin de ligne ; au rendu seulement
 * (`texteNoue`, `nouerUnites` et `nouer` de src/lib/typo.ts), sans changer un caractère des données.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { nouerUnites } from '../../typo.ts';
import { texteNoue } from '../coupures.ts';
import type { Base } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));
const sansBalises = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** Ce qui reste hors des <span> noués : là où la ligne peut encore se couper. */
const horsDesNoeuds = (html: string) => html.replace(/<span class="(?:nb|num)">(?:[^<]|<span class="(?:nb|num)">[^<]*<\/span>)*<\/span>/g, '§');

test('nouerUnites : un nombre et son unité, un « ? » qui suit l’unité, dans un span ; rien d’autre ne bouge', () => {
  assert.equal(nouerUnites('De 20 h à 6 h ?'), 'De <span class="nb">20 h</span> à <span class="nb">6 h ?</span>');
  assert.equal(nouerUnites('Il est 23 h 40 : nuit'), 'Il est <span class="nb">23 h 40 :</span> nuit');
  assert.equal(nouerUnites('dans les 48 heures, 81 ans, 3 cm, 53,00 €, 100 %, le 1er janvier'),
    'dans les <span class="nb">48 heures</span>, <span class="nb">81 ans</span>, <span class="nb">3 cm</span>, <span class="nb">53,00 €</span>, <span class="nb">100 %</span>, le <span class="nb">1er janvier</span>');
  assert.equal(nouerUnites('2 hommes, 10 ha, G2 h'), '2 hommes, 10 ha, G2 h', 'un mot qui commence par une unité, un code');
  // Une tranche ne se coupe pas au trait d'union, avec ou sans « ans » (plan 3, tâche 3, ronde 1).
  assert.equal(nouerUnites('18-25, 45-50 ou 70-75 ans'), '<span class="nb">18-25</span>, <span class="nb">45-50</span> ou <span class="nb">70-75 ans</span>');
  assert.equal(nouerUnites('<a title="6 h">6 h</a>'), '<a title="6 h"><span class="nb">6 h</span></a>', 'les balises restent telles quelles');
});

test('texteNoue : sur chaque texte de la base que l’îlot affiche, aucun caractère changé, plus aucune coupure entre un nombre et son unité ni devant « ? »', () => {
  const textes = new Set([
    ...MOTEUR.questions.flatMap((q) => [q.libelle, q.aide ?? '', ...(q.options ?? []).map((o) => o.libelle)]),
    ...MOTEUR.regles.map((r) => r.raison),
  ]);
  let noues = 0;
  for (const t of textes) {
    const html = texteNoue(t);
    assert.equal(sansBalises(html), t, t);
    const reste = horsDesNoeuds(html);
    assert.ok(!/\d (?:h|heures?|ans|jours?|mois|km|cm|lignes|paquets|%|€)(?![\p{L}])/u.test(reste), `${t}\n${reste}`);
    assert.ok(!/[^\s§] \?/.test(reste), `« ? » séparable : ${t}\n${reste}`);
    if (html !== t) noues++;
  }
  assert.ok(noues > 300, `${noues} textes noués`);
});

test('texteNoue : un `.nb` n’en contient pas d’autre (« 26 ans : » d’un seul tenant)', () => {
  assert.equal(texteNoue('Moins de 26 ans : contraception'), 'Moins de <span class="nb">26 ans :</span> contraception');
  for (const t of MOTEUR.regles.map((r) => r.raison)) assert.ok(!/<span class="nb">[^<]*<span/.test(texteNoue(t)), t);
});
