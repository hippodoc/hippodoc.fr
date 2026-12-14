/**
 * Cotations : la ligne du contexte, en tête de « La consultation » (MIGRATION.md § 9.iy, « l'assistant en
 * consultation », 14 décembre 2026 ; audit d'usage, R1 et R2). La date, le jour, l'heure et le territoire changent
 * rarement : ils tiennent en une ligne (« Aujourd'hui · en semaine · 8 h-19 h · métropole »), et « Modifier » ouvre
 * leurs quatre questions (un vrai bouton, `aria-expanded` ; le focus va dans le panneau, `Assistant.tsx`). Le secteur
 * se règle ici, une fois : il est retenu sur l'appareil (`SECTEUR_RETENU`).
 *
 * Jamais une majoration tirée de l'horloge : la suggestion du jour ou de la nuit est une pastille au trait, que le
 * médecin touche pour répondre ; rien n'est répondu sans cet appui. Une réponse qui diffère du défaut (un lien reçu, une
 * nuit, un dimanche) est marquée dans la ligne.
 *
 * Rien ne bouge au montage (CLS 0) : la seconde rangée a une hauteur fixe ; une pastille s'y ajoute à la fin, le texte
 * cède la place (points de suspension), rien ne passe à la ligne. La date du rendu et celle du jour s'écrivent toutes
 * deux « Aujourd'hui ».
 */
import type { ReactNode } from 'react';
import type { PartieDuResume } from '@/lib/cotations/consultation';
import { SECTEURS_COURTS } from '@/lib/cotations/consultation';
import type { Question as Q, Valeur } from '@/lib/cotations/types';
import { Aide } from './Questions';
import { TexteNoue } from './TexteNoue';

export interface SuggestionDeLaLigne {
  /** La question que la pastille répond, d'un appui. */
  question: 'jour' | 'heure';
  valeur: string;
  /** Ce que dit la pastille (« Dimanche ou férié ? ») ; `texte` : la phrase entière, pour les lecteurs d'écran. */
  libelle: string;
  texte: string;
}

export function LigneDuContexte({ parties, suggestions, ouvert, force = false, basculer, idPanneau, secteur, valeurSecteur, nom, repondre, children, sous }: {
  parties: PartieDuResume[];
  suggestions: SuggestionDeLaLigne[];
  ouvert: boolean;
  /** Le panneau est ouvert parce qu'une de ses questions manque : « Fermer » est caché (il ne fermerait rien). */
  force?: boolean;
  basculer: () => void;
  idPanneau: string;
  secteur: Q | undefined;
  valeurSecteur: Valeur | undefined;
  nom: string;
  repondre: (id: string, v: Valeur | undefined) => void;
  /** Les quatre questions repliées, dans le panneau. */
  children: ReactNode;
  /** Ce que la date ou l'horloge disent (« Nouvelle journée… », le jour d'un lien) : sous la ligne. */
  sous?: ReactNode;
}) {
  const [date, ...reste] = parties;
  return (
    <div className="co-resume">
      <div className="co-resume-tete">
        <p className="co-resume-date">
          <span className={date?.change ? 'co-resume-change' : undefined}>{date?.texte}</span>
        </p>
        <div className="co-resume-ligne">
          <p className="co-resume-texte">
            {reste.map((p, i) => (
              <span key={p.id}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                <span className={p.change ? 'co-resume-change' : undefined}>{p.texte}</span>
              </span>
            ))}
          </p>
          {suggestions.map((s) => (
            <button key={s.question} type="button" className="co-resume-suggestion" onClick={() => repondre(s.question, s.valeur)} data-ph={`cotations_suggestion_${s.question}`}>
              <span aria-hidden="true">{s.libelle}</span>
              <span className="co-sr">{s.texte}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="co-resume-modifier"
          aria-expanded={ouvert}
          aria-controls={idPanneau}
          hidden={force}
          onClick={basculer}
          data-ph="cotations_contexte_modifier"
        >
          {ouvert ? 'Fermer' : 'Modifier'}
          <span className="co-sr"> la date, le jour, l'heure et le territoire</span>
        </button>
      </div>
      {sous}
      <div className="co-q-panneau" id={idPanneau} hidden={!ouvert}>
        {children}
      </div>
      {secteur && (
        // Le secteur, en tête : réglé d'un appui, retenu sur l'appareil. Le défaut reste le secteur 2 sans OPTAM, qui
        // n'ajoute jamais d'argent ; le résultat dit toujours le secteur de ses montants.
        <fieldset className="co-q co-choix co-secteur ph-no-capture co-seg co-seg-2" data-q={secteur.id}>
          <legend className="co-legende">Ton secteur</legend>
          {secteur.aide && <Aide texte={secteur.aide} sujet="ton secteur" />}
          <div className="co-options">
            {(secteur.options ?? []).map((o) => (
              <label className="co-option" key={o.valeur}>
                <input type="radio" name={`${nom}-${secteur.id}`} checked={valeurSecteur === o.valeur} onChange={() => repondre(secteur.id, o.valeur)} data-ph={`cotations_${secteur.id}`} />
                <span><TexteNoue t={SECTEURS_COURTS[o.valeur] ?? o.libelle} /></span>
                <span className="co-sr"> ({o.libelle})</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  );
}
