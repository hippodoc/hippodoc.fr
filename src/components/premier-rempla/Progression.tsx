/**
 * « Mon premier rempla » : la progression (MIGRATION.md § 9.jl). Îlot `client:visible`.
 *
 * Les cases et le profil sont dans la page, rendus sans script (`.pr-liste`, `.pr-profil`). L'îlot relit les
 * cases gardées sur l'appareil (`localStorage`, clé `CLE`), les recoche, enregistre chaque changement, et dit
 * « n sur N » pour les étapes du profil affiché. Rendu au build : « 0 sur N » du profil par défaut. Rien ne
 * part : ni événement ni requête.
 */
import { useEffect, useState } from 'react';
import { ETAPES, type Regime, type Statut } from '@/data/premierRempla';
import { CLE, CLE_PROFIL, compte, lireCoches, lireProfil, visibles } from '@/lib/premier-rempla/progression';

const AVANT = ETAPES.filter((e) => e.moment === 'avant');
const IDS = AVANT.map((e) => e.id);

const cases = () => [...document.querySelectorAll<HTMLInputElement>('.pr-liste input[data-case]')];
const choix = <T extends string>(nom: string, defaut: T) =>
  (document.querySelector<HTMLInputElement>(`.pr-profil input[name="${nom}"]:checked`)?.value as T) ?? defaut;

function etat() {
  const coches = new Set(cases().filter((c) => c.checked).map((c) => c.dataset.case!));
  return compte(coches, visibles(AVANT, choix<Statut>('statut', 'interne'), choix<Regime>('regime', 'indecis')));
}

export default function Progression() {
  const [c, setC] = useState(() => compte(new Set(), visibles(AVANT, 'interne', 'indecis')));

  useEffect(() => {
    let gardees = new Set<string>();
    let profil = lireProfil(null);
    try {
      gardees = lireCoches(localStorage.getItem(CLE), IDS);
      profil = lireProfil(localStorage.getItem(CLE_PROFIL));
    } catch {
      /* stockage refusé : la page marche sans lui */
    }
    for (const id of [`pr-${profil.statut}`, `pr-${profil.regime}`]) {
      const r = document.getElementById(id) as HTMLInputElement | null;
      if (r) r.checked = true;
    }
    for (const el of cases()) if (gardees.has(el.dataset.case!)) el.checked = true;
    setC(etat());

    const page = document.querySelector('.pr');
    const suivre = (ev: Event) => {
      const cible = ev.target as HTMLInputElement;
      if (cible.dataset?.case) {
        const ids = cases().filter((x) => x.checked).map((x) => x.dataset.case!);
        try {
          localStorage.setItem(CLE, JSON.stringify(ids));
        } catch {
          /* idem */
        }
      }
      if (cible.name === 'statut' || cible.name === 'regime') {
        try {
          localStorage.setItem(CLE_PROFIL, JSON.stringify({ statut: choix('statut', 'interne'), regime: choix('regime', 'indecis') }));
        } catch {
          /* idem */
        }
      }
      setC(etat());
    };
    page?.addEventListener('change', suivre);
    return () => page?.removeEventListener('change', suivre);
  }, []);

  const fini = c.total > 0 && c.faites === c.total;
  return (
    <div className="pr-prog" aria-live="polite">
      <p className="pr-prog-t">
        {fini ? 'Tout est prêt pour ton premier rempla.' : <><strong>{c.faites} sur {c.total}</strong> démarches faites</>}
      </p>
      <div className="pr-prog-barre" aria-hidden="true">
        <span style={{ width: `${c.total ? (100 * c.faites) / c.total : 0}%` }} />
      </div>
      <p className="pr-prog-p">Tes cases restent cochées sur cet appareil, et seulement là.</p>
    </div>
  );
}
