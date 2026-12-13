/**
 * Cotations (plan 2, tâche 5) : sous 960 px, une barre collée en bas de l'écran (codes, total, « Détail »)
 * tant que le résultat est hors de l'écran. Tenue à 72 px au moins du bord droit (la bulle de chat), cachée
 * quand la bannière cookies est là ou qu'un champ de texte a le focus (cotations.css). Elle ne fait que
 * résumer : le détail est dans le résultat, où « Détail » mène et met le focus.
 */
import type { Affichage } from '@/lib/cotations/presentation';
import { euros, titreDEtat } from './Resultat';

export function BarreResultat({ affichage, visible, detail }: { affichage: Affichage; visible: boolean; detail: () => void }) {
  const etat = titreDEtat(affichage);
  return (
    <div className="co-barre" hidden={!visible}>
      <p className="co-barre-texte" aria-hidden="true">
        {etat === null ? (
          <>
            <span className="co-barre-codes">{affichage.lignes.map((l) => l.code).join(' + ')}</span>
            <span className="co-barre-total">{euros(affichage.total)}</span>
          </>
        ) : (
          <span className="co-barre-codes">{etat}</span>
        )}
      </p>
      <button type="button" className="co-btn co-btn-petit" onClick={detail} data-ph="cotations_detail">
        Détail<span className="co-sr"> de la cotation</span>
      </button>
    </div>
  );
}
