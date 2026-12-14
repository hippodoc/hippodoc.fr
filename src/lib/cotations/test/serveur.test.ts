/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : les deux fonctions de Vercel, essayées telles
 * qu'elles sont construites. `POST` et `GET` sont importés des routes elles-mêmes (src/pages/api/cotations/), qui lisent
 * la vraie base ; la garde fermée s'essaie sur `repondreAuCalcul` et `repondreAuReleve` avec une base vide (ce que le
 * greffon `gardeDeLaBase` leur donne alors).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { POST } from '../../../pages/api/cotations/coter.ts';
import { GET } from '../../../pages/api/cotations/releve.ts';
import { calculer, CORPS_MAX } from '../calcul.ts';
import { coter, questionsUtiles } from '../moteur.ts';
import { presenter } from '../presentation.ts';
import { questionDeLaSituation } from '../situations.ts';
import { creerLimiteur, MESSAGES, repondreAuCalcul, repondreAuReleve } from '../serveur.ts';
import type { Base, Releve, Reponses } from '../types.ts';

const MOTEUR = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8')) as Omit<Base, 'releves'>;
const RELEVES = JSON.parse(readFileSync('src/data/cotations/releves.json', 'utf8')) as Record<string, Releve>;
const DATE = '2026-12-14';

let ip = 0;
/** Une adresse neuve par demande (le seau de jetons de la route est partagé entre les essais). */
const nouvelleAdresse = () => `10.0.${Math.floor(++ip / 250)}.${ip % 250}`;

const demande = (corps: unknown, { type = 'application/json', origine, brut }: { type?: string; origine?: string; brut?: string } = {}) =>
  new Request('https://www.hippodoc.fr/api/cotations/coter', {
    method: 'POST',
    headers: { 'content-type': type, ...(origine ? { origin: origine } : {}) },
    body: brut ?? JSON.stringify(corps),
  });

const appeler = async (r: Request, adresse = nouvelleAdresse()) => {
  const reponse = await POST({ request: r, clientAddress: adresse } as never);
  return { reponse, corps: await reponse.json() };
};

/** Des réponses tirées des cas d'école (tous les fichiers de outils/cotations/cas/), pour couvrir la base. */
const CAS: Reponses[] = readdirSync('outils/cotations/cas')
  .filter((f) => f.endsWith('.json'))
  .flatMap((f) => JSON.parse(readFileSync(join('outils/cotations/cas', f), 'utf8')) as { reponses: Reponses }[])
  .map((c) => c.reponses);

test('serveur : la réponse a la forme que l\'îlot attend, et elle est celle du moteur', async () => {
  const reponses = { dateActe: DATE, lieu: 'domicile', actes: ['ecg'], age: '80-plus' };
  const { reponse, corps } = await appeler(demande({ reponses }));
  assert.equal(reponse.status, 200);
  assert.equal(reponse.headers.get('cache-control'), 'private, no-store');
  assert.match(reponse.headers.get('content-type') ?? '', /^application\/json/);
  // `aVerifierOuvert` : un « À vérifier » tient à une question encore sans réponse (ici, le rang du patient à domicile).
  assert.deepEqual(Object.keys(corps).sort(), ['aVerifierOuvert', 'affichage', 'utiles']);
  assert.equal(corps.aVerifierOuvert, true);
  assert.deepEqual(corps.utiles, questionsUtiles(MOTEUR as Base, reponses).map((q) => q.id));
  assert.deepEqual(corps.affichage, presenter(MOTEUR, coter(MOTEUR as Base, reponses)));
  // Les questions dans l'ordre de la base.
  const ordre = MOTEUR.questions.map((q) => q.id);
  assert.deepEqual([...corps.utiles].sort((a: string, b: string) => ordre.indexOf(a) - ordre.indexOf(b)), corps.utiles);
});

test('serveur : une situation reçoit la question où amener le médecin', async () => {
  const reponses = { dateActe: DATE, actes: ['apres-hospit'] };
  const situation = { codes: ['GL1', 'MSH', 'MIC'], actes: ['apres-hospit'] };
  const { reponse, corps } = await appeler(demande({ reponses, situation }));
  assert.equal(reponse.status, 200);
  assert.equal(corps.questionVisee, questionDeLaSituation(MOTEUR, reponses, { ...situation, reponses: { actes: situation.actes } }));
  assert.equal(typeof corps.questionVisee, 'string');
});

