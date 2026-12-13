/**
 * Cotations (plan 2, tâche 5) : l'assistant « Ma consultation », îlot React (`client:visible`).
 * Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6, « L'assistant ») ; plan :
 * docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 5).
 *
 * L'îlot ne fait que dessiner et écouter : le moteur (`coter`, `questionsUtiles`) cote, `presenter` dit
 * quoi afficher, `etat.ts`, `dates.ts` et `assistant.ts` font le reste, sans DOM ni horloge. Ici seulement :
 * l'heure et la date du jour, l'adresse, `localStorage`, le presse-papiers, PostHog.
 *
 * - Rendu du build : la date de la page (`dateDuRendu`), les réponses par défaut (ou celles de la page
 *   d'acte), donc G et son montant ; au montage, la date du jour, le jour tiré de la date, le secteur
 *   retenu, et sur le moyeu les réponses de l'adresse (qui l'emportent sur `preRempli`). Une page d'acte
 *   (`pageActe`) ne lit ni n'écrit l'adresse.
 * - Les questions dans l'ordre du moteur, en trois fiches (contexte, patient, actes) ; une question
 *   n'apparaît que si le moteur la rend utile, sous l'appui qui la rend utile.
 * - Jamais une majoration tirée de l'horloge : avec la date du jour, le jour reste « du lundi au vendredi »
 *   et l'heure « de 8 h à 19 h » ; l'option qui va à aujourd'hui et à l'heure porte une pastille
 *   (« aujourd'hui », « il est 23 h 40 ») et se coche d'un appui. La pastille est hors du flux : rien ne
 *   bouge quand elle paraît au montage.
 * - L'adresse ne porte la date que si ce n'est pas aujourd'hui (`versAdresse`) : un rechargement n'est pas
 *   un lien. Sous /outils/cotations, l'adresse ne part jamais vers la mesure (`caviarderUrl`, `scrub`).
 * - Mesure : `cotations_contexte` (lieu, jour, heure, garde), `cotations_acte`, `cotations_copie`,
 *   `cotations_patient_suivant`, `cotations_depuis_page` ; jamais l'âge, la relation ni un montant. La
 *   racine porte `ph-sensitive` (aucun texte de l'îlot ne part par l'autocapture), les choix
 *   `ph-no-capture` (Questions.tsx).
 */
import { useCallback, useDeferredValue, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import moteurJson from '@/data/cotations/moteur.json';
import { TooltipProvider } from '@/components/ui/tooltip';
import { coter, questionsUtiles, Q_SECTEUR } from '@/lib/cotations/moteur';
import { presenter } from '@/lib/cotations/presentation';
import { patientSuivant, SECTEUR_RETENU, versAdresse } from '@/lib/cotations/etat';
import { signalDuJour, signauxDeDate } from '@/lib/cotations/dates';
import { avecDate, contexteMesure, groupesDeQuestions, reponsesAuMontage, suggestionDeNuit, suggestionDuJour } from '@/lib/cotations/assistant';
import { trackEvent } from '@/lib/analytics';
import type { Base, Question as Q, Reponses, Valeur } from '@/lib/cotations/types';
import { Question } from './Questions';
import { Actes } from './Actes';
import { Resultat, useCopie } from './Resultat';
import { BarreResultat } from './BarreResultat';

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
  /** L'adresse de la page d'acte qui embarque l'îlot : il ne lit ni n'écrit alors l'adresse. */
  pageActe?: string;
  /** La date de la construction de la page (« AAAA-MM-JJ ») : celle du rendu du build. */
  dateDuRendu: string;
}

