/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur ») : POST `/api/cotations/coter`, le calcul de
 * l'assistant « Ma consultation », dans une fonction de Vercel. Seule route rendue à la demande avec `releve.ts`
 * (`prerender = false`) : le reste du site reste statique. Tout se passe dans `repondreAuCalcul`
 * (src/lib/cotations/serveur.ts), essayé par `node --test` ; garde fermée, `moteur.json` est une base vide
 * (`gardeDeLaBase`) et la route répond 404.
 *
 * Imports relatifs, JSON avec son attribut : `node --test` importe ce fichier tel quel (serveur.test.ts).
 */
import type { APIRoute } from 'astro';
import moteur from '../../../data/cotations/moteur.json' with { type: 'json' };
import { adresseDuClient, creerLimiteur, repondreAuCalcul } from '../../../lib/cotations/serveur.ts';
import type { Base } from '../../../lib/cotations/types.ts';

export const prerender = false;

const BASE = moteur as unknown as Omit<Base, 'releves'>;
/** Un seau par adresse et par instance : 60 calculs par minute. */
const LIMITEUR = creerLimiteur({ capacite: 60 });

export const POST: APIRoute = (contexte) =>
  // `contexte.clientAddress` se lit tard (dans `adresseDuClient`) : la lire plus tôt lève une erreur quand l'adaptateur
  // ne la connaît pas (une demande sans `x-forwarded-for`).
  repondreAuCalcul(contexte.request, { base: BASE, ip: adresseDuClient(contexte.request, () => contexte.clientAddress), limiteur: LIMITEUR });
