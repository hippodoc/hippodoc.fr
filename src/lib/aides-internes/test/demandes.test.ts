/** Les demandes prêtes à envoyer : `node --test src/lib/aides-internes/test/` (npm run test:aides-internes). */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ANNEXE_TRANSPORT, DEMANDES, REMPLACEMENTS_TRANSPORT, champsDe, champsDuModeleOfficiel, champsVides, dateFr, lienMessagerie, remplir, texte } from '../demandes.ts';

test('chaque modèle, objet et destinataire ne nomme que des champs connus', () => {
  for (const d of DEMANDES) {
    for (const m of [d.modele, d.objet, d.destinataire]) if (m) remplir(m, {}, champsDe(d));
  }
});

test('une demande est une lettre (modèle, objet, pièces) ou des étapes', () => {
  for (const d of DEMANDES) {
    if (d.forme === 'lettre') assert.ok(d.modele && d.objet && d.pieces?.length, d.id);
    else assert.ok(d.etapes?.length && !d.modele, d.id);
    assert.match(d.source.url, /^https:\/\//, d.id);
  }
});

test('identifiants uniques, et une aide ne mène qu’à une demande', () => {
  assert.equal(new Set(DEMANDES.map((d) => d.id)).size, DEMANDES.length);
  const aides = DEMANDES.flatMap((d) => d.aides);
  assert.equal(new Set(aides).size, aides.length);
});

test('un champ vide reste entre crochets, un champ rempli prend sa valeur', () => {
  const champs = [{ id: 'chu', libelle: 'CHU', vide: 'ton CHU' }];
  assert.equal(texte(remplir('Au {chu}.', {}, champs)), 'Au [ton CHU].');
  assert.equal(texte(remplir('Au {chu}.', { chu: '  CHU de Lille ' }, champs)), 'Au CHU de Lille.');
  assert.throws(() => remplir('{inconnu}', {}, champs), /champ inconnu/);
});

test('les dates s’écrivent à la française', () => {
  assert.equal(dateFr('2026-11-02'), '2 novembre 2026');
  assert.equal(dateFr('2027-05-01'), '1er mai 2027');
  assert.equal(dateFr('demain'), 'demain');
  const d = DEMANDES.find((x) => x.modele?.includes('{stageDebut}'))!;
  assert.match(texte(remplir(d.modele!, { stageDebut: '2026-11-02' }, champsDe(d))), /2 novembre 2026/);
});

test('le lien de messagerie encode objet et texte, sans destinataire', () => {
  const l = lienMessagerie('Objet : 75 %', 'Ligne 1\nLigne 2 & co');
  assert.equal(l, 'mailto:?subject=Objet%20%3A%2075%20%25&body=Ligne%201%0D%0ALigne%202%20%26%20co');
});

test('« il te manque » liste les champs vides que la demande utilise, et eux seuls', () => {
  const d = DEMANDES.find((x) => x.id === 'gardes')!;
  const vides = champsVides(d, { prenom: 'Léa' }).map((c) => c.id);
  assert.ok(vides.includes('nbGardes') && vides.includes('chu'));
  assert.ok(!vides.includes('prenom'));
  assert.ok(!vides.includes('stageAdresse'), 'la demande des gardes n’utilise pas l’adresse du stage');
});

test('le modèle officiel du transport est l’annexe de l’arrêté, mot pour mot', () => {
  const fichier = readFileSync(new URL('../../../../outils/aides-internes/modeles/transport-annexe.txt', import.meta.url), 'utf8').trim();
  assert.equal(ANNEXE_TRANSPORT, fichier);
  const d = DEMANDES.find((x) => x.id === 'transport')!;
  assert.ok(d.officiel);
  // Défaire les remplacements redonne l'annexe : rien d'autre n'a changé.
  let t = d.modele!;
  for (const [de, vers] of REMPLACEMENTS_TRANSPORT) t = t.replace(vers, de);
  assert.equal(t, ANNEXE_TRANSPORT);
  assert.throws(() => champsDuModeleOfficiel('rien', [['absent', 'x']]), /pas une fois/);
});

test('la demande d’hébergement porte l’attestation de l’article 2 de l’arrêté', () => {
  const d = DEMANDES.find((x) => x.id === 'hebergement')!;
  assert.match(d.modele!, /certifie sur l’honneur supporter la charge d’un logement à titre onéreux/);
});
