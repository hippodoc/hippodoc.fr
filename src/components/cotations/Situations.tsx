/**
 * Cotations (plan 3, tâche 3) : l'aide-mémoire « Les situations à repérer », en tête de l'assistant. Des boutons
 * (jamais des cases : rien ne reste coché), dits avec les mots de la consultation, sans montant ; un appui pré-remplit
 * l'assistant (`avecLaSituation`) et amène le médecin à la question suivante ou au résultat (Assistant.tsx).
 *
 * Au téléphone, un pli fermé (« Voir les N situations ») : la liste ne repousse pas l'assistant hors du premier écran.
 * À partir de 960 px, le titre et la liste se montrent ouverts, le `<summary>` caché (`::details-content`, sous
 * `@supports` : sans lui, le pli reste). Tout le texte est dans le HTML du build.
 * Mesure : `data-ph="cotations_situation_<id>"` par l'autocapture (la racine `ph-sensitive` n'envoie aucun texte) ;
 * la situation qui dit l'âge du patient (80 ans et plus) porte `ph-no-capture` : aucun âge ne part.
 */
import type { Situation } from '@/data/cotations/situations';

/** Le libellé, une tranche d'âge (« 45-50 ») et un nombre et son unité tenus sur une ligne (`.nb`, cotations.css). */
const libelleNoue = (t: string) =>
  t.split(/(\d+-\d+|\d+ ans)/).map((m, i) => (i % 2 === 1 ? <span className="nb" key={i}>{m}</span> : m));

export function Situations({ situations, choisir, titreId, T }: {
  situations: Situation[];
  choisir: (s: Situation) => void;
  titreId: string;
  T: 'h2' | 'h3';
}) {
  if (situations.length === 0) return null;
  return (
    <section className="co-situations" aria-labelledby={titreId}>
      <T className="co-situations-titre" id={titreId}>Les situations à repérer</T>
      <details className="co-situations-pli">
        <summary data-ph="cotations_situations_pli">
          <span>Voir les {situations.length} situations</span>
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M9 3v12M3 9h12" /></svg>
        </summary>
        <ul className="co-situations-liste" role="list">
          {situations.map((s) => (
            <li key={s.id}>
              <button type="button" className={s.sansMesure ? 'co-situation ph-no-capture' : 'co-situation'} onClick={() => choisir(s)} data-ph={`cotations_situation_${s.id}`}>
                {libelleNoue(s.libelle)}
              </button>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
