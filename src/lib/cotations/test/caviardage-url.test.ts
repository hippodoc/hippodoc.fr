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
import { caviarderEvenement, caviarderUrl, PARAMETRES_DE_CAMPAGNE } from '../../caviardage-url.ts';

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
  // Les paramètres de campagne restent (N1 de la seconde relecture finale, § 9.iv point 6 bis), dans leur ordre
  // et leur écriture ; les réponses et le fragment partent.
  ['https://www.hippodoc.fr/outils/cotations/ecg?age=16-25&utm_source=x', 'https://www.hippodoc.fr/outils/cotations/ecg?utm_source=x'],
  ['https://www.hippodoc.fr/outils/cotations?utm_source=instagram&utm_campaign=x&age=0-5', 'https://www.hippodoc.fr/outils/cotations?utm_source=instagram&utm_campaign=x'],
  ['https://www.hippodoc.fr/outils/cotations?age=0-5&utm_medium=email&relation=mt&utm_term=t&utm_content=c%20d&fbclid=F1&gclid=G1&actes=ecg#co-resultat',
    'https://www.hippodoc.fr/outils/cotations?utm_medium=email&utm_term=t&utm_content=c%20d&fbclid=F1&gclid=G1'],
  ['https://www.hippodoc.fr/outils/cotations?utm_source=x#co-resultat', 'https://www.hippodoc.fr/outils/cotations?utm_source=x'],
  ['https://www.hippodoc.fr/outils/cotations?utm_sourcex=1&xutm_source=2&UTM_SOURCE=3&gad_source=4', 'https://www.hippodoc.fr/outils/cotations'],
  ['https://www.hippodoc.fr/outils/cotations?utm_source=newsletter&utm_medium=email', 'https://www.hippodoc.fr/outils/cotations?utm_source=newsletter&utm_medium=email'],
  ['http://localhost:4321/outils/cotations?relation=mt', 'http://localhost:4321/outils/cotations'],
  ['https://www.hippodoc.fr/outils/cotations', 'https://www.hippodoc.fr/outils/cotations'],
  // Ailleurs, rien ne change : seuls les jetons de connexion sont caviardés.
  ['https://www.hippodoc.fr/outils?utm_source=x', 'https://www.hippodoc.fr/outils?utm_source=x'],
  ['https://www.hippodoc.fr/outils/cotationsx?age=1', 'https://www.hippodoc.fr/outils/cotationsx?age=1'],
  ['https://www.hippodoc.fr/simulateur?code=abc', 'https://www.hippodoc.fr/simulateur?code=%3Credacted%3E'],
  ['https://www.hippodoc.fr/#access_token=abc&type=magiclink', 'https://www.hippodoc.fr/#access_token=%3Credacted%3E&type=magiclink'],
  // Rien à retirer : l'adresse revient telle quelle, au caractère près (relecture finale, M2 : `scrub()`
  // rendait `new URL().toString()`, qui ajoute une barre à une origine nue et encode certains signes).
  ['https://www.hippodoc.fr', 'https://www.hippodoc.fr'],
  ['https://www.hippodoc.fr/outils?q=a b&x=é', 'https://www.hippodoc.fr/outils?q=a b&x=é'],
  ['https://www.hippodoc.fr/blog#plan', 'https://www.hippodoc.fr/blog#plan'],
  ['', ''],
];

test('caviarderUrl : sous /outils/cotations, ni fragment ni requête hors des paramètres de campagne', () => {
  for (const [brute, attendue] of CAS) assert.equal(caviarderUrl(brute), attendue, brute);
});

test('scrub() du script en ligne rend la même chose que caviarderUrl', () => {
  for (const [brute, attendue] of CAS) assert.equal(scrub(brute), attendue, brute);
});

test('un événement PostHog parti de l\'assistant ne porte aucune réponse, mais garde sa campagne', () => {
  const avecCampagne = caviarderEvenement({ properties: { $current_url: 'https://www.hippodoc.fr/outils/cotations?utm_source=instagram&age=0-5' } });
  assert.equal((avecCampagne.properties as Record<string, unknown>).$current_url, 'https://www.hippodoc.fr/outils/cotations?utm_source=instagram');
  const lien = 'https://www.hippodoc.fr/outils/cotations?age=81-plus&relation=sans-mt';
  const e = caviarderEvenement({
    properties: { $current_url: lien, $referrer: lien, $initial_current_url: lien, $set_once: { $initial_current_url: lien } },
    $set_once: { $initial_referrer: lien },
  });
  const texte = JSON.stringify(e);
  assert.ok(!/age=|relation=|81-plus|sans-mt/.test(texte), texte);
});

