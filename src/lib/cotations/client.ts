/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur », 14 décembre 2026) : ce que l'îlot demande au serveur,
 * sans React. Le calcul (`/api/cotations/coter`, POST, les réponses dans le corps, jamais dans l'adresse) et les relevés
 * (`/api/cotations/releve?id=…`, chargés à la première source ouverte, gardés pour la visite).
 *
 * - Un essai de plus, une seule fois, après une panne du réseau ou une réponse 502, 503 ou 504 (une fonction qui
 *   démarre) ; jamais après un refus (400, 429…). Une demande remplacée par une plus récente est annulée
 *   (`AbortController`) et ne dit rien.
 * - Jamais de calcul local en repli : sans le serveur, l'îlot le dit (`PanneDuCalcul`, message honnête) et propose de
 *   réessayer.
 * TypeScript pur ; `fetch` et l'attente se passent en paramètres pour les essais (client.test.ts).
 */
import type { Calcul, DemandeDeCalcul } from './calcul.ts';
import type { Releve } from './types.ts';

export const ADRESSE_DU_CALCUL = '/api/cotations/coter';
export const ADRESSE_DU_RELEVE = '/api/cotations/releve';

/** Le temps d'attente après le dernier appui avant de demander le calcul, en millisecondes. */
export const DELAI_DU_CALCUL = 150;
/** L'attente avant le second essai, en millisecondes. */
export const DELAI_DU_SECOND_ESSAI = 400;

export type CauseDeLaPanne = 'reseau' | 'limite' | 'serveur';

/** Ce que l'îlot dit quand le calcul ne vient pas (dans la zone du résultat, avec « Réessayer »). */
export const MESSAGES_DE_PANNE: Record<CauseDeLaPanne, string> = {
  reseau: 'Le calcul ne répond pas : vérifie ta connexion.',
  limite: 'Trop de calculs à la suite : patiente une minute, puis réessaie.',
  serveur: 'Le calcul ne répond pas pour le moment : réessaie dans un instant.',
};

export class PanneDuCalcul extends Error {
  readonly motif: CauseDeLaPanne;
  constructor(motif: CauseDeLaPanne) {
    super(MESSAGES_DE_PANNE[motif]);
    this.name = 'PanneDuCalcul';
    this.motif = motif;
  }
}

type Fetch = (adresse: string, init: RequestInit) => Promise<Response>;
type Attendre = (ms: number, signal: AbortSignal) => Promise<void>;

const attendre: Attendre = (ms, signal) =>
  new Promise((resoudre, rejeter) => {
    const t = setTimeout(resoudre, ms);
    signal.addEventListener('abort', () => {
      clearTimeout(t);
      rejeter(signal.reason);
    }, { once: true });
  });

const PASSAGERES = new Set([502, 503, 504]);

/**
 * Le calcul d'une demande. Rejette avec l'erreur d'annulation si `signal` est annulé, sinon avec `PanneDuCalcul` quand
 * le calcul ne vient pas après le second essai.
 */
/** Le plus long qu'une demande attend sa réponse : au-delà, une connexion bloquée compte comme une panne du réseau. */
export const DELAI_MAXIMUM_DU_CALCUL = 8000;

/** `signal`, plus une annulation au bout de `DELAI_MAXIMUM_DU_CALCUL` (sans `AbortSignal.any`, `signal` seul). */
function avecDelai(signal: AbortSignal): AbortSignal {
  if (typeof AbortSignal.any !== 'function' || typeof AbortSignal.timeout !== 'function') return signal;
  return AbortSignal.any([signal, AbortSignal.timeout(DELAI_MAXIMUM_DU_CALCUL)]);
}

export async function demanderLeCalcul(
  demande: DemandeDeCalcul,
  signal: AbortSignal,
  { fetch: recuperer = (a, i) => fetch(a, i), attendre: patienter = attendre }: { fetch?: Fetch; attendre?: Attendre } = {},
): Promise<Calcul> {
  const corps = JSON.stringify(demande);
  for (let essai = 0; ; essai++) {
    let reponse: Response;
    try {
      reponse = await recuperer(ADRESSE_DU_CALCUL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: corps,
        signal: avecDelai(signal),
        credentials: 'same-origin',
        cache: 'no-store',
      });
    } catch (e) {
      if (signal.aborted) throw e;
      if (essai >= 1) throw new PanneDuCalcul('reseau');
      await patienter(DELAI_DU_SECOND_ESSAI, signal);
      continue;
    }
    if (reponse.ok) {
      try {
        return (await reponse.json()) as Calcul;
      } catch (e) {
        if (signal.aborted) throw e;
        throw new PanneDuCalcul('reseau');
      }
    }
    if (PASSAGERES.has(reponse.status) && essai < 1) {
      await patienter(DELAI_DU_SECOND_ESSAI, signal);
      continue;
    }
    throw new PanneDuCalcul(reponse.status === 429 ? 'limite' : 'serveur');
  }
}

/**
 * La clé d'un jeu de réponses : la même pour les mêmes réponses, quel que soit l'ordre des clés (un calcul déjà reçu
 * pour ces réponses ne se redemande pas).
 */
export function cleDesReponses(reponses: Record<string, unknown>): string {
  return JSON.stringify(Object.keys(reponses).sort().map((k) => [k, reponses[k]]));
}

// ——— Les relevés, un par un, à la demande ———

const relevesCharges = new Map<string, Promise<Releve>>();

/** Un relevé, chargé une fois par visite ; un échec s'oublie (un nouvel essai à la prochaine source ouverte). */
export function chargerReleve(id: string, recuperer: Fetch = (a, i) => fetch(a, i)): Promise<Releve> {
  let p = relevesCharges.get(id);
  if (!p) {
    p = recuperer(`${ADRESSE_DU_RELEVE}?id=${encodeURIComponent(id)}`, { credentials: 'same-origin' })
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<Releve>;
      })
      .catch((e) => {
        relevesCharges.delete(id);
        throw e;
      });
    relevesCharges.set(id, p);
  }
  return p;
}

/** Les relevés d'une source : ceux qui sont venus ; rejette si aucun n'est venu. */
export async function chargerReleves(ids: string[], recuperer?: Fetch): Promise<Record<string, Releve>> {
  const lus = await Promise.allSettled(ids.map((id) => chargerReleve(id, recuperer)));
  const venus = Object.fromEntries(lus.flatMap((r, i) => (r.status === 'fulfilled' ? [[ids[i], r.value]] : [])));
  if (ids.length > 0 && Object.keys(venus).length === 0) throw new Error('aucun relevé');
  return venus;
}
