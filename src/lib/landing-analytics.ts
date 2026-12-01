/**
 * Analytics de la landing — les événements que l'autocapture ne peut pas produire.
 *
 * CONTEXTE. La migration Lovable → Astro a porté les *attributs* d'instrumentation
 * (`data-ph`, `data-track`) mais pas l'émission d'événements nommés, écartée au nom
 * de l'invariant zéro JS (cf. MIGRATION.md §6, §11 et §9.p). Les clics restent
 * captés via `$autocapture` ; ce module n'ajoute donc AUCUN balisage et se limite
 * à ce qu'aucune capture automatique ne peut déduire :
 *   1. `landing_viewed`         — la vue de page nommée
 *   2. `landing_scroll_depth`   — profondeur atteinte (25/50/75/100)
 *   3. `landing_section_viewed` — sections réellement entrées dans le viewport
 *   4. `landing_video_*`        — lecture, progression, complétion, erreurs
 *   5. `landing_fold_opened`    — pli ouvert (questions, offres), nommé par le
 *                                 `data-ph` de son <summary> (1er décembre 2026)
 *   6. `landing_carousel_swiped` — carte amenée à l'écran dans un carrousel
 *                                 (témoignages, étapes de « Pour qui »), au doigt
 * `landing_cta_clicked` est déduit des `data-track` DÉJÀ présents.
 *
 * Le contexte commun, l'observation du défilement et celle des sections vivent
 * dans `analytics-commun.ts`, partagés avec les autres pages du site.
 */

import {
  deviceType,
  observerDefilement,
  observerElements,
  safe,
  type Emetteur,
  type Props,
} from './analytics-commun';

/**
 * Ordre historique des sections (`section_order` / `section_id` dans PostHog).
 * Le rang d'un identifiant ne change JAMAIS : une section retirée de la page garde
 * sa ligne ici, sinon le `section_order` de toutes les suivantes glisserait et les
 * séries seraient coupées en deux. Les nouvelles sections s'ajoutent en fin de liste.
 * DA 2026, phase 3 (MIGRATION.md § 9) : `social-proof` n'est plus sur la page
 * (sa série s'arrête) ; `features` est le bloc « Sous la surface », placé juste
 * après le premier écran, et garde le rang 4. `presentation-video` (rang 3) est
 * maintenant un sous-bloc de `founder`, après « Pour qui ». `founder` est
 * nouveau : son rang (12) dit seulement qu'il est arrivé en dernier, pas sa
 * place sur la page (quatrième bloc). Même chose pour `guides` (13) et
 * `final-cta` (14), les deux derniers blocs avant le pied. `mid-page-cta`
 * (le bandeau du milieu de page) n'est plus sur la page : sa série s'arrête.
 */
const SECTIONS = [
  'hero',
  'social-proof',
  'presentation-video',
  'features',
  'mid-page-cta',
  'practice-journeys',
  'testimonials',
  'partners',
  'pricing',
  'faq',
  'footer',
  'founder',
  'guides',
  'final-cta',
] as const;

/** Sections qui émettent EN PLUS un événement dédié, comme sur l'ancienne landing. */
const EVENEMENT_DEDIE: Record<string, string> = {
  'presentation-video': 'landing_video_section_viewed',
  'practice-journeys': 'landing_journey_section_viewed',
  pricing: 'landing_pricing_viewed',
};

const SEUILS_SCROLL = [25, 50, 75, 100] as const;
const JALONS_VIDEO = [25, 50, 75] as const;

/**
 * Initialise la mesure de la landing. Appelé par PostHog.astro APRÈS `posthog.init()`,
 * ce qui garantit à la fois l'ordre d'exécution et l'unicité de l'instance.
 */
