/**
 * Cotations (MIGRATION.md § 9.io) : les tests de l'assembleur (`outils/cotations/assembler.mjs`).
 * `npm run test:cotations`. Plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 3).
 *
 * Les dossiers d'essai sont dans `fixtures/`, et tout y est fictif (documents, codes, tarifs) :
 * - `bon/` : un dossier complet (registre, relevés, fiches, cas) que l'assembleur accepte, cas
 *   compris ; la base écrite se charge et le moteur la cote sans erreur ;
 * - chaque `mauvais-…` : c'est `bon/` à un fichier près. Le test recopie `bon/` dans un dossier
 *   temporaire, pose par-dessus les fichiers de `mauvais-*`, retire les chemins que liste son
 *   éventuel `supprimer.json`, puis attend exactement UN refus, celui du tableau `REFUS`.
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assembler, contientLibelle, contientMontant, contientTaux } from '../assembler.mjs';
import { coter } from '../../../src/lib/cotations/moteur.ts';

const ici = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(ici, 'fixtures');

const temporaires = [];
after(() => temporaires.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** Un dossier temporaire : `bon/`, puis le calque `nom` (fichiers posés par-dessus, chemins retirés). */
function dossier(nom = 'bon') {
  const tmp = mkdtempSync(join(tmpdir(), 'cotations-'));
  temporaires.push(tmp);
  cpSync(join(FIXTURES, 'bon'), tmp, { recursive: true });
  if (nom !== 'bon') cpSync(join(FIXTURES, nom), tmp, { recursive: true, force: true });
  const liste = join(tmp, 'supprimer.json');
  if (existsSync(liste)) {
    for (const chemin of JSON.parse(readFileSync(liste, 'utf8'))) rmSync(join(tmp, chemin), { recursive: true, force: true });
    rmSync(liste);
  }
  // La base écrite est un module TypeScript : ce dossier est en modules ES, comme le dépôt.
  writeFileSync(join(tmp, 'package.json'), '{ "type": "module" }\n');
  return tmp;
}

const F = 'fiches/zz-mauvais.json';
const ART = (n) => `exemple-texte-officiel-art-${n}`;
const AT = 'fiches/actes-techniques.json';
const CZ = 'cas/zz-mauvais.json';
const REGLE_2 = "un montant se relève là où il est écrit, jamais calculé d'un coefficient (consigne-releve.md, règle 2)";

