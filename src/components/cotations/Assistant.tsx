/**
 * Cotations (plan 2, tâche 5) : l'assistant « Ma consultation », îlot React (`client:visible`).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6, « L'assistant ») ; plan :
 * docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 5).
 *
 * L'îlot ne fait que dessiner et écouter. Depuis le 14 décembre 2026 (MIGRATION.md § 9.iy, « le calcul passe au
 * serveur »), le moteur ne tourne plus dans le navigateur : la base sourcée (règles, conditions, relevés) ne se
 * télécharge plus. L'îlot reçoit de la base ses questions, ses codes et leurs libellés (`virtual:cotations/ilot`,
 * src/lib/cotations/ilot.ts) ; le calcul (questions à afficher, résultat prêt à afficher, question où amener le médecin
 * après une situation) vient de la fonction `/api/cotations/coter` (src/lib/cotations/serveur.ts), 150 ms après le
 * dernier appui, la demande d'avant annulée ; le premier, celui des réponses du build, est fait au rendu du build
 * (`virtual:cotations/premier-calcul`, sur la base côté serveur) et écrit dans un <script type="application/json"> de
 * l'îlot, que l'hydratation relit (jamais dans les propriétés : un attribut, où l'autocapture lirait ses montants) ;
 * rien ne bouge à l'hydratation. Entre deux, l'ancien résultat reste, marqué « mise à jour… »
 * (rien ne bouge non plus) ; sans le serveur, la zone du résultat le dit et propose de réessayer, jamais un calcul local.
 * `etat.ts`, `dates.ts` et `assistant.ts` font le reste, sans DOM ni horloge. Ici seulement : l'heure et la date du jour,
 * le lien reçu, `localStorage`, le presse-papiers, le réseau, PostHog.
 *
 * - Rendu du build : la date de la page (`dateDuRendu`), les réponses par défaut (ou celles de la page
 *   d'acte), donc G et son montant ; au montage, la date du jour, le jour tiré de la date, le secteur
 *   retenu, et sur le moyeu les réponses du lien reçu (qui l'emportent sur `preRempli`). Le lien est lu dans
 *   `window.__cotationsLien`, où le script de tête (`SCRIPT_DU_LIEN`, src/lib/cotations/lien.ts) l'a gardé
 *   avant de remettre l'adresse nue ; une page d'acte (`pageActe`) ne le lit pas.
 * - Les questions dans l'ordre du moteur, en trois fiches (contexte, patient, actes) ; une question
 *   n'apparaît que si le moteur la rend utile, sous l'appui qui la rend utile.
 * - Jamais une majoration tirée de l'horloge : avec la date du jour, le jour reste « du lundi au vendredi »
 *   et l'heure « de 8 h à 19 h » ; l'option qui va à aujourd'hui et à l'heure porte un liseré et une clé
 *   (« aujourd'hui », « il est 23 h 40 ») et se coche d'un appui. Liseré et clé sont hors du flux : rien ne
 *   bouge quand ils paraissent au montage.
 * - L'îlot n'écrit jamais les réponses dans l'adresse visible (relecture finale, I1 : le référent de la
 *   page suivante et le cookie de premier contact de PostHog les emportaient) : « Copier le lien du cas »
 *   construit le lien au clic (`lienDuCas`), qui ne porte la date que si ce n'est pas aujourd'hui. Sous
 *   /outils/cotations, l'adresse ne part jamais vers la mesure (`caviarderUrl`, `scrub`).
 * - Le retour sur l'onglet un autre jour (`visibilitychange`, focus) : la date du jour est relue ; un acte
 *   daté de la veille pré-remplie passe au jour, `jour` et `heure` reviennent au défaut, et un message le
 *   dit (`nouvelleJournee`). Un lien sans date dont le jour ne va pas avec aujourd'hui le signale. Le même jour,
 *   une heure de nuit répondue il y a plus de six heures pour un acte d'aujourd'hui fait de même, avec le même
 *   message ; l'horloge se relit aussi au début de chaque réponse (`horlogeRelue`, plan 3, tâche 1).
 * - Au cabinet, devant le patient (MIGRATION.md § 9.iy, « l'assistant en consultation », 14 décembre 2026) : la date,
 *   le territoire, le jour et l'heure tiennent dans une ligne (`LigneDuContexte`), que « Modifier » ouvre ; le secteur
 *   se règle en tête, une fois ; la barre du téléphone reste tant que le total n'est pas à l'écran, et passe au-dessus
 *   de la bannière cookies ; « Patient suivant » ramène à « Le patient » ; une situation, une recherche ou un cas
 *   fréquent amènent à la première question à répondre dans l'ordre de la page, sans jamais y répondre ; « Mes cas
 *   fréquents » (`CasFrequents`) gardent sur l'appareil les actes et le lieu des derniers cas.
 * - Mesure : `cotations_contexte` (lieu, jour, heure, garde), `cotations_acte`, `cotations_copie` (portée
 *   « tout », « code », « alternative » ou « lien »),
 *   `cotations_patient_suivant`, `cotations_depuis_page`, `cotations_cas_frequent` (son rang seulement) ; jamais l'âge,
 *   la relation, un montant ni un texte tapé. La
 *   racine porte `ph-sensitive` (aucun texte de l'îlot ne part par l'autocapture), les choix
 *   `ph-no-capture` (Questions.tsx).
 */
