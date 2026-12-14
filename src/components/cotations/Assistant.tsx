/**
 * Cotations (plan 2, tâche 5) : l'assistant « Ma consultation », îlot React (`client:visible`).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6, « L'assistant ») ; plan :
 * docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 5).
 *
 * L'îlot ne fait que dessiner et écouter : le moteur (`coter`, `questionsUtiles`) cote, `presenter` dit
 * quoi afficher, `etat.ts`, `dates.ts` et `assistant.ts` font le reste, sans DOM ni horloge. Ici seulement :
 * l'heure et la date du jour, le lien reçu, `localStorage`, le presse-papiers, PostHog.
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
import { useCallback, useDeferredValue, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import moteurJson from '@/data/cotations/moteur.json';
import { TooltipProvider } from '@/components/ui/tooltip';
import { coter, questionsUtiles, Q_SECTEUR } from '@/lib/cotations/moteur';
import { presenter } from '@/lib/cotations/presentation';
import { lienDuCas, patientSuivant, SECTEUR_RETENU } from '@/lib/cotations/etat';
import { natureDu, signalDuJour, signalDuJourDuLien, signauxDeDate } from '@/lib/cotations/dates';
import {
  avecDate, contexteMesure, groupesDeQuestions, horlogeRelue, lienSansDate, NOUVELLE_JOURNEE, reponsesAuMontage, suggestionDeNuit, suggestionDuJour,
} from '@/lib/cotations/assistant';
import { trackEvent } from '@/lib/analytics';
import type { Base, Question as Q, Reponses, Valeur } from '@/lib/cotations/types';
import { Question } from './Questions';
import { Actes } from './Actes';
import { Resultat, useCopie } from './Resultat';
import { BarreResultat } from './BarreResultat';
import { Situations } from './Situations';
import { RechercheRapide } from './RechercheRapide';
import type { Trouve } from '@/lib/cotations/recherche';
import { SITUATIONS, type Situation } from '@/data/cotations/situations';
import { avecLaSituation, evenementsDeLaSituation, questionDeLaSituation, sautApresReponse, situationsDeLaBase } from '@/lib/cotations/situations';
import { codesDesActes } from '@/lib/cotations/recherche';
import {
  avecLeCas, avecLesReponsesDonnees, CAS_FREQUENTS, casDe, libelleDuCas, lireLesCas, premiereEffaceeDuContexte, QUESTIONS_REPLIEES, reponsesDuCas, resumeDuContexte, secteurEnClair,
  type CasFrequent,
} from '@/lib/cotations/consultation';
import { ACTES_FREQUENTS, valeurAffichee } from '@/lib/cotations/assistant';
import { TexteNoue } from './TexteNoue';
import { LigneDuContexte, type SuggestionDeLaLigne } from './Contexte';
import { CasFrequents } from './CasFrequents';

/** La base de l'îlot (sans les relevés, chargés à la demande). Le moteur ne lit jamais `releves`. */
const BASE = moteurJson as unknown as Base;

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

/** Les réponses du rendu du build : celles de la page d'acte et la date de la page ; rien de l'horloge. */
function reponsesDuRendu(preRempli: Reponses | undefined, dateDuRendu: string): Reponses {
  const r: Reponses = { ...(preRempli ?? {}) };
  if (typeof r.dateActe !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(r.dateActe)) r.dateActe = dateDuRendu;
  return r;
}

export interface PropsAssistant {
  /** Les réponses d'une page d'acte, appliquées avant le premier rendu. */
  preRempli?: Reponses;
  /** Niveau des titres de l'îlot (2 sur le moyeu, 3 dans une page d'acte). */
  titreNiveau?: 2 | 3;
  /** L'adresse de la page d'acte qui embarque l'îlot : il ne lit alors pas le lien reçu. */
  pageActe?: string;
  /** La date de la construction de la page (« AAAA-MM-JJ ») : celle du rendu du build. */
  dateDuRendu: string;
  /**
   * Les situations à repérer de la page (identifiants), choisies au build par `situationsPourLaPage` (page d'acte) ;
   * absent : toutes celles de la base (le moyeu).
   */
  situations?: string[];
}