/** Chaque fixture `mauvais-*`, ses options et le refus exact qu'elle doit produire, seul. */
const REFUS = {
  'mauvais-json': [{ sansCas: true }, /^cotations : fiches\/zz-mauvais\.json : JSON illisible \(.+\)$/],
  'mauvais-champ-manquant': [{ sansCas: true }, `cotations : règle « verification-sans-raison » (${F}) : raison manque`],
  'mauvais-champ-mal-type': [{ sansCas: true }, `cotations : règle « verification-priorite » (${F}) : priorite doit être un nombre entier`],
  'mauvais-champ-inconnu': [{ sansCas: true }, `cotations : code « Q1 », tarif 1 (${F}) : champ inconnu « jusqu_au »`],
  'mauvais-dates-inversees': [{ sansCas: true }, `cotations : code « Q1 », tarif 1 (${F}) : jusquAu (2026-03-01) doit suivre depuis (2026-07-01)`],
  'mauvais-code-double': [{ sansCas: true }, `cotations : code en double « A1 » (fiches/consultations.json, ${F})`],
  'mauvais-code-mal-ecrit': [{ sansCas: true }, `cotations : code « ZZZ901 » (${F}) : code mal écrit (CCAM : quatre majuscules et trois chiffres)`],
  'mauvais-source-inconnue': [{ sansCas: true }, `cotations : règle « verification-source-inconnue » (${F}) : source inconnue « ${ART(99)} »`],
  'mauvais-releve-sans-document': [{ sansCas: true }, 'cotations : relevé « exemple-inconnu-art-1 » (releves/zz-mauvais.json) : document « exemple-inconnu » absent du registre'],
  'mauvais-a-fournir-cite': [{ sansCas: true }, `cotations : règle « verification-a-fournir » (${F}) : la source « exemple-a-fournir-p-1 » vient d'un document à fournir (« exemple-a-fournir »)`],
  'mauvais-montant-hors-extrait': [{ sansCas: true }, `cotations : code « Q2 », tarif 1 (${F}) : montant 12,73 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(4)} ») : ${REGLE_2}`],
  'mauvais-montant-coefficient': [{ sansCas: true }, `cotations : code « Q6 », tarif 1 (${F}) : montant 7,68 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(11)} », « ${ART(12)} ») : ${REGLE_2}`],
  'mauvais-libelle-hors-extrait': [{ sansCas: true }, `cotations : code « Q7 » (${F}) : libellé « Consultation longue (fictive) » absent des extraits de ses relevés de rang 1 à 3 (« exemple-nomenclature-p-2-a1 »)`],
  'mauvais-code-sans-source': [{ sansCas: true }, `cotations : code « Q8 » (${F}) : aucune source`],
  'mauvais-exclusion-contradictoire': [{ sansCas: true }, `cotations : exclusions en cycle (contradictoires) : M1 retire ZZZZ901 (règle « exclusion-m1-t1 », ${F}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`],
  'mauvais-exclusions-en-cycle': [{ sansCas: true }, `cotations : exclusions en cycle (contradictoires) : M1 retire MT (règle « exclusion-m1-mt », ${F}), MT retire ZZZZ901 (règle « exclusion-mt-t1-cabinet », ${AT}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`],
  'mauvais-code-inconnu': [{ sansCas: true }, `cotations : règle « ajout-code-inconnu » (${F}) : code inconnu « Q9 » (code)`],
  'mauvais-question-non-declaree': [{ sansCas: true }, `cotations : règle « verification-urgence » (${F}) : question non déclarée « urgence »`],
  'mauvais-mot-interdit': [{ sansCas: true }, `cotations : règle « verification-mot-interdit » (${F}) : mot interdit « Pense à ajouter » dans raison`],
  'mauvais-rang-4-seul': [{ sansCas: true }, `cotations : règle « verification-recoupement » (${F}) : sources de rang 4 seulement (« exemple-recoupement-p-1 ») : le recoupement ne fonde jamais seul une valeur`],
  'mauvais-aucune-source': [{ sansCas: true }, `cotations : code « Q3 », tarif 1 (${F}) : aucune source`],
  'mauvais-regle-double': [{ sansCas: true }, `cotations : identifiant de règle en double « ajout-t1 » (fiches/actes-techniques.json, ${F})`],
  'mauvais-tarifs-chevauches': [{ sansCas: true }, `cotations : code « Q4 » (${F}) : deux tarifs « tous » en vigueur se chevauchent (du 2026-01-01 au 2026-07-01 exclu ; à partir du 2026-03-01)`],
  'mauvais-ligne-hors-association': [{ sansCas: true }, `cotations : règle « ajout-sur-ligne » (${F}) : condition « ligne » hors d'une association ou d'une vérification`],
  'mauvais-champ-hors-type': [{ sansCas: true }, `cotations : règle « ajout-avec-association » (${F}) : « codeAssociation » ne sert pas à une règle « ajout »`],
  'mauvais-regle-incomplete': [{ sansCas: true }, `cotations : règle « association-sans-taux » (${F}) : une règle « association » demande « taux »`],
  'mauvais-ne-pas-ajouter-base': [{ sansCas: true }, `cotations : règle « ne-pas-ajouter-a1 » (${F}) : « ne pas ajouter » le code A1, que la règle de base « base-a1-cabinet » met sur la ligne`],
  'mauvais-decimales-montant': [{ sansCas: true }, `cotations : code « Q5 », tarif 1 (${F}) : montant 47,735 : plus de deux décimales`],
  'mauvais-decimales-taux': [{ sansCas: true }, `cotations : règle « association-tiers » (${F}) : taux 0,3333333 : plus de six décimales`],
  'mauvais-version-a-preciser': [{ sansCas: true }, 'cotations : document « exemple-recoupement » (sources/index.json) : version « a-preciser » réservée à un document à fournir (statut « texte-en-ligne »)'],
  'mauvais-document-double': [{ sansCas: true }, 'cotations : document en double « exemple-recoupement » (sources/index.json, sources/index.json)'],
  'mauvais-adresse-manque': [{ sansCas: true }, `cotations : relevé « ${ART(11)} » (releves/zz-mauvais.json) : adresse manque (document en ligne « exemple-texte-officiel »)`],
  'mauvais-depuis-avant-2026': [{ sansCas: true }, `cotations : règle « verification-2025 » (${F}) : depuis 2025-12-22 avant le 2026-01-01 (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire 2026-01-01)`],
  'mauvais-cas-source-inconnue': [{ sansCas: false }, `cotations : cas « cas-source-inconnue » (cas/zz-mauvais.json) : source inconnue « ${ART(99)} »`],
  'mauvais-cas-double': [{ sansCas: false }, 'cotations : cas en double « outre-mer » (cas/cas.json, cas/zz-mauvais.json)'],
  'mauvais-releve-double': [{ sansCas: true }, `cotations : relevé en double « ${ART(1)} » (releves/exemple-texte-officiel.json, releves/zz-mauvais.json)`],
  'mauvais-question-double': [{ sansCas: true }, `cotations : question en double « lieu » (fiches/questions.json, ${F})`],
  'mauvais-condition': [{ sansCas: true }, `cotations : règle « verification-condition » (${F}) : condition mal écrite : {"q":"lieu"}`],
  'mauvais-valeur-condition': [{ sansCas: true }, `cotations : règle « verification-valeur » (${F}) : valeur impossible pour la question « lieu » : {"q":"lieu","egal":"cabinnet"}`],
  'mauvais-sans-cas-positif': [{ sansCas: false }, `cotations : règle « verification-domicile-enfant-suivi » (${F}) : aucun cas ne la rend vraie (cas positif)`],
  'mauvais-sans-cas-negatif': [{ sansCas: false }, `cotations : règle « verification-cabinet-ou-s2 » (${F}) : aucun cas ne la rend fausse en répondant à « lieu », « secteur » (cas négatif)`],
  'mauvais-non-exercee': [{ sansCas: false }, `cotations : règle « verification-octobre » (${F}) : aucun cas ne l'exerce (ni positif ni négatif)`],
  'mauvais-negatif-cache': [{ sansCas: false }, `cotations : règle « verification-secteur-2 » (${F}) : aucun cas ne la rend fausse en répondant à « secteur » (cas négatif)`],
  'mauvais-cas-reponse-inconnue': [{ sansCas: false }, `cotations : cas « cas-urgence », reponses (${CZ}) : champ inconnu « urgence »`],
  'mauvais-cas-valeur-impossible': [{ sansCas: false }, `cotations : cas « cas-domicil », reponses (${CZ}) : valeur impossible pour la question « lieu » : "domicil"`],
  'mauvais-cas-code-inconnu': [{ sansCas: false }, `cotations : cas « cas-code-inconnu », attendu (${CZ}) : code inconnu « Q9 » (lignes)`],
  'mauvais-cas-sans-date': [{ sansCas: false }, `cotations : cas « cas-sans-date », reponses (${CZ}) : dateActe manque (sans date de l'acte, un cas n'exerce aucune règle)`],
  'mauvais-cas-rang-4-seul': [{ sansCas: false }, `cotations : cas « cas-recoupement » (${CZ}) : sources de rang 4 seulement (« exemple-recoupement-p-1 ») : le recoupement ne fonde jamais seul une valeur`],
  'mauvais-releve-champ-inconnu': [{ sansCas: true }, 'cotations : relevé « exemple-nomenclature-p-9 » (releves/zz-mauvais.json) : champ inconnu « adress »'],
  'mauvais-releve-version': [{ sansCas: true }, `cotations : relevé « ${ART(30)} » (releves/zz-mauvais.json) : version « 2026-06-01 » différente de celle du document au registre (« 2025-12-01 »)`],
  'mauvais-fiche-vide': [{ sansCas: true }, "cotations : base incomplète : aucune question, aucun code, aucune règle dans les fiches (l'assembleur n'écrit jamais une base vide)"],
  'mauvais-taux-hors-extrait': [{ sansCas: true }, `cotations : règle « association-trois-quarts » (${F}) : taux 0,75 (75 %) absent des extraits de ses relevés de rang 1 à 3 (« ${ART(5)} »)`],
  'mauvais-montant-nombre-nu': [{ sansCas: true }, `cotations : code « Q10 », tarif 1 (${F}) : montant 30 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(31)} ») : ${REGLE_2}`],
  'mauvais-sans-fiche': [{ sansCas: true }, 'cotations : aucune fiche dans fiches/ : rien à assembler'],
  'mauvais-sans-cas-du-tout': [{ sansCas: false }, "cotations : aucun cas dans cas/ : rien n'exerce les règles (lancer avec --sans-cas tant que les cas ne sont pas écrits)"],
};

