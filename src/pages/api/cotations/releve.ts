/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : GET `/api/cotations/releve?id=…`, un relevé à la
 * demande (« Source », sous une ligne du résultat). Remplace `/outils/cotations/releves.json`, qui donnait tous les
 * relevés d'un coup. Tout se passe dans `repondreAuReleve` (src/lib/cotations/serveur.ts) ; garde fermée,
 * `releves.json` est vide (`gardeDeLaBase`) et la route répond 404.
 */
import type { APIRoute } from 'astro';
import releves from '../../../data/cotations/releves.json' with { type: 'json' };
import { adresseDuClient, creerLimiteur, repondreAuReleve } from '../../../lib/cotations/serveur.ts';
import type { Releve } from '../../../lib/cotations/types.ts';

export const prerender = false;

const RELEVES = releves as unknown as Record<string, Releve>;
/** Un seau par adresse et par instance : 120 relevés par minute (une source ouverte en demande plusieurs). */
const LIMITEUR = creerLimiteur({ capacite: 120 });

export const GET: APIRoute = (contexte) =>
  repondreAuReleve(contexte.request, { releves: RELEVES, ip: adresseDuClient(contexte.request, () => contexte.clientAddress), limiteur: LIMITEUR });
