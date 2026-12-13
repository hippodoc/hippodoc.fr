/**
 * Cotations (MIGRATION.md § 9.ir) : les contrôles permanents du silence, de l'ordre, de M12 et de P27, sur la vraie base
 * (tâche 7). Un échantillon reproductible (graines fixes) ; le grand passage : `npm run test:cotations:lourd`. Les contrôles
 * eux-mêmes : `controles.ts`.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BASE } from '../../../data/cotations/base.ts';
import { coter } from '../moteur.ts';
import type { Base, Regle, Reponses, Resultat } from '../types.ts';
import {
  acteMuet, controlerEcran, controlerInvariants, controlerM12Domicile, controlerM12Quatrevingts, controlerOrdre, controlerP27, controlerPaires, controlerSilence, dateDuJeu, datesDesTirages,
  decaler, fautes, hasard, lire, nommeLActe, periodesDeLaBase, tirer,
} from './controles.ts';

const N = (nom: string, defaut: number) => Number(process.env[nom] ?? defaut);

test(`silence : chaque acte × chaque lieu, ${N('COTATIONS_SILENCE', 2)} jeux chacun, aucun acte coché ne disparaît sans un mot`, () => {
  const f = fautes();
  const joues = controlerSilence(BASE, N('COTATIONS_SILENCE', 2), 31, f);
  assert.equal(joues, 20 * 4 * N('COTATIONS_SILENCE', 2));
  assert.deepEqual(lire(f), []);
});

test('le contrôle du silence voit un acte qui disparaît', () => {
  // Sans ses règles, l'ECG coché au cabinet ne laisse rien : ni ligne, ni « Ne pas ajouter », ni « ? ».
  const sansEcg: Base = { ...BASE, regles: BASE.regles.filter((r) => ![r.code, r.garde, r.retire].includes('DEQP003') && !/ECG/.test(r.raison) && !JSON.stringify(r.si).includes('"ecg"')) };
  const f = fautes();
  controlerSilence(sansEcg, 1, 31, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('ecg × cabinet')), [...f.keys()].join('\n'));
});

test(`ordre : ${N('COTATIONS_ORDRE', 200)} paires de jeux, une réponse ne fait bouger aucune question au-dessus d'elle`, () => {
  // Le moteur le garantit par construction (une question ne lit que les réponses au-dessus d'elle) : ce contrôle le tient.
  const f = fautes();
  controlerOrdre(BASE, N('COTATIONS_ORDRE', 200), 32, f);
  assert.deepEqual(lire(f), []);
});

test(`M12, geste articulaire à domicile : ${N('COTATIONS_M12', 250)} jeux, la ligne est ce que les deux lectures facturent`, () => {
  const f = fautes();
  controlerM12Domicile(BASE, N('COTATIONS_M12', 250), 33, f);
  assert.deepEqual(lire(f), []);
});

test(`M12, 80 ans (P11) : ${N('COTATIONS_M12', 250)} jeux, la ligne est celle de 26 à 79 ans, jamais une GL`, () => {
  const f = fautes();
  controlerM12Quatrevingts(BASE, N('COTATIONS_M12', 250), 34, f);
  assert.deepEqual(lire(f), []);
});

test('le contrôle M12 voit de l’argent qu’une seule lecture facture', () => {
  // La GL1 posée à 80 ans : la lecture « à partir de 81 ans » ne la facture pas.
  const gl1: Regle = { id: 'base-essai-gl1-80-ans', type: 'base', code: 'GL1', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: '80' }, { q: 'actes', contient: 'apres-hospit' }] },
    raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] };
  const f = fautes();
  controlerM12Quatrevingts({ ...BASE, regles: [...BASE.regles, gl1] }, 60, 34, f);
  assert.ok(f.has('GL sur la ligne à 80 ans'), [...f.keys()].join('\n'));
});

test('P27 : 13 contextes de majoration × 14 actes de la CCAM × 2 secteurs, à chaque date des périodes de la base, l’acte seul ou hors champ, le « ? » de la MHP quand G la porterait', () => {
  const f = fautes();
  assert.equal(controlerP27(BASE, f), 364 * periodesDeLaBase(BASE).length);
  assert.deepEqual(lire(f), []);
});

test('le contrôle P27 voit le « ? » de la MHP qui manque quand G la porterait (acte urgent la nuit, demandé avant 19 h)', () => {
  // La base d'avant (tâche 7, 7b) : le « ? » seulement sans urgence.
  const base: Base = { ...BASE, regles: BASE.regles.filter((g) => !(g.id.startsWith('verification-p27-mhp') && g.id.endsWith('-urgence-appel-avant-19h'))) };
  const f = fautes();
  controlerP27(base, f);
  assert.ok(f.has('P27 MHP appel QZJA017 s1 : « ? » de la MHP absent'), [...f.keys()].join('\n'));
});

test('le contrôle M12 voit un geste articulaire à domicile, dans la bande, sur une ligne', () => {
  const base: Base = { ...BASE, regles: BASE.regles.filter((g) => !(g.id.startsWith('hors-champ-p27-') && g.id.includes('-domicile'))) };
  const f = fautes();
  controlerM12Domicile(base, N('COTATIONS_M12', 250), 33, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('geste dans la bande, sur une ligne')), [...f.keys()].join('\n'));
});

test('le contrôle P27 voit un acte seul qui vaut moins que G et sa majoration', () => {
  // QZJA017 à 31 € en secteur 1 : avec la MHP (35 €), l'outil doit sortir du champ, il rendrait l'acte seul.
  const base: Base = {
    ...BASE,
    codes: BASE.codes.map((c) => (c.code === 'QZJA017' ? { ...c, tarifs: c.tarifs.map((t) => (t.secteur === 's1' ? { ...t, montant: 31 } : t)) } : c)),
  };
  const f = fautes();
  controlerP27(base, f);
  assert.ok([...f.keys()].some((k) => k.startsWith('P27 MHP QZJA017 s1 : ok QZJA017, attendu hors-champ')), [...f.keys()].join('\n'));
});

// ——— Plan 2, tâche 1 : des contrôles prêts pour le temps qui passe ———

/** BASE où G a une seconde période : 30 € jusqu'au 31 décembre 2026, 31 € à partir du 1er janvier 2027, `statut` donné. */
const avecG2027 = (statut: 'en-vigueur' | 'prevue'): Base => ({
  ...BASE,
  codes: BASE.codes.map((c) =>
    c.code !== 'G' ? c : { ...c, tarifs: [{ ...c.tarifs[0], jusquAu: '2027-01-01' }, { ...c.tarifs[0], montant: 31, depuis: '2027-01-01', statut }] },
  ),
});