test('chaque fixture mauvais-* a son refus attendu, et réciproquement', () => {
  const surDisque = readdirSync(FIXTURES).filter((n) => n.startsWith('mauvais-')).sort();
  assert.deepEqual(surDisque, Object.keys(REFUS).sort());
});

for (const [nom, [options, attendu]] of Object.entries(REFUS)) {
  test(`${nom} : exactement son refus`, () => {
    const d = dossier(nom);
    const sortie = join(d, 'sortie', 'base.ts');
    const { erreurs } = assembler({ dossier: d, sortie, ...options });
    assert.equal(erreurs.length, 1, `un seul refus attendu, reçu :\n${erreurs.join('\n')}`);
    if (attendu instanceof RegExp) assert.match(erreurs[0], attendu);
    else assert.equal(erreurs[0], attendu);
    assert.equal(existsSync(sortie), false, 'rien ne s\'écrit quand l\'assembleur refuse');
  });
}

test('bon : accepté, cas compris ; la base écrite se charge et le moteur la cote', async () => {
  const d = dossier();
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs, base } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  const texte = readFileSync(sortie, 'utf8');
  assert.match(texte, /fichier généré par outils\/cotations\/assembler\.mjs — ne pas modifier à la main/);
  assert.match(texte, /^import type \{ Base \} from '\.\.\/\.\.\/lib\/cotations\/types\.ts';$/m);
  assert.match(texte, /^export const BASE: Base = \{$/m);
  const { BASE } = await import(pathToFileURL(sortie).href);
  assert.deepEqual(BASE, base);

  // Ce que l'assembleur range : les questions dans l'ordre des fiches, les codes par nomenclature,
  // nature puis code, les règles par identifiant ; la date de vérification, celle du relevé cité le
  // plus récent.
  assert.deepEqual(BASE.questions.map((q) => q.id), ['dateActe', 'region', 'lieu', 'age', 'patient', 'actes', 'secteur']);
  assert.deepEqual(BASE.codes.map((c) => c.code), ['A1', 'V1', 'M1', 'MT', 'ZZZZ901', 'ZZZZ902']);
  const ids = BASE.regles.map((r) => r.id);
  assert.deepEqual(ids, [...ids].sort());
  assert.equal(BASE.verifieLe, '2026-12-07');

  // Les relevés de la base : exactement ceux que citent questions, codes, tarifs et règles (pas ceux
  // que seuls les cas citent, ni les autres), rangés par identifiant, avec le titre de leur document.
  const fiches = readdirSync(join(d, 'fiches')).map((f) => JSON.parse(readFileSync(join(d, 'fiches', f), 'utf8')));
  const cites = new Set(
    fiches.flatMap((f) => [
      ...(f.questions ?? []).flatMap((q) => q.sources),
      ...(f.codes ?? []).flatMap((c) => [...c.sources, ...c.tarifs.flatMap((t) => t.sources)]),
      ...(f.regles ?? []).flatMap((r) => r.sources),
    ]),
  );
  assert.deepEqual(Object.keys(BASE.releves), [...cites].sort());
  assert.equal(BASE.releves['exemple-texte-officiel-art-20'], undefined, 'cité par un cas seulement');
  assert.deepEqual(BASE.releves['exemple-nomenclature-p-4-zzzz901'], {
    document: 'exemple-nomenclature',
    titreDocument: "Nomenclature fictive (essai de l'assembleur)",
    localisation: 'Page 4, tableau « Actes techniques », colonnes Code | Libellé | Tarif',
    adresse: null,
    extrait: 'ZZZZ901 | Acte technique fictif \u2013 premier | 47,73\u202f€',
    version: '2026-11-16',
  });
  assert.equal(BASE.releves[ART(1)].adresse, 'https://exemple.invalid/texte-officiel#article-1');
  for (const c of BASE.codes) assert.ok(c.sources.length > 0, c.code);

  // Les cas du dossier, rejoués : le moteur cote la base écrite sans lever d'erreur, et chaque cas
  // donne son attendu (le dossier d'essai est cohérent).
  const cas = JSON.parse(readFileSync(join(d, 'cas', 'cas.json'), 'utf8'));
  for (const c of cas) {
    const r = coter(BASE, c.reponses);
    assert.equal(r.statut, c.attendu.statut, c.id);
    if (c.attendu.lignes) assert.deepEqual(r.lignes.map((l) => ({ code: l.code, montant: l.montant })), c.attendu.lignes, c.id);
    if (c.attendu.total !== undefined) assert.equal(r.total, c.attendu.total, c.id);
    if (c.attendu.nePasAjouter) assert.deepEqual(r.nePasAjouter.map((x) => x.code), c.attendu.nePasAjouter, c.id);
    if (c.attendu.aVerifier !== undefined) assert.equal(r.aVerifier.length, c.attendu.aVerifier, c.id);
  }
  const deuxActes = coter(BASE, cas[1].reponses);
  assert.equal(deuxActes.lignes[2].saisie.association, '2');
});

