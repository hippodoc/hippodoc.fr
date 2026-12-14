/**
 * Les aides de l'interne (page /outils/aides-internes ; conception :
 * docs/superpowers/specs/2026-12-13-aides-internes-design.md ; sources mot pour mot :
 * outils/aides-internes/sources.md).
 *
 * - Point de départ : le tableur d'un syndicat d'internes. Rien n'en est recopié ; chaque règle et
 *   chaque montant ont été relus sur le texte officiel le jour de `AIDES_INTERNES_LAST_UPDATED_ISO`.
 * - `si` : les réponses qui affichent l'aide dans « Ce que tu peux toucher » (toutes à la fois ; `true` = case
 *   cochée, `false` = case laissée vide). `saufSi` : des ensembles de réponses ; l'aide disparaît dès que
 *   l'un d'eux est réuni. Les
 *   règles CSS du questionnaire se tirent d'ici (`reglesDuQuestionnaire`) : données et affichage ne
 *   peuvent pas diverger.
 * - `mensuel` : la part fixe en euros bruts par mois, entière, comptée dans le total (compteur CSS) ;
 *   absente quand le montant dépend de la situation (abonnement, gardes, CAF).
 * - Textes : tutoiement, apostrophe typographique ; espaces insécables posées par `fr()`.
 * - Fichier exclu du `content` de Tailwind (tailwind.config.ts) : un mot de ces textes ne peut pas
 *   devenir une règle de la feuille commune.
 */
export { AIDES_INTERNES_LAST_UPDATED_ISO } from '@/lib/pages-lastmod';

/** Espaces insécables du français : avant « : ? ! ; », avant « € » et « % », dans les milliers. */
export const fr = (s: string): string =>
  s
    .replace(/ ([:?!;])/g, ' $1')
    .replace(/ ([€%])/g, ' $1')
    .replace(/(\d) (\d{3})(?!\d)/g, '$1 $2');

export interface Question {
  id: string;
  libelle: string;
  /** Une ligne de précision sous la question, facultative. */
  aide?: string;
}

export interface Groupe {
  titre: string;
  questions: Question[];
}

export const GROUPES: Groupe[] = [
  {
    titre: 'Ton logement et tes repas',
    questions: [
      { id: 'loge', libelle: 'L’hôpital te loge', aide: 'Une chambre à l’internat ou un logement fourni.' },
      { id: 'nourri', libelle: 'L’hôpital te nourrit', aide: 'Tes repas sont fournis à l’internat ou au self.' },
      { id: 'loyer', libelle: 'Tu paies un loyer, avec un bail à ton nom' },
      { id: 'age', libelle: 'Tu as moins de 28 ans' },
    ],
  },
  {
    titre: 'Ton stage ce semestre',
    questions: [
      { id: 'ambu', libelle: 'C’est un stage ambulatoire', aide: 'Chez un praticien : cabinet, maison de santé, SASPAS…' },
      { id: 'km15', libelle: 'Il est à plus de 15 km de ton CHU et de chez toi' },
      { id: 'zip', libelle: 'Il est en zone d’intervention prioritaire', aide: 'La ZIP de la carte de ton ARS.' },
      { id: 'dj', libelle: 'Tu es docteur junior de médecine générale', aide: 'La 4e année du DES de médecine générale, depuis novembre 2026.' },
    ],
  },
  {
    titre: 'Tes trajets et tes gardes',
    questions: [
      { id: 'tc', libelle: 'Tu as un abonnement de transport pour aller travailler', aide: 'Bus, métro, tram, train.' },
      { id: 'velo', libelle: 'Tu y vas à vélo, en covoiturage ou en trottinette', aide: 'Au moins 30 jours dans l’année.' },
      { id: 'gardes', libelle: 'Tu fais plus de gardes que le service normal', aide: 'Plus d’une nuit par semaine, ou plus d’un dimanche ou férié par mois.' },
    ],
  },
];

export interface Source {
  /** Le texte, tel qu'il se lit sur la page (« Arrêté du 3 juillet 2018, article 1 »). */
  texte: string;
  url: string;
}