test('periodesDeLaBase : chaque « depuis » et chaque « jusquAu » de la base et le lendemain de chacun, triés, sans doublon', () => {
  assert.deepEqual(periodesDeLaBase(BASE), ['2026-01-01', '2026-01-02']);
  // Plan 3, tâche 1 : le dernier jour d'une période qui se ferme (la veille de `jusquAu`) aussi.
  assert.deepEqual(periodesDeLaBase(avecG2027('en-vigueur')), ['2026-01-01', '2026-01-02', '2026-12-31', '2027-01-01', '2027-01-02']);
  // Une valeur prévue compte aussi (elle ne s'applique jamais : on le vérifie le jour même) ; fin de mois, d'année, 29 février.
  const regle: Regle = { id: 'verification-essai-periode', type: 'verification', si: { toujours: true }, raison: 'Essai', depuis: '2026-12-31', jusquAu: '2028-02-28',
    statut: 'prevue', sources: [] };
  assert.deepEqual(periodesDeLaBase({ ...BASE, regles: [...BASE.regles, regle] }), ['2026-01-01', '2026-01-02', '2026-12-31', '2027-01-01', '2028-02-27', '2028-02-28', '2028-02-29']);
});

test('les tirages prennent leurs dates dans les périodes de la base : le jour même de chaque borne, et G à 31 € y est lu en 2027, sans faute', () => {
  const base = avecG2027('en-vigueur');
  const f = fautes();
  const h = hasard(705);
  const dates = new Set<string>();
  let g31 = 0;
  for (let k = 0; k < 300; k++) {
    const r = tirer(base, h);
    dates.add(r.dateActe as string);
    const x = coter(base, r);
    controlerInvariants(base, r, x, f);
    if (x.lignes.some((l) => l.code === 'G' && l.montant === 31)) g31++;
  }
  for (const d of periodesDeLaBase(base)) assert.ok(dates.has(d), `${d} jamais tirée : ${[...dates].sort().join(', ')}`);
  assert.ok([...dates].some((d) => d > '2027-01-02'), `aucune date dans la dernière période : ${[...dates].sort().join(', ')}`);
  assert.ok(g31 > 0, 'G à 31 € jamais sur une ligne');
  assert.deepEqual(lire(f), []);
});

