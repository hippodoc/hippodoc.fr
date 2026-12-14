/**
 * Cotations (plan 2, tâche 5) : une question de l'assistant « Ma consultation ». Boutons radio natifs dans
 * `fieldset` et `legend` (aucun menu déroulant), cibles de 44 px, aide par la bulle partagée des outils
 * (src/components/ui/tooltip.tsx, CLAUDE.md « Poser une aide » : un bouton nommé à côté de la légende).
 * Les contrôles n'ont pas d'identifiant ni de classe qui dise la réponse (l'autocapture de PostHog lit
 * attributs et rang : voir `ph-no-capture` plus bas).
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { LIBELLES_COURTS, valeurAffichee } from '@/lib/cotations/assistant';
import { TexteNoue } from './TexteNoue';
import type { Question as Q, Reponses, Valeur } from '@/lib/cotations/types';

/** La disposition des choix d'une question (CSS `co-*`) : contrôle segmenté, grille ou liste. */
function disposition(q: Q): string {
  // Oui-non, et un choix dont les réponses sont « oui » et « non » (à préciser tant qu'il n'a pas répondu).
  if (q.type === 'oui-non' || (q.options ?? []).filter((o) => o.valeur !== 'a-preciser').map((o) => o.valeur).join() === 'oui,non') return 'co-seg co-seg-2';
  if (q.id === 'lieu') return 'co-seg co-seg-4';
  if (q.id === 'territoire') return 'co-seg co-seg-2';
  if (q.id === 'jour' || q.id === 'heure') return 'co-grille-2';
  if (q.id === 'age') return 'co-grille-3';
  return 'co-liste';
}

/**
 * Les questions dont les options portent l'argent par des conditions écrites (les motifs d'hospitalisation, MSH et MIC) :
 * le libellé entier de chaque option (`precision`) s'affiche sous elle, en petit, cochée ou non (relecture du
 * 14 décembre 2026). Ailleurs, il s'affiche sous les choix une fois l'option cochée, et reste dans l'option pour les
 * lecteurs d'écran.
 */
const CONDITIONS_VISIBLES = new Set(['hospitMotif']);

const OUI_NON = [{ valeur: true, libelle: 'Oui' }, { valeur: false, libelle: 'Non' }];

export function Aide({ texte, sujet }: { texte: string; sujet: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button type="button" className="co-aide" aria-label={`Aide : ${sujet}`} data-ph="cotations_aide">
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <circle cx="10" cy="10" r="8.2" />
            <path d="M7.7 7.6a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2-2.3 3.4" />
            <circle cx="10" cy="14.6" r="0.4" fill="currentColor" />
          </svg>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="co co-bulle"><TexteNoue t={texte} /></TooltipContent>
    </Tooltip>
  );
}

