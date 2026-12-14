/**
 * Cotations (MIGRATION.md § 9.iy, « le calcul passe au serveur », 14 décembre 2026) : les deux fonctions de Vercel,
 * sans Astro, pour que `node --test` les essaie telles quelles. Les routes (`src/pages/api/cotations/coter.ts` et
 * `releve.ts`, `prerender = false` : le reste du site reste statique) ne font que leur passer la base et l'adresse du
 * client.
 *
 * - `repondreAuCalcul` (POST `/api/cotations/coter`) : la demande en JSON (`{ reponses, situation? }`, 8 Kio au plus),
 *   relue comme `etat.ts` relit une adresse, cotée par le moteur sur la base entière (src/lib/cotations/calcul.ts) ; la
 *   réponse : les questions à afficher, le résultat prêt à afficher, la question où amener le médecin. Aucune règle,
 *   aucun identifiant de règle.
 * - `repondreAuReleve` (GET `/api/cotations/releve?id=…`) : un relevé, par son identifiant (« Source », sous une ligne).
 *
 * Garde fermée, le greffon `gardeDeLaBase` donne aux routes une base vide : elles répondent 404, sans rien de la base.
 *
 * Ce que le serveur ne fait jamais : écrire le corps d'une demande dans un journal (seule la nature d'une panne du
 * moteur s'y écrit, jamais une réponse), garder une demande, mesurer. Les réponses (âge, relation, actes) ne passent que
 * dans le corps d'un POST, jamais dans l'adresse. `Cache-Control: private, no-store` : aucun cache partagé ne garde un
 * calcul.
 *
 * Abus : un seau de jetons par adresse IP et par instance de la fonction (`creerLimiteur` : 60 calculs par minute,
 * 120 relevés), en mémoire, donc approximatif (une autre instance a ses propres seaux) ; la règle du pare-feu de Vercel
 * recommandée au propriétaire est dans MIGRATION.md § 9.iy. Une demande d'une autre origine (en-tête `Origin` d'un autre
 * site) est refusée : un autre site ne fait pas coter ses visiteurs ici.
 */
import { calculer, CORPS_MAX, lireLaDemande } from './calcul.ts';
import type { Base, Releve } from './types.ts';

type BaseMoteur = Omit<Base, 'releves'>;

/** Les en-têtes de toute réponse : JSON, jamais en cache partagé, jamais indexé. */
const ENTETES = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex',
  'X-Content-Type-Options': 'nosniff',
} as const;

const json = (corps: unknown, statut = 200, entetes: Record<string, string> = {}) =>
  new Response(JSON.stringify(corps), { status: statut, headers: { ...ENTETES, ...entetes } });

/** Les messages d'erreur, lus par l'îlot (`erreur`) et dits au médecin tels quels quand ils le concernent. */
export const MESSAGES = {
  fermee: "Les cotations ne sont pas publiées.",
  limite: 'Trop de calculs à la suite : patiente une minute, puis réessaie.',
  trop: 'Demande trop longue.',
  format: 'Demande illisible.',
  origine: 'Demande refusée.',
  panne: 'Le calcul a échoué.',
  inconnu: 'Relevé inconnu.',
} as const;

// ——— Le seau de jetons ———

export interface Limiteur {
  /** Prend un jeton pour `cle` (l'adresse du client) ; `attente` : les secondes avant le prochain jeton, sinon 0. */
  prendre(cle: string, maintenant: number): { ok: boolean; attente: number };
}

/**
 * Un seau par clé : `capacite` jetons, rendus à raison de `capacite` par minute ; au-delà de `cles` seaux, les seaux
 * pleins sont oubliés (et tous, s'il en reste trop). En mémoire, par instance : un plafond de bonne foi, pas une
 * garantie.
 */
export function creerLimiteur({ capacite = 60, cles = 10_000 }: { capacite?: number; cles?: number } = {}): Limiteur {
  const seaux = new Map<string, { jetons: number; t: number }>();
  const parMs = capacite / 60_000;
  return {
    prendre(cle, maintenant) {
      const s = seaux.get(cle) ?? { jetons: capacite, t: maintenant };
      s.jetons = Math.min(capacite, s.jetons + Math.max(0, maintenant - s.t) * parMs);
      s.t = maintenant;
      if (!seaux.has(cle)) {
        if (seaux.size >= cles) {
          for (const [k, v] of seaux) if (v.jetons + (maintenant - v.t) * parMs >= capacite) seaux.delete(k);
          if (seaux.size >= cles) seaux.clear();
        }
        seaux.set(cle, s);
      }
      if (s.jetons < 1) return { ok: false, attente: Math.ceil((1 - s.jetons) / parMs / 1000) };
      s.jetons -= 1;
      return { ok: true, attente: 0 };
    },
  };
}