test('une valeur prévue ne va jamais sur la ligne, et l’invariant « en vigueur » la voit sur un résultat faussé', () => {
  const base = avecG2027('prevue');
  const h = hasard(706);
  let en2027 = 0;
  for (let k = 0; k < 300; k++) {
    const r = tirer(base, h);
    if ((r.dateActe as string) >= '2027-01-01') en2027++;
    const x = coter(base, r);
    for (const res of [x, ...x.alternatives]) assert.ok(!res.lignes.some((l) => l.code === 'G' && l.montant === 31), JSON.stringify(r));
  }
  assert.ok(en2027 > 0, 'aucune date tirée en 2027');
  // Le résultat du 2 mars 2026, daté du 1er mars 2027 et porté au tarif prévu : l'invariant le voit, depuis la date de l'acte.
  const r: Reponses = { dateActe: '2027-03-01', lieu: 'cabinet', age: '26-79' };
  const x: Resultat = structuredClone(coter(base, { ...r, dateActe: '2026-03-02' }));
  assert.deepEqual(x.lignes.map((l) => [l.code, l.montant]), [['G', 30]]);
  x.dateValeurs = '2027-03-01';
  x.lignes[0].montant = 31;
  x.total = 31;
  const f = fautes();
  controlerInvariants(base, r, x, f);
  assert.ok(f.has('ligne G au tarif prévu'), [...f.keys()].join('\n'));
});

test('l’invariant de quantité voit une ligne d’IK à la quantité faussée (+1), même au montant qui va avec', () => {
  const r: Reponses = { dateActe: '2026-03-02', lieu: 'domicile', jour: 'ouvre', heure: 'jour', rangDomicile: 'premier', justifiee: true, memeAgglomeration: false,
    zoneMontagne: 'aucun', distanceAller: 7 };
  const juste = coter(BASE, r);
  assert.deepEqual(juste.lignes.map((l) => [l.code, l.quantite ?? null]), [['VG', null], ['MD', null], ['IK', 10]]);
  const f0 = fautes();
  controlerInvariants(BASE, r, juste, f0);
  assert.deepEqual(lire(f0), []);
  const x = structuredClone(juste);
  const ik = x.lignes.find((l) => l.code === 'IK')!;
  ik.quantite = 11;
  ik.montant = 6.71;
  x.total = Math.round(x.lignes.reduce((s, l) => s + l.montant * 100, 0)) / 100;
  const f = fautes();
  controlerInvariants(BASE, r, x, f);
  assert.deepEqual([...f.keys()], ['quantité de IK : 11 pour 10']);
});

test('le contrôle du silence lit les codes en mots entiers, à la casse : ni « MIC » dans « domicile », ni « COD » dans « code », ni « MIS » dans « permis »', () => {
  const avec = (questions: string[], lignes: string[] = []): Resultat => ({ statut: 'ok', lignes: lignes.map((code) => ({ code, libelle: '', taux: 1, montant: 1, raison: '', sources: [], saisie: {} })),
    total: lignes.length, nePasAjouter: [], aVerifier: questions.map((question) => ({ question, sources: [] })), alternatives: [], manque: [], dateValeurs: '2026-03-02' });
  assert.equal(nommeLActe('apres-hospit', avec(['Visite à domicile : rien de plus.'])), false);
  assert.equal(nommeLActe('examen-enfant', avec(['Le code de la ligne.'])), false);
  assert.equal(nommeLActe('annonce', avec(['Ce que le texte permis.'])), false);
  assert.equal(nommeLActe('articulaire', avec(['Un cas particulier.'])), false);
  assert.equal(nommeLActe('apres-hospit', avec(['La MIC ne se cumule pas.'])), true);
  assert.equal(nommeLActe('apres-hospit', avec([], ['MSH'])), true);
  assert.equal(nommeLActe('articulaire', avec(['Précise l’articulation.'])), true);
  assert.equal(nommeLActe('frottis', avec(['Frottis de dépistage.'])), true);
  assert.equal(nommeLActe('suture', avec([], ['QZJA017'])), true);
});

