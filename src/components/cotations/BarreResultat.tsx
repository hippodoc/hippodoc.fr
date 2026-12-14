/**
 * Cotations (plan 2, tâche 5) : sous 960 px, une barre collée en bas de l'écran (codes et quantités, total, « Détail »)
 * tant que le résultat est hors de l'écran. Tenue à 72 px au moins du bord droit (la bulle de chat), cachée
 * quand la bannière cookies est là ou qu'un champ de texte a le focus (cotations.css). Elle ne fait que
 * résumer : le détail est dans le résultat, où « Détail » mène et met le focus.
 */
import { codesDeLaBarre, type Affichage } from '@/lib/cotations/presentation';
import { euros, titreDEtat } from './Resultat';

export function BarreResultat({ affichage, visible, detail, enCours = false, panne = null }: {
  affichage: Affichage;
  visible: boolean;
  detail: () => void;
  /** Le calcul des dernières réponses est en route (§ 9.iy) : la barre se voile, comme le résultat. */
  enCours?: boolean;
  /** Le calcul ne vient pas : la barre le dit, le détail est dans le résultat. */
  panne?: string | null;
}) {
  const etat = panne ? 'Calcul indisponible' : titreDEtat(affichage);
  return (
    <div className="co-barre" hidden={!visible} data-attente={enCours && !panne ? '' : undefined}>
      <p className="co-barre-texte" aria-hidden="true">
        {etat === null ? (
          <>
            <span className="co-barre-codes">{codesDeLaBarre(affichage)}</span>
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
