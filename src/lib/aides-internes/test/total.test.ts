/** Le total des aides : `npm run test:aides-internes`. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculer, entier, estAffichee, montant, type AidePourTotal } from '../total.ts';

// Les règles de src/data/aidesInternes.ts, recopiées pour l'essai (le fichier importe des alias de Vite).
const AIDES: AidePourTotal[] = [
  { id: 'hebergement', mensuel: 300, si: { ambu: true, zip: true }, saufSi: [{ dj: true }, { loge: true }] },
  { id: 'transport', mensuel: 130, si: { ambu: true, km15: true }, saufSi: [{ dj: true }] },
  { id: 'dj-zip', mensuel: 1000, si: { dj: true, zip: true } },
  { id: 'logement-repas', mensuel: 84, si: { loge: false, nourri: false } },
  { id: 'logement', mensuel: 28, si: { loge: false, nourri: true } },
  { id: 'repas', mensuel: 56, si: { loge: true, nourri: false } },
  { id: 'abonnement', fourchette: [0, 104], selonPrix: { taux: 0.75, plafond: 104.04 }, si: { tc: true }, saufSi: [{ ambu: true, km15: true }] },
  { id: 'mobilite', fourchette: [8, 25], si: { velo: true } },
  { id: 'gardes', parGarde: 256.86, si: { gardes: true } },
  { id: 'apl', caf: true, si: { loyer: true, age: true } },
  { id: 'prime-activite', caf: true, si: {} },
];
const r = (coches: string[], gardes = 1) => ({ coches: new Set(coches), gardes });

test('sans réponse : 84 € (non logé, non nourri), la CAF signalée', () => {
  const t = calculer(AIDES, r([]));
  assert.deepEqual([t.bas, t.haut, t.auMoins, t.caf, t.nombre], [84, 84, false, true, 2]);
  assert.equal(montant(t), '84 €');
});

test('abonnement et vélo : une fourchette', () => {
  const t = calculer(AIDES, r(['tc', 'velo']));
  assert.equal(montant(t), '92 à 213 €');
});

test('les gardes en plus comptent, « 4 ou plus » donne « au moins »', () => {
  assert.equal(montant(calculer(AIDES, r(['gardes'], 2))), '598 €'); // 84 + 2 × 256,86 = 597,72
  assert.equal(montant(calculer(AIDES, r(['gardes'], 4))), 'au moins 1 111 €'); // 84 + 1 027,44
});

test('exclusions : logé par l’hôpital, pas d’hébergement ; docteur junior, sa prime seule', () => {
  assert.equal(calculer(AIDES, r(['ambu', 'zip', 'loge'])).bas, 56);
  assert.equal(montant(calculer(AIDES, r(['dj', 'zip', 'ambu', 'km15']))), '1 084 €');
  assert.ok(!estAffichee(AIDES[6], new Set(['tc', 'ambu', 'km15'])), 'abonnement retiré quand l’indemnité de transport s’applique');
});

test('les milliers prennent une espace insécable', () => {
  assert.equal(entier(1084), '1 084');
  assert.equal(entier(12345), '12 345');
  assert.equal(entier(84), '84');
});

test('le prix de l’abonnement rend le total exact (75 %, au plus 104,04 €)', () => {
  assert.equal(montant(calculer(AIDES, { coches: new Set(['tc']), gardes: 1, prixAbonnement: 50 })), '122\u00a0€'); // 84 + 37,50
  assert.equal(montant(calculer(AIDES, { coches: new Set(['tc']), gardes: 1, prixAbonnement: 200 })), '188\u00a0€'); // 84 + 104,04
  assert.equal(montant(calculer(AIDES, { coches: new Set(['tc']), gardes: 1 })), '84 à 188\u00a0€');
});
