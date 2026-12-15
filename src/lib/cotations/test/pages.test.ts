/**
 * Cotations (plan 2, tâche 7) : les six pages d'actes. Leurs textes citent des relevés qui existent, leurs
 * exemples sont des cotations du moteur, et le contrôle « cotations : exemples » de verify-site.mjs échoue
 * sur une page dont un montant n'est plus ce que rend le moteur (« Review Focus » 5 du plan).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  decoderHtml, exemple, lastmodDeLaPage, lireMontant, montantDeLExemple, refusDesExemples, refusDesPages, relevesDeLaPage, type PageActe,
} from '../pages.ts';
import { PAGES_ACTES, cheminDeLaPage } from '../../../data/cotations/pages.ts';
import { PAGES_D_ACTES } from '../../../data/cotations/moyeu.ts';
import { MOTS_INTERDITS } from '../../../../outils/cotations/assembler.mjs';
import type { Base } from '../types.ts';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
const MOTEUR = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/moteur.json'), 'utf8')) as Base;
const RELEVES = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/releves.json'), 'utf8'));
const LUNDI = '2026-12-14';

test('les quinze pages : chaque texte cite un relevé qui existe, chaque exemple est une cotation, à plusieurs dates', () => {
  assert.deepEqual(PAGES_ACTES.map((p) => p.slug), [
    'ecg', 'consultation-longue', 'frottis', 'visite-longue', 'dossier-mdph', 'visite-a-domicile',
    // La deuxième vague (§ 9.jm).
    'sortie-hospitalisation', 'inscription-medecin-traitant', 'examens-obligatoires-enfant', 'personne-agee',
    'sante-sexuelle-jeunes', 'soins-non-programmes', 'teleconsultation',
    // La troisième vague (§ 9.jn).
    'avis-de-consultant', 'consultations-complexes-enfant',
  ]);
  // Un lundi, un samedi, un dimanche férié : le jour n'est pas lu de la date par le moteur, l'exemple reste le même.
  for (const date of [LUNDI, '2026-12-19', '2026-12-25', '2027-03-01']) assert.deepEqual(refusDesPages(MOTEUR, RELEVES, PAGES_ACTES, date), [], date);
});

const page = (p: Partial<PageActe>): PageActe => ({
  slug: 'ecg', codes: ['DEQP003'], titre: 'ECG (DEQP003)', h1: 'ECG (DEQP003)', fil: 'ECG', description: 'd', partage: 'p', texteLe: '2026-12-13',
  reponse: { actes: ['ecg'] }, phrase: { codes: ['DEQP003'], cumul: { texte: 'x', releves: ['ameli-ngap-p-15-art-11-a'] } },
  associations: [{ libelle: 'a', reponses: { actes: ['ecg'] } }, { libelle: 'b', reponses: { actes: ['ecg'], age: '0-5' } }],
  conditions: [{ texte: 'c', releves: ['ameli-ngap-p-15-art-11-a'] }], pieges: [{ texte: 'p', releves: ['ameli-ngap-p-15-art-11-a'] }], caisse: [],
  faq: [1, 2, 3].map((i) => ({ q: `q${i}`, r: 'r', releves: ['ameli-ngap-p-15-art-11-a'] })), voisines: ['frottis', 'visite-longue'], preRempli: {},
  ...p,
});
const voisines = [page({ slug: 'frottis', codes: ['JKHD001'], titre: 'JKHD001', h1: 'JKHD001', phrase: { codes: [], cumul: { texte: 'x', releves: ['ameli-ngap-p-15-art-11-a'] } }, voisines: ['ecg', 'visite-longue'] }),
  page({ slug: 'visite-longue', codes: ['VL'], titre: 'VL', h1: 'VL', phrase: { codes: [], cumul: { texte: 'x', releves: ['ameli-ngap-p-15-art-11-a'] } }, voisines: ['ecg', 'frottis'] })];
const refus = (p: Partial<PageActe>) => refusDesPages(MOTEUR, RELEVES, [page(p), ...voisines], LUNDI);

test('refusDesPages : une page bien formée passe', () => {
  assert.deepEqual(refus({}), []);
});

test('refusDesPages : relevé absent ou inconnu, code inconnu, titre sans code, FAQ et voisines hors bornes', () => {
  const r = (p: Partial<PageActe>, motif: RegExp) => assert.ok(refus(p).some((x) => motif.test(x)), `${motif} : ${refus(p).join('\n')}`);
  r({ conditions: [{ texte: 'c', releves: [] }] }, /condition 1 ne cite aucun relevé/);
  r({ pieges: [{ texte: 'c', releves: ['inconnu'] }] }, /piège 1 cite le relevé inconnu/);
  r({ faq: [1, 2, 3].map(() => ({ q: 'q', r: 'r', releves: [] })) }, /réponse 1 de la FAQ ne cite aucun relevé/);
  r({ faq: [] }, /0 questions/);
  r({ codes: ['XXX'] }, /XXX n'est pas dans la base/);
  r({ titre: 'Sans code' }, /<title> ne nomme aucun/);
  r({ voisines: ['ecg', 'frottis'] }, /voisine ecg inconnue/);
  r({ pieges: [] }, /conditions et ses pièges/);
});

test('refusDesPages : une réponse mal écrite, un exemple qui ne cote pas, un « non noté » faux', () => {
  const r = (p: Partial<PageActe>, motif: RegExp) => assert.ok(refus(p).some((x) => motif.test(x)), `${motif} : ${refus(p).join('\n')}`);
  r({ reponse: { actes: ['ecg'], age: '0-6' } }, /« age = "0-6" » n'est pas une réponse valide/);
  r({ reponse: { actes: ['ecg'], agee: '0-5' } }, /« agee » n'est pas une réponse/);
  r({ reponse: { actes: ['ecg'], secteur: 's1' } }, /« secteur » n'est pas une réponse que la page peut poser/);
  r({ reponse: { actes: ['ecg'], lieu: 'teleconsultation' } }, /la phrase ne rend pas une cotation/);
  r({ associations: [{ libelle: 'a', reponses: { actes: ['ecg'] }, sans: ['G'] }, { libelle: 'b', reponses: {} }] }, /G annoncé « non noté »/);
  r({ phrase: { codes: ['DEQP003', 'XX'], cumul: { texte: 'x', releves: ['ameli-ngap-p-15-art-11-a'] } } }, /XX, qui n'est pas un code de la page/);
  // Les codes changent de secteur : la MOP (secteur 1 seulement) pour un patient sans médecin traitant de 81 ans.
  r({ associations: [{ libelle: 'a', reponses: { actes: ['ecg'], age: '81-plus', relation: 'sans-mt' } }, { libelle: 'b', reponses: {} }] }, /diffèrent entre les deux secteurs/);
  // Déclarés (`s2Autre`, § 9.jm) : la page les écrit, ils passent ; un drapeau qui ne sert à rien est refusé.
  assert.deepEqual(refus({ associations: [{ libelle: 'a', reponses: { actes: ['ecg'], age: '81-plus', relation: 'sans-mt' }, s2Autre: true }, { libelle: 'b', reponses: {} }] }), []);
  r({ associations: [{ libelle: 'a', reponses: { actes: ['ecg'] }, s2Autre: true }, { libelle: 'b', reponses: {} }] }, /s2Autre, alors que les deux secteurs ont les mêmes codes/);
});

test('les textes : aucun mot interdit, aucun montant écrit à la main, typographie', () => {
  for (const p of PAGES_ACTES) {
    // Le titre de l'image de partage garde des espaces ordinaires, comme les autres de PARTAGE_PAGES.
    for (const re of MOTS_INTERDITS as RegExp[]) assert.ok(!re.test(p.partage), p.partage);
    const textes = [p.titre, p.h1, p.description, p.phrase.cumul.texte, ...p.associations.map((a) => a.libelle),
      ...[...p.conditions, ...p.pieges, ...p.caisse].map((b) => b.texte), ...p.faq.flatMap((q) => [q.q, q.r])];
    for (const t of textes) {
      for (const re of MOTS_INTERDITS as RegExp[]) assert.ok(!re.test(t.replace(/ /g, ' ')), `${p.slug} : « ${t} » (${re})`);
      assert.ok(!/€|\beuros?\b|\d,\d\d/.test(t), `${p.slug} : un montant écrit à la main : « ${t} »`);
      assert.ok(!/ [:;?!]/.test(t), `${p.slug} : espace ordinaire avant une ponctuation haute : « ${t} »`);
      assert.ok(!/'/.test(t), `${p.slug} : apostrophe droite : « ${t} »`);
      assert.ok(!/ {2}/.test(t), `${p.slug} : deux espaces : « ${t} »`);
    }
    assert.ok(p.description.length >= 120 && p.description.length <= 165, `${p.slug} : description de ${p.description.length} signes`);
    assert.ok(relevesDeLaPage(p).length > 0);
  }
});

test('le moyeu renvoie à chaque page, le code dans le texte du lien, et à rien d\'autre', () => {
  const pages = new Map(PAGES_ACTES.map((p) => [cheminDeLaPage(p.slug), p]));
  for (const [code, lien] of Object.entries(PAGES_D_ACTES)) {
    const p = pages.get(lien.href);
    assert.ok(p, `${code} → ${lien.href} : aucune page`);
    assert.ok(p.codes.includes(code), `${code} n'est pas un code de ${lien.href}`);
    assert.ok(lien.texte.includes(code), `le lien de ${code} ne le nomme pas`);
  }
  for (const p of PAGES_ACTES) for (const c of p.codes) assert.equal(PAGES_D_ACTES[c]?.href, cheminDeLaPage(p.slug), `${c} sans lien vers sa page`);
});

test('exemple : l\'attribut ne porte que des réponses, et le moteur les relit au même montant', () => {
  const e = exemple(MOTEUR, { actes: ['ecg'] }, LUNDI, 's1');
  assert.equal(e.attribut, `?dateActe=${LUNDI}&actes=ecg&secteur=s1`);
  assert.equal(e.resultat.statut, 'ok');
  assert.equal(montantDeLExemple(MOTEUR, e.attribut), e.resultat.total);
  assert.equal(montantDeLExemple(MOTEUR, e.attribut, 'DEQP003'), e.resultat.lignes.find((l) => l.code === 'DEQP003')?.montant);
  assert.equal(montantDeLExemple(MOTEUR, e.attribut, 'MPH'), undefined);
  // Deux cotations possibles : chacune par son rang.
  const alt = exemple(MOTEUR, { actes: ['dossier'], dossier: 'apa', relation: 'mt', age: '81-plus' }, LUNDI, 's2');
  assert.equal(alt.resultat.alternatives.length, 2);
  assert.equal(montantDeLExemple(MOTEUR, alt.attribut, undefined, 1), alt.resultat.alternatives[1].total);
  assert.equal(montantDeLExemple(MOTEUR, alt.attribut), undefined, 'le total d\'un résultat à deux cotations n\'existe pas');
});

test('lireMontant et decoderHtml', () => {
  assert.equal(lireMontant('44,77 €'), 44.77);
  assert.equal(lireMontant(' 1 234,50 € '), 1234.5);
  assert.equal(lireMontant('44,7 €'), undefined);
  assert.equal(lireMontant('environ 44,77 €'), undefined);
  assert.equal(decoderHtml('?a=1&amp;b=2&#38;c=&#x27;'), "?a=1&b=2&c='");
});

/** Une page construite, réduite à ses exemples. */
const html = (corps: string) => `<html><head><meta name="description" content="44,77 € et le reste"></head><body><main>${corps}</main></body></html>`;
const balise = (attribut: string, montant: string, autres = '') =>
  `<b data-cotations-exemple="${attribut.replace(/&/g, '&amp;')}"${autres}>${montant.replace(/ €/, '&nbsp;€')}</b>`;

