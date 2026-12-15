/**
 * « Mon premier rempla » : la licence de ta fac (MIGRATION.md § 9.jn). Îlot `client:visible`, dans la carte
 * de la licence. Un choix parmi les conseils de la licence fac par fac (`facs`, tirés de CONSEILS_LICENCE au
 * build) : comment envoyer, la date de fin, et le lien vers la fiche du conseil. Le choix reste sur
 * l'appareil (`CLE_FAC`) ; rien ne part.
 */
import { useEffect, useState } from 'react';

export interface FacPourLaListe { slug: string; libelle: string; envoi: string; dateFin: string | null }

const CLE_FAC = 'hippodoc-premier-rempla-fac';

export default function MaFac({ facs }: { facs: FacPourLaListe[] }) {
  const [slug, setSlug] = useState('');

  useEffect(() => {
    try {
      const s = localStorage.getItem(CLE_FAC);
      if (s && facs.some((f) => f.slug === s)) setSlug(s);
    } catch {
      /* stockage refusé */
    }
  }, [facs]);

  const choisir = (s: string) => {
    setSlug(s);
    try {
      if (s) localStorage.setItem(CLE_FAC, s);
      else localStorage.removeItem(CLE_FAC);
    } catch {
      /* idem */
    }
  };

  const f = facs.find((x) => x.slug === slug);
  return (
    <div className="pr-fac ph-no-capture">
      <label className="pr-fac-l" htmlFor="pr-fac">Ta fac</label>
      <select id="pr-fac" value={slug} onChange={(e) => choisir(e.target.value)}>
        <option value="">Choisis ta fac</option>
        {facs.map((x) => (
          <option key={x.slug} value={x.slug}>{x.libelle}</option>
        ))}
      </select>
      {f && (
        <div className="pr-fac-res" aria-live="polite">
          <p>{f.envoi}</p>
          <p>{f.dateFin ?? 'Ton conseil ne publie pas de date de fin : lis-la sur ta licence.'}</p>
          <a href={`/licence-remplacement/${f.slug}`} data-ph="premier_rempla_fiche_fac">
            La fiche de ton conseil : pièces, adresse, modèle d’e-mail
          </a>
        </div>
      )}
    </div>
  );
}