test('bon : sans --sans-cas comme avec, la même base ; et --sec (sans sortie) n\'écrit rien', () => {
  const d = dossier();
  const a = assembler({ dossier: d, sortie: null, sansCas: false });
  const b = assembler({ dossier: d, sortie: null, sansCas: true });
  assert.deepEqual(a.erreurs, []);
  assert.deepEqual(b.erreurs, []);
  assert.deepEqual(a.base, b.base);
  assert.equal(existsSync(join(d, 'sortie')), false);
});

test('bon : relancé sans changement, le fichier écrit est identique à l\'octet près', () => {
  const d = dossier();
  const sortie = join(d, 'base.ts');
  assembler({ dossier: d, sortie, sansCas: false });
  const premier = readFileSync(sortie);
  assembler({ dossier: d, sortie, sansCas: false });
  assert.equal(Buffer.compare(premier, readFileSync(sortie)), 0);
});

test("bon : l'ordre des clés, des codes, des tarifs et des règles dans les fiches ne change pas la base", () => {
  const d = dossier();
  const sortie = join(d, 'base.ts');
  assembler({ dossier: d, sortie, sansCas: false });
  const avant = readFileSync(sortie, 'utf8');
  const renverser = (v) => {
    if (Array.isArray(v)) return v.map(renverser);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).reverse().map(([k, x]) => [k, renverser(x)]));
    return v;
  };
  for (const f of readdirSync(join(d, 'fiches'))) {
    const chemin = join(d, 'fiches', f);
    const fiche = JSON.parse(readFileSync(chemin, 'utf8'));
    const melangee = renverser(fiche);
    // L'ordre des questions est celui d'affichage : il compte, on ne le touche pas.
    if (fiche.questions) melangee.questions = fiche.questions.map((q) => renverser(q));
    if (melangee.codes) melangee.codes = melangee.codes.reverse().map((c) => ({ ...c, tarifs: [...c.tarifs].reverse() }));
    if (melangee.regles) melangee.regles.reverse();
    writeFileSync(chemin, JSON.stringify(melangee));
  }
  const { erreurs } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  assert.equal(readFileSync(sortie, 'utf8'), avant);
});

