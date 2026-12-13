/**
 * Cotations (plan 2, tâche 6, ronde 1) : l'oracle du moteur. Ce que le moteur rend aujourd'hui
 * (`questionsUtiles`, `reponsesEffectives`, `coter`) sur un jeu fixe de réponses, figé dans
 * `oracle-moteur.json` : tous les cas d'école et de chemin, et 500 jeux tirés au hasard (graine fixe) à
 * trois dates chacun, plus une date d'avant 2026, une de 2027 et une date invalide.
 *
 * But : une retouche du moteur faite pour la vitesse (ou la lisibilité) ne doit changer aucune sortie
 * (`oracle.test.ts`). Une retouche voulue d'une règle, d'une fiche ou du moteur change l'oracle : on le
 * réécrit sciemment, et on lit son diff (les résumés disent ce qui a bougé) :
 *
 *     node src/lib/cotations/test/oracle.ts --ecrire
 *
 * Chaque entrée garde un résumé lisible (statut, codes, total) et l'empreinte (SHA-256, 16 signes) de la
 * sortie entière, sérialisée de façon stable.
 */
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coter, questionsUtiles, reponsesEffectives } from '../moteur.ts';
import type { Base, Reponses } from '../types.ts';

const RACINE = join(dirname(fileURLToPath(import.meta.url)), '../../../..');
export const FICHIER_ORACLE = join(dirname(fileURLToPath(import.meta.url)), 'oracle-moteur.json');
export const BASE: Base = JSON.parse(readFileSync(join(RACINE, 'src/data/cotations/moteur.json'), 'utf8'));

const DATES_TIREES = ['2026-03-02', '2026-12-13', '2027-01-04'];
const DATES_BORDS = ['2025-12-31', '2027-06-30', '2026-02-31'];

/** Les jeux de réponses, avec leur clé : `cas:<id>`, `chemin:<id>`, `hasard:<n>:<date>`. */
export function jeux(): [string, Reponses][] {
  const sortie: [string, Reponses][] = [];
  for (const [dossier, prefixe] of [['outils/cotations/cas', 'cas'], ['outils/cotations/cas-chemin', 'chemin']] as const) {
    for (const f of readdirSync(join(RACINE, dossier)).filter((x) => x.endsWith('.json')).sort()) {
      for (const c of JSON.parse(readFileSync(join(RACINE, dossier, f), 'utf8'))) sortie.push([`${prefixe}:${c.id}`, c.reponses]);
    }
  }
  let graine = 20261213;
  const hasard = () => ((graine = (Math.imul(graine, 1103515245) + 12345) >>> 0) / 2 ** 32);
  // Les questions par identifiant, pas dans l'ordre de la base (plan 3, tâche 1) : déplacer une question ne retire
  // pas tous les jeux tirés.
  const parIdentifiant = [...BASE.questions].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  for (let n = 0; n < 500; n++) {
    const r: Reponses = {};
    for (const q of parIdentifiant) {
      if (q.id === 'dateActe' || hasard() < 0.5) continue;
      if (q.type === 'actes' && q.options) r[q.id] = q.options.filter(() => hasard() < 0.2).map((o) => o.valeur);
      else if (q.options) r[q.id] = q.options[Math.floor(hasard() * q.options.length)].valeur;
      else if (q.type === 'oui-non') r[q.id] = hasard() < 0.5;
      else if (q.type === 'nombre') r[q.id] = Math.floor(hasard() * 40);
    }
    const dates = [...DATES_TIREES, DATES_BORDS[n % DATES_BORDS.length]];
    for (const d of n % 10 === 0 ? dates : DATES_TIREES) sortie.push([`hasard:${n}:${d}`, { ...r, dateActe: d }]);
  }
  return sortie;
}

/** Une sérialisation stable (clés triées). */
const stable = (v: unknown): string =>
  v === null || typeof v !== 'object'
    ? JSON.stringify(v)
    : Array.isArray(v)
      ? `[${v.map(stable).join(',')}]`
      : `{${Object.keys(v as object).sort().map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`).join(',')}}`;

/** Ce que rend le moteur sur un jeu : un résumé lisible et l'empreinte de la sortie entière. */
export function sortieDuMoteur(r: Reponses): { resume: string; empreinte: string } {
  const res = coter(BASE, r);
  const sortie = { utiles: questionsUtiles(BASE, r).map((q) => q.id), effectives: reponsesEffectives(BASE, r), resultat: res };
  const codes = res.lignes.map((l) => l.code).join('+') || (res.alternatives.length ? res.alternatives.map((a) => a.lignes.map((l) => l.code).join('+')).join(' | ') : '-');
  return { resume: `${res.statut} ${codes} ${res.total}`, empreinte: createHash('sha256').update(stable(sortie)).digest('hex').slice(0, 16) };
}

if (process.argv.includes('--ecrire')) {
  const oracle = Object.fromEntries(jeux().map(([cle, r]) => [cle, sortieDuMoteur(r)]));
  writeFileSync(FICHIER_ORACLE, `${JSON.stringify(oracle, null, 0).replace(/\},"/g, '},\n"')}\n`);
  console.log(`oracle du moteur : ${Object.keys(oracle).length} jeux écrits dans ${FICHIER_ORACLE}`);
}
