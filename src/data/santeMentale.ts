/**
 * /sante-mentale-medecins : les lignes d'écoute et d'aide des médecins, des remplaçants et des internes
 * (MIGRATION.md § 9.jk). Chaque numéro, chaque horaire et chaque public viennent de la page officielle du
 * dispositif, ou de la liste du ministère de la Santé (sante.fr), citées mot pour mot dans
 * `outils/sante-mentale/sources.md`. Rien ne s'écrit ici sans y être relevé.
 *
 * `SANTE_MENTALE_LAST_UPDATED_ISO` (src/lib/pages-lastmod.ts) : date du dernier relevé de TOUS les
 * numéros ; elle ne se relève qu'après les avoir tous relus.
 */

export interface Ligne {
  /** Identifiant neutre, pour l'ancre : il ne change pas. */
  id: string;
  nom: string;
  /** Le numéro tel qu'il s'affiche, et tel qu'il se compose (`tel:`). */
  numero?: { affiche: string; tel: string };
  /** Ce qu'on y trouve, en une phrase. */
  quoi: string;
  quand: string;
  pourQui: string;
  /** Une précision (coût, confidentialité, autre moyen de contact). */
  note?: string;
  lien: { texte: string; url: string };
}

export interface Groupe {
  id: string;
  titre: string;
  chapo: string;
  lignes: Ligne[];
}

export const URGENCES = {
  suicide: { numero: '3114', quand: '24 h/24, 7 j/7, gratuit, partout en France', url: 'https://3114.fr/' },
  danger: { numero: '15' },
  sourds: { numero: '114', url: 'https://www.info.urgence114.fr/' },
};

export const GROUPES: Groupe[] = [
  {
    id: 'medecins',
    titre: 'Des lignes faites pour les médecins et les internes',
    chapo: 'Au bout du fil, des psychologues et des médecins qui connaissent ton métier.',
    lignes: [
      {
        id: 'entraide-ordre',
        nom: 'Entraide de l’Ordre des médecins',
        numero: { affiche: '0 800 288 038', tel: '0800288038' },
        quoi: 'Une écoute psychologique immédiate, et une aide sociale.',
        quand: 'Écoute 24 h/24, 7 j/7 ; aide sociale du lundi au vendredi, de 9 h à 19 h.',
        pourQui: 'Les médecins inscrits au Tableau et les médecins en formation : internes compris.',
        note: 'Numéro gratuit. L’écoute se fait dans le respect de la confidentialité et du secret médical.',
        lien: { texte: 'conseil-national.medecin.fr', url: 'https://www.conseil-national.medecin.fr/medecin/lentraide' },
      },
      {
        id: 'mots',
        nom: 'Association MOTS',
        numero: { affiche: '06 08 28 25 89', tel: '0608282589' },
        quoi: 'Une écoute et un soutien par des médecins, pour des médecins.',
        quand: '24 h/24, 7 j/7.',
        pourQui: 'Les médecins, les étudiants en médecine et les autres soignants.',
        note: 'Gratuit et confidentiel.',
        lien: { texte: 'sante.fr, les lignes d’écoute', url: 'https://sante.fr/sante-mentale-lignes-decoute' },
      },
      {
        id: 'sps',
        nom: 'SPS, soins aux professionnels de santé',
        numero: { affiche: '0 805 23 23 36', tel: '0805232336' },
        quoi: 'Un psychologue au téléphone, tout de suite.',
        quand: '24 h/24, 7 j/7. Aussi par l’application Asso SPS.',
        pourQui: 'Les professionnels de santé et les étudiants en santé.',
        note: 'Numéro vert gratuit, anonyme et confidentiel. Les téléconsultations qui suivent peuvent être payantes.',
        lien: { texte: 'sps-institut.fr', url: 'https://www.sps-institut.fr/' },
      },
    ],
  },
  {
    id: 'internes',
    titre: 'Entre internes',
    chapo: 'Des internes qui en ont vu d’autres, dans ta subdivision.',
    lignes: [
      {
        id: 'sos-internes',
        nom: 'SOS Interne, de l’ISNI',
        quoi: 'Des structures créées par des internes, en psychiatrie pour la plupart : écoute, orientation, soutien.',
        quand: 'Dans presque toutes les subdivisions.',
        pourQui: 'Les internes, de toutes les spécialités.',
        note: 'Tu les joins par ton syndicat local d’internes.',
        lien: { texte: 'isni.fr, SOS Interne', url: 'https://www.isni.fr/sos-interne' },
      },
      {
        id: 'isnar-img',
        nom: 'SOS Santé mentale de l’ISNAR-IMG',
        quoi: 'Les lignes d’écoute et d’aide réunies par le syndicat des internes de médecine générale.',
        quand: 'Une page à garder sous la main.',
        pourQui: 'Les internes de médecine générale.',
        lien: { texte: 'isnar-img.com', url: 'https://www.isnar-img.com/sos-sante-mentale/' },
      },
    ],
  },
  {
    id: 'parler',
    titre: 'Juste parler à quelqu’un',
    chapo: 'Pas besoin d’une raison précise : une voix, ce soir, sans jugement.',
    lignes: [
      {
        id: 'sos-amitie',
        nom: 'SOS Amitié',
        numero: { affiche: '09 72 39 40 50', tel: '0972394050' },
        quoi: 'Une écoute, pour toi ou pour un proche.',
        quand: '24 h/24, 7 j/7. Par tchat aussi, tous les jours de 13 h à 3 h du matin.',
        pourQui: 'Toute personne en détresse, et son entourage.',
        note: 'Anonyme et gratuit.',
        lien: { texte: 'sante.fr, les lignes d’écoute', url: 'https://sante.fr/sante-mentale-lignes-decoute' },
      },
      {
        id: 'nightline',
        nom: 'Nightline',
        numero: { affiche: '0 809 104 104', tel: '0809104104' },
        quoi: 'Des étudiants formés à l’écoute, par téléphone ou par tchat.',
        quand: 'Chaque soir, de 21 h à 2 h 30.',
        pourQui: 'Les étudiants.',
        note: 'Gratuit, anonyme et sans jugement.',
        lien: { texte: 'nightline.fr', url: 'https://www.nightline.fr/' },
      },
    ],
  },
];