test('refusDesExemples : une page juste passe ; un montant faussé, un attribut qui porte autre chose, un montant en attribut échouent', () => {
  const e1 = exemple(MOTEUR, { actes: ['ecg'] }, LUNDI, 's1');
  const e2 = exemple(MOTEUR, { actes: ['ecg'] }, LUNDI, 's2');
  const total = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;
  const ecg = e1.resultat.lignes.find((l) => l.code === 'DEQP003')!.montant;
  const juste = html(`<p>${balise(e1.attribut, total(e1.resultat.total))} ${balise(e2.attribut, total(e2.resultat.total))} ${balise(e1.attribut, total(ecg), ' data-cotations-code="DEQP003"')}</p>`);
  assert.deepEqual(refusDesExemples(MOTEUR, '/outils/cotations/ecg', juste), []);

  const faux = juste.replace(total(e1.resultat.total).replace(/ €/, '&nbsp;€'), '45,77&nbsp;€');
  assert.ok(refusDesExemples(MOTEUR, '/x', faux).some((r) => /45,77 € affiché, le moteur rend/.test(r)), refusDesExemples(MOTEUR, '/x', faux).join('\n'));
  // Une page dont la fiche aurait changé : l'exemple n'est plus ce que rend le moteur.
  const autreBase = structuredClone(MOTEUR);
  autreBase.codes.find((c) => c.code === 'DEQP003')!.tarifs.forEach((t) => { t.montant += 1; });
  assert.ok(refusDesExemples(autreBase, '/x', juste).length >= 3);

  const ajout = html(balise(`${e1.attribut}&total=44.77`, total(e1.resultat.total)));
  assert.ok(refusDesExemples(MOTEUR, '/x', ajout).some((r) => /n'est pas une adresse de réponses/.test(r)));
  const vide = html('<p>rien</p>');
  assert.ok(refusDesExemples(MOTEUR, '/x', vide).some((r) => /0 exemple/.test(r)));
  const enAttribut = html(`${balise(e1.attribut, total(e1.resultat.total))}<span aria-label="Total 44,77 €">x</span>`);
  assert.ok(refusDesExemples(MOTEUR, '/x', enAttribut).some((r) => /montant dans l'attribut aria-label/.test(r)));
  const pasUnMontant = html(balise(e1.attribut, 'quarante euros'));
  assert.ok(refusDesExemples(MOTEUR, '/x', pasUnMontant).some((r) => /n'est pas un montant/.test(r)));
});

test('lastmodDeLaPage : la plus récente des dates d\'effet et de la date du texte', () => {
  for (const p of PAGES_ACTES) assert.equal(lastmodDeLaPage(MOTEUR, p), '2026-12-15', p.slug); // la date des textes (§ 9.jl)
  assert.equal(lastmodDeLaPage(MOTEUR, { codes: ['DEQP003'], texteLe: '2025-06-01' }), '2026-01-01');
  const autre = structuredClone(MOTEUR);
  autre.codes.find((c) => c.code === 'DEQP003')!.tarifs.push({ secteur: 's1', montant: 20, depuis: '2027-02-01', statut: 'en-vigueur', sources: [] });
  assert.equal(lastmodDeLaPage(autre, { codes: ['DEQP003'], texteLe: '2026-12-13' }), '2027-02-01');
  autre.codes.find((c) => c.code === 'JKHD001')!.tarifs.push({ secteur: 's1', montant: 20, depuis: '2027-03-01', statut: 'prevue', sources: [] });
  assert.equal(lastmodDeLaPage(autre, { codes: ['JKHD001'], texteLe: '2026-12-13' }), '2026-12-13', 'une valeur prévue ne compte pas');
});

test('refusDesExemples : un montant d\'exemple sans ses réponses, un secteur affiché qui n\'est pas celui des réponses', () => {
  const e1 = exemple(MOTEUR, { actes: ['ecg'] }, LUNDI, 's1');
  const e2 = exemple(MOTEUR, { actes: ['ecg'] }, LUNDI, 's2');
  const m = (n: number) => `${n.toFixed(2).replace('.', ',')}&nbsp;€`;
  const b = (e: typeof e1, classe = 'co-montant') => `<b class="${classe}" data-cotations-exemple="${e.attribut.replace(/&/g, '&amp;')}">${m(e.resultat.total)}</b>`;
  const juste = html(`<p>${b(e1)} <span class="co-reponse-secteur">en secteur 1 ou OPTAM</span></p><p>${b(e2)} en secteur 2 sans OPTAM</p>`
    + `<span class="co-t-montant"><span class="co-t-secteur">S1</span>${b(e1, 'co-t-euros')}</span><span class="co-t-montant"><span class="co-t-secteur">S2</span>${b(e2, 'co-t-euros')}</span>`
    + '<astro-island><span class="co-montant">43,81&nbsp;€</span></astro-island>');
  assert.deepEqual(refusDesExemples(MOTEUR, '/x', juste), [], 'l\'îlot a ses propres montants, hors du contrôle');
  const sansReponses = juste.replace('<p>', '<p><b class="co-montant">44,77&nbsp;€</b> ');
  assert.ok(refusDesExemples(MOTEUR, '/x', sansReponses).some((r) => /sans data-cotations-exemple/.test(r)), refusDesExemples(MOTEUR, '/x', sansReponses).join('\n'));
  const phraseInversee = html(`<p>${b(e2)} en secteur 1 ou OPTAM</p>`);
  assert.ok(refusDesExemples(MOTEUR, '/x', phraseInversee).some((r) => /affiché en secteur 1, ses réponses sont en secteur 2/.test(r)), refusDesExemples(MOTEUR, '/x', phraseInversee).join('\n'));
  const colonneInversee = html(`<span class="co-t-montant"><span class="co-t-secteur">S2</span>${b(e1, 'co-t-euros')}</span>`);
  assert.ok(refusDesExemples(MOTEUR, '/x', colonneInversee).some((r) => /affiché en secteur 2, ses réponses sont en secteur 1/.test(r)));
});
