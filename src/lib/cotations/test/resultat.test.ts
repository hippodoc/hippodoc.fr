/**
 * Cotations (relecture finale du plan 2, I2) : le dessin du résultat (`Resultat.tsx`), rendu en HTML sur des
 * résultats réels du moteur. L'îlot est en TSX : esbuild (celui de Vite, déjà dans le dépôt) le met en paquet
 * pour l'essai, React le rend (`renderToStaticMarkup`). Chaque cotation possible garde son « Ne pas ajouter ».
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { build } from 'esbuild';
import { coter } from '../moteur.ts';
import { presenter } from '../presentation.ts';
import type { Base, Reponses } from '../types.ts';

const MOTEUR: Omit<Base, 'releves'> = JSON.parse(readFileSync('src/data/cotations/moteur.json', 'utf8'));

/** `Resultat.tsx` et React, en un module CommonJS pour Node, et la fonction qui le rend en HTML. */
async function rendu(): Promise<(r: Reponses) => string> {
  // En CommonJS : react-dom/server demande `stream` par `require`, qu'un paquet ESM ne sait pas faire.
  const entree = `import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Resultat } from ${JSON.stringify(resolve('src/components/cotations/Resultat.tsx'))};
export const rendre = (affichage) => renderToStaticMarkup(createElement(Resultat, {
  affichage, titreNiveau: 2, dateActe: '2026-03-02', verifieLe: '2026-12-13', signaux: [], copiee: null,
  copier: () => {}, patientSuivant: () => {}, copierLien: () => {}, idTitre: 'r',
}));`;
  const sortie = await build({
    stdin: { contents: entree, resolveDir: process.cwd(), loader: 'js' },
    bundle: true, write: false, format: 'cjs', platform: 'node', jsx: 'automatic', alias: { '@': resolve('src') }, logLevel: 'silent',
  });
  const fichier = join(mkdtempSync(join(tmpdir(), 'cotations-resultat-')), 'rendu.cjs');
  writeFileSync(fichier, sortie.outputFiles[0].text);
  const { rendre } = createRequire(import.meta.url)(fichier);
  return (r) => rendre(presenter(MOTEUR, coter(MOTEUR as Base, r)));
}

const JOUR = { dateActe: '2026-03-02', lieu: 'cabinet', jour: 'ouvre', heure: 'jour' };
/** Les blocs « Ne pas ajouter » de chaque cotation possible : les codes barrés, dans l'ordre. */
const blocs = (html: string) => html.split('class="co-alternative"').slice(1).map((alt) => {
  const npa = alt.split('class="co-bloc co-npa"')[1]?.split('</div>')[0] ?? '';
  return [...npa.matchAll(/<s class="co-jeton co-barre-jeton">([^<]+)<\/s>/g)].map((m) => m[1]);
});

test('I2 : chaque cotation possible rend son propre « Ne pas ajouter » (G + MSH ou GL1)', async () => {
  const rendre = await rendu();
  const reponses = { ...JOUR, relation: 'mt', age: '81-plus', actes: ['apres-hospit'], hospitMotif: 'severe', hospitDelai: '30j', secteur: 's1' };
  const r = coter(MOTEUR as Base, reponses);
  assert.equal(r.alternatives.length, 2);
  const attendus = presenter(MOTEUR, r).alternatives.map((a) => a.nePasAjouter.map((n) => n.code));
  assert.ok(attendus.some((l) => l.length > 0), 'le moteur retire des codes dans une cotation possible');
  assert.deepEqual(blocs(rendre(reponses)), attendus);
});

test('I2 : sur tous les cas (école et chemin), chaque alternative affiche les codes de son « Ne pas ajouter »', async () => {
  const rendre = await rendu();
  let vus = 0;
  for (const dossier of ['outils/cotations/cas', 'outils/cotations/cas-chemin']) {
    for (const f of (await import('node:fs')).readdirSync(dossier).filter((x) => x.endsWith('.json'))) {
      for (const c of JSON.parse(readFileSync(join(dossier, f), 'utf8'))) {
        const a = presenter(MOTEUR, coter(MOTEUR as Base, c.reponses));
        if (a.etat !== 'alternatives' || !a.alternatives.some((x) => x.nePasAjouter.length > 0)) continue;
        vus++;
        assert.deepEqual(blocs(rendre(c.reponses)), a.alternatives.map((x) => x.nePasAjouter.map((n) => n.code)), c.id);
      }
    }
  }
  assert.ok(vus >= 3, `${vus} cas d'alternatives avec un « Ne pas ajouter » (trois à la relecture)`);
});