test('serveur : une réponse invalide tombe (comme etat.ts), une demande mal formée est refusée', async () => {
  const valide = await appeler(demande({ reponses: { dateActe: DATE } }));
  const invalides = await appeler(demande({ reponses: { dateActe: DATE, lieu: 'lune', age: 7, actes: 'ecg', inconnue: 'x', secteur: ['s1'] } }));
  assert.equal(invalides.reponse.status, 200);
  assert.deepEqual(invalides.corps, valide.corps);
  for (const [nom, r] of [
    ['JSON illisible', demande(null, { brut: '{"reponses":' })],
    ['un tableau', demande([{ reponses: {} }])],
    ['sans réponses', demande({})],
    ['réponses en tableau', demande({ reponses: [] })],
    ['une clé de trop', demande({ reponses: {}, regles: [] })],
    ['situation illisible', demande({ reponses: {}, situation: { codes: 'GL1' } })],
    ['code de situation illisible', demande({ reponses: {}, situation: { codes: ['<script>'] } })],
    ['question de situation inconnue', demande({ reponses: {}, situation: { codes: [], question: 'nulle' } })],
  ] as const) {
    const { reponse, corps } = await appeler(r);
    assert.equal(reponse.status, 400, nom);
    assert.deepEqual(corps, { erreur: MESSAGES.format }, nom);
  }
  const { reponse } = await appeler(demande({ reponses: {} }, { type: 'text/plain' }));
  assert.equal(reponse.status, 415);
});

test('serveur : un corps trop long est refusé (annoncé ou non), sans être lu en entier', async () => {
  const long = JSON.stringify({ reponses: { dateActe: DATE, bourrage: 'x'.repeat(CORPS_MAX) } });
  const { reponse } = await appeler(demande(null, { brut: long }));
  assert.equal(reponse.status, 413);
  // Sans `content-length` (corps en flux) : la lecture s'arrête au plafond.
  const flux = new ReadableStream<Uint8Array>({
    start(c) {
      for (let i = 0; i < 20; i++) c.enqueue(new TextEncoder().encode('x'.repeat(1024)));
      c.close();
    },
  });
  const r = new Request('https://www.hippodoc.fr/api/cotations/coter', { method: 'POST', headers: { 'content-type': 'application/json' }, body: flux, duplex: 'half' } as RequestInit);
  const { reponse: r2 } = await appeler(r);
  assert.equal(r2.status, 413);
});

test('serveur : aucune règle, aucun identifiant de règle, aucune condition dans les réponses (cas d\'école)', async () => {
  const ids = MOTEUR.regles.map((r) => r.id);
  let vus = 0;
  for (const reponses of CAS) {
    const { reponse, corps } = await appeler(demande({ reponses }));
    assert.equal(reponse.status, 200);
    const texte = JSON.stringify(corps);
    for (const id of ids) assert.ok(!texte.includes(`"${id}"`), `l'identifiant de règle ${id} est dans une réponse`);
    assert.doesNotMatch(texte, /"(?:regles|si|tous|un|non|priorite|depuis|jusquAu|statut|verifieLe)":/);
    vus++;
  }
  assert.ok(vus > 100, `${vus} cas rejoués`);
});

test('serveur : une demande dont l\'adaptateur ne connaît pas l\'adresse passe (clientAddress lue tard)', async () => {
  const contexte = { request: demande({ reponses: {} }), get clientAddress(): string { throw new Error('ClientAddressNotAvailable'); } };
  assert.equal((await POST(contexte as never)).status, 200);
  const r = new Request(`https://www.hippodoc.fr/api/cotations/releve?id=${Object.keys(RELEVES)[0]}`);
  assert.equal((await GET({ request: r, get clientAddress(): string { throw new Error('ClientAddressNotAvailable'); } } as never)).status, 200);
});

test('serveur : une autre origine est refusée, la même passe', async () => {
  assert.equal((await appeler(demande({ reponses: {} }, { origine: 'https://ailleurs.example' }))).reponse.status, 403);
  assert.equal((await appeler(demande({ reponses: {} }, { origine: 'https://www.hippodoc.fr' }))).reponse.status, 200);
});

