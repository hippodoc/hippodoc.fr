/**
 * Caviardage des jetons de connexion Supabase dans une URL (MIGRATION.md § 9.ea).
 *
 * Supabase place les jetons d'un lien de connexion, de confirmation ou de
 * réinitialisation dans le FRAGMENT (`#access_token=…&refresh_token=…`), pas dans
 * la requête. Le premier caviardage (juillet 2026) ne regardait que la requête :
 * un jeton arrivé sur www dans le fragment partait tel quel dans `$current_url`.
 *
 * ⚠️ Gardée identique à `scrub()` de ThirdPartyScripts.astro (script inline,
 * qui ne peut pas importer ce module).
 */
export const CLES_SENSIBLES = [
  'access_token',
  'refresh_token',
  'provider_token',
  'provider_refresh_token',
  'id_token',
  'code',
  'token',
  'token_hash',
  'confirmation_token',
  'recovery_token',
  'invite_token',
] as const;

function caviarderParametres(params: URLSearchParams): boolean {
  let touche = false;
  for (const cle of CLES_SENSIBLES) {
    if (params.has(cle)) {
      params.set(cle, '<redacted>');
      touche = true;
    }
  }
  return touche;
}

/**
 * L'assistant des cotations (plan 2, tâche 5) écrit les réponses dans l'adresse (l'âge, la relation au
 * patient, les actes) : sous /outils/cotations, ni le fragment ni la requête ne partent, sauf les
 * paramètres de campagne (MIGRATION.md § 9.iv, point 6 bis).
 */
const COTATIONS = /^\/outils\/cotations(\/|$)/;

/**
 * Les paramètres de campagne qu'une adresse des cotations garde (MIGRATION.md § 9.iv, point 6 bis) : ceux que
 * lit l'attribution du site (`enregistrerPremierContact` de PostHog.astro, `parametresUtm` de
 * analytics-commun.ts), et eux seuls. Un lien d'Instagram ou d'une lettre garde ainsi sa source dans PostHog.
 * ⚠️ La même liste est écrite dans `scrub()` de ThirdPartyScripts.astro et dans `SCRIPT_DU_LIEN`
 * (src/lib/cotations/lien.ts, qui la reçoit d'ici) : les essais les comparent.
 */
export const PARAMETRES_DE_CAMPAGNE = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
] as const;

/**
 * La requête réduite aux paramètres de campagne, sans « ? », chaque paramètre gardé tel qu'il est écrit (ni
 * décodé ni réencodé), dans son ordre. Le nom se compare tel quel : `utm%5Fsource` n'est pas gardé.
 */
export function requeteDeCampagne(requete: string): string {
  const liste: readonly string[] = PARAMETRES_DE_CAMPAGNE;
  return requete
    .replace(/^\?/, '')
    .split('&')
    .filter((morceau) => liste.includes(morceau.split('=')[0]))
    .join('&');
}

/**
 * L'adresse sans ses jetons de connexion (et, sous /outils/cotations, sans fragment ni requête, paramètres de
 * campagne mis à part). Une adresse
 * qui n'a rien à retirer revient telle quelle, au caractère près : `new URL().toString()` ajoute une barre à
 * une origine nue et encode certains signes, ce qui couperait les séries PostHog qui la portent (ronde 3 de
 * la tâche 5 des cotations).
 */
export function caviarderUrl(brute: string): string {
  if (!brute) return brute;
  try {
    const u = new URL(brute);
    if (COTATIONS.test(u.pathname)) {
      const gardee = requeteDeCampagne(u.search);
      if (u.search === (gardee ? `?${gardee}` : '') && u.hash === '') return brute;
      u.search = gardee;
      u.hash = '';
      return u.toString();
    }
    let touche = caviarderParametres(u.searchParams);
    if (u.hash.length > 1) {
      const fragment = new URLSearchParams(u.hash.slice(1));
      if (caviarderParametres(fragment)) {
        u.hash = fragment.toString();
        touche = true;
      }
    }
    return touche ? u.toString() : brute;
  } catch {
    // URL illisible : on ne sait pas la caviarder proprement, on n'en garde
    // que ce qui précède le premier « ? » ou « # ».
    return brute.split(/[?#]/)[0];
  }
}

type Proprietes = Record<string, unknown>;

/** Une chaîne qui est une adresse http(s) complète. */
function estAdresse(v: string): boolean {
  if (!/^https?:\/\//i.test(v)) return false;
  try {
    new URL(v);
    return true;
  } catch {
    return false;
  }
}

/**
 * Toute propriété dont la valeur est une adresse http(s) passe par `caviarderUrl`, quel que soit son nom :
 * posthog-js en ajoute que nulle liste ne suit (`$session_entry_url`, `$session_entry_referrer`… :
 * « $session_entry_ » + la clé), et une session commencée sur un lien des cotations les enverrait avec
 * chaque événement, sur chaque page (ronde 2 de la tâche 5 des cotations).
 */
function caviarderProprietes(props: Proprietes | undefined): void {
  if (!props) return;
  for (const [cle, v] of Object.entries(props)) {
    if (typeof v === 'string' && estAdresse(v)) props[cle] = caviarderUrl(v);
  }
}

/**
 * `before_send` de PostHog : caviarde toutes les adresses de l'événement, y compris dans
 * `$set` / `$set_once` (propriétés de personne). Ne rejette jamais l'événement.
 */
export function caviarderEvenement<T extends { properties?: Proprietes; $set?: Proprietes; $set_once?: Proprietes } | null>(
  evenement: T,
): T {
  if (!evenement) return evenement;
  try {
    caviarderProprietes(evenement.properties);
    caviarderProprietes(evenement.properties?.$set as Proprietes | undefined);
    caviarderProprietes(evenement.properties?.$set_once as Proprietes | undefined);
    caviarderProprietes(evenement.$set);
    caviarderProprietes(evenement.$set_once);
  } catch {
    /* la mesure peut échouer, jamais la page */
  }
  return evenement;
}
