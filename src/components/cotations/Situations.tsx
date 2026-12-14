/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer », en tête de l'assistant. Des boutons
 * (jamais des cases : rien ne reste coché), dits avec les mots de la consultation, sans montant ; un appui pré-remplit
 * l'assistant (`avecLaSituation`) et amène le médecin à la question suivante ou au résultat (Assistant.tsx).
 *
 * Au téléphone, un pli fermé (« Voir les N situations ») : la liste ne repousse pas l'assistant hors du premier écran.
 * À partir de 960 px, le titre et une rangée (trois situations, puis « Voir les N situations », qui montre le reste),
 * le `<summary>` caché (`::details-content`, sous `@supports` : sans lui, le pli reste et montre tout). Tout le texte
 * est dans le HTML du build.
 * Le libellé passe par `TexteNoue` dans une seule enveloppe : le bouton est en `flex`, et des nœuds de texte et des
 * `.nb` posés à même le bouton y devenaient des colonnes, espaces perdues (« 80 anset plus »).
 * Mesure : `data-ph="cotations_situation_<id>"` par l'autocapture (la racine `ph-sensitive` n'envoie aucun texte) et
 * l'événement `cotations_situation` (Assistant.tsx) ; `id` neutre (valeur de l'acte ou code). La situation qui dit
 * l'âge du patient (`age-80`, `sansMesure`) porte `ph-no-capture` et n'émet aucun événement, ni le sien ni
 * `cotations_acte` (`evenementsDeLaSituation`, src/lib/cotations/situations.ts, essayée).
 */
import { useState } from 'react';
import type { Situation } from '@/data/cotations/situations';
import { TexteNoue } from './TexteNoue';

export function Situations({ situations, choisir, titreId, T }: {
  situations: Situation[];
  choisir: (s: Situation) => void;
  titreId: string;
  T: 'h2' | 'h3';
}) {
  // À partir de 960 px : une rangée (les trois premières situations et « Voir les N ») ; le reste d'un appui (audit
  // d'usage, R8 : 140 px rendus au formulaire). Tout le texte reste dans le HTML du build.
  const [toutes, setToutes] = useState(false);
  if (situations.length === 0) return null;
  return (
    <section className="co-situations" aria-labelledby={titreId}>
      <T className="co-situations-titre" id={titreId}>Les situations à repérer</T>
      <details className="co-situations-pli">
        <summary data-ph="cotations_situations_pli">
          <span>Voir les {situations.length} situations</span>
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 3v12M3 9h12" /></svg>
        </summary>
        <ul className={toutes ? 'co-situations-liste co-situations-toutes' : 'co-situations-liste'} role="list">
          {situations.map((s) => (
            <li key={s.id}>
              <button type="button" className={s.sansMesure ? 'co-situation ph-no-capture' : 'co-situation'} onClick={() => choisir(s)} data-ph={`cotations_situation_${s.id}`}>
                <span><TexteNoue t={s.libelle} /></span>
              </button>
            </li>
          ))}
          {situations.length > 3 && (
            <li className="co-situations-voir">
              <button type="button" className="co-situation co-situation-voir" aria-expanded={toutes} onClick={() => setToutes((x) => !x)} data-ph="cotations_situations_voir">
                <span>{toutes ? 'Moins de situations' : `Voir les ${situations.length} situations`}</span>
              </button>
            </li>
          )}
        </ul>
      </details>
    </section>
  );
}
