/**
 * « Tes demandes, prêtes à envoyer » (/outils/aides-internes ; conception :
 * docs/superpowers/specs/2026-12-14-demandes-aides-internes-design.md). Îlot `client:visible`,
 * rendu au build : sans script, la première demande se lit avec ses champs entre crochets.
 *
 * - Les champs affichés sont ceux qu'utilise la demande choisie ; les valeurs servent à toutes et se
 *   gardent dans `localStorage` (CLE), jamais envoyées ; « Effacer mes informations » les retire.
 * - `#demande-<id>` (lien « Préparer ma demande » d'une carte) choisit la demande, au chargement
 *   et à chaque changement d'ancre ; les pastilles portent ces identifiants, pour que l'ancre mène
 *   au bon endroit avant l'hydratation.
 * - Mesure : champs, textes et lien de messagerie (son adresse porte la lettre) en `ph-no-capture` ;
 *   les boutons émettent `aides_internes_demande` (`demande`, `action`) sans aucune valeur saisie.
 * - Aucun `<details>` (contrôle FAQ de verify-site.mjs), aucune classe utilitaire (feuille
 *   `src/styles/aides-internes.css`, classes `ai-dem-*`).
 */
import { useEffect, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { DEMANDES, champsDe, lienItineraire, lienMessagerie, remplir, texte, type Champ, type Demande, type Morceau, type Valeurs } from '@/lib/aides-internes/demandes';

const CLE = 'hippodoc-aides-internes';
const ZONE_IMPRESSION = 'ai-impression-zone';

/** Copie dans le presse-papiers ; repli par une zone de texte sélectionnée pour les navigateurs qui
    refusent l'API (vieux Safari, page hors HTTPS). */
async function copierTexte(t: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(t);
    return true;
  } catch {
    try {
      const zone = document.createElement('textarea');
      zone.value = t;
      zone.setAttribute('readonly', '');
      zone.style.position = 'fixed';
      zone.style.top = '0';
      zone.style.opacity = '0';
      document.body.appendChild(zone);
      zone.select();
      zone.setSelectionRange(0, t.length);
      const ok = document.execCommand('copy');
      zone.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

function lire(): Valeurs {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) ?? '{}');
    return v && typeof v === 'object' ? (v as Valeurs) : {};
  } catch {
    return {};
  }
}

/** Les champs qu'utilise une demande, dans l'ordre du formulaire. */
function champsUtilises(id: string): Champ[] {
  const d = DEMANDES.find((x) => x.id === id)!;
  const modeles = `${d.destinataire ?? ''} ${d.objet ?? ''} ${d.modele ?? ''}`;
  const utilises = new Set([...modeles.matchAll(/\{([a-zA-Z]+)\}/g)].map((m) => m[1]));
  for (const c of d.champsEnPlus ?? []) utilises.add(c);
  return champsDe(d).filter((c) => utilises.has(c.id));
}

function Texte({ morceaux }: { morceaux: Morceau[] }) {
  return (
    <>
      {morceaux.map((m, i) =>
        't' in m ? (
          <span key={i}>{m.t}</span>
        ) : 'valeur' in m ? (
          <span key={i} className="ai-dem-val">{m.valeur}</span>
        ) : (
          <mark key={i} className="ai-dem-vide">[{m.vide}]</mark>
        ),
      )}
    </>
  );
}

