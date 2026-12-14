/**
 * Cotations (relecture finale du plan 2, I1) : les réponses d'un lien ne restent pas dans l'adresse. Le script
 * en ligne de tête des pages des cotations (`SCRIPT_DU_LIEN`, avant le module de PostHog) garde la requête
 * dans `window.__cotationsLien` et remet l'adresse nue : le référent de la page suivante et le cookie de
 * premier contact de PostHog (`$initial_person_info`) ne la voient plus. L'îlot lit la variable ; le lien
 * à partager se construit au clic sur « Copier le lien du cas » (`lienDuCas`).
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { SCRIPT_DU_LIEN } from '../lien.ts';
import { lienDuCas } from '../etat.ts';
import { reponsesAuMontage } from '../assistant.ts';
import { caviarderEvenement, caviarderUrl } from '../../caviardage-url.ts';
import type { Base } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));

/** Le script, joué sur une fenêtre de essai : l'adresse, l'historique et ce que la page suivante lirait. */
function jouer(href: string) {
  const u = new URL(href);
  const appels: string[] = [];
  const location = { get search() { return u.search; }, get pathname() { return u.pathname; }, get hash() { return u.hash; }, get href() { return u.href; } };
  const history = {
    state: { cle: 1 },
    replaceState(_etat: unknown, _titre: string, adresse: string) {
      appels.push(adresse);
      const v = new URL(adresse, u);
      u.search = v.search;
      u.hash = v.hash;
    },
  };
  const window: Record<string, unknown> = {};
  new Function('window', 'location', 'history', SCRIPT_DU_LIEN)(window, location, history);
  return { window, appels, href: u.href };
}

test('le lien reçu est gardé pour l\'îlot, et l\'adresse redevient nue (le fragment reste)', () => {
  const r = jouer('https://www.hippodoc.fr/outils/cotations?age=0-5&relation=sans-mt#co-resultat');
  assert.equal(r.window.__cotationsLien, '?age=0-5&relation=sans-mt');
  assert.deepEqual(r.appels, ['/outils/cotations#co-resultat']);
  assert.equal(r.href, 'https://www.hippodoc.fr/outils/cotations#co-resultat');
  // L'îlot lit la variable : la réponse du lien est là.
  const m = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', adresse: String(r.window.__cotationsLien) });
  assert.equal(m.reponses.age, '0-5');
  assert.equal(m.reponses.relation, 'sans-mt');
});

test('les paramètres de campagne restent dans l\'adresse, les réponses vont à l\'îlot seulement (§ 9.iv, 6 bis)', () => {
  const r = jouer('https://www.hippodoc.fr/outils/cotations?utm_source=instagram&utm_campaign=x&age=0-5');
  assert.equal(r.window.__cotationsLien, '?utm_source=instagram&utm_campaign=x&age=0-5');
  assert.deepEqual(r.appels, ['/outils/cotations?utm_source=instagram&utm_campaign=x']);
  assert.equal(r.href, 'https://www.hippodoc.fr/outils/cotations?utm_source=instagram&utm_campaign=x');
  const m = reponsesAuMontage({ base: MOTEUR, aujourdhui: '2026-12-14', adresse: String(r.window.__cotationsLien) });
  assert.equal(m.reponses.age, '0-5');
  // Les sept, dans leur ordre et leur écriture, le fragment gardé ; rien d'autre.
  const t = jouer('https://www.hippodoc.fr/outils/cotations/ecg?age=0-5&utm_medium=email&relation=mt&utm_term=t&utm_content=c%20d&fbclid=F1&gclid=G1&utm_source=n&utm_campaign=k&gad_source=1#co-resultat');
  assert.deepEqual(t.appels, ['/outils/cotations/ecg?utm_medium=email&utm_term=t&utm_content=c%20d&fbclid=F1&gclid=G1&utm_source=n&utm_campaign=k#co-resultat']);
  // L'adresse gardée est celle que caviarderUrl rend (le fragment mis à part).
  assert.equal(caviarderUrl(t.href), t.href.replace(/#.*$/, ''));
  // Une adresse qui n'a que des paramètres de campagne n'est pas réécrite.
  const c = jouer('https://www.hippodoc.fr/outils/cotations?utm_source=newsletter&utm_medium=email');
  assert.equal(c.window.__cotationsLien, '?utm_source=newsletter&utm_medium=email');
  assert.deepEqual(c.appels, []);
});

test('sans requête : rien n\'est réécrit', () => {
  const r = jouer('https://www.hippodoc.fr/outils/cotations/ecg');
  assert.equal(r.window.__cotationsLien, '');
  assert.deepEqual(r.appels, []);
});

test('une fois l\'adresse nue, ce que PostHog lit au chargement (adresse, premier contact) ne porte aucune réponse', () => {
  const r = jouer('https://www.hippodoc.fr/outils/cotations?age=81-plus&utm_source=instagram&relation=sans-mt');
  assert.equal(r.href, 'https://www.hippodoc.fr/outils/cotations?utm_source=instagram');
  // posthog-js lit `location.href` à son chargement, après ce script : `$current_url`, `$initial_current_url`,
  // `$session_entry_url` et le cookie `$initial_person_info` (u).
  const e = caviarderEvenement({ properties: { $current_url: r.href, $session_entry_url: r.href, $set_once: { $initial_current_url: r.href } } });
  const personne = { r: '$direct', u: r.href };
  assert.ok(!/age=|relation=|81-plus|sans-mt/.test(JSON.stringify([e, personne, r.href])));
});

test('le lien du cas : le moyeu et les réponses qui diffèrent des défauts (la date si ce n\'est pas aujourd\'hui)', () => {
  assert.equal(lienDuCas('https://www.hippodoc.fr', MOTEUR, { dateActe: '2026-12-14', age: '0-5' }, '2026-12-14'), 'https://www.hippodoc.fr/outils/cotations?age=0-5');
  assert.equal(lienDuCas('https://www.hippodoc.fr', MOTEUR, { dateActe: '2026-12-13', age: '0-5' }, '2026-12-14'), 'https://www.hippodoc.fr/outils/cotations?dateActe=2026-12-13&jour=ouvre&age=0-5');
  assert.equal(lienDuCas('http://localhost:4321', MOTEUR, { dateActe: '2026-12-14' }, '2026-12-14'), 'http://localhost:4321/outils/cotations');
});

test('les deux pages des cotations jouent le script en tête, après celui de Supabase, et demandent un référent réduit à l\'origine', () => {
  for (const page of ['src/pages/outils/[cotations].astro', 'src/pages/outils/cotations/[acte].astro']) {
    const source = readFileSync(page, 'utf8');
    const tete = source.slice(source.indexOf('<Fragment slot="head">'), source.indexOf('</Fragment>'));
    assert.match(tete, /<meta name="referrer" content="origin" \/>/, page);
    assert.match(tete, /<script is:inline set:html=\{SCRIPT_DU_LIEN\} \/>/, page);
  }
  // Le créneau « head » de BaseLayout vient après le script de Supabase, et PostHog est un module du <body>.
  const gabarit = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
  assert.ok(gabarit.indexOf('access_token') < gabarit.indexOf('<slot name="head" />'));
  assert.ok(gabarit.indexOf('<slot name="head" />') < gabarit.indexOf('<PostHog />'));
  // L'îlot lit la variable, jamais `location.search`, et n'écrit plus les réponses dans l'adresse.
  const ilot = readFileSync('src/components/cotations/Assistant.tsx', 'utf8');
  assert.ok(ilot.includes('__cotationsLien'));
  assert.ok(!/location\.search|replaceState/.test(ilot.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')));
});