export default function Assistant({ preRempli, titreNiveau = 2, pageActe, dateDuRendu }: PropsAssistant) {
  const nom = useId();
  const idTitre = `${nom}-resultat`;
  const [reponses, setReponses] = useState<Reponses>(() => reponsesDuRendu(preRempli, dateDuRendu));
  const [monte, setMonte] = useState(false);
  const [aujourdhui, setAujourdhui] = useState(dateDuRendu);
  const [maintenant, setMaintenant] = useState({ heures: 12, minutes: 0 });
  const [annonce, setAnnonce] = useState('');
  const [resultatEnVue, setResultatEnVue] = useState(true);
  const jourDonne = useRef(false);
  const interagi = useRef(false);
  const depuisPage = useRef(false);
  const colonneResultat = useRef<HTMLDivElement>(null);

  // Le montage : l'horloge, l'appareil et l'adresse entrent ici, jamais au rendu.
  useEffect(() => {
    const d = new Date();
    let secteur: string | null = null;
    try {
      secteur = window.localStorage.getItem(SECTEUR_RETENU);
    } catch {
      /* stockage refusé : rien de retenu */
    }
    const m = reponsesAuMontage({ base: BASE, aujourdhui: isoLocal(d), preRempli, adresse: pageActe === undefined ? window.location.search : null, secteurRetenu: secteur });
    jourDonne.current = m.jourDonne;
    setReponses(m.reponses);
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

  // L'adresse du moyeu suit les réponses, après le premier appui seulement (un lien à partager).
  useEffect(() => {
    if (!monte || !interagi.current || pageActe !== undefined) return;
    const { pathname, hash } = window.location;
    window.history.replaceState(window.history.state, '', `${pathname}${versAdresse(BASE, reponses, aujourdhui)}${hash}`);
  }, [reponses, monte, pageActe, aujourdhui]);

  // L'annonce, 600 ms après le dernier appui : la zone `role="status"` lit la cotation, pas toute la zone.
  useEffect(() => {
    if (!interagi.current) return;
    const t = setTimeout(() => setAnnonce(affichage.annonce), 600);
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

  const annoncer = useCallback((t: string) => {
    setAnnonce('');
    window.setTimeout(() => setAnnonce(t), 50);
  }, []);
  const { copiee, copier: copierTexte } = useCopie(annoncer);

  const premierAppui = () => {
    interagi.current = true;
    if (pageActe !== undefined && !depuisPage.current) {
      depuisPage.current = true;
      trackEvent('cotations_depuis_page', { page: pageActe });
    }
  };

  const repondre = (id: string, v: Valeur | undefined) => {
    premierAppui();
    if (id === 'jour') jourDonne.current = true;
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
    setReponses(patientSuivant(reponsesActuelles.current));
    trackEvent('cotations_patient_suivant');
  };

  const copier: typeof copierTexte = (texte, cle, portee) => {
    premierAppui();
    copierTexte(texte, cle, portee);
    trackEvent('cotations_copie', { portee });
  };

  const detail = () => {
    const titre = document.getElementById(idTitre);
    if (!titre) return;
    const doux = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    titre.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'start' });
    titre.focus({ preventScroll: true });
  };

  const T = `h${titreNiveau}` as 'h2' | 'h3';
  const heureUtile = utiles.some((q) => q.id === 'heure');
  const jourUtile = utiles.some((q) => q.id === 'jour');
  const nuit = monte ? suggestionDeNuit(maintenant, reponses, aujourdhui, heureUtile) : null;
  const jourDuJour = monte ? suggestionDuJour(BASE, maintenant, reponses, aujourdhui, jourUtile) : null;
  const signalJour = monte ? signalDuJour(dateActe, reponses.jour) : null;
  const dateCalculee = typeof calculees.dateActe === 'string' ? calculees.dateActe : '';
  const signaux = monte ? signauxDeDate(BASE, dateCalculee, aujourdhui) : [];

  const dessiner = (q: Q) => {
    if (q.type === 'actes') {
      return <Actes key={q.id} q={q} base={BASE} coches={Array.isArray(reponses.actes) ? reponses.actes : []} basculer={basculerActe} />;
    }
    const sous: ReactNode = q.id === 'jour' && signalJour ? <p className="co-signal">{signalJour.texte}</p> : null;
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
        idTitre={idTitre}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [affichage, titreNiveau, dateCalculee, cleSignaux, copiee, idTitre],
  );

  const fiche = (titre: string, questions: Q[], classe: string) =>
    questions.length === 0 ? null : (
      <section className={`co-fiche ${classe}`} aria-label={titre}>
        <T className="co-fiche-titre">{titre}</T>
        {questions.map(dessiner)}
      </section>
    );

  return (
    <TooltipProvider delayDuration={200}>
      <div className="co co-ile ph-sensitive">
        <a className="co-evite" href="#co-resultat" data-ph="cotations_evitement">Aller au résultat</a>
        <div className="co-grille">
          <div className="co-questions">
            {fiche('La consultation', groupes.contexte, 'co-fiche-contexte')}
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