export default function DemandesAides() {
  const [valeurs, setValeurs] = useState<Valeurs>({});
  const [choix, setChoix] = useState(DEMANDES[0].id);
  const [annonce, setAnnonce] = useState('');
  /** Le retour d'une action, sous les boutons de sa demande (pas en bas de l'îlot, hors de la vue). */
  const [retour, setRetour] = useState<{ id: string; texte: string; copie?: boolean } | null>(null);
  useEffect(() => {
    if (!retour?.copie) return;
    const t = window.setTimeout(() => setRetour((r) => (r === retour ? { ...r, copie: false } : r)), 4000);
    return () => window.clearTimeout(t);
  }, [retour]);

  useEffect(() => {
    setValeurs(lire());
    const suivre = () => {
      const id = /^#demande-(.+)$/.exec(window.location.hash)?.[1];
      if (id && DEMANDES.some((d) => d.id === id)) setChoix(id);
    };
    suivre();
    window.addEventListener('hashchange', suivre);
    // Un lien « Préparer ma demande » recliqué ne change pas l'ancre : on lit aussi le clic.
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#demande-"]');
      const id = a?.getAttribute('href')?.slice('#demande-'.length);
      if (id && DEMANDES.some((d) => d.id === id)) setChoix(id);
    };
    document.addEventListener('click', clic);
    return () => {
      window.removeEventListener('hashchange', suivre);
      document.removeEventListener('click', clic);
    };
  }, []);

  const changer = (id: string, v: string) => {
    setValeurs((avant) => {
      const apres = { ...avant, [id]: v };
      try {
        localStorage.setItem(CLE, JSON.stringify(apres));
      } catch {
        /* navigation privée pleine : la saisie reste dans la page */
      }
      return apres;
    });
  };

  const effacer = () => {
    setValeurs({});
    try {
      localStorage.removeItem(CLE);
    } catch {
      /* rien à retirer */
    }
    setAnnonce('Tes informations sont effacées.');
  };

  /* Toutes les demandes sont rendues (au build aussi : leurs modèles sont dans le HTML, que lisent
     les moteurs de recherche) ; seule la demande choisie s'affiche (`hidden`). */
  const fiche = (d: Demande) => {
    const champs = champsUtilises(d.id);
    const tous = champsDe(d);
    const destinataire = d.destinataire ? remplir(d.destinataire, valeurs, tous) : [];
    const objet = d.objet ? remplir(d.objet, valeurs, tous) : [];
    const corps = d.modele ? remplir(d.modele, valeurs, tous) : [];
    const vides = champs.filter((c) => !(valeurs[c.id] ?? '').trim());

    const mesurer = (action: string) => trackEvent('aides_internes_demande', { demande: d.id, action });

    const copier = async () => {
      const t = `Objet : ${texte(objet)}\n\n${texte(corps)}`;
      const ok = await copierTexte(t);
      mesurer('copier');
      if (!ok) {
        setRetour({ id: d.id, texte: 'Ton navigateur a refusé la copie : sélectionne le texte de la lettre et copie-le.' });
        return;
      }
      setRetour({
        id: d.id,
        texte: vides.length
          ? 'Demande copiée. Remplace les crochets avant de l’envoyer.'
          : 'Demande copiée : colle-la dans ton e-mail.',
        copie: true,
      });
    };

    /* L'impression ne garde que la lettre : une zone faite pour elle, posée dans <body> le temps de
       l'impression (la feuille masque tout le reste par `display: none`, sans pages blanches). */
    const imprimer = () => {
      mesurer('imprimer');
      document.getElementById(ZONE_IMPRESSION)?.remove();
      const zone = document.createElement('div');
      zone.id = ZONE_IMPRESSION;
      const ligne = (cls: string, t: string) => {
        const el = document.createElement('p');
        el.className = cls;
        el.textContent = t;
        zone.appendChild(el);
      };
      ligne('ai-imp-exp', texte(remplir('{prenom} {nom}\n{domicile}', valeurs, tous)));
      if (destinataire.length) ligne('ai-imp-dest', texte(destinataire));
      ligne('ai-imp-objet', `Objet : ${texte(objet)}`);
      ligne('ai-imp-corps', texte(corps));
      document.body.appendChild(zone);
      document.documentElement.classList.add('ai-impression');
      const nettoyer = () => {
        document.documentElement.classList.remove('ai-impression');
        zone.remove();
        window.removeEventListener('afterprint', nettoyer);
      };
      window.addEventListener('afterprint', nettoyer);
      window.print();
    };

    return (
        <div className="ai-dem-fiche" key={d.id} hidden={d.id !== choix}>
          <div className="ai-dem-tete">
            <h3 className="ai-dem-t">{d.titre}</h3>
            <p className="ai-dem-quand">{d.quand}</p>
            {d.officiel && (
              <p className="ai-dem-officiel">
                Le modèle officiel, mot pour mot :{' '}
                <a href={d.officiel.url} target="_blank" rel="noopener" data-ph={`aides_internes_demande_officiel_${d.id}`}>
                  {d.officiel.texte}
                </a>
              </p>
            )}
          </div>

          {d.forme === 'lettre' ? (
            <>
              <div className="ai-dem-moi ph-no-capture">
                <p className="ai-dem-moi-t">
                  Ce qu’il faut pour cette demande <span>Gardé dans ton navigateur, jamais envoyé.</span>
                </p>
                <div className="ai-dem-champs">
                  {champs.map((c) => (
                    <label key={c.id} className="ai-dem-champ">
                      <span>{c.libelle}</span>
                      {c.type === 'choix' ? (
                        <select value={valeurs[c.id] ?? ''} onChange={(e) => changer(c.id, e.target.value)}>
                          <option value="">Choisis</option>
                          {c.options!.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={c.type === 'date' ? 'date' : c.type === 'nombre' ? 'number' : 'text'}
                          inputMode={c.type === 'nombre' ? 'numeric' : undefined}
                          min={c.type === 'nombre' ? 0 : undefined}
                          value={valeurs[c.id] ?? ''}
                          placeholder={c.exemple ? `Ex. : ${c.exemple}` : undefined}
                          autoComplete={c.id === 'prenom' ? 'given-name' : c.id === 'nom' ? 'family-name' : c.id === 'domicile' ? 'street-address' : 'off'}
                          onChange={(e) => changer(c.id, e.target.value)}
                        />
                      )}
                    </label>
                  ))}
                </div>
                <button type="button" className="ai-dem-effacer" data-ph="aides_internes_demande_effacer" onClick={effacer}>
                  Effacer mes informations
                </button>
              </div>

              <div className="ai-dem-lettre ph-no-capture">
                <p className="ai-dem-ligne">
                  <span>À</span> <Texte morceaux={destinataire} />
                </p>
                <p className="ai-dem-ligne">
                  <span>Objet</span> <Texte morceaux={objet} />
                </p>
                <div className="ai-dem-corps">
                  <Texte morceaux={corps} />
                </div>
              </div>

              {vides.length > 0 && (
                <p className="ai-dem-manque">
                  Il te manque {vides.map((c) => c.vide).join(', ')}. Tu peux aussi compléter les crochets à la main, une fois le texte copié.
                </p>
              )}

              {d.distances && (

                <div className="ai-dem-distances ph-no-capture">

                  <p className="ai-dem-pieces-t">Prouver les 15 km</p>

                  {(valeurs.domicile ?? '').trim() && (valeurs.stageAdresse ?? '').trim() && (valeurs.chu ?? '').trim() ? (

                    <>

                      <p className="ai-dem-dist-liens">

                        <a className="btn btn-line" href={lienItineraire(valeurs.domicile, valeurs.stageAdresse)} target="_blank" rel="noopener" onClick={() => mesurer('itineraire_domicile')}>

                          Domicile → stage

                        </a>

                        <a className="btn btn-line" href={lienItineraire(`CHU de ${valeurs.chu}`, valeurs.stageAdresse)} target="_blank" rel="noopener" onClick={() => mesurer('itineraire_chu')}>

                          CHU → stage

                        </a>

                      </p>

                      <p className="ai-dem-aide">Chaque bouton ouvre l’itinéraire en voiture dans Google Maps (tes adresses partent alors chez Google) : vérifie qu’il dépasse 15 km, puis imprime-le pour le joindre à ta demande.</p>

                    </>

                  ) : (

                    <p className="ai-dem-aide">Remplis ton adresse, la ville de ton CHU et l’adresse du stage : deux boutons t’ouvriront les itinéraires à imprimer.</p>

                  )}

                </div>

              )}

              <div className="ai-dem-pieces">
                <p className="ai-dem-pieces-t">À joindre</p>
                <ul role="list">
                  {d.pieces!.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="ai-dem-actions">
                <button type="button" className="btn btn-brand" data-ph={`aides_internes_demande_copier_${d.id}`} onClick={copier}>
                  {retour?.id === d.id && retour.copie ? 'Demande copiée' : 'Copier la demande'}
                </button>
                {/* ph-no-capture : l'autocapture enverrait l'adresse du lien, qui porte toute la lettre. */}
                <a
                  className="btn btn-line ph-no-capture"
                  href={lienMessagerie(texte(objet), d.noteMessage ? `${texte(corps)}\n\n${d.noteMessage}` : texte(corps))}
                  data-ph={`aides_internes_demande_messagerie_${d.id}`}
                  onClick={() => mesurer('messagerie')}
                >
                  Ouvrir dans ma messagerie
                </a>
                <button type="button" className="ai-dem-imprimer" data-ph={`aides_internes_demande_imprimer_${d.id}`} onClick={imprimer}>
                  Imprimer pour signer
                </button>
              </div>
              <p className="ai-dem-aide">« Ouvrir dans ma messagerie » ouvre ton application de mail, si tu en as une ; sinon, copie la demande et colle-la dans ton e-mail.</p>
              <p className="ai-dem-retour" role="status">
                {retour?.id === d.id ? retour.texte : ''}
              </p>
            </>
          ) : (
            <ol className="ai-dem-etapes" role="list">
              {d.etapes!.map((e, i) => (
                <li key={i}>
                  <span className="ai-dem-n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>{e}</span>
                </li>
              ))}
            </ol>
          )}

          {d.lien && (
            <p className="ai-dem-actions">
              <a className="btn btn-line" href={d.lien.url} target="_blank" rel="noopener" data-ph={`aides_internes_demande_lien_${d.id}`} onClick={() => mesurer('site')}>
                {d.lien.texte}
              </a>
            </p>
          )}

          <p className="ai-dem-source">
            Source :{' '}
            <a href={d.source.url} target="_blank" rel="noopener" data-ph={`aides_internes_demande_source_${d.id}`}>
              {d.source.texte}
            </a>
            .
          </p>
        </div>
    );
  };

  return (
    <div className="ai-dem-ile">
      <div className="ai-dem-choix" role="group" aria-label="Choisis ta demande">
        {DEMANDES.map((x) => (
          <button
            key={x.id}
            id={`demande-${x.id}`}
            type="button"
            className="ai-dem-pastille"
            aria-pressed={x.id === choix}
            data-ph={`aides_internes_demande_${x.id}`}
            onClick={() => setChoix(x.id)}
          >
            {x.titre}
          </button>
        ))}
      </div>

      {DEMANDES.map(fiche)}
      <p className="ai-dem-annonce" role="status">
        {annonce}
      </p>
    </div>
  );
}