test('serveur : 60 calculs par minute et par adresse, puis 429 avec Retry-After ; une autre adresse passe', async () => {
  const adresse = nouvelleAdresse();
  for (let i = 0; i < 60; i++) assert.equal((await appeler(demande({ reponses: {} }), adresse)).reponse.status, 200, `demande ${i + 1}`);
  const { reponse, corps } = await appeler(demande({ reponses: {} }), adresse);
  assert.equal(reponse.status, 429);
  assert.deepEqual(corps, { erreur: MESSAGES.limite });
  assert.ok(Number(reponse.headers.get('retry-after')) >= 1);
  assert.equal((await appeler(demande({ reponses: {} }))).reponse.status, 200);
});

test('serveur : le seau se remplit avec le temps, et oublie les adresses en trop', () => {
  const l = creerLimiteur({ capacite: 2, cles: 3 });
  assert.equal(l.prendre('a', 0).ok, true);
  assert.equal(l.prendre('a', 0).ok, true);
  assert.deepEqual(l.prendre('a', 0), { ok: false, attente: 30 });
  assert.equal(l.prendre('a', 30_000).ok, true, 'un jeton toutes les 30 s (2 par minute)');
  for (const k of ['b', 'c', 'd', 'e']) assert.equal(l.prendre(k, 30_000).ok, true);
});

test('serveur : garde fermée (base vide), 404 sans rien de la base ; une panne du moteur ne dit rien de la demande', async () => {
  const vide = { verifieLe: '', questions: [], codes: [], regles: [] };
  const r = await repondreAuCalcul(demande({ reponses: { age: '80-plus' } }), { base: vide, ip: '1.1.1.1', limiteur: creerLimiteur() });
  assert.equal(r.status, 404);
  assert.deepEqual(await r.json(), { erreur: MESSAGES.fermee });
  const rel = repondreAuReleve(new Request('https://www.hippodoc.fr/api/cotations/releve?id=x'), { releves: {}, ip: '1.1.1.1', limiteur: creerLimiteur() });
  assert.equal(rel.status, 404);
  // Une base qui fait lever le moteur (identifiant de règle en double) : 500, message générique.
  const regle = MOTEUR.regles[0];
  const casse = { ...MOTEUR, regles: [regle, { ...regle }] };
  const erreur = console.error;
  const journal: string[] = [];
  console.error = (...a: unknown[]) => journal.push(a.join(' '));
  try {
    const p = await repondreAuCalcul(demande({ reponses: { dateActe: DATE, age: '80-plus' } }), { base: casse, ip: '1.1.1.1', limiteur: creerLimiteur() });
    assert.equal(p.status, 500);
    assert.deepEqual(await p.json(), { erreur: MESSAGES.panne });
  } finally {
    console.error = erreur;
  }
  assert.ok(journal.length === 1 && !journal[0].includes('80-plus') && !journal[0].includes(regle.id), journal.join('\n'));
});

test('serveur : un relevé par son identifiant ; inconnu ou mal écrit, 404', async () => {
  const id = Object.keys(RELEVES)[0];
  const r = await GET({ request: new Request(`https://www.hippodoc.fr/api/cotations/releve?id=${id}`), clientAddress: nouvelleAdresse() } as never);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), RELEVES[id]);
  assert.match(r.headers.get('cache-control') ?? '', /^private\b/);
  for (const mauvais of ['inconnu-du-registre', '../moteur', '__proto__', 'constructor', '']) {
    const r404 = await GET({ request: new Request(`https://www.hippodoc.fr/api/cotations/releve?id=${encodeURIComponent(mauvais)}`), clientAddress: nouvelleAdresse() } as never);
    assert.equal(r404.status, 404, mauvais);
  }
});

test('serveur : le calcul du build et celui du serveur sont les mêmes (rien ne bouge à l\'hydratation)', async () => {
  const reponses = { dateActe: DATE, actes: ['frottis'] };
  const { corps } = await appeler(demande({ reponses }));
  assert.deepEqual(corps, JSON.parse(JSON.stringify(calculer(MOTEUR, { reponses }))));
});