/** L'adresse du client : celle qu'Astro donne, sinon le premier maillon de `x-forwarded-for` (posé par Vercel). */
export function adresseDuClient(requete: Request, donnee: () => string | undefined): string {
  try {
    const a = donnee();
    if (a) return a;
  } catch {
    /* l'adaptateur ne la donne pas */
  }
  return requete.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || requete.headers.get('x-real-ip') || 'inconnue';
}

/** Une demande d'une autre origine : l'en-tête `Origin`, quand il est là, doit être celui de la page qui appelle. */
function autreOrigine(requete: Request): boolean {
  const origine = requete.headers.get('origin');
  if (!origine) return false;
  try {
    return new URL(origine).host !== new URL(requete.url).host;
  } catch {
    return true;
  }
}

export interface ContexteDuCalcul {
  base: BaseMoteur;
  ip: string;
  limiteur: Limiteur;
  maintenant?: number;
}

/** POST `/api/cotations/coter` : voir l'en-tête. */
export async function repondreAuCalcul(requete: Request, { base, ip, limiteur, maintenant = Date.now() }: ContexteDuCalcul): Promise<Response> {
  if (base.regles.length === 0 || base.questions.length === 0) return json({ erreur: MESSAGES.fermee }, 404);
  if (requete.method !== 'POST') return json({ erreur: MESSAGES.format }, 405, { Allow: 'POST' });
  if (autreOrigine(requete)) return json({ erreur: MESSAGES.origine }, 403);
  const prise = limiteur.prendre(ip, maintenant);
  if (!prise.ok) return json({ erreur: MESSAGES.limite }, 429, { 'Retry-After': String(prise.attente) });
  if (!/^application\/json\b/i.test(requete.headers.get('content-type') ?? '')) return json({ erreur: MESSAGES.format }, 415);
  const annonce = Number(requete.headers.get('content-length') ?? '0');
  if (Number.isFinite(annonce) && annonce > CORPS_MAX) return json({ erreur: MESSAGES.trop }, 413);
  let texte: string;
  try {
    texte = await lireBorne(requete, CORPS_MAX);
  } catch {
    return json({ erreur: MESSAGES.trop }, 413);
  }
  let corps: unknown;
  try {
    corps = JSON.parse(texte);
  } catch {
    return json({ erreur: MESSAGES.format }, 400);
  }
  const lue = lireLaDemande(base, corps);
  if ('erreur' in lue) return json({ erreur: MESSAGES.format }, 400);
  try {
    return json(calculer(base, lue.demande));
  } catch (e) {
    // Seule la nature de la panne : jamais la demande.
    console.error(`cotations : le calcul a échoué (${e instanceof Error ? e.name : 'erreur'})`);
    return json({ erreur: MESSAGES.panne }, 500);
  }
}

/** Le corps, lu sans dépasser `max` octets (un corps sans `content-length` ne passe pas outre). */
async function lireBorne(requete: Request, max: number): Promise<string> {
  if (!requete.body) return '';
  const lecteur = requete.body.getReader();
  const morceaux: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await lecteur.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await lecteur.cancel();
      throw new Error('trop long');
    }
    morceaux.push(value);
  }
  const tout = new Uint8Array(total);
  let i = 0;
  for (const m of morceaux) {
    tout.set(m, i);
    i += m.byteLength;
  }
  return new TextDecoder().decode(tout);
}

const ID_RELEVE = /^[a-z0-9][a-z0-9-]{0,159}$/;

export interface ContexteDuReleve {
  releves: Record<string, Releve>;
  ip: string;
  limiteur: Limiteur;
  maintenant?: number;
}

/**
 * GET `/api/cotations/releve?id=…` : un relevé (document, endroit, version, extrait, adresse). Un relevé n'est pas une
 * donnée du médecin : le navigateur le garde un jour (`private`), aucun cache partagé.
 */
export function repondreAuReleve(requete: Request, { releves, ip, limiteur, maintenant = Date.now() }: ContexteDuReleve): Response {
  if (Object.keys(releves).length === 0) return json({ erreur: MESSAGES.fermee }, 404);
  if (requete.method !== 'GET') return json({ erreur: MESSAGES.format }, 405, { Allow: 'GET' });
  const prise = limiteur.prendre(ip, maintenant);
  if (!prise.ok) return json({ erreur: MESSAGES.limite }, 429, { 'Retry-After': String(prise.attente) });
  const id = new URL(requete.url).searchParams.get('id') ?? '';
  if (!ID_RELEVE.test(id) || !Object.hasOwn(releves, id)) return json({ erreur: MESSAGES.inconnu }, 404);
  return json(releves[id], 200, { 'Cache-Control': 'private, max-age=86400' });
}
