/**
 * Cotations (MIGRATION.md § 9.ir) : les tests du contrôle des sources (`outils/cotations/controle-sources.mjs`,
 * tâche 8), pris par `npm run test:cotations`. Plan : docs/superpowers/plans/2026-12-07-cotations-base.md.
 *
 * Le dossier sain : `fixtures/bon/` (fictif), plus le fichier de son document `present` (et son
 * empreinte au registre), ses deux valeurs « prévues » datées du 1er janvier 2027, et la base que
 * l'assembleur en écrit. Contrôlé le 13 décembre 2026, il passe. Chaque essai fausse une chose et
 * attend exactement son signal.
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assembler } from '../assembler.mjs';
import { controler } from '../controle-sources.mjs';

const ici = dirname(fileURLToPath(import.meta.url));
const LE = '2026-12-13';

const temporaires = [];
after(() => temporaires.forEach((d) => rmSync(d, { recursive: true, force: true })));

function modifier(d, fichier, change) {
  const chemin = join(d, fichier);
  const valeur = JSON.parse(readFileSync(chemin, 'utf8'));
  change(valeur);
  writeFileSync(chemin, JSON.stringify(valeur, null, 2));
}

/** Le dossier sain, et sa base écrite (`base.ts` à côté). */
function sain() {
  const d = mkdtempSync(join(tmpdir(), 'cotations-controle-'));
  temporaires.push(d);
  cpSync(join(ici, 'fixtures', 'bon'), d, { recursive: true });
  writeFileSync(join(d, 'package.json'), '{ "type": "module" }\n');
  const contenu = 'Nomenclature fictive, essai du contrôle des sources\n';
  mkdirSync(join(d, 'sources', 'documents'), { recursive: true });
  writeFileSync(join(d, 'sources', 'documents', 'exemple-nomenclature.pdf'), contenu);
  modifier(d, 'sources/index.json', (r) => (r.find((x) => x.id === 'exemple-nomenclature').empreinte = createHash('sha256').update(contenu).digest('hex')));
  modifier(d, 'fiches/consultations.json', (f) => (f.codes[0].tarifs.find((t) => t.statut === 'prevue').depuis = '2027-01-01'));
  modifier(d, 'fiches/majorations.json', (f) => (f.regles.find((r) => r.id === 'ajout-m1-tout-patient').depuis = '2027-01-01'));
  const { erreurs } = assembler({ dossier: d, sortie: join(d, 'base.ts'), aujourdhui: LE });
  assert.deepEqual(erreurs, [], 'le dossier sain doit s\'assembler');
  return d;
}

const controle = (d, le = LE) => controler({ dossier: d, base: join(d, 'base.ts'), le });

test('dossier sain : aucun écart ; les informations disent les documents à fournir, en ligne, et le dernier contrôle', async () => {
  const { ecarts, infos } = await controle(sain());
  assert.deepEqual(ecarts, []);
  assert.ok(infos.some((i) => i === 'à fournir : « exemple-a-fournir » (Circulaire fictive, pas encore fournie (essai de l\'assembleur))'), infos.join('\n'));
  assert.ok(infos.some((i) => i.startsWith('texte en ligne : « exemple-texte-officiel »')), infos.join('\n'));
  assert.ok(infos.includes('dernier contrôle : le 2026-12-10, Journal officiel lu jusqu\'au 2026-12-10, base à jour : rien de nouveau'), infos.join('\n'));
  assert.ok(!infos.some((i) => i.startsWith('en attente :')), 'aucune entrée à baseAJour false en attente');
  assert.ok(!infos.some((i) => i.includes("comité d'alerte")), 'pas de rappel du comité en décembre');
});

