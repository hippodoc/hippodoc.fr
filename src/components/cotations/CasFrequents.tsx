/**
 * Cotations : « Mes cas fréquents » (audit d'usage, R10 ; décision du propriétaire du 14 décembre 2026). Les cinq
 * derniers cas distincts que le médecin a cotés, gardés dans `localStorage` sur cet appareil seulement
 * (`CAS_FREQUENTS`, src/lib/cotations/consultation.ts) : les actes cochés et le lieu, jamais l'âge, la relation, la
 * garde, l'adresse, le secteur, un montant ni une date. Un appui pré-remplit ces réponses comme une situation, jamais
 * plus ; « Effacer » les retire de l'appareil.
 *
 * Rien n'est rendu avant le montage : la place n'est gardée que si l'appareil a des cas (le script de tête pose
 * `data-co-cas` sur <html> avant le premier affichage, `SCRIPT_DU_LIEN` ; la feuille réserve une hauteur fixe, les
 * pastilles défilent de côté) : rien ne bouge à l'hydratation.
 * Mesure : `cotations_cas_frequent`, avec son rang seulement ; les pastilles sont `ph-no-capture`.
 */
export function CasFrequents({ cas, choisir, effacer }: {
  cas: { libelle: string }[];
  choisir: (i: number) => void;
  effacer: () => void;
}) {
  return (
    <div className="co-cas">
      {cas.length > 0 && (
        <section aria-label="Mes cas fréquents">
          <p className="co-cas-titre">
            <span className="co-cas-nom">Mes cas fréquents</span> · <span>gardés sur cet appareil seulement</span>
          </p>
          <ul className="co-cas-liste" role="list">
            {cas.map((c, i) => (
              <li key={c.libelle}>
                <button type="button" className="co-cas-pastille ph-no-capture" onClick={() => choisir(i)} data-ph="cotations_cas_frequent">{c.libelle}</button>
              </li>
            ))}
            <li>
              <button type="button" className="co-cas-effacer" onClick={effacer} data-ph="cotations_cas_frequents_effacer">
                Effacer<span className="co-sr"> mes cas fréquents</span>
              </button>
            </li>
          </ul>
        </section>
      )}
    </div>
  );
}