export interface Aide {
  /** Stable : `data-aide`, ancre `#aide-<id>`, `data-ph`. */
  id: string;
  titre: string;
  /** Le montant, tel qu'il s'affiche. */
  montant: string;
  /** Part fixe, en euros bruts par mois, comptée dans le total. */
  mensuel?: number;
  si: Record<string, boolean>;
  /** Exclusions : l'aide disparaît dès qu'un de ces ensembles de réponses est réuni. */
  saufSi?: Record<string, boolean>[];
  /** Dans la carte du résultat : à qui la demander, et ce qu'il faut. */
  demarche: string;
  /** Le piège, dans la carte. */
  piege?: string;
  /** La fiche dépliable (SEO, `FAQPage`). */
  question: string;
  reponse: string;
  source: Source;
  /** Un autre cas de la même aide (l'indemnité d'avantages en nature a trois montants) : pas compté
      à part dans `NB_AIDES`. */
  variante?: true;
}

const LEGI = 'https://www.legifrance.gouv.fr/loda/article_lc/';

export const AIDES: Aide[] = [
  {
    id: 'hebergement',
    titre: 'Indemnité d’hébergement',
    montant: '300 € brut par mois',
    mensuel: 300,
    si: { ambu: true, zip: true },
    // Docteur junior de MG : prime de 1 000 € à la place ; logé par l'hôpital (établissement public) : exclu (D6153-10-1, 8°).
    saufSi: [{ dj: true }, { loge: true }],
    demarche: 'Demande-la au CHU dont tu dépends pour ta paie, avec une attestation sur l’honneur que tu paies ton logement : ta demande est prête plus bas.',
    piege: 'Logé par une collectivité ou un hôpital, aidé par une collectivité pour ton logement, ou logé gratuitement : tu n’y as pas droit. Et la zone, c’est celle du stage, pas du logement.',
    question: 'Combien vaut l’indemnité d’hébergement de l’interne en stage ambulatoire ?',
    reponse:
      '300 € brut par mois. Elle est versée à l’interne qui fait un stage ambulatoire situé en zone d’intervention prioritaire (ZIP), la zone la plus sous-dotée de la carte de l’ARS. Ton logement n’a pas besoin d’être dans la zone, mais tu dois payer pour te loger : tu le certifies par une attestation sur l’honneur jointe à ta demande. L’interne logé par une collectivité ou un établissement public, aidé par une collectivité pour son logement, ou logé gratuitement, ne la touche pas. Tu la demandes au CHU dont tu dépends pour ta paie, qui la verse avec ton salaire.',
    source: { texte: 'Arrêté du 3 juillet 2018, articles 1 et 2 ; article D6153-10-1 du code de la santé publique, 8°', url: `${LEGI}LEGIARTI000042480349` },
  },
  {
    id: 'transport',
    titre: 'Indemnité de transport',
    montant: '130 € brut par mois',
    mensuel: 130,
    si: { ambu: true, km15: true },
    saufSi: [{ dj: true }],
    demarche: 'Demande-la à ton CHU de rattachement, avec le modèle officiel de l’arrêté : il est prêt plus bas, à ton nom.',
    piege: 'Tu attestes ne toucher aucune autre prise en charge de tes trajets : c’est elle ou le remboursement de ton abonnement, pas les deux.',
    question: 'Qui a droit à l’indemnité de transport de 130 € de l’interne ?',
    reponse:
      'L’interne en stage ambulatoire dont le lieu de stage est à plus de 15 km à la fois de son CHU de rattachement et de son domicile. Elle vaut 130 € brut par mois. Un stage dans un hôpital périphérique n’y ouvre pas droit : le texte vise le stage ambulatoire. Dans ta demande, tu attestes ne bénéficier d’aucun autre dispositif de prise en charge de tes frais de transport pendant le stage.',
    source: { texte: 'Arrêté du 4 mars 2014 et article D6153-10-1 du code de la santé publique', url: `${LEGI}LEGIARTI000028690357` },
  },
  {
    id: 'dj-zip',
    titre: 'Prime des docteurs juniors en ZIP',
    montant: '1 000 € brut par mois',
    mensuel: 1000,
    si: { dj: true, zip: true },
    demarche: 'Elle est versée avec ta rémunération pour chaque mois de stage en zone d’intervention prioritaire : vérifie qu’elle apparaît sur ta fiche de paie.',
    piege: 'Elle remplace les indemnités de transport (130 €) et d’hébergement (300 €) : pas de cumul.',
    question: 'Combien touche un docteur junior de médecine générale en zone sous-dense ?',
    reponse:
      '1 000 € brut par mois de stage en zone d’intervention prioritaire, en plus de sa rémunération (environ 2 375 € brut par mois) et de sa prime d’autonomie supervisée de 5 000 € brut par an. Elle ne se cumule pas avec les indemnités de transport et d’hébergement des internes. S’y ajoute une prime de 500 € brut par semestre à partir de 200 actes ou consultations par mois en moyenne.',
    source: {
      texte: 'Arrêté du 27 août 2025 relatif au régime indemnitaire des docteurs juniors de médecine générale ; instruction DGOS du 21 mai 2026',
      url: 'https://www.fhf.fr/expertises/ressources-humaines/developpement-des-competences-formation-etudiants-en-sante/ajout-dune-4e-annee-au-des-de-medecine-generale-publication-des-textes-concernant-la-remuneration',
    },
  },
  {
    id: 'logement-repas',
    titre: 'Indemnité « non logé, non nourri »',
    montant: '1 010,64 € brut par an',
    mensuel: 84,
    si: { loge: false, nourri: false },
    demarche: 'Elle doit apparaître sur une ligne à part de ta fiche de paie. Si elle manque, écris au service des affaires médicales.',
    piege: 'Elle saute parfois au changement de semestre : relis ta fiche de paie de novembre et de mai.',
    question: 'Combien touche un interne qui n’est ni logé ni nourri par l’hôpital ?',
    reponse:
      'Une indemnité compensatrice de 1 010,64 € brut par an, environ 84 € par mois, versée avec le salaire. Si tu es nourri mais pas logé, elle vaut 336,32 € par an ; si tu es logé mais pas nourri, 674,31 € par an. Logé et nourri, tu n’en touches pas.',
    source: { texte: 'Arrêté du 8 juillet 2022 relatif aux émoluments, annexe X', url: `${LEGI}LEGIARTI000047847275` },
  },
  {
    id: 'logement',
    variante: true,
    titre: 'Indemnité « non logé »',
    montant: '336,32 € brut par an',
    mensuel: 28,
    si: { loge: false, nourri: true },
    demarche: 'Elle doit apparaître sur ta fiche de paie. Si elle manque, écris au service des affaires médicales.',
    question: 'Interne nourri mais pas logé : quelle indemnité ?',
    reponse:
      '336,32 € brut par an, environ 28 € par mois, versés avec le salaire. C’est la majoration prévue pour l’interne non logé mais nourri par l’hôpital.',
    source: { texte: 'Arrêté du 8 juillet 2022 relatif aux émoluments, annexe X', url: `${LEGI}LEGIARTI000047847275` },
  },
  {
    id: 'repas',
    variante: true,
    titre: 'Indemnité « non nourri »',
    montant: '674,31 € brut par an',
    mensuel: 56,
    si: { loge: true, nourri: false },
    demarche: 'Elle doit apparaître sur ta fiche de paie. Si elle manque, écris au service des affaires médicales.',
    question: 'Interne logé à l’internat mais pas nourri : quelle indemnité ?',
    reponse:
      '674,31 € brut par an, environ 56 € par mois, versés avec le salaire. C’est la majoration prévue pour l’interne logé mais non nourri par l’hôpital.',
    source: { texte: 'Arrêté du 8 juillet 2022 relatif aux émoluments, annexe X', url: `${LEGI}LEGIARTI000047847275` },
  },
  {
    id: 'abonnement',
    titre: 'Remboursement de ton abonnement',
    montant: '75 % de ton abonnement',
    si: { tc: true },
    saufSi: [{ ambu: true, km15: true }],
    demarche: 'Donne ton titre d’abonnement, à ton nom, au service des affaires médicales : le remboursement arrive chaque mois sur ta paie.',
    piege: 'Si on te parle de 50 %, c’est l’ancien taux : il est de 75 % depuis le 1er septembre 2023.',
    question: 'L’hôpital rembourse-t-il l’abonnement de transport de l’interne ?',
    reponse:
      'Oui, à 75 % depuis le 1er septembre 2023, dans la limite d’un plafond (104,04 € par mois selon service-public.fr). Les internes y ont droit comme les autres agents de l’hôpital, s’ils prennent les transports en commun pour aller travailler. Le titre doit être nominatif. Pendant un stage ambulatoire éloigné, c’est l’indemnité de transport de 130 € ou ce remboursement, pas les deux.',
    source: { texte: 'Décret n° 2010-676 du 21 juin 2010, taux du décret n° 2023-812', url: `${LEGI}LEGIARTI000047987737` },
  },
  {
    id: 'mobilite',
    titre: 'Forfait mobilités durables',
    montant: '100 à 300 € par an',
    si: { velo: true },
    demarche: 'Déclaration sur l’honneur à ton hôpital employeur, avant le 31 décembre ; il est versé l’année suivante.',
    piege: 'Le nombre de jours que tu déclares engage ta parole : l’hôpital peut contrôler et demander des justificatifs.',
    question: 'Combien vaut le forfait mobilités durables pour un interne ?',
    reponse:
      '100 € pour 30 à 59 jours de trajets à vélo, en covoiturage, en trottinette ou en engin partagé dans l’année, 200 € pour 60 à 99 jours, 300 € à partir de 100 jours. Les internes des hôpitaux publics y ont droit. Tu le demandes par une déclaration sur l’honneur, au plus tard le 31 décembre de l’année ; il est versé l’année suivante. Il se cumule avec le remboursement de ton abonnement.',
    source: { texte: 'Décret n° 2020-1554 du 9 décembre 2020, modifié par le décret n° 2022-1560', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000042636881' },
  },
  {
    id: 'gardes',
    titre: 'Gardes en plus du service normal',
    montant: '256,86 € brut la garde',
    si: { gardes: true },
    demarche: 'Chaque garde en plus doit apparaître sur ta fiche de paie à ce montant.',
    piege: 'Un échange de garde non déclaré peut te faire perdre ce montant : fais passer chaque échange par le planning officiel.',
    question: 'Combien est payée une garde supplémentaire d’interne ?',
    reponse:
      '256,86 € brut la garde, 128,43 € la demi-garde, depuis le 1er janvier 2024. Le service normal compte une garde de nuit par semaine et un dimanche ou jour férié par mois ; au-delà, chaque garde est supplémentaire. Dans le service normal, une nuit de semaine vaut 234,80 €, une nuit de samedi, un dimanche ou un jour férié 256,86 €.',
    source: { texte: 'Arrêté du 20 mai 2016 relatif aux gardes des internes, articles 1 et 2', url: `${LEGI}LEGIARTI000048667840` },
  },
  {
    id: 'apl',
    titre: 'APL ou ALS au forfait étudiant',
    montant: 'Selon ton loyer et ta ville',
    si: { loyer: true, age: true },
    demarche: 'Fais une vraie demande sur caf.fr, en te déclarant étudiant salarié : seule la demande ouvre un droit.',
    piege: 'La limite est 28 ans, pas 30. Et l’APL ne va qu’à un logement conventionné ; sinon, c’est l’ALS.',
    question: 'Un interne a-t-il droit aux APL ?',
    reponse:
      'Souvent oui avant 28 ans. Pour un étudiant qui loue son logement, la CAF ne compte pas ses revenus réels mais un forfait, qu’il soit salarié ou non : le salaire d’interne ne fait donc pas tomber l’aide. Inscrit en DES, tu poursuis des études : c’est la CAF qui le reconnaîtra, à ta demande. Après 28 ans, la CAF compte tes salaires des 12 derniers mois, et l’aide devient faible ou nulle. L’APL va aux logements conventionnés ; sinon, c’est l’ALS. Le montant dépend du loyer, de la ville et du foyer.',
    source: { texte: 'Article R822-20 du code de la construction et de l’habitation', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000041419188' },
  },
  {
    id: 'apl-28',
    titre: 'APL ou ALS',
    montant: 'Souvent faible',
    si: { loyer: true, age: false },
    demarche: 'Fais quand même la demande sur caf.fr : seule elle dit si tu touches quelque chose, et combien.',
    question: 'Interne de 28 ans ou plus : ai-je encore droit aux APL ?',
    reponse:
      'Le forfait étudiant ne s’applique plus : la CAF compte tes salaires des 12 derniers mois. Avec un salaire d’interne, l’aide est souvent faible ou nulle ; elle dépend du loyer, de la ville et du foyer, et seule la demande le dit.',
    source: { texte: 'Service-public.fr, fiche F12006', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F12006' },
    variante: true,
  },
  {
    id: 'prime-activite',
    titre: 'Prime d’activité',
    montant: 'Selon ton foyer',
    si: {},
    demarche: 'Fais le test sur caf.fr avec tes trois derniers mois de salaire ; elle se redemande chaque trimestre.',
    piege: 'Tes premiers mois d’internat, le trimestre de référence peut encore compter des mois d’externat sous le seuil.',
    question: 'Un interne peut-il toucher la prime d’activité ?',
    reponse:
      'Oui, c’est possible. Un étudiant n’y a droit que si ses revenus dépassent un seuil chaque mois (1 162,80 € selon service-public.fr), et un salaire d’interne le dépasse. Le montant dépend de tout le foyer et de l’aide au logement : seul le simulateur de la CAF peut le dire, et il est souvent faible pour une personne seule.',
    source: { texte: 'Article L842-2 du code de la sécurité sociale ; service-public.fr, fiche F33375', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F33375' },
  },
];

/**
 * Le salaire de l'interne (arrêté du 8 juillet 2022 relatif aux émoluments, annexe X, montants au
 * 1er juillet 2023 ; outils/aides-internes/sources.md). Les montants mensuels se calculent ici
 * (annuel ÷ 12), jamais à la main.
 */
export const SALAIRE = {
  source: { texte: 'Arrêté du 8 juillet 2022 relatif aux émoluments, annexes X et XI (montants au 1er juillet 2023) ; arrêté du 11 février 2020, article 2', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000047774474' },
  annees: [
    { annee: '1re année', annuel: 19406.35 },
    { annee: '2e année', annuel: 21483.24 },
    { annee: '3e année', annuel: 28408.3 },
    { annee: '4e année', annuel: 28430.36 },
    { annee: '5e année', annuel: 28448.22 },
  ],
  /** Indemnité de sujétions particulières, brut par mois, du 1er au 4e semestre. */
  sujetion: 435.18,
  /** Prime de responsabilité, brut par an. */
  responsabilite: { '4e année': 2154.1, '5e année': 4273.93 } as Record<string, number>,
  /** Docteur junior, toutes spécialités, médecine générale comprise : annexe XI du même arrêté (année de
      phase 3) et prime d'autonomie supervisée (arrêté du 11 février 2020, article 2). L'instruction DGOS
      du 21 mai 2026 donne 2 375 € par mois pour la médecine générale, l'arrondi de ce montant. */
  docteurJunior: { annuel: 28495.49, primeAutonomie: 5000, primeAutonomie2: 6000 },
};

/** Un montant en euros à la française : « 1 617,20 € » (espaces insécables). */
export const euros = (n: number, decimales = 2): string =>
  `${n.toFixed(decimales).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}\u00a0€`;

/** Deux aides qui ne dépendent pas d'une case : elles se demandent, et engagent. Des plis aussi. */
export const AUTRES_AIDES: NonAide[] = [
  {
    id: 'cesp',
    question: 'Qu’est-ce que le contrat d’engagement de service public (CESP) ?',
    reponse:
      'Une allocation de 1 200 € brut par mois pendant tes études, contre l’engagement d’exercer ensuite en zone sous-dense, en secteur 1, aussi longtemps que tu l’as touchée et deux ans au moins. Tu candidates auprès de ta faculté ; une commission où siège l’ARS choisit. Rompre le contrat coûte cher : tu rembourses l’allocation, avec une pénalité.',
    source: { texte: 'Arrêté du 16 octobre 2026 relatif au contrat d’engagement de service public, article 7', url: 'https://www.fhf.fr/sites/default/files/2026-10/Arr%C3%AAt%C3%A9%20du%2016%20octobre%20-%20CESP.pdf' },
  },
  {
    id: 'collectivites',
    question: 'Ma commune ou mon département peuvent-ils m’aider pendant un stage en zone sous-dense ?',
    reponse:
      'Oui, s’ils le décident : la loi leur permet d’accorder aux internes des indemnités de logement et de déplacement pendant un stage en zone sous-dotée, et une indemnité d’étude contre un engagement d’y exercer. Il n’y a pas de montant national ; l’indemnité de logement ne peut pas dépasser 20 % du salaire mensuel d’un interne de 3e année. Une aide au logement d’une collectivité ferme le droit à l’indemnité d’hébergement de 300 € du CHU. Renseigne-toi auprès du département, de la commune ou de l’ARS de ton lieu de stage.',
    source: { texte: 'Article L1511-8 du code général des collectivités territoriales', url: 'https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006070633' },
  },
];

/** Le nombre d'aides distinctes (la preuve de la ligne de /outils). */
export const NB_AIDES = AIDES.filter((a) => !a.variante).length + AUTRES_AIDES.length;

/** Ce à quoi l'interne n'a pas droit : des plis aussi, dans la même FAQ. */
export interface NonAide {
  id: string;
  question: string;
  reponse: string;
  source: Source;
}

export const NON_AIDES: NonAide[] = [
  {
    id: 'bourse',
    question: 'Un interne peut-il garder sa bourse du CROUS ?',
    reponse:
      'Non. Les étudiants inscrits en troisième cycle des études de médecine sont exclus des bourses sur critères sociaux, quels que soient leurs revenus. Tu paies donc tes droits d’inscription et la CVEC, dont seuls les boursiers sont exonérés.',
    source: { texte: 'Circulaire des bourses du 13 février 2026, cas d’exclusion', url: 'https://www.education.gouv.fr/bo/2026/Hebdo9/ESRS2604201C' },
  },
  {
    id: 'demenagement',
    question: 'L’hôpital paie-t-il le déménagement d’un interne qui change de stage ?',
    reponse:
      'Pas de droit écrit en métropole : l’indemnité de changement de résidence des agents de l’hôpital ne prévoit rien pour un changement de stage. Certains hôpitaux aident quand même : demande-le au service des affaires médicales. Pour un stage outre-mer, le voyage en avion est remboursé à l’aller et au retour.',
    source: { texte: 'Service-public.fr, fiche F13896 (agents publics)', url: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F13896' },
  },
  {
    id: 'chomage',
    question: 'Un interne a-t-il droit au chômage à la fin de l’internat ?',
    reponse:
      'Peut-être, mais pas par France Travail le plus souvent : un hôpital public indemnise lui-même ses anciens salariés, sauf s’il a adhéré au régime d’assurance chômage. C’est donc au CHU qu’il faut poser la question. Un poste refusé peut fermer le droit : il faut être privé d’emploi sans l’avoir voulu.',
    source: { texte: 'Articles L5424-1 et L5424-2 du code du travail ; Conseil d’État, 2 avril 2021, n° 428312', url: 'https://www.conseil-etat.fr/fr/arianeweb/CE/decision/2021-04-02/428312' },
  },
];

/* Gardes de construction : une aide sans source, une condition qui nomme une question inconnue, un
   identifiant en double ou un montant mensuel non entier arrêtent la construction. */
const idsQuestions = new Set(GROUPES.flatMap((g) => g.questions.map((q) => q.id)));
const vus = new Set<string>();
for (const a of [...AIDES, ...AUTRES_AIDES, ...NON_AIDES]) {
  if (vus.has(a.id)) throw new Error(`aidesInternes.ts : identifiant « ${a.id} » en double`);
  vus.add(a.id);
  if (!a.source?.texte || !/^https:\/\//.test(a.source.url)) throw new Error(`aidesInternes.ts : « ${a.id} » sans source`);
}
for (const a of AIDES) {
  for (const q of Object.keys(Object.assign({ ...a.si }, ...(a.saufSi ?? [])))) {
    if (!idsQuestions.has(q)) throw new Error(`aidesInternes.ts : « ${a.id} » dépend d'une question inconnue (« ${q} »)`);
  }
  if (a.mensuel !== undefined && !(Number.isInteger(a.mensuel) && a.mensuel > 0)) {
    throw new Error(`aidesInternes.ts : le montant mensuel de « ${a.id} » doit être un entier positif`);
  }
}

/** Le sélecteur `:has()` d'un ensemble de réponses. */
const reponses = (r: Record<string, boolean>) =>
  Object.entries(r)
    .map(([q, coche]) => `:has(#q-${q}${coche ? ':checked' : ':not(:checked)'})`)
    .join('');

/**
 * Les règles du questionnaire, tirées des données : une aide s'affiche quand ses réponses sont
 * réunies, et pose alors un (`--ai-n-<id>`) et sa part mensuelle sur `.ai` ; le total et le nombre
 * d'aides (barre du téléphone) sont la somme de ces parts, lue par un compteur (`counter-reset` en
 * `calc()`). Pas de `counter-increment` sur les aides affichées : le moteur de Safari ne recompte
 * pas quand `:has()` en affiche ou en masque une (essayé le 13 décembre 2026 : « 0 € »).
 * Milliers : un compteur n'écrit pas « 1 084 ». Une aide de 1 000 € ou plus pose ses milliers à part
 * (`--ai-k-<id>`) et son reste dans la somme ; quand elle est affichée, le total s'écrit milliers,
 * espace insécable, puis le reste en trois chiffres (centaines, dizaines, unités, par `mod()`). La
 * construction vérifie que les aides qui peuvent s'afficher avec elle font moins de 1 000 € à elles
 * toutes (sinon le reste aurait quatre chiffres). Sans `:has()`, toutes les aides restent affichées
 * et le total est masqué (règles de `aides-internes.css`).
 */
const MILLE = 1000;
const quandAffichee = (a: Aide) => `.ai${reponses(a.si)}${(a.saufSi ?? []).map((x) => `:not(${reponses(x)})`).join('')}`;
/** `b` peut-elle s'afficher en même temps que `a` ? (prudent : « oui » sauf contradiction certaine) */
const compatibles = (a: Aide, b: Aide) => {
  const r = { ...a.si };
  for (const [q, v] of Object.entries(b.si)) if (q in r && r[q] !== v) return false;
  Object.assign(r, b.si);
  const exclue = (x: Aide) => (x.saufSi ?? []).some((e) => Object.entries(e).every(([q, v]) => r[q] === v));
  return !exclue(a) && !exclue(b);
};
const grandes = AIDES.filter((a) => (a.mensuel ?? 0) >= MILLE);
for (const g of grandes) {
  const reste = AIDES.filter((a) => a !== g && a.mensuel && compatibles(g, a)).reduce((n, a) => n + a.mensuel!, 0) + (g.mensuel! % MILLE);
  if (reste >= MILLE) throw new Error(`aidesInternes.ts : avec « ${g.id} », le reste du total peut atteindre ${reste} € : le total s'écrirait mal`);
  for (const h of grandes) if (h !== g && compatibles(g, h)) throw new Error(`aidesInternes.ts : « ${g.id} » et « ${h.id} » (1 000 € ou plus) peuvent s'afficher ensemble`);
}

export function reglesDuQuestionnaire(): string {
  const regles = AIDES.flatMap((a) => {
    const m = a.mensuel ?? 0;
    const parts = [`--ai-n-${a.id}: 1;`];
    if (m % MILLE) parts.push(`--ai-m-${a.id}: ${m % MILLE};`);
    if (m >= MILLE) parts.push(`--ai-k-${a.id}: ${Math.floor(m / MILLE)};`);
    return [`${quandAffichee(a)} .ai-aide[data-aide="${a.id}"] { display: flex; }`, `${quandAffichee(a)} { ${parts.join(' ')} }`];
  });
  const S = AIDES.filter((a) => (a.mensuel ?? 0) % MILLE).map((a) => `var(--ai-m-${a.id}, 0)`).join(' + ');
  const K = grandes.map((a) => `var(--ai-k-${a.id}, 0)`).join(' + ') || '0';
  const N = AIDES.map((a) => `var(--ai-n-${a.id}, 0)`).join(' + ');
  const cibles = ':is(.ai-total-n, .ai-recap-n)::before';
  const total = [
    `.ai { --ai-s: calc(${S}); }`,
    // Les chiffres des milliers sur le parent : sans mod() (navigateurs d'avant 2024), seule cette
    // règle tombe, et le total ordinaire s'écrit encore.
    `.ai :is(.ai-total, .ai-recap) { counter-reset: ai-k calc(${K}) ai-c calc((var(--ai-s) - mod(var(--ai-s), 100)) / 100) ai-d calc((mod(var(--ai-s), 100) - mod(var(--ai-s), 10)) / 10) ai-u calc(mod(var(--ai-s), 10)); }`,
    `.ai ${cibles} { counter-reset: ai-total var(--ai-s); content: counter(ai-total) "\\00a0€"; }`,
    ...grandes.map((g) => `${quandAffichee(g)} ${cibles} { content: counter(ai-k) "\\00a0" counter(ai-c) counter(ai-d) counter(ai-u) "\\00a0€"; }`),
  ];
  const compte = `.ai .ai-recap-c::before { counter-reset: ai-nb calc(${N}); content: "(" counter(ai-nb) ")"; }`;
  return `@supports selector(:has(*)) {\n.ai .ai-aide { display: none; }\n${regles.join('\n')}\n${total.join('\n')}\n${compte}\n}`;
}