test('« Copier le lien du cas » : un bouton mesuré, sans réponse ni montant dans ses attributs', async () => {
  const html = (await rendu())({ ...JOUR, age: '0-5' });
  const bouton = html.match(/<button[^>]*data-ph="cotations_copie_lien"[^>]*>([^<]*)<\/button>/);
  assert.ok(bouton, 'le bouton est rendu');
  assert.equal(bouton[1], 'Copier le lien du cas');
  assert.ok(!/age|0-5|€/.test(bouton[0].replace(/>[^<]*<\/button>$/, '')));
});

test('plan 3 : les raisons sont nouées au rendu (« 19 h », « 20 % », « ? »), sans un caractère changé', async () => {
  const rendre = await rendu();
  // Cas d4-tc-sas-choisit-20-21 : « de 19 h à 21 h », « sous 20 % », trois « ? ».
  const reponses = { dateActe: '2026-03-02', lieu: 'teleconsultation', tcParcours: 'oriente', jour: 'ouvre', heure: '20-21', garde: false, adresse: 'sas', relation: 'choisit' };
  const a = presenter(MOTEUR, coter(MOTEUR as Base, reponses));
  const html = rendre(reponses);
  assert.match(html, /<span class="nb">19 h<\/span>/);
  assert.match(html, /<span class="nb">20 %<\/span>/);
  assert.match(html, /<span class="num">lui \?<\/span>/);
  const texte = html.replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  for (const t of [...a.lignes.map((l) => l.raison), ...a.nePasAjouter.map((n) => n.raison), ...a.rappels.map((x) => x.texte), ...a.questions.map((x) => x.texte)]) {
    assert.ok(texte.includes(t), t);
  }
});

test('retour du 14 décembre 2026 : « À vérifier » et « Rappels » pliés, leur compte dans le titre, rien de moins à la copie', async () => {
  const rendre = await rendu();
  // G + RDV (consultation pour un besoin repéré) : deux points à vérifier.
  const reponses = { ...JOUR, age: '26-79', actes: ['rdv'], rdvTranche: '45-50', rdvConsultation: true };
  const a = presenter(MOTEUR, coter(MOTEUR as Base, reponses));
  assert.equal(a.etat, 'cotation');
  assert.ok(a.questions.length >= 2, `${a.questions.length} points à vérifier`);
  const html = rendre(reponses);
  const pli = html.match(/<details class="co-bloc co-pli-res co-questions-ouvertes">\s*<summary data-ph="cotations_a_verifier">(.*?)<\/summary>/);
  assert.ok(pli, '« À vérifier » est un pli fermé, mesuré');
  const titre = pli[1].replace(/<[^>]+>/g, '');
  assert.equal(titre, `À vérifier : ${a.questions.length} points`);
  assert.ok(!/<details[^>]*co-pli-res[^>]*open/.test(html), 'aucun pli ouvert au rendu');
  // Le compte se voit sur la pastille ; les lignes et le total restent hors des plis, avant eux.
  assert.match(pli[1], /co-pli-signale/);
  assert.ok(html.indexOf('class="co-total"') < html.indexOf('co-pli-res'));
  // Les points pliés restent dans le HTML (un appui les montre), et « Copier » ne copie que les lignes.
  for (const q of a.questions) assert.ok(html.replace(/<[^>]+>/g, '').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').includes(q.texte));
  assert.equal(a.texteCopie, a.lignes.map((l) => l.saisie).join('\n'));
});

test('« À compléter » et les autres états : les raisons à lire ne se plient jamais', async () => {
  const rendre = await rendu();
  const { readdirSync } = await import('node:fs');
  const vus = new Set<string>();
  for (const dossier of ['outils/cotations/cas', 'outils/cotations/cas-chemin']) {
    for (const f of readdirSync(dossier).filter((x) => x.endsWith('.json'))) {
      for (const c of JSON.parse(readFileSync(join(dossier, f), 'utf8'))) {
        const a = presenter(MOTEUR, coter(MOTEUR as Base, c.reponses));
        if (a.etat === 'cotation' || a.etat === 'alternatives' || vus.has(a.etat)) continue;
        vus.add(a.etat);
        const html = rendre(c.reponses);
        assert.match(html, /class="co-raisons"/, c.id);
        const raisons = html.split('class="co-raisons"')[1].split('</ul>')[0];
        assert.ok(!raisons.includes('<details class="co-bloc'), c.id);
        assert.ok(a.questions.length > 0, c.id);
      }
    }
  }
  assert.ok(vus.has('a-completer'), [...vus].join(', '));
});
