/**
 * Cotations (plan 2, tâche 5) : « Qu'as-tu fait en plus ? ». Les huit actes les plus fréquents en
 * pastilles (cases à cocher natives), puis une recherche dans tous les actes de la base (libellé, mots du
 * médecin de src/data/cotations/synonymes.ts, codes) : une liste de cases sous le champ, jamais un menu
 * déroulant. Un acte coché hors des huit prend place dans les pastilles, pour se décocher. Cocher un acte
 * fait paraître sa sous-question sous ce bloc (ordre de la base).
 */
import { useId, useState } from 'react';
import { ACTES_FREQUENTS, chercherActes } from '@/lib/cotations/assistant';
import type { Question } from '@/lib/cotations/types';
import type { BaseDeRecherche } from '@/lib/cotations/recherche';
import { TexteNoue } from './TexteNoue';

/** Le libellé de la base sans sa parenthèse (« Consultation longue de déprescription »). */
const court = (libelle: string) => libelle.split(' (')[0];

export function Actes({ q, base, coches, basculer }: {
  q: Question;
  base: BaseDeRecherche;
  coches: string[];
  basculer: (acte: string, coche: boolean) => void;
}) {
  const [texte, setTexte] = useState('');
  const idRecherche = useId();
  const libelles = new Map((q.options ?? []).map((o) => [o.valeur, o.libelle]));
  const frequents = new Set(ACTES_FREQUENTS.map((a) => a.valeur));
  const pastilles = [
    ...ACTES_FREQUENTS.filter((a) => libelles.has(a.valeur)),
    ...coches.filter((a) => !frequents.has(a) && libelles.has(a)).map((a) => ({ valeur: a, libelle: court(libelles.get(a) ?? a) })),
  ];
  const trouves = chercherActes(base, texte);

  const caseDe = (valeur: string, libelle: string, classe: string) => (
    <label className={classe} key={valeur}>
      <input type="checkbox" value={valeur} checked={coches.includes(valeur)} onChange={(e) => basculer(valeur, e.target.checked)} data-ph="cotations_acte" />
      <span><TexteNoue t={libelle} /></span>
    </label>
  );

  return (
    <fieldset className="co-q co-q-actes" data-q={q.id}>
      <legend className="co-legende"><TexteNoue t={q.libelle} /></legend>
      <div className="co-pastilles">{pastilles.map((a) => caseDe(a.valeur, a.libelle, 'co-pastille'))}</div>
      <div className="co-recherche">
        <label className="co-recherche-label" htmlFor={idRecherche}>Un autre acte</label>
        <input
          id={idRecherche}
          type="search"
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Nom, mot courant ou code"
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
          data-ph="cotations_recherche"
        />
        {texte.trim() !== '' && (trouves.length > 0 ? (
          <ul className="co-trouves" role="list">
            {trouves.map((v) => <li key={v}>{caseDe(v, libelles.get(v) ?? v, 'co-trouve')}</li>)}
          </ul>
        ) : (
          <p className="co-rien">Aucun acte de l'outil ne correspond à « {texte.trim()} ».</p>
        ))}
      </div>
    </fieldset>
  );
}