import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import ILOT from 'virtual:cotations/ilot';
import premierCalcul from 'virtual:cotations/premier-calcul';
import aideMemoire from 'virtual:cotations/aide-memoire';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Q_SECTEUR } from '@/lib/cotations/moteur';
import type { Calcul } from '@/lib/cotations/calcul';
import { cleDesReponses, DELAI_DU_CALCUL, demanderLeCalcul, PanneDuCalcul, MESSAGES_DE_PANNE } from '@/lib/cotations/client';
import { lienDuCas, patientSuivant, SECTEUR_RETENU } from '@/lib/cotations/etat';
import { natureDu, signalDuJour, signalDuJourDuLien, signauxDeDate } from '@/lib/cotations/dates';
import {
  avecDate, contexteMesure, groupesDeQuestions, horlogeRelue, lienSansDate, NOUVELLE_JOURNEE, reponsesAuMontage, reponsesDuRendu, suggestionDeNuit, suggestionDuJour,
} from '@/lib/cotations/assistant';
import { trackEvent } from '@/lib/analytics';
import type { Question as Q, Reponses, Valeur } from '@/lib/cotations/types';
import { Question } from './Questions';
import { Actes } from './Actes';
import { Resultat, useCopie } from './Resultat';
import { BarreResultat } from './BarreResultat';
import { AideMemoire } from './AideMemoire';
import { RechercheRapide } from './RechercheRapide';
import type { Trouve } from '@/lib/cotations/recherche';
import { SITUATIONS, type Situation } from '@/data/cotations/situations';
import { avecLaSituation, evenementsDeLaSituation, sautApresReponse, situationsDeLaBase } from '@/lib/cotations/situations';
import { avecLaLigne, evenementsDeLaLigne, sansLaLigne, type AideMemoire as DonneesDeLAideMemoire, type LigneIlot } from '@/lib/cotations/aide-memoire';
import { TEXTES_AIDE_MEMOIRE } from '@/data/cotations/aide-memoire';
import {
  avecLeCas, avecLesReponsesDonnees, CAS_FREQUENTS, casDe, libelleDuCas, lireLesCas, premiereEffaceeDuContexte, QUESTIONS_REPLIEES, reponsesDuCas, resumeDuContexte, secteurEnClair,
  type CasFrequent,
} from '@/lib/cotations/consultation';
import { ACTES_FREQUENTS, valeurAffichee } from '@/lib/cotations/assistant';
import { TexteNoue } from './TexteNoue';
import { LigneDuContexte, type SuggestionDeLaLigne } from './Contexte';
import { CasFrequents } from './CasFrequents';

/** Ce que l'îlot a de la base : questions, codes et libellés, codes de chaque acte, dates des valeurs annoncées. */
const BASE = ILOT;

/** Un calcul reçu (ou celui du build), avec les réponses et la situation pour lesquelles il a été fait. */
interface CalculRecu extends Calcul {
  pour: Reponses;
  cle: string;
  situation: Situation | null;
  /** La ligne de l'aide-mémoire dont le calcul a dit la question qui reste. */
  memo: LigneIlot | null;
}

/** Le calcul du build, tel que l'hydratation le relit dans la page ; à défaut (page sans lui), un calcul à refaire. */
function calculDuBuild(id: string): Calcul | null {
  const el = typeof document === 'undefined' ? null : document.getElementById(id);
  if (!el?.textContent) return null;
  try {
    return JSON.parse(el.textContent) as Calcul;
  } catch {
    return null;
  }
}

/** Un calcul en JSON, prêt à poser dans un <script> : `<` échappé (jamais une balise fermante dans le texte). */
const enJson = (c: unknown) => JSON.stringify(c).replace(/</g, '\\u003c');

/** L'aide-mémoire du build, relu dans la page à l'hydratation (le module ne le donne qu'au rendu du build). */
function aideMemoireDuBuild(id: string): DonneesDeLAideMemoire {
  const el = typeof document === 'undefined' ? null : document.getElementById(id);
  if (!el?.textContent) return [];
  try {
    return JSON.parse(el.textContent) as DonneesDeLAideMemoire;
  } catch {
    return [];
  }
}

/** Ce que la demande dit d'une situation : où amener le médecin ensuite (le serveur le calcule avec les règles). */
const situationDemandee = (s: Situation) => ({
  codes: s.codes,
  ...(s.question ? { question: s.question } : {}),
  ...(Array.isArray(s.reponses.actes) ? { actes: s.reponses.actes } : {}),
});

const CONTEXTE_MESURE = ['lieu', 'jour', 'heure', 'garde'];

/** Les libellés courts des actes (les pastilles), pour nommer un cas fréquent. */
const ACTES_COURTS: Record<string, string> = Object.fromEntries(ACTES_FREQUENTS.map((a) => [a.valeur, a.libelle]));

/** Ce que la pastille de la ligne du contexte dit d'une suggestion de l'horloge. */
const SUGGESTIONS_DU_JOUR: Record<string, string> = { dimanche: 'Dimanche ?', ferie: 'Férié ?', 'samedi-matin': 'Samedi matin ?', 'samedi-aprem': 'Samedi après-midi ?' };
const cleDuJour = (reponse: string, aujourdhui: string) => (reponse === 'dimanche-ferie' ? natureDu(aujourdhui) ?? '' : reponse);
const SUGGESTIONS_DE_L_HEURE: Record<string, string> = { '19-20': '19 h-20 h ?', '20-21': '20 h-21 h ?', '21-24': '21 h-minuit ?', '0-6': 'Minuit-6 h ?', '6-8': '6 h-8 h ?' };

/** La place gardée pour « Mes cas fréquents » : le script de tête la pose sur <html> avant le premier affichage. */
const MARQUE_CAS = 'data-co-cas';

const doux = () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Le premier contrôle d'une question (la réponse cochée d'abord), pour y mettre le focus. */
const premierControle = (el: HTMLElement) => el.querySelector<HTMLElement>('input:checked, input, button:not(.co-aide)');

/** La date locale du jour, « AAAA-MM-JJ ». */
const isoLocal = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export interface PropsAssistant {
  /** Les réponses d'une page d'acte, appliquées avant le premier rendu. */
  preRempli?: Reponses;
  /** Niveau des titres de l'îlot (2 sur le moyeu, 3 dans une page d'acte). */
  titreNiveau?: 2 | 3;
  /** L'adresse de la page d'acte qui embarque l'îlot : il ne lit alors pas le lien reçu. */
  pageActe?: string;
  /** La date de la construction de la page (« AAAA-MM-JJ ») : celle du rendu du build. */
  dateDuRendu: string;
  /** La date de la dernière vérification de la base (« AAAA-MM-JJ »). */
  verifieLe: string;
}

