/**
 * Cotations (plan 3, tâche 4) : la recherche rapide, en tête de l'assistant du moyeu. Un code (« MSH »), un mot
 * (« sortie », « bilan prévention »), une situation (« SAS ») donnent en direct les situations, puis les actes, puis
 * les lignes du tableau (`rechercheRapide`, src/lib/cotations/recherche.ts : la même recherche que « Un autre acte »).
 * Un appui sur une situation ou un acte pré-remplit l'assistant (comme les situations) ; sur une question du contexte
 * (« garde », « nuit », « VG », « C2S » : audit d'usage, R4), le focus va à la question, sans y répondre ; sur une ligne
 * du tableau, toujours en dernier, la page va à son ancre (`#code-…`) et le pli de son groupe s'ouvre seul.
 *
 * Liste de choix (combobox) : flèches, Entrée, Échap qui efface ; le nombre de résultats annoncé poliment. Le champ
 * et la liste sont `ph-no-capture` : ni le texte tapé ni le résultat choisi ne partent par l'autocapture ; l'événement
 * `cotations_recherche_rapide` n'emporte que `{ resultats: n }`. Sans script, le champ n'est pas montré
 * (cotations.css, `scripting: none`).
 */
import { useEffect, useId, useMemo, useState, type KeyboardEvent } from 'react';
import { questionsEnAttente, rechercheRapide, type Trouve } from '@/lib/cotations/recherche';
import type { BaseDeRecherche } from '@/lib/cotations/recherche';
import type { Situation } from '@/data/cotations/situations';
import { trackEvent } from '@/lib/analytics';
import { TexteNoue } from './TexteNoue';

const SORTES: Record<Trouve['sorte'], string> = { situation: 'Situation', acte: 'Acte', question: 'Question', ligne: 'Tableau' };

export function RechercheRapide({ base, situations, choisir, utiles }: {
  base: BaseDeRecherche;
  situations: Situation[];
  choisir: (t: Trouve) => void;
  /** Les questions affichées : un mot du contexte mène à sa question si elle se pose, sinon à sa question de repli. */
  utiles?: readonly string[];
}) {
  const nom = useId();
  const [texte, setTexte] = useState('');
  const [actif, setActif] = useState(0);
  const [annonce, setAnnonce] = useState('');
  const resultats = useMemo(() => rechercheRapide(base, situations, texte, utiles), [base, situations, texte, utiles]);
  const enAttente = useMemo(() => (resultats.length === 0 && utiles ? questionsEnAttente(base, texte, utiles) : []), [base, texte, utiles, resultats.length]);
  const ouverte = texte.trim() !== '';

  // Le nombre de résultats, annoncé et mesuré une fois la frappe posée ; jamais le texte tapé.
  useEffect(() => {
    if (!ouverte) {
      setAnnonce('');
      return;
    }
    const n = resultats.length;
    const a = setTimeout(() => setAnnonce(n === 0 ? 'Aucun résultat.' : n === 1 ? '1 résultat.' : `${n} résultats.`), 400);
    const m = setTimeout(() => trackEvent('cotations_recherche_rapide', { resultats: n }), 1200);
    return () => {
      clearTimeout(a);
      clearTimeout(m);
    };
  }, [resultats, ouverte]);

  const valider = (t: Trouve | undefined) => {
    if (!t) return;
    // Un choix rapide, avant la fin du délai de mesure : le nombre de résultats part quand même, une fois.
    trackEvent('cotations_recherche_rapide', { resultats: resultats.length });
    setTexte('');
    setActif(0);
    choisir(t);
  };

  const touche = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown' && resultats.length > 0) {
      e.preventDefault();
      setActif((i) => (i + 1) % resultats.length);
    } else if (e.key === 'ArrowUp' && resultats.length > 0) {
      e.preventDefault();
      setActif((i) => (i - 1 + resultats.length) % resultats.length);
    } else if (e.key === 'Enter' && ouverte) {
      e.preventDefault();
      valider(resultats[actif]);
    } else if (e.key === 'Escape' && texte !== '') {
      e.preventDefault();
      setTexte('');
      setActif(0);
    }
  };

  const idOption = (i: number) => `${nom}-r${i}`;
  return (
    <div className="co-rapide ph-no-capture" role="search">
      <label className="co-sr" htmlFor={`${nom}-champ`}>Recherche rapide : un code, un acte ou une situation</label>
      <input
        id={`${nom}-champ`}
        className="co-rapide-champ"
        type="search"
        role="combobox"
        aria-expanded={resultats.length > 0}
        aria-controls={`${nom}-liste`}
        aria-autocomplete="list"
        aria-activedescendant={ouverte && resultats.length > 0 ? idOption(actif) : undefined}
        value={texte}
        onChange={(e) => {
          setTexte(e.target.value);
          setActif(0);
        }}
        onKeyDown={touche}
        placeholder="Un code ou un mot : MSH, sortie, SAS…"
        autoComplete="off"
        spellCheck={false}
        enterKeyHint="search"
        data-ph="cotations_recherche_rapide"
      />
      <ul className="co-rapide-liste" id={`${nom}-liste`} role="listbox" aria-label="Résultats" hidden={!ouverte}>
        {ouverte && resultats.length === 0 && (
          <li className="co-rapide-rien" role="presentation">
            {enAttente.length > 0
              ? `${enAttente[0]} : la question paraît seulement quand elle change la cotation.`
              : `Rien dans l'outil pour « ${texte.trim()} ».`}
          </li>
        )}
        {resultats.map((t, i) => (
          <li
            key={`${t.sorte}:${t.id}`}
            id={idOption(i)}
            role="option"
            aria-selected={i === actif}
            className={i === actif ? 'co-rapide-option co-rapide-active' : 'co-rapide-option'}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => valider(t)}
            data-ph="cotations_recherche_rapide_resultat"
          >
            <span className="co-rapide-sorte">{t.sorte === 'ligne' ? <span className="co-jeton">{t.id}</span> : SORTES[t.sorte]}</span>
            <span className="co-rapide-libelle"><TexteNoue t={t.libelle.charAt(0).toUpperCase() + t.libelle.slice(1)} /></span>
          </li>
        ))}
      </ul>
      <p className="co-sr" role="status">{annonce}</p>
    </div>
  );
}
