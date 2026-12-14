/**
 * Le point d'entrée des images à la demande (`/_image`), remplacé à la construction (astro.config.mjs) : depuis que deux
 * routes des cotations se rendent à la demande (MIGRATION.md § 9.iy), Astro ajoutait `/_image` à la fonction de
 * Vercel, un transformateur d'images que n'importe qui pouvait faire tourner (et le paquet de `sharp` dans la
 * fonction). Le site n'en a pas besoin : toutes ses images sont produites à la construction. Il répond 404. Le serveur
 * de développement garde le point d'entrée d'Astro (il sert les images par lui).
 */
export const prerender = false;

export const GET = (): Response => new Response(null, { status: 404, headers: { 'Cache-Control': 'public, max-age=3600' } });
