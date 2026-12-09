/**
 * « Les bases du rempla » : la série du mercredi en six épisodes (MIGRATION.md § 9.iq).
 * Chaque épisode prend l'adresse de l'ancien article qu'il remplace (l'adresse garde son
 * indexation, et le blog n'a jamais deux pages sur la même question) ; sa `pubDate` est le
 * jour de sa parution. Un épisode est « paru » quand l'article à son adresse porte une
 * `pubDate` égale ou postérieure à `date` : avant, l'ancien article est toujours là, et le
 * parcours n'y renvoie pas (il annonce la date).
 * Rendu : `BasesDuRempla.astro`, en fin d'épisode et en tête du thème `theme`.
 */
export const BASES_DU_REMPLA = {
  nom: 'Les bases du rempla',
  theme: 'debuter-organiser',
  episodes: [
    { n: 1, titre: 'La licence de remplacement', date: '2026-12-02', slug: 'obtenir-sa-licence-de-remplacement' },
    { n: 2, titre: 'Les démarches avant ton 1er rempla', date: '2026-12-09', slug: 'checklist-administrative-medecin-remplacant' },
    { n: 3, titre: 'Le contrat de remplacement', date: '2026-12-16', slug: 'signer-contrat-remplacement' },
    { n: 4, titre: 'Ton premier jour au cabinet', date: '2026-12-23', slug: 'checklist-premier-jour-remplacement' },
    { n: 5, titre: 'La facture et la rétro', date: '2026-12-30', slug: 'generer-facture-remplacement' },
    { n: 6, titre: 'RSPM ou régime classique', date: '2027-01-06', slug: 'rspm-exemples-concrets' },
  ],
} as const;

export type EpisodeBases = (typeof BASES_DU_REMPLA.episodes)[number] & { paru: boolean };

/** Les six épisodes, chacun marqué paru ou non d'après la `pubDate` de l'article à son adresse. */
export function episodesBases(posts: { id: string; data: { pubDate: Date } }[]): EpisodeBases[] {
  return BASES_DU_REMPLA.episodes.map((e) => {
    const post = posts.find((p) => p.id === e.slug);
    const paru = !!post && post.data.pubDate.toISOString().slice(0, 10) >= e.date;
    return { ...e, paru };
  });
}
