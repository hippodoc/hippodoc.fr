/**
 * Cotations (plan 2, tâche 6) : `/outils/cotations/releves.json`, les relevés de la base (extrait,
 * document, endroit, version, adresse), que l'assistant charge à la première ouverture d'une source
 * (Resultat.tsx). Une route à paramètre, et non un fichier `releves.json.ts`, pour ne se construire que
 * quand la garde de publication est ouverte (`cotationsPubliees()`, CLAUDE.md « Les cotations ») : garde
 * fermée, aucun fichier, et l'import reçoit de toute façon une base vide (`gardeDeLaBase`).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import releves from '@/data/cotations/releves.json';
import { cotationsPubliees } from '@/lib/cotations/publication';

export const getStaticPaths = (() => (cotationsPubliees() ? [{ params: { releves: 'releves' } }] : [])) satisfies GetStaticPaths;

export const GET: APIRoute = () =>
  new Response(JSON.stringify(releves), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