export default function Assistant({ preRempli, titreNiveau = 2, pageActe, dateDuRendu, situations: situationsDeLaPage }: PropsAssistant) {
  const nom = useId();
  const idTitre = `${nom}-resultat`;
  const [reponses, setReponses] = useState<Reponses>(() => reponsesDuRendu(preRempli, dateDuRendu));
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
  /** La situation choisie, en attente du calcul pour amener le médecin à la question suivante ou au résultat. */
  const situationChoisie = useRef<Situation | null>(null);
  // Les situations à repérer (plan 3, tâche 3) : celles de la base, et sur une page d'acte celles que le build a gardées.
  const situations = useMemo(() => {
    const deLaBase = situationsDeLaBase(BASE, SITUATIONS);
    return situationsDeLaPage ? deLaBase.filter((s) => situationsDeLaPage.includes(s.id)) : deLaBase;
  }, [situationsDeLaPage]);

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

  // Le calcul suit les réponses d'un temps (`useDeferredValue`) : l'appui se dessine d'abord (le choix
  // coché), le moteur ensuite (questions utiles, cotation). Un appui reste sous 200 ms au doigt sur un
  // téléphone lent (mesure de la tâche 5) ; les contrôles lisent `reponses`, le reste `calculees`.
  const calculees = useDeferredValue(reponses);
  const reponsesActuelles = useRef(reponses);
  reponsesActuelles.current = reponses;
  const utiles = useMemo(() => questionsUtiles(BASE, calculees), [calculees]);
  const affichage = useMemo(() => presenter(BASE, coter(BASE, calculees)), [calculees]);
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

  // L'annonce, 600 ms après le dernier appui : la zone `role="status"` lit la cotation, pas toute la zone.
  useEffect(() => {
    if (!interagi.current) return;
    const t = setTimeout(() => {
      setAnnonce(avantAnnonce.current ? `${avantAnnonce.current} ${affichage.annonce}` : affichage.annonce);
      avantAnnonce.current = '';
    }, 600);
    return () => clearTimeout(t);
  }, [affichage, reponses]);

  // La barre du téléphone : tant que le total (ou la phrase de l'état) n'est pas entier à l'écran, sous l'en-tête et
  // au-dessus de la barre elle-même (audit d'usage, R3 : elle partait dès que le titre « Ta cotation » paraissait).
  useEffect(() => {
    const el = colonneResultat.current?.querySelector('[data-co-repere]');
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const o = new IntersectionObserver(([e]) => setResultatEnVue(e.isIntersecting && e.intersectionRatio > 0.99), { threshold: [0, 1], rootMargin: '-72px 0px -84px 0px' });
    o.observe(el);
    return () => o.disconnect();
  }, [affichage.etat]);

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
    situationChoisie.current = sautApresReponse(situationChoisie.current, 'reponse');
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
    if (affichage.etat !== 'cotation') return;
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
    situationChoisie.current = sautApresReponse(s, 'situation');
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
      choisirSituation({ id: t.id, libelle: t.libelle, reponses: { actes: [t.id] }, codes: codesDesActes(BASE)[t.id] ?? [] }, false);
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
    const codes = codesDesActes(BASE);
    choisirSituation({ id: 'cas', libelle: '', reponses: reponsesDuCas(c), codes: c.actes.flatMap((a) => codes[a] ?? []) }, false);
    trackEvent('cotations_cas_frequent', { index: i });
  };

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
  // résultat (« Détail »).
  useEffect(() => {
    const s = situationChoisie.current;
    if (!s || calculees !== reponsesActuelles.current) return;
    situationChoisie.current = null;
    const cible = questionDeLaSituation(BASE, calculees, s);
    if (!cible || !racine.current?.querySelector(`[data-q="${cible}"]`)) return detail();
    allerALaQuestion(cible);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculees]);

  // « Patient suivant » (R5) : la première question effacée de « La consultation » (l'adresse du SAS), focus sur elle ;
  // sinon le haut de la fiche « Le patient » (ou, sans elle, celle des actes), et le focus sur elle ; avant l'affichage,
  // pour que la page ne saute pas ailleurs entre-temps.
  useLayoutEffect(() => {
    const vise = versLePatient.current;
    if (!vise || calculees !== reponsesActuelles.current) return;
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
  }, [calculees]);

  const T = `h${titreNiveau}` as 'h2' | 'h3';
  const heureUtile = utiles.some((q) => q.id === 'heure');
  const jourUtile = utiles.some((q) => q.id === 'jour');
  const nuit = monte ? suggestionDeNuit(maintenant, reponses, aujourdhui, heureUtile) : null;
  const jourDuJour = monte ? suggestionDuJour(BASE, maintenant, reponses, aujourdhui, jourUtile) : null;
  const signalJour = monte ? signalDuJour(dateActe, reponses.jour) ?? (lienSansSaDate ? signalDuJourDuLien(dateActe, reponses.jour) : null) : null;
  const dateCalculee = typeof calculees.dateActe === 'string' ? calculees.dateActe : '';
  const signaux = monte ? signauxDeDate(BASE, dateCalculee, aujourdhui) : [];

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
        verifieLe={BASE.verifieLe}
        signaux={signaux}
        copiee={copiee}
        copier={copier}
        patientSuivant={suivant}
        copierLien={copierLien}
        idTitre={idTitre}
        secteur={secteurDuResultat}
        reperesOutreMer={reperesOutreMer}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [affichage, titreNiveau, dateCalculee, cleSignaux, copiee, idTitre, secteurDuResultat, reperesOutreMer],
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
        <a className="co-evite" href="#co-resultat" data-ph="cotations_evitement">Aller au résultat</a>
        {pageActe === undefined && BASE.codes.length > 0 && <RechercheRapide base={BASE} situations={situations} choisir={choisirTrouve} utiles={utilesIds} />}
        <CasFrequents cas={monte ? casAffiches : []} choisir={choisirCas} effacer={effacerLesCas} />
        <Situations situations={situations} choisir={choisirSituation} titreId={`${nom}-situations`} T={T} />
        <div className="co-grille">
          <div className="co-questions">
            {fiche('La consultation', sansRepliees(groupes.contexte), 'co-fiche-contexte', ligne)}
            {fiche('Le patient', groupes.patient, 'co-fiche-patient')}
            {fiche('Les actes', sansRepliees(groupes.actes), 'co-fiche-actes')}
          </div>
          <div className="co-col-res" ref={colonneResultat}>{resultat}</div>
        </div>
        <BarreResultat affichage={affichage} visible={monte && !resultatEnVue} detail={detail} />
        <p className="co-sr" role="status">{annonce}</p>
      </div>
    </TooltipProvider>
  );
}