/**
 * Les variantes de forme (« … doit être … », « … manque ») qui n'ont pas leur dossier d'essai : chacune
 * appliquée seule à une copie de `bon/`, chacune doit donner exactement son refus.
 */
const VARIANTES = [
  ['registre absent', (d) => rmSync(join(d, 'sources/index.json')), 'cotations : sources/index.json manque'],
  ['registre qui n\'est pas une liste', (d) => writeFileSync(join(d, 'sources/index.json'), '{}'), 'cotations : sources/index.json : le registre doit être une liste de documents'],
  ['document qui n\'est pas un objet', (d) => modifier(d, 'sources/index.json', (r) => r.push('exemple')), 'cotations : document 5 (sources/index.json) : doit être un objet'],
  ['document présent sans fichier', (d) => modifier(d, 'sources/index.json', (r) => (r[1].fichier = null)), 'cotations : document « exemple-nomenclature » (sources/index.json) : fichier doit être un chemin (document présent)'],
  ['fichier de relevés mal formé', (d) => writeFileSync(join(d, 'releves/zz.json'), '[]'), 'cotations : releves/zz.json : doit être un objet { document, releveLe, releves }'],
  ['relevé d\'un autre document que son fichier', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.releves[0].document = 'exemple-nomenclature')), 'cotations : relevé « exemple-recoupement-p-1 » (releves/exemple-recoupement.json) : document doit être « exemple-recoupement » (celui du fichier)'],
  ['fiche qui n\'est pas un objet', (d) => writeFileSync(join(d, F), '[]'), `cotations : ${F} : la fiche doit être un objet { questions, codes, regles }`],
  ['liste de fiche qui n\'est pas une liste', (d) => writeFileSync(join(d, F), '{ "regles": {} }'), `cotations : ${F} : regles doit être une liste`],
  ['options sur une question oui-non', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [{ id: 'urgence', libelle: 'Urgence ?', type: 'oui-non', options: [{ valeur: 'oui', libelle: 'Oui' }], defaut: false, sources: [] }] })), `cotations : question « urgence » (${F}) : options ne sert pas à une question « oui-non »`],
  ['question à choix sans options', (d) => modifier(d, 'fiches/questions.json', (f) => delete f.questions[2].options), 'cotations : question « lieu » (fiches/questions.json) : options manque'],
  ['deux options de même valeur', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[2].options[1].valeur = 'cabinet')), 'cotations : question « lieu », option 2 (fiches/questions.json) : valeur « cabinet » déjà prise par une autre option'],
  ['dateActe qui n\'est pas une date', (d) => modifier(d, 'fiches/questions.json', (f) => Object.assign(f.questions[0], { type: 'oui-non', defaut: false })), 'cotations : question « dateActe » (fiches/questions.json) : type doit être « date » (identifiant réservé)'],
  ['secteur aux mauvaises options', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[6].options[1].valeur = 's3')), 'cotations : question « secteur » (fiches/questions.json) : secteur doit être une question « choix » aux options « s1 » et « s2 » (identifiant réservé)'],
  ['défaut hors des options', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[2].defaut = 'jardin')), 'cotations : question « lieu » (fiches/questions.json) : defaut doit être une réponse que la question accepte'],
  ['taux hors de 0 à 1', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => (f.regles.find((r) => r.id === 'association-t2').taux = 1.5)), 'cotations : règle « association-t2 » (fiches/actes-techniques.json) : taux doit être un nombre de 0 (exclu) à 1'],
  ['code à la source inconnue', (d) => modifier(d, 'fiches/consultations.json', (f) => (f.codes[0].sources = ['exemple-inconnu'])), 'cotations : code « A1 » (fiches/consultations.json) : source inconnue « exemple-inconnu »'],
  ['code sans liste de sources', (d) => modifier(d, 'fiches/consultations.json', (f) => delete f.codes[0].sources), 'cotations : code « A1 » (fiches/consultations.json) : sources manque'],
  ['règle sans condition', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => delete f.regles.find((r) => r.id === 'ajout-t1').si), 'cotations : règle « ajout-t1 » (fiches/actes-techniques.json) : si manque'],
  ['sources qui ne sont pas une liste', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => (f.regles.find((r) => r.id === 'ajout-t1').sources = 'exemple-texte-officiel-art-4')), "cotations : règle « ajout-t1 » (fiches/actes-techniques.json) : sources doit être une liste d'identifiants de relevés"],
  ['champ inconnu au registre', (d) => modifier(d, 'sources/index.json', (r) => (r[3].note = 'à revoir')), 'cotations : document « exemple-recoupement » (sources/index.json) : champ inconnu « note »'],
  ['champ inconnu dans un fichier de relevés', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.source = 'x')), 'cotations : releves/exemple-recoupement.json : champ inconnu « source »'],
  ['mot interdit à espace insécable', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[3].aide = 'Sinon, manque\u00a0à gagner.')), 'cotations : question « age » (fiches/questions.json) : mot interdit « manque à gagner » dans aide'],
  ['exclusion datée de 2025, qui ferait un cycle : un seul refus', (d) => modifier(d, AT, (f) => f.regles.push({ ...f.regles.find((r) => r.id === 'exclusion-t1-m1'), id: 'exclusion-m1-t1', garde: 'M1', retire: 'ZZZZ901', depuis: '2025-12-22' })), `cotations : règle « exclusion-m1-t1 » (${AT}) : depuis 2025-12-22 avant le 2026-01-01 (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire 2026-01-01)`],
  ['cas : date de l\'acte impossible', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.dateActe = '2026-02-30')), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « dateActe » : "2026-02-30"', { sansCas: false }],
  ['cas : réponse du mauvais type', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.lieu = true)), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « lieu » : true', { sansCas: false }],
  ['cas : acte inconnu', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.actes = ['t3'])), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « actes » : ["t3"]', { sansCas: false }],
  ['cas : code inconnu dans « Ne pas ajouter »', (d) => modifier(d, 'cas/cas.json', (c) => (c[1].attendu.nePasAjouter = ['M1', 'Q9'])), 'cotations : cas « domicile-enfant-remplace-deux-actes », attendu (cas/cas.json) : code inconnu « Q9 » (nePasAjouter)', { sansCas: false }],
  ['fichier de cas qui n\'est pas une liste', (d) => writeFileSync(join(d, 'cas/zz.json'), '{}'), 'cotations : cas/zz.json : doit être une liste de cas', { sansCas: false }],
];

