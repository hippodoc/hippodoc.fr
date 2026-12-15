/**
 * Le total des aides de l'interne (/outils/aides-internes ; MIGRATION.md § 9.jd) : une fourchette
 * mensuelle calculée d'après les cases du questionnaire (`src/lib/aides-internes/total.ts`). Îlot
 * `client:visible`, rendu deux fois : `forme="carte"` en tête de « Ce que tu peux toucher » (lu par les
 * lecteurs d'écran, `aria-live`), `forme="barre"` au téléphone, collée au bas des questions (masquée
 * aux lecteurs d'écran : elle redit la carte).
 *
 * Il lit les cases dans la page (`.ai-questions`, rendue sans script) et suit leurs changements ;
 * rendu au build : l'état sans réponse. Aucune donnée ne part.
 */
import { useEffect, useState } from 'react';
import { AIDES } from '@/data/aidesInternes';
import { calculer, montant, type Reponses } from '@/lib/aides-internes/total';

function lireReponses(): Reponses {
  const coches = new Set<string>();
  for (const el of document.querySelectorAll<HTMLInputElement>('.ai-questions input[type="checkbox"]:checked')) {
    if (el.id.startsWith('q-')) coches.add(el.id.slice(2));
  }
  const g = document.querySelector<HTMLInputElement>('.ai-questions input[name="gardes-n"]:checked');
  const prix = document.querySelector<HTMLInputElement>('#q-tc-prix');
  return { coches, gardes: Number(g?.value ?? 1), prixAbonnement: Number((prix?.value ?? '').replace(',', '.')) || 0 };
}

export default function TotalAides({ forme }: { forme: 'carte' | 'barre' }) {
  const [reponses, setReponses] = useState<Reponses>({ coches: new Set(), gardes: 1 });

  useEffect(() => {
    const suivre = () => setReponses(lireReponses());
    suivre();
    const questions = document.querySelector('.ai-questions');
    questions?.addEventListener('change', suivre);
    questions?.addEventListener('input', suivre);
    return () => {
      questions?.removeEventListener('change', suivre);
      questions?.removeEventListener('input', suivre);
    };
  }, []);

  const t = calculer(AIDES, reponses);
  const somme = montant(t);

  if (forme === 'barre') {
    return (
      <p className="ai-recap" aria-hidden="true">
        <span className="ai-recap-n">{somme}</span>
        <span className="ai-recap-p">brut par mois</span>
        <a href="#ai-res-t" className="ai-recap-lien" tabIndex={-1} data-ph="aides_internes_recap">
          Voir mes aides ({t.nombre})
        </a>
      </p>
    );
  }

  return (
    <div className="ai-total" aria-live="polite">
      <p className="ai-total-n">{somme}</p>
      <p className="ai-total-p">
        brut par mois en plus de ton salaire et des gardes de ton service normal
        {t.bas !== t.haut && !t.auMoins ? ', selon le prix de ton abonnement et tes trajets' : ''}.
      </p>
      {t.caf && <p className="ai-total-caf">Et peut-être la CAF (APL, prime d’activité) : seule ta demande le dira.</p>}
    </div>
  );
}