test('téléconsultation la nuit, régulée « à préciser » : la TCG seule, un « Précise » ; MHP sur la ligne sans « non » : faute', () => {
  const r: Reponses = { dateActe: '2026-03-03', lieu: 'teleconsultation', jour: 'ouvre', heure: '21-24', relation: 'mt' };
  const x = coter(BASE, r);
  assert.deepEqual(x.lignes.map((l) => l.code), ['TCG']);
  assert.ok(x.aVerifier.some((v) => /^Précise si la téléconsultation est faite à la demande du régulateur/.test(v.question)), JSON.stringify(x.aVerifier));
  assert.ok(!x.nePasAjouter.some((n) => n.code === 'MHP'), 'MHP en « Ne pas ajouter » : sa réponse manque, elle n’est pas exclue');
  const f = fautes();
  controlerEcran(BASE, r, f);
  assert.deepEqual(lire(f), []);
  // « non » : la MHP. Une règle faussée qui la poserait à « à préciser » ou à « oui » : la faute des familles.
  const non = coter(BASE, { ...r, tcRegulee: 'non' });
  assert.deepEqual(non.lignes.map((l) => l.code), ['TCG', 'MHP']);
  for (const tcRegulee of ['a-preciser', 'oui']) {
    const g = fautes();
    const regles = BASE.regles
      .filter((x) => x.id !== 'ne-pas-ajouter-mhp-teleconsultation-regulee')
      .map((x) => (x.id === 'ajout-mhp-teleconsultation' ? { ...x, si: { tous: [{ q: 'lieu', egal: 'teleconsultation' }, { q: 'heure', egal: '21-24' }] } } : x));
    controlerEcran({ ...BASE, regles }, { ...r, tcRegulee }, g);
    assert.ok(g.has('MHP en téléconsultation sans « non » à tcRegulee'), [...g.keys()].join('\n'));
  }
});

test('le silence : un « Précise » sans rapport n’excuse pas un acte de la NGAP qui disparaît (MUT, téléconsultation la nuit, tcRegulee à préciser)', () => {
  // Sans ses règles, l'adressage sous 4 jours ne laisse rien ; le seul « Précise » est celui de tcRegulee, sans rapport.
  const sansMut: Base = { ...BASE, regles: BASE.regles.filter((g) => ![g.code, g.garde, g.retire].includes('MUT') && !/MUT/.test(g.raison) && !JSON.stringify(g.si).includes('"adressage-4j"')) };
  const r: Reponses = { dateActe: '2026-03-03', territoire: 'metropole', lieu: 'teleconsultation', jour: 'ouvre', heure: '21-24', relation: 'mt', actes: ['adressage-4j'] };
  const x = coter(sansMut, r);
  assert.ok(x.aVerifier.some((v) => /^Précise si la téléconsultation/.test(v.question)), JSON.stringify(x.aVerifier));
  assert.equal(acteMuet(sansMut, r, 'adressage-4j', x), true);
  // Dans la vraie base, la MUT est nommée ; et un « Précise » qui la concerne l'excuse : la relation à préciser, qui la fait sortir.
  assert.equal(acteMuet(BASE, r, 'adressage-4j', coter(BASE, r)), false);
  const r2: Reponses = { dateActe: '2026-03-02', territoire: 'metropole', lieu: 'cabinet', jour: 'ouvre', heure: 'jour', actes: ['adressage-4j'] };
  const x2 = coter(BASE, r2);
  if (!nommeLActe('adressage-4j', x2)) assert.equal(acteMuet(BASE, r2, 'adressage-4j', x2), false);
});

// ——— Plan 3, tâche 1 : les dates des contrôles, et deux essais de plus ———