test('document présent : fichier absent, ou empreinte différente', async () => {
  const d = sain();
  rmSync(join(d, 'sources', 'documents', 'exemple-nomenclature.pdf'));
  assert.deepEqual((await controle(d)).ecarts, ['document « exemple-nomenclature » : fichier sources/documents/exemple-nomenclature.pdf absent : ne rien remettre seul (controle-mensuel.md, § 3 bis)']);
  writeFileSync(join(d, 'sources', 'documents', 'exemple-nomenclature.pdf'), 'autre contenu\n');
  const { ecarts } = await controle(d);
  assert.equal(ecarts.length, 1, ecarts.join('\n'));
  assert.match(ecarts[0], /^document « exemple-nomenclature » : l'empreinte de sources\/documents\/exemple-nomenclature\.pdf n'est plus celle du registre \(registre [0-9a-f]{12}…, fichier [0-9a-f]{12}…\) : ne jamais recalculer l'empreinte seul ; le propriétaire dit si le document a changé \(controle-mensuel\.md, § 3 bis\)$/);
});

test('valeur prévue dont la date est passée : signalée, sans inviter à changer la fiche seul (tarif et règle)', async () => {
  const d = sain();
  const { ecarts } = await controle(d, '2027-01-01');
  assert.deepEqual(ecarts, [
    'tarif prévu de « A1 » (secteur tous, 32,50 €, depuis le 2027-01-01) : la date est passée : ne rien changer seul, la confirmer par le relevé du texte qui la confirme (controle-mensuel.md, § 3 bis)',
    'règle prévue « ajout-m1-tout-patient » (depuis le 2027-01-01) : la date est passée : ne rien changer seul, la confirmer par le relevé du texte qui la confirme (controle-mensuel.md, § 3 bis)',
  ]);
  // La veille, rien.
  assert.deepEqual((await controle(d, '2026-12-31')).ecarts, []);
});

test('base vérifiée il y a plus de 35 jours : signalée ; 35 jours tout juste : non', async () => {
  const d = sain();
  // Vérifiée le 2026-12-10 : 35 jours plus tard, le 2027-01-14 ; 36, le 2027-01-15. (Valeurs prévues reculées pour ne signaler que la date.)
  modifier(d, 'fiches/consultations.json', (f) => (f.codes[0].tarifs.find((t) => t.statut === 'prevue').depuis = '2027-06-01'));
  modifier(d, 'fiches/majorations.json', (f) => (f.regles.find((r) => r.id === 'ajout-m1-tout-patient').depuis = '2027-06-01'));
  assembler({ dossier: d, sortie: join(d, 'base.ts'), aujourdhui: LE });
  assert.deepEqual((await controle(d, '2027-01-14')).ecarts, []);
  assert.deepEqual((await controle(d, '2027-01-15')).ecarts, [
    'base vérifiée le 2026-12-10, il y a 36 jours (plus de 35) : le contrôle mensuel est en retard (outils/cotations/controle-mensuel.md)',
  ]);
});

test("base écrite qui n'est plus celle que donnent les fiches, ou fiches refusées par l'assembleur", async () => {
  const d = sain();
  writeFileSync(join(d, 'base.ts'), readFileSync(join(d, 'base.ts'), 'utf8').replace('"montant": 30,', '"montant": 31,'));
  assert.deepEqual((await controle(d)).ecarts, ["la base écrite n'est plus celle que donnent les fiches : quelqu'un a changé la base ou les fiches à la main ; ne rien réassembler seul (controle-mensuel.md, § 3 bis)"]);
  const e = sain();
  modifier(e, 'fiches/consultations.json', (f) => (f.codes[0].sources = ['exemple-inconnu']));
  const { ecarts } = await controle(e);
  assert.equal(ecarts.length, 1, ecarts.join('\n'));
  assert.match(ecarts[0], /^l'assembleur refuse les fiches \(1 refus\) : ne rien corriger seul \(controle-mensuel\.md, § 3 bis\)\n- cotations : code « A1 » \(fiches\/consultations\.json\) : source inconnue « exemple-inconnu »$/);
});

test('base absente : signalée', async () => {
  const d = sain();
  rmSync(join(d, 'base.ts'));
  const { ecarts } = await controle(d);
  assert.ok(ecarts.includes(`base absente (${join(d, 'base.ts')}) : node outils/cotations/assembler.mjs`), ecarts.join('\n'));
});

test("de mai à juin, le rappel du comité d'alerte ; sans journal, « aucun contrôle »", async () => {
  const d = sain();
  // Valeurs prévues et date de vérification hors de cause : on ne regarde que les informations.
  for (const [le, rappel] of [['2027-04-30', false], ['2027-05-01', true], ['2027-06-30', true], ['2027-07-01', false]]) {
    const { infos } = await controle(d, le);
    assert.equal(infos.some((i) => i.startsWith("comité d'alerte :")), rappel, le);
  }
  rmSync(join(d, 'sources', 'controles.json'));
  assembler({ dossier: d, sortie: join(d, 'base.ts'), aujourdhui: LE });
  const { ecarts, infos } = await controle(d);
  assert.deepEqual(ecarts, []);
  assert.ok(infos.includes('dernier contrôle : aucun au journal (sources/controles.json)'), infos.join('\n'));
});

test('la commande : code de sortie 1 sur un écart, 0 sinon ; --le mal écrite refusée (code 2)', async () => {
  const { spawnSync } = await import('node:child_process');
  const script = join(ici, '..', 'controle-sources.mjs');
  const d = sain();
  const lancer = (...args) => spawnSync(process.execPath, [script, '--dossier', d, '--base', join(d, 'base.ts'), ...args], { encoding: 'utf8' });
  assert.equal(lancer('--le', LE).status, 0);
  const tard = lancer('--le', '2027-01-01');
  assert.equal(tard.status, 1);
  assert.match(tard.stderr, /tarif prévu de « A1 »/);
  assert.equal(lancer('--le', '13/12/2026').status, 2);
});

test("une entrée à baseAJour false en attente : dite au « dernier contrôle » et signalée, sans échouer", async () => {
  const d = sain();
  modifier(d, 'sources/controles.json', (j) =>
    j.push({ le: '2026-12-12', journalOfficielJusquAu: '2026-12-12', resultat: "une décision de l'UNCAM : documents demandés", baseAJour: false }),
  );
  // La date ne bouge pas : la base écrite reste celle des fiches.
  const { ecarts, infos } = await controle(d);
  assert.deepEqual(ecarts, []);
  assert.ok(infos.includes("dernier contrôle : le 2026-12-12, Journal officiel lu jusqu'au 2026-12-12, du nouveau, base inchangée : une décision de l'UNCAM : documents demandés"), infos.join('\n'));
  assert.ok(
    infos.includes(
      'en attente : le contrôle du 2026-12-12 a trouvé du nouveau, que la base ne reflète pas encore ; toute nouvelle entrée reste à baseAJour false tant que les documents ne sont pas relevés et la base réassemblée (controle-mensuel.md, § 3 bis)',
    ),
    infos.join('\n'),
  );
});

test('couverture (plan 3, tâche 2) : une liste tirée d’une autre page des tarifs, un code sans verdict', async () => {
  const d = sain();
  // Sans couverture-codes.json ni couverture.md (le dossier d'essai), rien n'est contrôlé : voir le dossier sain.
  const empreinte = createHash('sha256').update(readFileSync(join(d, 'sources', 'documents', 'exemple-nomenclature.pdf'))).digest('hex');
  modifier(d, 'sources/index.json', (r) => r.push({ ...r.find((x) => x.id === 'exemple-nomenclature'), id: 'ameli-tarifs-mg', empreinte }));
  const md = '| Code | Verdict | Ce que dit le texte | Source | Remarque |\n|---|---|---|---|---|\n| A1 | dans la base | « A1 : … » | TAR p. 1 | |\n';
  writeFileSync(join(d, 'couverture.md'), md);
  writeFileSync(join(d, 'couverture-codes.json'), JSON.stringify({ document: 'ameli-tarifs-mg', version: 'x', empreinte, codes: ['A1'] }));
  assert.deepEqual((await controle(d)).ecarts, []);
  writeFileSync(join(d, 'couverture-codes.json'), JSON.stringify({ document: 'ameli-tarifs-mg', version: 'x', empreinte, codes: ['A1', 'ZZ9'] }));
  assert.deepEqual((await controle(d)).ecarts, [
    "couverture.md : le code ZZ9 de la page des tarifs n'a pas de verdict : à inscrire au journal, verdict à donner d'après le texte (controle-mensuel.md, § 3 ter)",
  ]);
  writeFileSync(join(d, 'couverture-codes.json'), JSON.stringify({ document: 'ameli-tarifs-mg', version: 'x', empreinte: '0'.repeat(64), codes: ['A1'] }));
  const { ecarts } = await controle(d);
  assert.equal(ecarts.length, 1, ecarts.join('\n'));
  assert.match(ecarts[0], /^couverture : la liste des codes \(couverture-codes\.json\) n'est pas tirée de la page des tarifs du registre/);
});

test('page des tarifs de plus de 90 jours : un avertissement (pas un écart) pour en demander une nouvelle', async () => {
  const d = sain();
  modifier(d, 'sources/index.json', (r) => r.push({ ...r.find((x) => x.id === 'exemple-nomenclature'), id: 'ameli-tarifs-mg', version: '2026-09-14' }));
  const page = (i) => i.startsWith('page des tarifs du 2026-09-14');
  // Le 13 décembre 2026 : 90 jours tout juste, rien ; le 14 : 91 jours, l'avertissement.
  assert.ok(!(await controle(d)).infos.some(page));
  const { ecarts, infos } = await controle(d, '2026-12-14');
  assert.deepEqual(ecarts, []);
  assert.ok(infos.includes('page des tarifs du 2026-09-14, il y a 91 jours (plus de 90) : demander au propriétaire la page du jour sur ameli, pour la comparer (controle-mensuel.md, § 3 ter)'), infos.join('\n'));
});