export default function Assistant({ preRempli, titreNiveau = 2, pageActe, dateDuRendu, verifieLe }: PropsAssistant) {
  const nom = useId();
  const idTitre = `${nom}-resultat`;
  const idDuCalcul = `${nom}-calcul`;
  const idDeLAideMemoire = `${nom}-memo-donnees`;
  const [reponses, setReponses] = useState<Reponses>(() => reponsesDuRendu(preRempli, dateDuRendu));
  // Le premier calcul : fait au rendu du build (côté serveur), relu dans la page à l'hydratation ; il reste écrit tel
  // quel dans le <script> de l'îlot (rien ne change dans le HTML hydraté).
  const [duBuild] = useState<{ calcul: Calcul | null; json: string }>(() => {
    const c = (premierCalcul(reponsesDuRendu(preRempli, dateDuRendu)) as Calcul | null) ?? calculDuBuild(idDuCalcul);
    return { calcul: c, json: c ? enJson(c) : '' };
  });
  const [calcul, setCalcul] = useState<CalculRecu>(() => {
    const pour = reponsesDuRendu(preRempli, dateDuRendu);
    // Sans calcul du build (la page ne l'a pas), un calcul vide qui se refait aussitôt (clé qui ne va à rien).
    const c = duBuild.calcul ?? { utiles: [], affichage: { etat: 'a-completer', lignes: [], total: 0, nePasAjouter: [], rappels: [], questions: [], alternatives: [], manque: [], annonce: '', texteCopie: '' } };
    return { ...c, pour, cle: duBuild.calcul ? cleDesReponses(pour) : '', situation: null, memo: null };
  });
  // L'aide-mémoire (§ 9.iy) : calculé au rendu du build (côté serveur), écrit dans la page, relu à l'hydratation.
  const [memoDuBuild] = useState<{ donnees: DonneesDeLAideMemoire; json: string }>(() => {
    const d = aideMemoire(dateDuRendu, preRempli) ?? aideMemoireDuBuild(idDeLAideMemoire);
    return { donnees: d, json: d.length > 0 ? enJson(d) : '' };
  });
  /** La dernière ligne ajoutée depuis l'aide-mémoire : chaque calcul dit la question qui lui reste (`restes`). */
  const [memo, setMemo] = useState<LigneIlot | null>(null);
  const [restes, setRestes] = useState<Record<string, string | null>>({});
  /** La situation choisie (situation, acte cherché, cas fréquent), en attente du calcul qui dit où amener le médecin. */
  const [situationEnAttente, setSituationEnAttente] = useState<Situation | null>(null);
  /** Le calcul ne vient pas (réseau, serveur, limite) : le message, dit dans la zone du résultat. */
  const [panne, setPanne] = useState<string | null>(null);
  /** « Réessayer » : un nouvel essai, mêmes réponses. */
  const [essai, setEssai] = useState(0);
  /**
   * Le lien reçu attend son premier calcul : l'hôte garde `data-lien` (posé par le script de la page), qui masque
   * questions et résultat sous « Lecture de ton lien… » (cotations.css) ; retiré quand le calcul arrive ou ne vient pas.
   */
  const [lectureDuLien, setLectureDuLien] = useState(false);
  const [monte, setMonte] = useState(false);
  const [aujourdhui, setAujourdhui] = useState(dateDuRendu);
  const [maintenant, setMaintenant] = useState({ heures: 12, minutes: 0 });
  const [annonce, setAnnonce] = useState('');
  const [resultatEnVue, setResultatEnVue] = useState(true);
  const [lienSansSaDate, setLienSansSaDate] = useState(false);
  const [journeeNouvelle, setJourneeNouvelle] = useState(false);
  /** Le panneau des quatre questions repliées (date, territoire, jour, heure) : ouvert par « Modifier ». */
  const [contexteOuvert, setContexteOuvert] = useState(false);
  /** « Mes cas fréquents », lus au montage (rien au rendu du build). */
  const [cas, setCas] = useState<CasFrequent[]>([]);
  /** La question où mettre le focus au prochain rendu (après l'ouverture du panneau). */
  const questionVisee = useRef<string | null>(null);
  /** « Patient suivant » : ramener à « Le patient » quand le calcul a suivi. */
  const versLePatient = useRef<{ question: string | null } | null>(null);
  const aujourdhuiLu = useRef(dateDuRendu);
  const jourDonne = useRef(false);
  /** Quand l'heure a été répondue (ou reçue du lien), en millisecondes ; `null` sans réponse (`heureDeNuitEchue`). */
  const heureRepondueA = useRef<number | null>(null);
  const interagi = useRef(false);
  const depuisPage = useRef(false);
  /** Une phrase à dire avant la prochaine annonce de la cotation (« Nouvelle journée… »). */
  const avantAnnonce = useRef('');
  const colonneResultat = useRef<HTMLDivElement>(null);
  const racine = useRef<HTMLDivElement>(null);
  // Les situations (plan 3, tâche 3) : celles de la base, pour la recherche rapide du moyeu.
  const situations = useMemo(() => situationsDeLaBase(BASE, SITUATIONS), []);

  // Le montage : l'horloge, l'appareil et l'adresse entrent ici, jamais au rendu.
  useEffect(() => {
    const d = new Date();
    let secteur: string | null = null;
    try {
      secteur = window.localStorage.getItem(SECTEUR_RETENU);
    } catch {
      /* stockage refusé : rien de retenu */
    }
    // Le lien reçu, gardé par le script de tête avant qu'il ne remette l'adresse nue (I1).
    const lien = pageActe === undefined ? ((window as unknown as { __cotationsLien?: string }).__cotationsLien ?? '') : null;
    const m = reponsesAuMontage({ base: BASE, aujourdhui: isoLocal(d), preRempli, adresse: lien, secteurRetenu: secteur });
    jourDonne.current = m.jourDonne;
    heureRepondueA.current = m.reponses.heure === undefined ? null : d.getTime();
    setLienSansSaDate(lienSansDate(BASE, lien));
    if (lien && cleDesReponses(m.reponses) !== cleDesReponses(reponsesDuRendu(preRempli, dateDuRendu))) setLectureDuLien(true);
    setReponses(m.reponses);
    aujourdhuiLu.current = isoLocal(d);
    setAujourdhui(isoLocal(d));
    setMaintenant({ heures: d.getHours(), minutes: d.getMinutes() });
    let lus: CasFrequent[] = [];
    try {
      const garde = window.localStorage.getItem(CAS_FREQUENTS);
      lus = lireLesCas(BASE, garde);
      // Une clé illisible (ou dont plus rien ne vaut) : retirée, pour que le script de tête ne garde plus de place.
      if (garde !== null && lus.length === 0) window.localStorage.removeItem(CAS_FREQUENTS);
    } catch {
      /* stockage refusé : aucun cas */
    }
    setCas(lus);
    if (lus.length === 0) document.documentElement.removeAttribute(MARQUE_CAS);
    setMonte(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Le calcul suit les réponses (§ 9.iy) : l'appui se dessine d'abord (le choix coché), le calcul vient du serveur
  // ensuite (questions utiles, cotation). Les contrôles lisent `reponses`, le reste le dernier calcul reçu (`calculees` :
  // les réponses pour lesquelles il a été fait).
  const reponsesActuelles = useRef(reponses);
  reponsesActuelles.current = reponses;
  const cle = useMemo(() => cleDesReponses(reponses), [reponses]);
  const calculees = calcul.pour;
  const aJour = calcul.cle === cle && (situationEnAttente === null || calcul.situation === situationEnAttente) && calcul.memo === memo;
  const enCours = !aJour;
  const parId = useMemo(() => new Map(BASE.questions.map((q) => [q.id, q])), []);
  const utiles = useMemo(() => calcul.utiles.map((id) => parId.get(id)).filter((q): q is Q => q !== undefined), [calcul.utiles, parId]);
  const affichage = calcul.affichage;

  // La demande au serveur : 150 ms après le dernier appui, la précédente annulée ; un essai de plus après une panne du
  // réseau (client.ts). Jamais de calcul local : sans réponse, la zone du résultat le dit (`panne`).
  useEffect(() => {
    if (aJour) return;
    const pour = reponsesActuelles.current;
    const cleDemandee = cleDesReponses(pour);
    const situation = situationEnAttente;
    // La ligne de l'aide-mémoire, tant qu'elle est la dernière ajoutée : le serveur dit la question qui lui reste.
    const ligne = memo;
    const demande = situation ? situationDemandee(situation) : ligne ? ligne.demande : null;
    const ctrl = new AbortController();
    const t = window.setTimeout(() => {
      demanderLeCalcul({ reponses: pour, ...(demande ? { situation: demande } : {}) }, ctrl.signal).then(
        (c) => {
          if (ctrl.signal.aborted) return;
          setCalcul({
            utiles: c.utiles,
            affichage: c.affichage,
            ...(c.questionVisee === undefined ? {} : { questionVisee: c.questionVisee }),
            ...(c.aVerifierOuvert ? { aVerifierOuvert: c.aVerifierOuvert } : {}),
            pour,
            cle: cleDemandee,
            situation,
            memo: ligne,
          });
          if (ligne && !situation) setRestes((r) => ({ ...r, [ligne.id]: c.questionVisee ?? null }));
          setPanne(null);
          setLectureDuLien(false);
        },
        (e: unknown) => {
          if (ctrl.signal.aborted) return;
          const cause = e instanceof PanneDuCalcul ? e.motif : 'reseau';
          setPanne(MESSAGES_DE_PANNE[cause]);
          setLectureDuLien(false);
          annoncer(MESSAGES_DE_PANNE[cause]);
          trackEvent('cotations_calcul_indisponible', { cause });
        },
      );
    }, DELAI_DU_CALCUL);
    return () => {
      window.clearTimeout(t);
      ctrl.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle, situationEnAttente, memo, aJour, essai]);
  // Le lien lu (ou rien à lire) : l'hôte n'a plus à masquer questions et résultat.
  useEffect(() => {
    if (monte && !lectureDuLien) racine.current?.closest('[data-lien]')?.removeAttribute('data-lien');
  }, [monte, lectureDuLien]);
  const relancer = useCallback(() => {
    setPanne(null);
    setEssai((n) => n + 1);
  }, []);

  const groupes = useMemo(() => groupesDeQuestions(utiles), [utiles]);
  const manque = useMemo(() => new Set(affichage.manque), [affichage]);
  const dateActe = typeof reponses.dateActe === 'string' ? reponses.dateActe : '';

  const annoncer = useCallback((t: string) => {
    setAnnonce('');
    window.setTimeout(() => setAnnonce(t), 50);
  }, []);

  // L'horloge relue (I5 ; plan 3, tâche 1) : l'heure et la date du jour sont relues ; un autre jour, l'acte daté de
  // l'ancien aujourd'hui passe au nouveau, jour et heure reviennent au défaut, et un message le dit ; le même jour,
  // une heure de nuit répondue il y a plus de six heures fait de même. Au retour sur l'onglet, et au début de
  // chaque réponse (un onglet resté ouvert et au premier plan). Rend les réponses sur lesquelles répondre.
  const relireHorloge = useCallback((): Reponses => {
    const d = new Date();
    const nouveau = isoLocal(d);
    setMaintenant({ heures: d.getHours(), minutes: d.getMinutes() });
    const ancien = aujourdhuiLu.current;
    if (nouveau !== ancien) {
      aujourdhuiLu.current = nouveau;
      setAujourdhui(nouveau);
    }
    const r = horlogeRelue(reponsesActuelles.current, ancien, nouveau, heureRepondueA.current, d.getTime());
    if (!r.remis) return reponsesActuelles.current;
    jourDonne.current = false;
    heureRepondueA.current = null;
    reponsesActuelles.current = r.reponses;
    setLienSansSaDate(false);
    setReponses(r.reponses);
    setJourneeNouvelle(true);
    // Après un appui, l'annonce de la cotation suit le changement : la phrase la précède ; sinon, seule.
    if (interagi.current) avantAnnonce.current = NOUVELLE_JOURNEE;
    else annoncer(NOUVELLE_JOURNEE);
    return r.reponses;
  }, [annoncer]);

  useEffect(() => {
    if (!monte) return;
    const relire = () => {
      if (document.visibilityState !== 'hidden') relireHorloge();
    };
    document.addEventListener('visibilitychange', relire);
    window.addEventListener('focus', relire);
    return () => {
      document.removeEventListener('visibilitychange', relire);
      window.removeEventListener('focus', relire);
    };
  }, [monte, relireHorloge]);

  // L'annonce, 600 ms après le dernier appui, une fois le calcul reçu : la zone `role="status"` lit la cotation, pas
  // toute la zone.
  useEffect(() => {
    if (!interagi.current || !aJour) return;
    const t = setTimeout(() => {
      setAnnonce(avantAnnonce.current ? `${avantAnnonce.current} ${affichage.annonce}` : affichage.annonce);
      avantAnnonce.current = '';
    }, 600);
    return () => clearTimeout(t);
  }, [affichage, reponses, aJour]);

  // La barre du téléphone : tant que le total (ou la phrase de l'état) n'est pas entier à l'écran, sous l'en-tête et
  // au-dessus de la barre elle-même (audit d'usage, R3 : elle partait dès que le titre « Ta cotation » paraissait).
  useEffect(() => {
    const el = colonneResultat.current?.querySelector('[data-co-repere]');
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const o = new IntersectionObserver(([e]) => setResultatEnVue(e.isIntersecting && e.intersectionRatio > 0.99), { threshold: [0, 1], rootMargin: '-72px 0px -84px 0px' });
    o.observe(el);
    return () => o.disconnect();
  }, [affichage.etat, panne]);

  // La bannière cookies (première visite) : la barre passe au-dessus d'elle au lieu de se cacher (R3). Sa hauteur, lue
  // ici, va dans une propriété de <html> (`--co-banniere`), que lisent la barre et le `scroll-padding-bottom` ; rien d'autre.
  useEffect(() => {
    const banniere = document.getElementById('cookie-banner');
    const ile = document.documentElement;
    if (!banniere) return;
    const lire = () => {
      const r = banniere.getBoundingClientRect();
      if (banniere.hidden || r.height === 0) ile.style.removeProperty('--co-banniere');
      else ile.style.setProperty('--co-banniere', `${Math.max(0, Math.round(window.innerHeight - r.top))}px`);
    };
    lire();
    const m = new MutationObserver(lire);
    m.observe(banniere, { attributes: true, attributeFilter: ['hidden', 'class', 'style'] });
    const r = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(lire);
    r?.observe(banniere);
    window.addEventListener('resize', lire);
    return () => {
      m.disconnect();
      r?.disconnect();
      window.removeEventListener('resize', lire);
      ile.style.removeProperty('--co-banniere');
    };
  }, []);

  const { copiee, copier: copierTexte } = useCopie(annoncer);

  const premierAppui = () => {
    interagi.current = true;
    setJourneeNouvelle(false);
    if (pageActe !== undefined && !depuisPage.current) {
      depuisPage.current = true;
      trackEvent('cotations_depuis_page', { page: pageActe });
    }
  };

  const repondre = (id: string, v: Valeur | undefined) => {
    premierAppui();
    // Un onglet resté ouvert : l'horloge se relit avant la réponse (plan 3, tâche 1).
    const reponses = relireHorloge();
    // Une réponse annule le saut d'une situation encore en attente : le focus ne saute jamais en retard.
    setSituationEnAttente((s) => sautApresReponse(s, 'reponse'));
    // De même pour le saut de « Patient suivant » : il attendait la réponse du serveur, une réponse donnée entre-temps l'annule.
    versLePatient.current = null;
    if (id === 'jour') jourDonne.current = true;
    if (id === 'heure') heureRepondueA.current = v === undefined ? null : Date.now();
    // Le jour (ou la date) répondu ici n'est plus celui du lien.
    if (id === 'jour' || id === 'dateActe') setLienSansSaDate(false);
    let suivantes: Reponses = id === 'dateActe' ? avecDate(reponses, String(v ?? ''), jourDonne.current) : { ...reponses };
    if (id !== 'dateActe') {
      if (v === undefined) delete suivantes[id];
      else suivantes[id] = v;
    }
    // La réponse qu'elle donne d'elle-même : la tranche du rendez-vous prévention dit l'âge (R9, l'âge une seule fois).
    suivantes = avecLesReponsesDonnees(suivantes, id, v);
    setReponses(suivantes);
    if (id === Q_SECTEUR && typeof v === 'string') {
      try {
        window.localStorage.setItem(SECTEUR_RETENU, v);
      } catch {
        /* stockage refusé */
      }
    }
    if (CONTEXTE_MESURE.includes(id)) trackEvent('cotations_contexte', contexteMesure(BASE, suivantes));
  };

  const basculerActe = (acte: string, coche: boolean) => {
    const avant = Array.isArray(reponses.actes) ? reponses.actes : [];
    const apres = coche ? [...avant.filter((a) => a !== acte), acte] : avant.filter((a) => a !== acte);
    repondre('actes', apres);
    if (coche) trackEvent('cotations_acte', { acte });
  };

  // « Mes cas fréquents » : le cas coté (ses actes et son lieu) est gardé sur l'appareil à la copie et au patient suivant ;
  // la liste affichée ne change qu'au patient suivant (et au prochain chargement) : rien ne bouge sous les yeux.
  const garderLeCas = (afficher: boolean) => {
    // Seulement une cotation reçue pour ces réponses (pas l'ancienne, pendant la mise à jour).
    if (affichage.etat !== 'cotation' || calcul.cle !== cleDesReponses(reponsesActuelles.current)) return;
    const c = casDe(BASE, reponsesActuelles.current);
    if (!c) return;
    let liste: CasFrequent[] = cas;
    try {
      liste = avecLeCas(lireLesCas(BASE, window.localStorage.getItem(CAS_FREQUENTS)), c);
      window.localStorage.setItem(CAS_FREQUENTS, JSON.stringify(liste));
    } catch {
      return;
    }
    if (afficher) {
      setCas(liste);
      document.documentElement.setAttribute(MARQUE_CAS, '');
    }
  };

  const effacerLesCas = () => {
    try {
      window.localStorage.removeItem(CAS_FREQUENTS);
    } catch {
      /* stockage refusé */
    }
    setCas([]);
    document.documentElement.removeAttribute(MARQUE_CAS);
    trackEvent('cotations_cas_frequents_effaces');
  };

  const suivant = () => {
    premierAppui();
    garderLeCas(true);
    const avant = relireHorloge();
    const apres = patientSuivant(avant);
    versLePatient.current = { question: premiereEffaceeDuContexte(BASE, avant, apres) };
    setMemo(null);
    setRestes({});
    setReponses(apres);
    trackEvent('cotations_patient_suivant');
  };

  // Un appui sur une situation : ses réponses s'ajoutent à celles du médecin (rien ne se décoche), puis, le calcul fait,
  // la question suivante ou le résultat (effet plus bas).
  const choisirSituation = (s: Situation, estUneSituation = true) => {
    premierAppui();
    const avant = relireHorloge();
    const apres = avecLaSituation(avant, s);
    setReponses(apres);
    setSituationEnAttente(sautApresReponse(s, 'situation'));
    // `cotations_situation`, puis l'acte coché par la situation comme celui coché à la main (série `cotations_acte`) ;
    // rien pour une situation `sansMesure` (elle dit l'âge du patient) : evenementsDeLaSituation, essayée.
    for (const [nom, proprietes] of evenementsDeLaSituation(avant, apres, s, estUneSituation)) trackEvent(nom, proprietes);
  };

  // La recherche rapide (plan 3, tâche 4) : une situation ou un acte pré-remplit comme une situation (mêmes
  // événements) ; une ligne du tableau mène à son ancre, dont le pli s'ouvre seul (navigation native).
  const choisirTrouve = (t: Trouve) => {
    if (t.sorte === 'situation') {
      const s = situations.find((x) => x.id === t.id);
      if (s) choisirSituation(s);
    } else if (t.sorte === 'acte') {
      choisirSituation({ id: t.id, libelle: t.libelle, reponses: { actes: [t.id] }, codes: BASE.codesDesActes[t.id] ?? [] }, false);
    } else if (t.sorte === 'question') {
      // Une question du contexte (« garde », « nuit », « VG ») : le focus sur elle, ouverte s'il le faut ; jamais une
      // réponse (aucune majoration ne se répond à la place du médecin).
      allerALaQuestion(t.id);
    } else if (t.ancre) {
      // Une autre ancre : la navigation ouvre le pli. La même : on l'ouvre et on y retourne. Puis le focus va à la
      // ligne (lecteurs d'écran, clavier) : `tabindex="-1"` posé ici, jamais dans le HTML du build.
      const ligne = document.getElementById(t.ancre);
      if (window.location.hash === `#${t.ancre}` && ligne) {
        ligne.closest('details')?.setAttribute('open', '');
        ligne.scrollIntoView({ block: 'start' });
      } else window.location.hash = t.ancre;
      if (ligne) {
        ligne.setAttribute('tabindex', '-1');
        ligne.focus({ preventScroll: true });
      }
    }
  };

  const copier: typeof copierTexte = (texte, cle, portee) => {
    premierAppui();
    copierTexte(texte, cle, portee);
    if (portee === 'tout') garderLeCas(false);
    trackEvent('cotations_copie', { portee });
  };

  // Un cas fréquent : ses actes et son lieu, pré-remplis comme une situation (rien d'autre), puis la question suivante.
  const choisirCas = (i: number) => {
    const c = cas[i];
    if (!c) return;
    choisirSituation({ id: 'cas', libelle: '', reponses: reponsesDuCas(c), codes: c.actes.flatMap((a) => BASE.codesDesActes[a] ?? []) }, false);
    trackEvent('cotations_cas_frequent', { index: i });
  };

  // L'aide-mémoire (§ 9.iy) : « Ajouter » coche l'acte de la ligne (comme une situation, mêmes événements), sans mener
  // ailleurs : la ligne passe à « Ajouté », le résultat suit, et la ligne dit la question qui reste (« Répondre »).
  const ajouterLigne = (l: LigneIlot) => {
    premierAppui();
    const avant = relireHorloge();
    const apres = avecLaLigne(avant, l);
    setSituationEnAttente((x) => sautApresReponse(x, 'reponse'));
    versLePatient.current = null;
    setReponses(apres);
    setMemo(l);
    setRestes((r) => {
      const { [l.id]: _, ...autres } = r;
      return autres;
    });
    avantAnnonce.current = `${TEXTES_AIDE_MEMOIRE.ajoute} : ${l.libelle}.`;
    for (const [nom, proprietes] of evenementsDeLaLigne(avant, apres, l)) trackEvent(nom, proprietes);
  };
  const annulerLigne = (l: LigneIlot) => {
    premierAppui();
    const avant = relireHorloge();
    setSituationEnAttente((x) => sautApresReponse(x, 'reponse'));
    versLePatient.current = null;
    setReponses(sansLaLigne(avant, l));
    if (memo?.id === l.id) setMemo(null);
    avantAnnonce.current = `Retiré : ${l.libelle}.`;
  };
  // « Répondre » : le panneau est fermé (AideMemoire.tsx) ; le focus va à la question, jamais une réponse. Une ligne qui
  // mène à une question émet son événement (pas « Il reste à répondre », qui suit un ajout déjà mesuré).
  const repondreLigne = (l: LigneIlot | null, question: string) => {
    if (l) for (const [nom, proprietes] of evenementsDeLaLigne(reponsesActuelles.current, reponsesActuelles.current, l)) trackEvent(nom, proprietes);
    allerALaQuestion(question);
  };
  const memoOuvert = useCallback(() => trackEvent('cotations_memo_ouvert'), []);

  /** Le focus sur une question (ouverte dans le panneau du contexte s'il le faut), la page amenée jusqu'à elle. */
  const allerALaQuestion = (id: string) => {
    if (QUESTIONS_REPLIEES.includes(id) && !contexteOuvert) {
      questionVisee.current = id;
      setContexteOuvert(true);
      return;
    }
    const el = racine.current?.querySelector<HTMLElement>(`[data-q="${id}"]`);
    if (!el) return;
    el.scrollIntoView({ behavior: doux() ? 'smooth' : 'auto', block: 'center' });
    premierControle(el)?.focus({ preventScroll: true });
  };

  // Le panneau ouvert par « Modifier » ou par une question visée : le focus va dedans (au premier contrôle, ou à la
  // question visée).
  const panneauOuvertParLeBouton = useRef(false);
  useEffect(() => {
    if (!contexteOuvert) return;
    const id = questionVisee.current;
    questionVisee.current = null;
    if (id) return allerALaQuestion(id);
    if (!panneauOuvertParLeBouton.current) return;
    panneauOuvertParLeBouton.current = false;
    const panneau = racine.current?.querySelector<HTMLElement>('.co-q-panneau');
    panneau?.querySelector<HTMLElement>('input, button:not(.co-aide)')?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contexteOuvert]);

  // Le lien du cas, construit au clic seulement (I1) : jamais écrit dans l'adresse visible.
  const copierLien = () => copier(lienDuCas(window.location.origin, BASE, reponsesActuelles.current, aujourdhuiLu.current), 'lien', 'lien');

  const detail = () => {
    const titre = document.getElementById(idTitre);
    if (!titre) return;
    titre.scrollIntoView({ behavior: doux() ? 'smooth' : 'auto', block: 'start' });
    titre.focus({ preventScroll: true });
  };

  // Après une situation, quand le calcul a suivi : la question où l'amener (focus, la page défile jusqu'à elle), ou le
  // résultat (« Détail »). La question vient du serveur (`questionVisee` : il lit les règles des codes de la situation).
  useEffect(() => {
    const s = situationEnAttente;
    if (!s || calcul.situation !== s || calcul.cle !== cleDesReponses(reponsesActuelles.current)) return;
    setSituationEnAttente(null);
    const cible = calcul.questionVisee;
    if (!cible || !racine.current?.querySelector(`[data-q="${cible}"]`)) return detail();
    allerALaQuestion(cible);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calcul]);

  // « Patient suivant » (R5) : la première question effacée de « La consultation » (l'adresse du SAS), focus sur elle ;
  // sinon le haut de la fiche « Le patient » (ou, sans elle, celle des actes), et le focus sur elle ; avant l'affichage,
  // pour que la page ne saute pas ailleurs entre-temps.
  useLayoutEffect(() => {
    const vise = versLePatient.current;
    if (!vise || calcul.cle !== cleDesReponses(reponsesActuelles.current)) return;
    versLePatient.current = null;
    const question = vise.question ? racine.current?.querySelector<HTMLElement>(`[data-q="${vise.question}"]`) : null;
    if (question) {
      question.scrollIntoView({ block: 'start' });
      premierControle(question)?.focus({ preventScroll: true });
      return;
    }
    const fiche = racine.current?.querySelector<HTMLElement>('.co-fiche-patient, .co-fiche-actes');
    if (!fiche) return;
    fiche.scrollIntoView({ block: 'start' });
    fiche.focus({ preventScroll: true });
  }, [calcul, reponses]);

  const T = `h${titreNiveau}` as 'h2' | 'h3';
  const heureUtile = utiles.some((q) => q.id === 'heure');
  const jourUtile = utiles.some((q) => q.id === 'jour');
  const nuit = monte ? suggestionDeNuit(maintenant, reponses, aujourdhui, heureUtile) : null;
  const jourDuJour = monte ? suggestionDuJour(BASE, maintenant, reponses, aujourdhui, jourUtile) : null;
  const signalJour = monte ? signalDuJour(dateActe, reponses.jour) ?? (lienSansSaDate ? signalDuJourDuLien(dateActe, reponses.jour) : null) : null;
  const dateCalculee = typeof calculees.dateActe === 'string' ? calculees.dateActe : '';
  const signaux = monte ? signauxDeDate({ verifieLe, datesPrevues: BASE.datesPrevues }, dateCalculee, aujourdhui) : [];

  const utilesIds = useMemo(() => [...utiles.map((q) => q.id), Q_SECTEUR], [utiles]);
  const qSecteur = BASE.questions.find((q) => q.id === Q_SECTEUR);
  const parties = resumeDuContexte(BASE, reponses, aujourdhui, utilesIds);
  const suggestions: SuggestionDeLaLigne[] = [
    ...(jourDuJour && SUGGESTIONS_DU_JOUR[cleDuJour(jourDuJour.reponse, aujourdhui)]
      ? [{ question: 'jour' as const, valeur: jourDuJour.reponse, libelle: SUGGESTIONS_DU_JOUR[cleDuJour(jourDuJour.reponse, aujourdhui)], texte: jourDuJour.texte }]
      : []),
    ...(nuit && SUGGESTIONS_DE_L_HEURE[nuit.tranche] ? [{ question: 'heure' as const, valeur: nuit.tranche, libelle: SUGGESTIONS_DE_L_HEURE[nuit.tranche], texte: nuit.texte }] : []),
  ];
  // Le panneau s'ouvre seul quand l'une de ses questions manque (la date effacée) : rien ne reste caché qui bloque.
  const panneauOuvert = contexteOuvert || affichage.manque.some((m) => QUESTIONS_REPLIEES.includes(m));
  const casAffiches = useMemo(() => cas.map((c) => ({ libelle: libelleDuCas(BASE, c, ACTES_COURTS) })), [cas]);

  const dessiner = (q: Q) => {
    if (q.type === 'actes') {
      return <Actes key={q.id} q={q} base={BASE} coches={Array.isArray(reponses.actes) ? reponses.actes : []} basculer={basculerActe} />;
    }
    const sous: ReactNode = q.id === 'jour' && signalJour ? <p className="co-signal"><TexteNoue t={signalJour.texte} /></p> : null;
    const suggestion =
      q.id === 'jour' && jourDuJour ? { valeur: jourDuJour.reponse, badge: jourDuJour.badge, texte: jourDuJour.texte }
        : q.id === 'heure' && nuit ? { valeur: nuit.tranche, badge: nuit.badge, texte: nuit.texte }
          : undefined;
    return (
      <Question key={q.id} q={q} reponses={reponses} nom={nom} manque={manque.has(q.id)} repondre={repondre} suggestion={suggestion}>
        {sous}
      </Question>
    );
  };

  // Le résultat ne se redessine que quand il change (pas à chaque appui, avant que le calcul ne suive).
  const cleSignaux = signaux.map((x) => x.texte).join('|');
  const secteurDuResultat = secteurEnClair(qSecteur ? valeurAffichee(qSecteur, calculees) : undefined);
  // Outre-mer : le cas n'est pas coté ; le résultat mène aux repères du moyeu (sur une page d'acte, au moyeu).
  const reperesOutreMer = calculees.territoire === 'drom' ? (pageActe === undefined ? '#reperes-outre-mer' : '/outils/cotations#reperes-outre-mer') : undefined;
  const resultat = useMemo(
    () => (
      <Resultat
        affichage={affichage}
        titreNiveau={titreNiveau}
        dateActe={dateCalculee}
        verifieLe={verifieLe}
        signaux={signaux}
        copiee={copiee}
        copier={copier}
        patientSuivant={suivant}
        copierLien={copierLien}
        idTitre={idTitre}
        aVerifierOuvert={calcul.aVerifierOuvert === true}
        secteur={secteurDuResultat}
        reperesOutreMer={reperesOutreMer}
        enCours={enCours}
        panne={panne}
        relancer={relancer}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [affichage, titreNiveau, dateCalculee, cleSignaux, copiee, idTitre, secteurDuResultat, reperesOutreMer, enCours, panne, calcul.aVerifierOuvert],
  );

  const fiche = (titre: string, questions: Q[], classe: string, avant?: ReactNode) =>
    questions.length === 0 && !avant ? null : (
      <section className={`co-fiche ${classe}`} aria-label={titre} tabIndex={-1}>
        <T className="co-fiche-titre">{titre}</T>
        {avant}
        {questions.map(dessiner)}
      </section>
    );

  const sansRepliees = (qs: Q[]) => qs.filter((q) => !QUESTIONS_REPLIEES.includes(q.id) && q.id !== Q_SECTEUR);
  const repliees = groupes.contexte.filter((q) => QUESTIONS_REPLIEES.includes(q.id));
  const signalSous = journeeNouvelle ? <p className="co-signal">{NOUVELLE_JOURNEE}</p> : signalJour && !panneauOuvert ? <p className="co-signal"><TexteNoue t={signalJour.texte} /></p> : null;
  const ligne = (
    <LigneDuContexte
      parties={parties}
      suggestions={suggestions}
      ouvert={panneauOuvert}
      force={panneauOuvert && !contexteOuvert}
      basculer={() => {
        panneauOuvertParLeBouton.current = !contexteOuvert;
        setContexteOuvert((x) => !x);
      }}
      idPanneau={`${nom}-contexte`}
      secteur={qSecteur}
      valeurSecteur={qSecteur ? valeurAffichee(qSecteur, reponses) : undefined}
      nom={nom}
      repondre={repondre}
      sous={signalSous}
    >
      {repliees.map(dessiner)}
    </LigneDuContexte>
  );

  return (
    <TooltipProvider delayDuration={200}>
      <div className="co co-ile ph-sensitive" ref={racine}>
        {duBuild.json && <script type="application/json" id={idDuCalcul} dangerouslySetInnerHTML={{ __html: duBuild.json }} />}
        {memoDuBuild.json && <script type="application/json" id={idDeLAideMemoire} dangerouslySetInnerHTML={{ __html: memoDuBuild.json }} />}
        <a className="co-evite" href="#co-resultat" data-ph="cotations_evitement">Aller au résultat</a>
        {pageActe === undefined && BASE.codes.length > 0 && <RechercheRapide base={BASE} situations={situations} choisir={choisirTrouve} utiles={utilesIds} />}
        <CasFrequents cas={monte ? casAffiches : []} choisir={choisirCas} effacer={effacerLesCas} />
        <AideMemoire
          donnees={memoDuBuild.donnees}
          nom={nom}
          Titre={T}
          reponses={reponses}
          secteur={qSecteur ? valeurAffichee(qSecteur, reponses) : undefined}
          secteurEnClair={`Montants : ${secteurEnClair(qSecteur ? valeurAffichee(qSecteur, reponses) : undefined)}`}
          utiles={utilesIds}
          questions={parId}
          restes={restes}
          affichage={affichage}
          enCours={enCours}
          panne={panne}
          ajouter={ajouterLigne}
          annuler={annulerLigne}
          repondre={repondreLigne}
          voir={detail}
          ouvert={memoOuvert}
        />
        <p className="co-lecture-lien">Lecture de ton lien…</p>
        <div className="co-grille">
          <div className="co-questions">
            {fiche('La consultation', sansRepliees(groupes.contexte), 'co-fiche-contexte', ligne)}
            {fiche('Le patient', groupes.patient, 'co-fiche-patient')}
            {fiche('Les actes', sansRepliees(groupes.actes), 'co-fiche-actes')}
          </div>
          <div className="co-col-res" ref={colonneResultat}>{resultat}</div>
        </div>
        <BarreResultat affichage={affichage} visible={monte && !resultatEnVue} detail={detail} enCours={enCours} panne={panne} />
        <p className="co-sr" role="status">{annonce}</p>
      </div>
    </TooltipProvider>
  );
}
