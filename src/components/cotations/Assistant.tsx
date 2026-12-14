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
 * - Mesure : `cotations_contexte` (lieu, jour, heure, garde), `cotations_acte`, `cotations_copie` (portée
 *   « tout », « code », « alternative » ou « lien »),
 *   `cotations_patient_suivant`, `cotations_depuis_page` ; jamais l'âge, la relation ni un montant. La
 *   racine porte `ph-sensitive` (aucun texte de l'îlot ne part par l'autocapture), les choix
 *   `ph-no-capture` (Questions.tsx).
 */
import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import moteurJson from '@/data/cotations/moteur.json';
import { TooltipProvider } from '@/components/ui/tooltip';
import { coter, questionsUtiles, Q_SECTEUR } from '@/lib/cotations/moteur';
import { presenter } from '@/lib/cotations/presentation';
import { lienDuCas, patientSuivant, SECTEUR_RETENU } from '@/lib/cotations/etat';
import { signalDuJour, signalDuJourDuLien, signauxDeDate } from '@/lib/cotations/dates';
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
import { avecLaSituation, questionDeLaSituation, sautApresReponse, situationsDeLaBase } from '@/lib/cotations/situations';
import { TexteNoue } from './TexteNoue';

/** La base de l'îlot (sans les relevés, chargés à la demande). Le moteur ne lit jamais `releves`. */
const BASE = moteurJson as unknown as Base;

const CONTEXTE_MESURE = ['lieu', 'jour', 'heure', 'garde'];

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

  // La barre du téléphone : tant que le résultat n'est pas à l'écran.
  useEffect(() => {
    const el = colonneResultat.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const o = new IntersectionObserver(([e]) => setResultatEnVue(e.isIntersecting), { threshold: 0 });
    o.observe(el);
    return () => o.disconnect();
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
    const suivantes: Reponses = id === 'dateActe' ? avecDate(reponses, String(v ?? ''), jourDonne.current) : { ...reponses };
    if (id !== 'dateActe') {
      if (v === undefined) delete suivantes[id];
      else suivantes[id] = v;
    }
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

  const suivant = () => {
    premierAppui();
    setReponses(patientSuivant(relireHorloge()));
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
    if (estUneSituation) trackEvent('cotations_situation', { situation: s.id });
    // L'acte coché par la situation compte comme celui coché à la main (série `cotations_acte`).
    const deja = Array.isArray(avant.actes) ? avant.actes : [];
    for (const acte of Array.isArray(apres.actes) ? apres.actes : []) if (!deja.includes(acte)) trackEvent('cotations_acte', { acte });
  };

  // La recherche rapide (plan 3, tâche 4) : une situation ou un acte pré-remplit comme une situation (mêmes
  // événements) ; une ligne du tableau mène à son ancre, dont le pli s'ouvre seul (navigation native).
  const choisirTrouve = (t: Trouve) => {
    if (t.sorte === 'situation') {
      const s = situations.find((x) => x.id === t.id);
      if (s) choisirSituation(s);
    } else if (t.sorte === 'acte') {
      choisirSituation({ id: t.id, libelle: t.libelle, reponses: { actes: [t.id] }, codes: [] }, false);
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
    trackEvent('cotations_copie', { portee });
  };

  // Le lien du cas, construit au clic seulement (I1) : jamais écrit dans l'adresse visible.
  const copierLien = () => copier(lienDuCas(window.location.origin, BASE, reponsesActuelles.current, aujourdhuiLu.current), 'lien', 'lien');

  const detail = () => {
    const titre = document.getElementById(idTitre);
    if (!titre) return;
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    titre.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'start' });
    titre.focus({ preventScroll: true });
  };

  // Après une situation, quand le calcul a suivi : la question où l'amener (focus, la page défile jusqu'à elle), ou le
  // résultat (« Détail »).
  useEffect(() => {
    const s = situationChoisie.current;
    if (!s || calculees !== reponsesActuelles.current) return;
    situationChoisie.current = null;
    const cible = questionDeLaSituation(BASE, calculees, s);
    const el = cible ? racine.current?.querySelector<HTMLElement>(`[data-q="${cible}"]`) : null;
    if (!el) return detail();
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'center' });
    el.querySelector<HTMLElement>('input:checked, input, button')?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [calculees]);

  const T = `h${titreNiveau}` as 'h2' | 'h3';
  const heureUtile = utiles.some((q) => q.id === 'heure');
  const jourUtile = utiles.some((q) => q.id === 'jour');
  const nuit = monte ? suggestionDeNuit(maintenant, reponses, aujourdhui, heureUtile) : null;
  const jourDuJour = monte ? suggestionDuJour(BASE, maintenant, reponses, aujourdhui, jourUtile) : null;
  const signalJour = monte ? signalDuJour(dateActe, reponses.jour) ?? (lienSansSaDate ? signalDuJourDuLien(dateActe, reponses.jour) : null) : null;
  const dateCalculee = typeof calculees.dateActe === 'string' ? calculees.dateActe : '';
  const signaux = monte ? signauxDeDate(BASE, dateCalculee, aujourdhui) : [];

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
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [affichage, titreNiveau, dateCalculee, cleSignaux, copiee, idTitre],
  );

  const fiche = (titre: string, questions: Q[], classe: string, avant?: ReactNode) =>
    questions.length === 0 ? null : (
      <section className={`co-fiche ${classe}`} aria-label={titre}>
        <T className="co-fiche-titre">{titre}</T>
        {avant}
        {questions.map(dessiner)}
      </section>
    );

  return (
    <TooltipProvider delayDuration={200}>
      <div className="co co-ile ph-sensitive" ref={racine}>
        <a className="co-evite" href="#co-resultat" data-ph="cotations_evitement">Aller au résultat</a>
        {pageActe === undefined && BASE.codes.length > 0 && <RechercheRapide base={BASE} situations={situations} choisir={choisirTrouve} />}
        <Situations situations={situations} choisir={choisirSituation} titreId={`${nom}-situations`} T={T} />
        <div className="co-grille">
          <div className="co-questions">
            {fiche('La consultation', groupes.contexte, 'co-fiche-contexte', journeeNouvelle ? <p className="co-signal">{NOUVELLE_JOURNEE}</p> : null)}
            {fiche('Le patient', groupes.patient, 'co-fiche-patient')}
            {fiche('Les actes', groupes.actes, 'co-fiche-actes')}
          </div>
          <div className="co-col-res" ref={colonneResultat}>{resultat}</div>
        </div>
        <BarreResultat affichage={affichage} visible={monte && !resultatEnVue} detail={detail} />
        <p className="co-sr" role="status">{annonce}</p>
      </div>
    </TooltipProvider>
  );
}