test('toute propriété qui porte une adresse est caviardée, pas seulement une liste (propriétés de session)', () => {
  const lien = 'https://www.hippodoc.fr/outils/cotations?age=81-plus&relation=sans-mt';
  const e = caviarderEvenement({
    properties: {
      $session_entry_url: lien,
      $session_entry_referrer: lien,
      $session_entry_pathname: '/outils/cotations',
      ma_propriete: `${lien}#co-resultat`,
      texte: 'age=81-plus mais pas une adresse',
      nombre: 3,
      $set: { $initial_current_url: lien, $session_entry_url: lien },
    },
    $set: { $initial_current_url: lien },
    $set_once: { $initial_referrer: lien, autre: lien },
  });
  const p = e.properties as Record<string, unknown>;
  assert.equal(p.$session_entry_url, 'https://www.hippodoc.fr/outils/cotations');
  assert.equal(p.$session_entry_referrer, 'https://www.hippodoc.fr/outils/cotations');
  assert.equal(p.ma_propriete, 'https://www.hippodoc.fr/outils/cotations');
  assert.equal(p.$session_entry_pathname, '/outils/cotations');
  // Une chaîne qui n'est pas une adresse ne bouge pas, ni un nombre.
  assert.equal(p.texte, 'age=81-plus mais pas une adresse');
  assert.equal(p.nombre, 3);
  for (const ensemble of [p.$set, e.$set, e.$set_once] as Record<string, unknown>[]) {
    for (const v of Object.values(ensemble)) assert.equal(v, 'https://www.hippodoc.fr/outils/cotations');
  }
  assert.ok(!/81-plus|sans-mt/.test(JSON.stringify({ ...e, properties: { ...p, texte: '' } })));
  // Les jetons de connexion restent caviardés dans une propriété quelconque, hors des cotations.
  const j = caviarderEvenement({ properties: { x: 'https://www.hippodoc.fr/#access_token=abc' } });
  assert.equal((j.properties as Record<string, unknown>).x, 'https://www.hippodoc.fr/#access_token=%3Credacted%3E');
});

test('ni GA4 ni le pixel Meta ne se chargent sous /outils/cotations (script en ligne)', () => {
  const source = readFileSync('src/components/ThirdPartyScripts.astro', 'utf8');
  const debut = source.indexOf('function horsMesure()');
  assert.ok(debut > 0, 'horsMesure() introuvable dans ThirdPartyScripts.astro');
  const corps = source.slice(debut, source.indexOf('\n    }', debut) + 6);
  const horsMesure = (chemin: string) => new Function('location', `${corps}; return horsMesure();`)({ pathname: chemin }) as boolean;
  assert.equal(horsMesure('/outils/cotations'), true);
  assert.equal(horsMesure('/outils/cotations/ecg'), true);
  assert.equal(horsMesure('/outils'), false);
  assert.equal(horsMesure('/outils/cotationsx'), false);
  assert.equal(horsMesure('/'), false);
  // Chaque chargement (gtag.js, pixel) commence par cette garde.
  const gtag = source.slice(source.indexOf('function loadDeferred()'), source.indexOf("inject('https://www.googletagmanager.com"));
  assert.match(gtag, /if \(horsMesure\(\)\)/);
  const pixel = source.slice(source.indexOf('function loadPixel()'), source.indexOf("connect.facebook.net"));
  assert.match(pixel, /if \(horsMesure\(\)\) return;/);
});

test('une adresse sans rien à retirer reste telle quelle (aucune série PostHog coupée)', () => {
  for (const brute of [
    'https://www.bpifrance.fr',
    'https://calendly.com/hippodoc/decouverte-d-hippodoc',
    'https://www.hippodoc.fr/blog?utm_source=newsletter&utm_medium=email',
    'https://www.hippodoc.fr/outils/cotations',
    'https://www.hippodoc.fr/outils/cotations/ecg?utm_source=instagram&utm_campaign=x',
    'https://exemple.fr/chemin avec espace?q=é',
  ]) {
    assert.equal(caviarderUrl(brute), brute, brute);
    const e = caviarderEvenement({ properties: { $external_click_url: brute } });
    assert.equal((e.properties as Record<string, unknown>).$external_click_url, brute, brute);
  }
  // Ce qui a quelque chose à retirer l'est toujours.
  assert.equal(caviarderUrl('https://www.hippodoc.fr/outils/cotations?age=0-5'), 'https://www.hippodoc.fr/outils/cotations');
  assert.equal(caviarderUrl('https://www.hippodoc.fr/outils/cotations#co-resultat'), 'https://www.hippodoc.fr/outils/cotations');
  assert.equal(caviarderUrl('https://www.hippodoc.fr/simulateur?code=abc'), 'https://www.hippodoc.fr/simulateur?code=%3Credacted%3E');
});

test('la liste des paramètres de campagne est celle que lit l\'attribution du site, et la même partout (§ 9.iv, 6 bis)', () => {
  const liste = [...PARAMETRES_DE_CAMPAGNE].sort();
  // Ce que lit l'attribution : `parametresUtm` (analytics-commun.ts) et `enregistrerPremierContact` (PostHog.astro).
  const commun = readFileSync('src/lib/analytics-commun.ts', 'utf8');
  const bloc = commun.slice(commun.indexOf('function parametresUtm()'), commun.indexOf('function referrerSource('));
  const lues = new Set([...bloc.matchAll(/'([a-z_]+)'/g)].map((m) => m[1]));
  const posthog = readFileSync('src/components/PostHog.astro', 'utf8');
  const premier = posthog.slice(posthog.indexOf('function enregistrerPremierContact()'), posthog.indexOf('enregistrerPremierContact();'));
  for (const m of premier.matchAll(/(?:lire|params\.get)\('([a-z_]+)'\)/g)) lues.add(m[1]);
  assert.deepEqual([...lues].sort(), liste);
  // `scrub()` du script en ligne écrit la même liste.
  const tiers = readFileSync('src/components/ThirdPartyScripts.astro', 'utf8');
  const m = tiers.match(/var campagne = \[([^\]]*)\]/);
  assert.ok(m, 'liste de campagne introuvable dans scrub()');
  assert.deepEqual([...m[1].matchAll(/'([a-z_]+)'/g)].map((x) => x[1]).sort(), liste);
});
