/**
 * Cotations (plan 2, tâche 6) : les montants en français, sans `Intl`. Le premier appel à
 * `toLocaleString('fr-FR')` charge les données de langue du navigateur : 43 ms à lui seul sur un téléphone
 * lent (Chromium bridé 4×), au moment de l'hydratation de l'îlot. Les montants des cotations sont au
 * centime : ce calcul rend exactement ce que rendait `nombreFr` du simulateur (milliers séparés par une
 * espace insécable, virgule décimale ; essai sur tous les centimes de 0 à 100 000 €).
 */

/** « 30,00 », « 1 234,50 » ; `decimales` : 2 toujours, ou 0 pour un nombre entier (sinon 2). */
export function nombreCotation(valeur: number, decimales: 'deux' | 'entier-sans' = 'deux'): string {
  const texte = decimales === 'entier-sans' && Number.isInteger(valeur) ? String(valeur) : valeur.toFixed(2);
  const [entier, fraction] = texte.split('.');
  const groupe = entier.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return fraction === undefined ? groupe : `${groupe},${fraction}`;
}
