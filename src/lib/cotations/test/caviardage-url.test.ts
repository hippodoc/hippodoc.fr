/**
 * Cotations (plan 2, tâche 5, ronde 1) : l'adresse de l'assistant porte les réponses (l'âge, la relation au
 * patient, les actes : `versAdresse`), et posthog-js envoie l'adresse de la page à chaque événement
 * (`$current_url`, `$initial_current_url`, puis `$referrer` de la page suivante) ; GA4 la reçoit par
 * `scrub()` de ThirdPartyScripts.astro. Sous /outils/cotations, la requête et le fragment ne partent jamais.
 * Les deux caviardages (`caviarderUrl` et `scrub`, script en ligne qui ne peut pas importer le module) sont
 * essayés sur les mêmes adresses : ils doivent rendre la même chose.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { caviarderEvenement, caviarderUrl } from '../../caviardage-url.ts';

/** `scrub()` tel qu'il est écrit dans le script en ligne de ThirdPartyScripts.astro. */
function scrubDuScript(): (raw: string) => string {
  const source = readFileSync('src/components/ThirdPartyScripts.astro', 'utf8');
  const debut = source.indexOf('function scrub(raw)');
  const fin = source.indexOf('window.hippodocScrubLocation = scrub;');
  assert.ok(debut > 0 && fin > debut, 'scrub() introuvable dans ThirdPartyScripts.astro');
  return new Function(`${source.slice(debut, fin)}; return scrub;`)() as (raw: string) => string;
}
const scrub = scrubDuScript();

const CAS: [string, string][] = [
  // L'assistant : ni requête ni fragment, sur le moyeu comme sur une page d'acte.
  ['https://www.hippodoc.fr/outils/cotations?dateActe=2026-12-14&age=81-plus&relation=sans-mt&actes=ecg', 'https://www.hippodoc.fr/outils/cotations'],
  ['https://www.hippodoc.fr/outils/cotations?age=0-5#co-resultat', 'https://www.hippodoc.fr/outils/cotations'],
  ['https://www.hippodoc.fr/outils/cotations/ecg?age=16-25&utm_source=x', 'https://www.hippodoc.fr/outils/cotations/ecg'],
  ['http://localhost:4321/outils/cotations?relation=mt', 'http://localhost:4321/outils/cotations'],
  ['https://www.hippodoc.fr/outils/cotations', 'https://www.hippodoc.fr/outils/cotations'],
  // Ailleurs, rien ne change : seuls les jetons de connexion sont caviardés.
  ['https://www.hippodoc.fr/outils?utm_source=x', 'https://www.hippodoc.fr/outils?utm_source=x'],
  ['https://www.hippodoc.fr/outils/cotationsx?age=1', 'https://www.hippodoc.fr/outils/cotationsx?age=1'],
  ['https://www.hippodoc.fr/simulateur?code=abc', 'https://www.hippodoc.fr/simulateur?code=%3Credacted%3E'],
  ['https://www.hippodoc.fr/#access_token=abc&type=magiclink', 'https://www.hippodoc.fr/#access_token=%3Credacted%3E&type=magiclink'],
];

test('caviarderUrl : sous /outils/cotations, ni requête ni fragment', () => {
  for (const [brute, attendue] of CAS) assert.equal(caviarderUrl(brute), attendue, brute);
});

test('scrub() du script en ligne rend la même chose que caviarderUrl', () => {
  for (const [brute, attendue] of CAS) assert.equal(scrub(brute), attendue, brute);
});

test('un événement PostHog parti de l\'assistant ne porte aucune réponse', () => {
  const lien = 'https://www.hippodoc.fr/outils/cotations?age=81-plus&relation=sans-mt';
  const e = caviarderEvenement({
    properties: { $current_url: lien, $referrer: lien, $initial_current_url: lien, $set_once: { $initial_current_url: lien } },
    $set_once: { $initial_referrer: lien },
  });
  const texte = JSON.stringify(e);
  assert.ok(!/age=|relation=|81-plus|sans-mt/.test(texte), texte);
});