export const SUIVI = {
  psy: {
    titre: 'Un psychologue conventionné',
    texte: 'Avec Mon soutien psy, des séances chez un psychologue conventionné sont remboursées par l’Assurance Maladie.',
    lien: { texte: 'Trouver un psychologue conventionné', url: 'https://monsoutienpsy.ameli.fr/recherche-psychologue' },
  },
  traitant: {
    titre: 'Un médecin traitant à toi',
    texte: 'Un confrère qui te suit, toi, plutôt que de te soigner seul entre deux patients.',
  },
};

export interface Question { id: string; question: string; reponse: string }

export const QUESTIONS: Question[] = [
  {
    id: 'droit',
    question: 'Je ne vais pas si mal : est-ce que j’ai le droit d’appeler ?',
    reponse:
      'Oui. Il n’y a pas de seuil à atteindre. SPS écoute les professionnels de santé en souffrance au travail ou en épuisement, MOTS les médecins en difficulté, SOS Amitié toute personne qui a besoin de parler. Appeler n’engage à rien : tu peux raccrocher quand tu veux.',
  },
  {
    id: 'confidentiel',
    question: 'Est-ce que mon appel reste confidentiel ?',
    reponse:
      'Oui. SPS est anonyme et confidentiel, MOTS confidentiel, SOS Amitié et Nightline anonymes. L’Entraide de l’Ordre des médecins écoute dans le respect de la confidentialité et du secret médical.',
  },
  {
    id: 'proche',
    question: 'Je m’inquiète pour un co-interne ou un confrère : que faire ?',
    reponse:
      'Le 3114 répond aussi aux personnes inquiètes pour un proche, 24 h/24 : tu peux l’appeler pour lui, pas seulement pour toi. Sa famille peut écrire à l’Entraide de l’Ordre des médecins (entraide.cn@ordre.medecin.fr). En cas de danger immédiat, appelle le 15.',
  },
  {
    id: 'cout',
    question: 'Est-ce que c’est payant ?',
    reponse:
      'Les appels sont gratuits : 3114, Entraide de l’Ordre des médecins, SPS, MOTS, SOS Amitié, Nightline. Chez SPS, les téléconsultations qui suivent l’appel peuvent être payantes ; chez un psychologue conventionné, les séances sont remboursées par l’Assurance Maladie (Mon soutien psy).',
  },
];
