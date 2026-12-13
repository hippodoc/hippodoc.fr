#!/usr/bin/env node
/**
 * Cotations (MIGRATION.md § 9.ir) : les contrôles permanents en grand (tâche 7), `npm run test:cotations:lourd`. Les mêmes
 * contrôles que `npm run test:cotations` (`src/lib/cotations/test/controles.ts`), sur bien plus de jeux : 120 000 écrans
 * contre « Apparaît quand » avec les invariants des familles, du plan et les lectures (graines et répartition de la
 * famille 5), le silence à 300 jeux par acte et par lieu, l'ordre sur 8 000 paires, M12 sur 20 000 jeux (geste à domicile,
 * 80 ans), P27 sur ses 364 combinaisons à chaque date des périodes de la base, les 190 paires d'actes dans chaque lieu (20 jeux
 * par paire et par lieu), et les cas de chemin du dépôt contre ce que le générateur écrirait (`cas-chemin.mjs --sec` : un fichier
 * absent, différent ou en trop est une faute ; plan 2, tâche 1). Environ 80 minutes de calcul, 22 minutes sur 4 processeurs (une
 * tranche par processus) ; déterministe (graines fixes). À lancer quand les fiches changent, avant de pousser.
 *
 *   node outils/cotations/controles-lourds.mjs     # tout ; sortie 1 s'il y a une faute (toutes les tranches tournent, chaque faute listée)
 */
import { spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ICI = fileURLToPath(import.meta.url);

/** Les tranches : [contrôle, nombre, graine, profil]. */
const TRANCHES = [
  ['ecrans', 20000, 1, 'tout'], ['ecrans', 20000, 2, 'tout'], ['ecrans', 20000, 3, 'tout'],
  ['ecrans', 15000, 7, 'visite'], ['ecrans', 15000, 8, 'visite'],
  ['ecrans', 15000, 21, 'ccam'], ['ecrans', 15000, 22, 'ccam'],
  ['silence', 150, 3], ['silence', 150, 4],
  ['ordre', 8000, 7],
  ['m12dom', 10000, 5], ['m12dom', 10000, 6],
  ['p11', 10000, 7], ['p11', 10000, 8],
  ['p27', 1, 0],
  ['chemin', 1, 0],
  ['paires', 5, 11], ['paires', 5, 12], ['paires', 5, 13], ['paires', 5, 14],
];

/** Une tranche, dans ce processus : rend ses fautes, en JSON, sur la sortie. */
async function tranche(quoi, n, graine, profil) {
  const { BASE } = await import('../../src/data/cotations/base.ts');
  const C = await import('../../src/lib/cotations/test/controles.ts');
  const f = C.fautes();
  const debut = performance.now();
  if (quoi === 'ecrans') {
    const h = C.hasard(graine);
    for (let k = 0; k < n; k++) {
      const r = C.tirer(BASE, h, profil);
      const x = C.controlerEcran(BASE, r, f);
      C.controlerInvariants(BASE, r, x, f);
      C.controlerLectures(BASE, r, x, f);
    }
  } else if (quoi === 'silence') C.controlerSilence(BASE, n, graine, f);
  else if (quoi === 'ordre') C.controlerOrdre(BASE, n, graine, f);
  else if (quoi === 'm12dom') C.controlerM12Domicile(BASE, n, graine, f);
  else if (quoi === 'p11') C.controlerM12Quatrevingts(BASE, n, graine, f);
  else if (quoi === 'p27') C.controlerP27(BASE, f);
  else if (quoi === 'paires') C.controlerPaires(BASE, n, graine, true, f);
  else if (quoi === 'chemin') {
    const { chercherCasDeChemin, ecartsCasDeChemin } = await import('./cas-chemin.mjs');
    const dossier = dirname(ICI);
    const res = chercherCasDeChemin({ dossier });
    for (const e of ecartsCasDeChemin(dossier, res.parFiche)) C.noter(f, `cas-chemin/${e} (relancer node outils/cotations/cas-chemin.mjs, lire le diff)`, {});
    for (const id of [...res.mortes, ...res.sansNegatif]) C.noter(f, `règle sans cas de chemin : ${id}`, {});
  }
  else throw new Error(`contrôle inconnu : ${quoi}`);
  process.stdout.write(JSON.stringify({ fautes: [...f], secondes: Math.round((performance.now() - debut) / 1000) }));
}

function lancer([quoi, n, graine, profil]) {
  return new Promise((ok) => {
    const p = spawn(process.execPath, [ICI, '--tranche', quoi, String(n), String(graine), profil ?? ''], { stdio: ['ignore', 'pipe', 'inherit'] });
    let sortie = '';
    p.stdout.on('data', (d) => (sortie += d));
    p.on('close', (code) => ok({ quoi, n, graine, profil, code, ...(code === 0 ? JSON.parse(sortie) : { fautes: [[`la tranche a échoué (code ${code})`, { fois: 1, exemple: {} }]], secondes: 0 }) }));
  });
}

async function tout() {
  const enCours = new Set();
  const resultats = [];
  const file = [...TRANCHES];
  const largeur = Math.max(1, availableParallelism());
  while (file.length > 0 || enCours.size > 0) {
    while (file.length > 0 && enCours.size < largeur) {
      const t = file.shift();
      const p = lancer(t).then((r) => {
        enCours.delete(p);
        resultats.push(r);
        console.log(`${r.fautes.length === 0 ? '✓' : '✗'} ${r.quoi} ${r.n}${r.profil ? ` ${r.profil}` : ''} (graine ${r.graine}) : ${r.fautes.length} faute(s), ${r.secondes} s`);
        for (const [k, { fois, exemple }] of r.fautes) console.log(`    ${k} (${fois} fois) ex. ${JSON.stringify(exemple)}`);
      });
      enCours.add(p);
    }
    await Promise.race(enCours);
  }
  const nb = resultats.reduce((s, r) => s + r.fautes.length, 0);
  console.log(nb === 0 ? `✓ contrôles lourds : ${resultats.length} tranches, aucune faute` : `✗ contrôles lourds : ${nb} faute(s)`);
  process.exit(nb === 0 ? 0 : 1);
}

if (process.argv[1] && resolve(process.argv[1]) === ICI) {
  const args = process.argv.slice(2);
  if (args[0] === '--tranche') await tranche(args[1], Number(args[2]), Number(args[3]), args[4] || undefined);
  else if (args.length > 0) {
    console.error('usage : node outils/cotations/controles-lourds.mjs');
    process.exit(2);
  } else await tout();
}