export function initLandingAnalytics(emettre: Emetteur): void {
  // Vue de page émise en PREMIER : si l'une des mesures ci-dessous échouait sur un
  // navigateur exotique, celle-ci est déjà partie.
  emettre('landing_viewed');

  /* Profondeur de défilement ------------------------------------------------ */
  observerDefilement(SEUILS_SCROLL, (palier) =>
    emettre('landing_scroll_depth', { depth: palier })
  );

  /* Sections vues ----------------------------------------------------------- */
  const sections = safe<Element[]>(
    () => [
      ...document.querySelectorAll('[data-landing-section]'),
      ...(document.querySelector('footer') ? [document.querySelector('footer') as Element] : []),
    ],
    []
  );
  observerElements(sections, (el) => {
    const id =
      (el as HTMLElement).dataset.landingSection ?? (el.tagName === 'FOOTER' ? 'footer' : '');
    if (!id) return;
    const ordre = SECTIONS.indexOf(id as (typeof SECTIONS)[number]) + 1;
    emettre('landing_section_viewed', { section_id: id, section_order: ordre });

    const dedie = EVENEMENT_DEDIE[id];
    if (dedie) {
      emettre(dedie, id === 'practice-journeys' ? { profile: profilActif() } : undefined);
    }
  });

  /* CTA — aucun balisage ajouté : on lit les `data-track` déjà en place ------- */
  safe(
    () =>
      document.addEventListener(
        'click',
        (ev) => {
          const cible = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-track]');
          const id = cible?.dataset.track;
          if (!id) return;
          const props: Props = { cta_id: id };
          // Les tarifs portent en plus le plan choisi (attributs déjà présents).
          for (const cle of ['plan', 'period', 'promo'] as const) {
            const v = cible?.dataset['track' + cle[0].toUpperCase() + cle.slice(1)];
            if (v !== undefined) props[cle] = v;
          }
          emettre('landing_cta_clicked', props);
          // Événement dédié attendu par deux insights : le CTA de la section
          // « Pour qui » compte aussi comme une conversion de ce parcours.
          if (id === 'cta_signup_journey_section') {
            emettre('landing_journey_cta_clicked', { ...props, profile: profilActif() });
          }
        },
        { passive: true }
      ),
    undefined
  );

  /* Choix d'un profil dans « Pour qui » ---------------------------------------
     On écoute le CLIC sur les libellés (qui portent déjà `data-profile`) et non
     l'événement `change` des radios : « remplacant » est coché par défaut, donc
     le sélectionner ne change rien et n'émettrait jamais `change`. Or c'est le
     profil le plus fréquent de l'historique (62 sélections sur 108). */
  safe(() => {
    const section = document.querySelector('[data-landing-section="practice-journeys"]');
    section?.addEventListener(
      'click',
      (ev) => {
        const libelle = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-profile]');
        const profil = libelle?.dataset.profile;
        if (profil) emettre('landing_journey_profile_selected', { profile: profil });
      },
      { passive: true }
    );
  }, undefined);

  /* Plis ouverts (questions, offre interne, détail des offres, RSPM) ----------
     L'autocapture voit le clic sur le <summary>, sans dire s'il ouvre ou ferme le
     pli. `toggle` ne remonte pas : on l'écoute en phase de capture. Le nom du pli
     est le `data-ph` déjà posé sur son <summary>. */
  safe(() => {
    document.addEventListener(
      'toggle',
      (ev) => {
        const pli = ev.target as HTMLDetailsElement | null;
        if (!pli || pli.tagName !== 'DETAILS' || !pli.open) return;
        const section = pli.closest<HTMLElement>('[data-landing-section]')?.dataset.landingSection;
        if (!section) return;
        const nom =
          pli.querySelector(':scope > summary')?.getAttribute('data-ph') || pli.getAttribute('data-ph');
        if (nom) emettre('landing_fold_opened', { fold_id: nom, section_id: section });
      },
      true
    );
  }, undefined);

  /* Carrousels (témoignages, étapes de « Pour qui ») --------------------------
     Au téléphone, ces rangées défilent de côté : aucun clic, donc rien pour
     l'autocapture. Un événement quand le visiteur amène une carte de plus à l'écran
     (la plus lointaine vue à 60 % au moins), une fois par carte et par page. */
  safe(() => {
    const rails = document.querySelectorAll<HTMLElement>(
      '[data-landing-section="testimonials"] .rail, [data-landing-section="practice-journeys"] .rail'
    );
    rails.forEach((rail) => {
      const cartes = [...rail.querySelectorAll<HTMLElement>(':scope > ul > li, :scope > ol > li')];
      if (cartes.length < 2) return;
      const carrousel = rail.closest('[data-landing-section="testimonials"]') ? 'testimonials' : 'journey';
      const profil = rail.closest<HTMLElement>('[data-panel]')?.dataset.panel;
      const plusLointaine = (): number => {
        const r = rail.getBoundingClientRect();
        let n = 0;
        cartes.forEach((c, i) => {
          const b = c.getBoundingClientRect();
          const vue = Math.min(b.right, r.right) - Math.max(b.left, r.left);
          if (b.width > 0 && vue >= b.width * 0.6) n = i + 1;
        });
        return n;
      };
      // Cartes déjà à l'écran au chargement : elles ne comptent pas comme défilées.
      let vue = Math.max(1, plusLointaine());
      let minuterie: ReturnType<typeof setTimeout> | undefined;
      rail.addEventListener(
        'scroll',
        () => {
          clearTimeout(minuterie);
          minuterie = setTimeout(() => {
            if (rail.scrollWidth <= rail.clientWidth + 1) return;
            const n = plusLointaine();
            if (n <= vue) return;
            vue = n;
            emettre('landing_carousel_swiped', {
              carousel: carrousel,
              ...(carrousel === 'journey' && profil ? { profile: profil } : {}),
              card: n,
              total: cartes.length,
            });
          }, 250);
        },
        { passive: true }
      );
    });
  }, undefined);

  /* Vidéo de présentation --------------------------------------------------- */
  safe(() => {
    const video = document.querySelector<HTMLVideoElement>(
      '[data-landing-section="presentation-video"] video'
    );
    if (!video) return;
    const videoId = 'hippodoc-presentation-st';
    const jalons = new Set<number>();
    let dejaLue = false;

    const base = (): Props => ({
      video_id: videoId,
      position_seconds: Math.round(video.currentTime),
      duration_seconds: Math.round(video.duration) || 0,
      percent_watched: video.duration ? Math.round((video.currentTime / video.duration) * 100) : 0,
      viewport: deviceType(),
      is_replay: dejaLue,
    });

    video.addEventListener('play', () => {
      emettre('landing_video_play', base());
      dejaLue = true;
    });
    video.addEventListener('pause', () => {
      // `pause` est aussi émis à la fin de la lecture : on ne compte que les
      // interruptions réelles, sinon chaque visionnage complet en génère un faux.
      if (!video.ended) emettre('landing_video_pause', base());
    });
    video.addEventListener('timeupdate', () => {
      if (!video.duration) return;
      const pct = (video.currentTime / video.duration) * 100;
      for (const jalon of JALONS_VIDEO) {
        if (pct >= jalon && !jalons.has(jalon)) {
          jalons.add(jalon);
          emettre('landing_video_progress', { ...base(), milestone: jalon });
        }
      }
    });
    video.addEventListener('ended', () => emettre('landing_video_completed', base()));

    /* Erreurs de lecture. Signal réel et non théorique : le film est lu à 97 %
       dans le navigateur intégré d'Instagram (relevé du temps où Supabase
       Storage le servait). Depuis le 10 novembre 2026 il est servi par le site
       lui-même (public/hippodoc-film-v21.mp4, MIGRATION.md § 9.ec). Une vidéo
       qui ne démarre pas y est invisible côté produit — et trois insights
       l'attendent. */
    video.addEventListener('error', () =>
      emettre('landing_video_error', {
        ...base(),
        error_code: safe(() => video.error?.code ?? 0, 0),
        error_type: safe(() => ERREURS_MEDIA[video.error?.code ?? 0] ?? 'unknown', 'unknown'),
      })
    );
    // Le média cale faute de données : ce n'est pas une erreur fatale, mais côté
    // visiteur le résultat est le même — la vidéo ne joue pas.
    video.addEventListener('stalled', () =>
      emettre('landing_video_error', { ...base(), error_code: 0, error_type: 'stalled' })
    );
  }, undefined);
}

/** Libellés des codes d'erreur média (spec HTML `MediaError`). */
const ERREURS_MEDIA: Record<number, string> = {
  1: 'aborted',
  2: 'network',
  3: 'decode',
  4: 'src_not_supported',
};

/** Profil actuellement sélectionné dans la section « Pour qui » (radios CSS). */
function profilActif(): string {
  return safe(() => {
    const coche = document.querySelector<HTMLInputElement>(
      '[data-landing-section="practice-journeys"] input[type="radio"]:checked'
    );
    return (coche?.id || '').replace(/^parcours-/, '');
  }, '');
}