test('les tirages passent par le dernier jour de la période qui se ferme (G à 30 € le 31 décembre 2026, à 31 € le lendemain)', () => {
  const base = avecG2027('en-vigueur');
  const h = hasard(705);
  const vus = new Map<string, Set<number>>();
  for (let k = 0; k < 400; k++) {
    const r = tirer(base, h);
    for (const l of coter(base, r).lignes) if (l.code === 'G') (vus.get(r.dateActe as string) ?? vus.set(r.dateActe as string, new Set()).get(r.dateActe as string))!.add(l.montant);
  }
  assert.deepEqual([...(vus.get('2026-12-31') ?? [])], [30], 'le dernier jour de 2026 jamais tiré, ou pas à 30 €');
  assert.deepEqual([...(vus.get('2027-01-01') ?? [])], [31]);
});

test('silence, ordre, paires et M12 prennent leurs dates dans les périodes de la base (dateDuJeu), à tour de rôle', () => {
  const { dates } = datesDesTirages(BASE);
  assert.deepEqual(Array.from({ length: dates.length * 2 }, (_, k) => dateDuJeu(BASE, k)), [...dates, ...dates]);
  const base = avecG2027('en-vigueur');
  assert.ok(datesDesTirages(base).dates.includes('2026-12-31'));
  assert.deepEqual(new Set(Array.from({ length: 50 }, (_, k) => dateDuJeu(base, k))), new Set(datesDesTirages(base).dates));
});

/** La base décalée d'un an : rien ne vaut avant le 1er janvier 2027 (le 2 mars 2026 n'y cote plus rien). */
const unAnPlusTard = (b: Base): Base => ({
  ...b,
  codes: b.codes.map((c) => ({ ...c, tarifs: c.tarifs.map((t) => ({ ...t, depuis: decaler(t.depuis, 365), ...(t.jusquAu ? { jusquAu: decaler(t.jusquAu, 365) } : {}) })) })),
  regles: b.regles.map((g) => ({ ...g, depuis: decaler(g.depuis, 365), ...(g.jusquAu ? { jusquAu: decaler(g.jusquAu, 365) } : {}) })),
});

test('une base qui commence en 2027 : silence et paires cotent dans ses périodes, sans faute (au 2 mars 2026, tout disparaissait)', () => {
  const base = unAnPlusTard(BASE);
  assert.equal(coter(base, { dateActe: '2026-03-02', lieu: 'cabinet' }).lignes.length, 0);
  const f = fautes();
  controlerSilence(base, 1, 31, f);
  controlerPaires(base, 1, 35, false, f);
  assert.deepEqual(lire(f), []);
});

test('une base qui commence en 2027 : M12 y voit encore la GL à 80 ans et le geste dans la bande', () => {
  const base = unAnPlusTard(BASE);
  const gl1: Regle = { id: 'base-essai-gl1-80-ans', type: 'base', code: 'GL1', si: { tous: [{ q: 'lieu', egal: 'cabinet' }, { q: 'age', egal: '80' }, { q: 'actes', contient: 'apres-hospit' }] },
    raison: 'Essai', depuis: '2027-01-01', statut: 'en-vigueur', sources: [] };
  const f = fautes();
  controlerM12Quatrevingts({ ...base, regles: [...base.regles, gl1] }, 60, 34, f);
  assert.ok(f.has('GL sur la ligne à 80 ans'), [...f.keys()].join('\n'));
  const g = fautes();
  controlerM12Domicile({ ...base, regles: base.regles.filter((x) => !(x.id.startsWith('hors-champ-p27-') && x.id.includes('-domicile'))) }, N('COTATIONS_M12', 250), 33, g);
  assert.ok([...g.keys()].some((k) => k.startsWith('geste dans la bande, sur une ligne')), [...g.keys()].join('\n'));
});

test('l’invariant du montant voit l’ancien tarif dans la nouvelle période, et le nouveau la veille', () => {
  const base = avecG2027('en-vigueur');
  for (const [date, juste, faux] of [['2027-01-01', 31, 30], ['2026-12-31', 30, 31]] as const) {
    const r: Reponses = { dateActe: date, lieu: 'cabinet', jour: 'ouvre', heure: 'jour', age: '26-79' };
    const x: Resultat = structuredClone(coter(base, r));
    assert.deepEqual(x.lignes.map((l) => [l.code, l.montant]), [['G', juste]]);
    x.lignes[0].montant = faux;
    x.total = faux;
    const f = fautes();
    controlerInvariants(base, r, x, f);
    assert.deepEqual([...f.keys()], [`montant de G : ${faux} pour ${juste} × 1 × 1`]);
  }
});
