/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : ce que l'îlot demande au serveur (client.ts), avec
 * un faux `fetch`. Un essai de plus après une panne du réseau ou une fonction qui démarre (502, 503, 504), jamais après
 * un refus ; une demande annulée ne dit rien ; jamais de calcul local.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ADRESSE_DU_CALCUL, chargerReleves, cleDesReponses, demanderLeCalcul, MESSAGES_DE_PANNE, PanneDuCalcul } from '../client.ts';

const CALCUL = { utiles: ['dateActe'], affichage: { etat: 'cotation' } };
const json = (corps: unknown, status = 200) => new Response(JSON.stringify(corps), { status, headers: { 'content-type': 'application/json' } });
const sansAttente = { attendre: async () => {} };

function faux(...suite: (Response | Error)[]) {
  const appels: { adresse: string; init: RequestInit }[] = [];
  const f = async (adresse: string, init: RequestInit) => {
    appels.push({ adresse, init });
    const r = suite.shift();
    if (!r) throw new Error('appel de trop');
    if (r instanceof Error) throw r;
    return r;
  };
  return { f, appels };
}

test('client : la demande part en POST, les réponses dans le corps, jamais dans l\'adresse', async () => {
  const { f, appels } = faux(json(CALCUL));
  const c = await demanderLeCalcul({ reponses: { age: '80-plus', relation: 'moi' } }, new AbortController().signal, { fetch: f, ...sansAttente });
  assert.deepEqual(c, CALCUL);
  assert.equal(appels.length, 1);
  assert.equal(appels[0].adresse, ADRESSE_DU_CALCUL);
  assert.equal(appels[0].init.method, 'POST');
  assert.doesNotMatch(appels[0].adresse, /\?/);
  assert.deepEqual(JSON.parse(String(appels[0].init.body)), { reponses: { age: '80-plus', relation: 'moi' } });
});

test('client : un second essai après une panne du réseau, puis le message « vérifie ta connexion »', async () => {
  const ok = faux(new TypeError('Failed to fetch'), json(CALCUL));
  assert.deepEqual(await demanderLeCalcul({ reponses: {} }, new AbortController().signal, { fetch: ok.f, ...sansAttente }), CALCUL);
  assert.equal(ok.appels.length, 2);
  const ko = faux(new TypeError('Failed to fetch'), new TypeError('Failed to fetch'));
  await assert.rejects(demanderLeCalcul({ reponses: {} }, new AbortController().signal, { fetch: ko.f, ...sansAttente }), (e: unknown) => e instanceof PanneDuCalcul && e.motif === 'reseau' && e.message === MESSAGES_DE_PANNE.reseau);
  assert.equal(ko.appels.length, 2);
});

test('client : une fonction qui démarre (503) a un second essai ; un refus (429, 400, 500) n\'en a pas', async () => {
  const demarre = faux(json({}, 503), json(CALCUL));
  assert.deepEqual(await demanderLeCalcul({ reponses: {} }, new AbortController().signal, { fetch: demarre.f, ...sansAttente }), CALCUL);
  for (const [statut, motif] of [[429, 'limite'], [400, 'serveur'], [500, 'serveur'], [404, 'serveur']] as const) {
    const r = faux(json({ erreur: 'x' }, statut));
    await assert.rejects(demanderLeCalcul({ reponses: {} }, new AbortController().signal, { fetch: r.f, ...sansAttente }), (e: unknown) => e instanceof PanneDuCalcul && e.motif === motif);
    assert.equal(r.appels.length, 1, String(statut));
  }
});

test('client : une demande annulée rejette avec l\'annulation, sans second essai', async () => {
  const ctrl = new AbortController();
  const f = async () => {
    ctrl.abort();
    throw new DOMException('annulée', 'AbortError');
  };
  await assert.rejects(demanderLeCalcul({ reponses: {} }, ctrl.signal, { fetch: f, ...sansAttente }), (e: unknown) => !(e instanceof PanneDuCalcul));
});

test('client : la clé des réponses ne dépend pas de l\'ordre des clés', () => {
  assert.equal(cleDesReponses({ a: 1, b: ['x'] }), cleDesReponses({ b: ['x'], a: 1 }));
  assert.notEqual(cleDesReponses({ a: 1 }), cleDesReponses({ a: 2 }));
});

test('client : les relevés d\'une source, un par un ; ceux qui ne viennent pas manquent, aucun : échec', async () => {
  const f = async (adresse: string) => (adresse.endsWith('id=b') ? json({ erreur: 'x' }, 404) : json({ extrait: adresse }));
  const lus = await chargerReleves(['essai-a', 'b'], f);
  assert.deepEqual(Object.keys(lus), ['essai-a']);
  assert.match(String((lus['essai-a'] as unknown as { extrait: string }).extrait), /\/api\/cotations\/releve\?id=essai-a$/);
  await assert.rejects(chargerReleves(['b'], f));
});
