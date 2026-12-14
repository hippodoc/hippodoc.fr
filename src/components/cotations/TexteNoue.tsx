/**
 * Cotations (plan 3, tâche 1) : un texte de la base dans l'îlot, noué au rendu (`texteNoue`,
 * src/lib/cotations/coupures.ts) : un nombre et son unité, un mot et le « ? » qui le suit ne se séparent pas en
 * fin de ligne. Aucun caractère ne change ; le HTML posé n'est que le texte échappé et des <span>.
 */
import { texteNoue } from '@/lib/cotations/coupures';

export function TexteNoue({ t }: { t: string }) {
  return <span dangerouslySetInnerHTML={{ __html: texteNoue(t) }} />;
}
