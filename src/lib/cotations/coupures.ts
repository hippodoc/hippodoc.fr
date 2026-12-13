/**
 * Cotations (plan 3, tâche 1) : les textes de la base tels que l'îlot les dessine. Un nombre et son unité
 * (« 6 h », « 48 heures ») et un mot et la ponctuation qui le suit (« ? », « : ») tiennent ensemble sur la ligne :
 * `nouerUnites` puis `nouer` (src/lib/typo.ts), sur le texte échappé, sans changer un caractère des données.
 * Le HTML rendu se pose par `TexteNoue` (src/components/cotations/TexteNoue.tsx) ; la feuille (cotations.css)
 * garde les `.nb` et `.num` sur une ligne.
 */
import { echapper, nouer, nouerUnites } from '../typo.ts';

export const texteNoue = (texte: string): string => nouer(nouerUnites(echapper(texte)));