function modifier(d, fichier, change) {
  const chemin = join(d, fichier);
  const valeur = JSON.parse(readFileSync(chemin, 'utf8'));
  change(valeur);
  writeFileSync(chemin, JSON.stringify(valeur));
}

for (const [nom, changer, attendu, options = { sansCas: true }] of VARIANTES) {
  test(`variante : ${nom}`, () => {
    const d = dossier();
    changer(d);
    assert.deepEqual(assembler({ dossier: d, sortie: null, ...options }).erreurs, [attendu]);
  });
}

test('exclusions croisées : acceptées à des périodes disjointes, refusées dès que les périodes se recoupent (statut prévu compris)', () => {
  const avec = (change) => {
    const d = dossier();
    const chemin = join(d, 'fiches', 'actes-techniques.json');
    const fiche = JSON.parse(readFileSync(chemin, 'utf8'));
    const t1m1 = fiche.regles.find((r) => r.id === 'exclusion-t1-m1');
    const m1t1 = { ...t1m1, id: 'exclusion-m1-t1-2027-01-01', garde: 'M1', retire: 'ZZZZ901', depuis: '2027-01-01' };
    change(t1m1, m1t1);
    fiche.regles.push(m1t1);
    writeFileSync(chemin, JSON.stringify(fiche));
    return assembler({ dossier: d, sortie: null, sansCas: true }).erreurs;
  };
  assert.deepEqual(avec((t1m1) => (t1m1.jusquAu = '2027-01-01')), []);
  const cycle = [`cotations : exclusions en cycle (contradictoires) : M1 retire ZZZZ901 (règle « exclusion-m1-t1-2027-01-01 », ${AT}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`];
  assert.deepEqual(avec((t1m1) => (t1m1.jusquAu = '2027-01-02')), cycle);
  assert.deepEqual(avec((t1m1, m1t1) => (m1t1.statut = 'prevue')), cycle);
});