/** Une question nombre : le texte saisi reste tel quel ; seul un entier entre les bornes répond. */
function Nombre({ q, valeur, repondre }: { q: Q; valeur: Valeur | undefined; repondre: (id: string, v: Valeur | undefined) => void }) {
  const [texte, setTexte] = useState(typeof valeur === 'number' ? String(valeur) : '');
  useEffect(() => {
    // « Patient suivant » ou l'adresse changent la réponse : le champ la suit.
    if (typeof valeur === 'number' && String(valeur) !== texte) setTexte(String(valeur));
    if (valeur === undefined && texte !== '' && /^\d+$/.test(texte)) setTexte('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [valeur]);
  return (
    <div className="co-q co-q-nombre" data-q={q.id}>
      <label className="co-nombre">
        <span className="co-legende"><TexteNoue t={q.libelle} /></span>
        <span className="co-nombre-champ">
          <input
            type="number"
            inputMode="numeric"
            min={q.min}
            max={q.max}
            step={1}
            value={texte}
            onChange={(e) => {
              const t = e.target.value;
              setTexte(t);
              repondre(q.id, /^\d+$/.test(t) ? Number(t) : undefined);
            }}
            data-ph={`cotations_${q.id}`}
          />
          <span className="co-unite" aria-hidden="true">km</span>
        </span>
      </label>
      {q.aide && <Aide texte={q.aide} sujet={q.libelle} />}
    </div>
  );
}

export function Question({ q, reponses, nom, manque, repondre, suggestion, children }: {
  q: Q;
  /**
   * L'option qu'aujourd'hui ou l'heure suggèrent (jour, nuit) : un liseré sur l'option et une clé au bout de la
   * ligne de la question, hors du flux (rien ne bouge quand ils paraissent au montage), et la phrase entière
   * pour les lecteurs d'écran. Un appui
   * sur l'option la répond ; rien n'est répondu sans lui.
   */
  suggestion?: { valeur: Valeur; badge: string; texte: string };
  reponses: Reponses;
  /** Préfixe des noms de groupes de boutons radio (un par îlot). */
  nom: string;
  manque: boolean;
  repondre: (id: string, v: Valeur | undefined) => void;
  children?: ReactNode;
}) {
  const valeur = valeurAffichee(q, reponses);

  if (q.type === 'date') {
    return (
      <div className="co-q co-q-date" data-q={q.id}>
        <label className="co-date">
          <span className="co-legende"><TexteNoue t={q.libelle} /></span>
          <input type="date" value={typeof reponses[q.id] === 'string' ? String(reponses[q.id]) : ''} onChange={(e) => repondre(q.id, e.target.value)} data-ph="cotations_date" />
        </label>
        {children}
      </div>
    );
  }
  if (q.type === 'nombre') return <Nombre q={q} valeur={valeur} repondre={repondre} />;

  const courts = LIBELLES_COURTS[q.id];
  const options: { valeur: Valeur; libelle: string; complet?: string; base?: boolean }[] =
    q.type === 'oui-non'
      ? OUI_NON
      : (q.options ?? [])
          // « à préciser » ne se coche pas : rien n'est coché tant que le médecin n'a pas répondu. Une option
          // « à préciser » qui dit autre chose (« aucune des deux ») se garde.
          .filter((o) => !(o.valeur === 'a-preciser' && o.libelle === 'à préciser'))
          .map((o) => ({ valeur: o.valeur, libelle: courts?.[o.valeur] ?? o.libelle, complet: o.precision ?? (courts ? o.libelle : undefined), base: o.precision !== undefined }));
  const choisie = options.find((o) => o.valeur === valeur);
  // La suggestion ne se montre que tant que l'option n'est pas cochée : un liseré sur l'option, une clé au bout
  // de la ligne de la question (hors du flux, comme le liseré : rien ne bouge quand ils paraissent au montage).
  const suggeree = suggestion !== undefined && valeur !== suggestion.valeur && options.some((o) => o.valeur === suggestion.valeur) ? suggestion : null;
  // Sous les choix, le libellé entier : celui que la base garde pour une option au libellé court (`precision`), ou celui
  // d'un contrôle segmenté quand il précise quelque chose.
  const conditionsVisibles = CONDITIONS_VISIBLES.has(q.id);
  const precision = !conditionsVisibles && choisie?.complet && (choisie.base || /\(|,/.test(choisie.complet)) ? choisie.complet : null;

  return (
    // `ph-no-capture` : un clic sur ces choix n'est jamais envoyé à PostHog (l'âge et la relation au patient
    // se liraient au rang de l'option) ; le contexte part par l'événement `cotations_contexte`.
    <fieldset className={`co-q co-choix ph-no-capture ${disposition(q)}`} data-q={q.id} data-manque={manque ? '' : undefined}>
      <legend className="co-legende">
        <TexteNoue t={q.libelle} />
        {manque && <span className="co-a-preciser"> à préciser</span>}
      </legend>
      {q.aide && <Aide texte={q.aide} sujet={q.libelle} />}
      {suggeree && <span className="co-cle" aria-hidden="true">{suggeree.badge}</span>}
      <div className="co-options">
        {options.map((o) => (
          <label className={suggeree && suggeree.valeur === o.valeur ? 'co-option co-suggeree' : 'co-option'} key={String(o.valeur)}>
            <input type="radio" name={`${nom}-${q.id}`} checked={valeur === o.valeur} onChange={() => repondre(q.id, o.valeur)} data-ph={`cotations_${q.id}`} />
            {o.base && conditionsVisibles ? (
              <span className="co-option-texte">
                <span><TexteNoue t={o.libelle} /></span>
                <span className="co-option-conditions"><TexteNoue t={(o.complet ?? '').charAt(0).toUpperCase() + (o.complet ?? '').slice(1)} /></span>
              </span>
            ) : (
              <span><TexteNoue t={o.libelle} /></span>
            )}
            {/* Le libellé entier, dans le HTML et pour les lecteurs d'écran (relecture du 14 décembre 2026). */}
            {o.base && !conditionsVisibles && <span className="co-sr"> ({o.complet})</span>}
            {suggeree && suggeree.valeur === o.valeur && <span className="co-sr"> : {suggeree.texte}</span>}
          </label>
        ))}
      </div>
      {precision && <p className="co-precision"><TexteNoue t={precision.charAt(0).toUpperCase() + precision.slice(1)} /></p>}
      {children}
    </fieldset>
  );
}