test('taux : écrit en pourcentage dans l\'extrait, en nombre entier', () => {
  for (const [extrait, taux] of [['facturé à 50 % de sa valeur', 0.5], ['à 50% des honoraires', 0.5], ['à 50\u00a0% des honoraires', 0.5], ['cinquante : 50 pour cent', 0.5], ['à 100 %', 1], ['à 75 %', 0.75], ['à 33,3333 %', 0.333333]]) {
    assert.equal(contientTaux(extrait, taux), true, `${extrait} / ${taux}`);
  }
  for (const [extrait, taux] of [['à 150 % de sa valeur', 0.5], ['à 0,5 de sa valeur', 0.5], ['à 50 euros', 0.5], ['à 5,0 %', 0.5], ['code 50 : 2', 0.5]]) {
    assert.equal(contientTaux(extrait, taux), false, `${extrait} / ${taux}`);
  }
});

test('libellé : retrouvé à la casse, aux espaces, aux apostrophes et aux tirets près, en mots entiers', () => {
  const extrait = 'M1 | MAJORATION de l\u2019enfant\u00a0\u2013 visite\u202fà domicile | 5,00 €';
  for (const libelle of ["Majoration de l'enfant - visite à domicile", 'majoration DE L\u2018ENFANT \u2014 visite à  domicile', 'Majoration de l\u2019enfant']) {
    assert.equal(contientLibelle(extrait, libelle), true, libelle);
  }
  // Les accents comptent (le libellé se recopie), et un libellé ne se lit pas dans un mot plus long.
  for (const libelle of ['Majoration de l\'enfant - visite a domicile', 'Majorations', 'oration de', 'Majoration de l\'enfant - visite à domicile 2']) {
    assert.equal(contientLibelle(extrait, libelle), false, libelle);
  }
});

test('montant : les formes écrites acceptées, et un nombre seulement en entier', () => {
  // Un montant entier ne se lit qu'avec ses décimales ou suivi de « € » ou d'« euros » : « 30 jours »
  // ou « article 30 » ne le fondent pas.
  for (const extrait of ['30,00', '30,0', '30 €', '30€', '30,00 €', '30 euros', '30 Euros', '30\u00a0€', '30,00\u202f€', 'de\u2009 30 €', 'est de 30 euro.']) {
    assert.equal(contientMontant(extrait, 30), true, extrait);
  }
  for (const extrait of ['30', 'à 30.', 'article 30 du texte', 'tous les 30 jours', 'C30 : 30 jours', 'YYYY030 | Acte | 47,73 €', '30e jour']) {
    assert.equal(contientMontant(extrait, 30), false, extrait);
  }
  assert.equal(contientMontant('DEQP003 | ECG | 14,26 €', 3), false);
  assert.equal(contientMontant('DEQP003 | ECG | 14,26 €', 14.26), true);
  assert.equal(contientMontant('DEQP003 | ECG | 14,26', 14.26), true);
  assert.equal(contientMontant('16,50 €', 16.5), true);
  assert.equal(contientMontant('16,5 €', 16.5), true);
  assert.equal(contientMontant('1 250,00 €', 1250), true);
  assert.equal(contientMontant('1\u202f250,00 €', 1250), true);
  for (const [extrait, montant] of [['112,73 €', 12.73], ['30,50 €', 30], ['130 €', 30], ['30,001 €', 30], ['3,00 €', 30], ['1 250,00 €', 250], ['47,73', 47.7]]) {
    assert.equal(contientMontant(extrait, montant), false, `${extrait} / ${montant}`);
  }
});
