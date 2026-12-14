/**
 * Cotations (plan 2, tâche 5) : le résultat de l'assistant, dessin de l'`Affichage` de
 * src/lib/cotations/presentation.ts (aucun calcul ici). Une ligne par code (jeton qui ne se coupe pas,
 * raison, montant ; la ligne M sous son acte), le total à l'encre, « Ne pas ajouter » barré avec sa règle,
 * « À vérifier » puis les rappels, pliés (leur compte dans le titre), deux cotations côte à côte sans en choisir une, une phrase propre à
 * chaque état qui n'est pas une cotation. Sous chaque ligne, ses sources : un appui ouvre l'extrait, chargé
 * à la demande, relevé par relevé (`/api/cotations/releve?id=…`, MIGRATION.md § 9.iy).
 *
 * Le calcul vient du serveur (§ 9.iy) : pendant qu'il arrive, l'ancien résultat reste, voilé, avec « mise à jour… »
 * hors du flux (`aria-busy`, rien ne bouge) et les boutons de copie inactifs (jamais une ancienne cotation copiée) ;
 * sans réponse du serveur, la zone le dit et propose « Réessayer » (`panne`).
 *
 * Les montants ne sont que du texte, dans la racine `ph-sensitive` de l'îlot : jamais dans un attribut
 * (`aria-label`, `title`, `data-*`, `style`). Un bouton de copie par code est nommé par le code épelé.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { dateEnClair, type SignalDeDate } from '@/lib/cotations/dates';
import { nombreCotation } from '@/lib/cotations/nombres';
import { chargerReleves } from '@/lib/cotations/client';
import type { Affichage, LigneAffichee } from '@/lib/cotations/presentation';
import type { Releve } from '@/lib/cotations/types';
import { TexteNoue } from './TexteNoue';

export const euros = (montant: number) => `${nombreCotation(montant)} €`;

type Titre = 'h2' | 'h3' | 'h4';

// ——— Les relevés, chargés à la première ouverture de leur source, un par un (client.ts) ———

export function Sources({ ids }: { ids: string[] }) {
  const [ouvert, setOuvert] = useState(false);
  const [lus, setLus] = useState<Record<string, Releve> | null>(null);
  const [echec, setEchec] = useState(false);
  useEffect(() => {
    if (!ouvert || lus) return;
    let vivant = true;
    setEchec(false);
    chargerReleves(ids).then((r) => vivant && setLus(r), () => vivant && setEchec(true));
    return () => {
      vivant = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ouvert, lus]);
  if (ids.length === 0) return null;
  return (
    <details className="co-src" onToggle={(e) => setOuvert(e.currentTarget.open)}>
      <summary data-ph="cotations_sources">{ids.length > 1 ? `Sources (${ids.length})` : 'Source'}</summary>
      {ouvert && (
        <div className="co-src-corps">
          {echec ? (
            <p className="co-src-note">Les extraits ne se chargent pas pour le moment. Références : {ids.join(', ')}.</p>
          ) : !lus ? (
            <p className="co-src-note">Chargement des extraits…</p>
          ) : (
            <ul role="list">
              {ids.map((id) => {
                const r = lus[id];
                if (!r) return <li key={id} className="co-src-note">{id}</li>;
                return (
                  <li key={id}>
                    <p className="co-src-doc">{r.titreDocument}, {r.localisation}</p>
                    <blockquote className="co-src-extrait"><p>{r.extrait}</p></blockquote>
                    <p className="co-src-version">
                      Version : {/^\d{4}-\d{2}-\d{2}$/.test(r.version) ? dateEnClair(r.version) : r.version}
                      {r.adresse && (
                        <>
                          {' · '}
                          <a href={r.adresse} target="_blank" rel="noopener noreferrer" data-ph="cotations_source_lien">Lire le texte</a>
                        </>
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </details>
  );
}

// ——— Copier ———
async function ecrire(texte: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texte);
    return true;
  } catch {
    // Repli : une zone de texte hors de l'écran (vieux navigateurs, contexte non sécurisé).
    try {
      const zone = document.createElement('textarea');
      zone.value = texte;
      zone.setAttribute('readonly', '');
      zone.style.position = 'fixed';
      zone.style.opacity = '0';
      document.body.appendChild(zone);
      zone.select();
      const ok = document.execCommand('copy');
      zone.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

export type Copier = (texte: string, cle: string, portee: 'tout' | 'code' | 'alternative' | 'lien') => void;

const Copie = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <rect x="7" y="7" width="10" height="10" rx="2.2" />
    <path d="M13 4.6V4.2A1.7 1.7 0 0 0 11.3 2.5H4.2A1.7 1.7 0 0 0 2.5 4.2v7.1A1.7 1.7 0 0 0 4.2 13h.4" />
  </svg>
);
const Coche = () => (
  <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10.5l4 4 8-9" />
  </svg>
);

export function useCopie(annoncer: (t: string) => void): { copiee: string | null; copier: Copier } {
  const [copiee, setCopiee] = useState<string | null>(null);
  useEffect(() => {
    if (!copiee) return;
    const t = setTimeout(() => setCopiee(null), 2000);
    return () => clearTimeout(t);
  }, [copiee]);
  const copier: Copier = (texte, cle, portee) => {
    void ecrire(texte).then((ok) => {
      if (!ok) return annoncer('La copie a échoué : sélectionne le texte à la main.');
      setCopiee(cle);
      annoncer(portee === 'lien' ? 'Lien copié.' : 'Copié.');
    });
  };
  return { copiee, copier };
}

// ——— Les morceaux ———
function Lignes({ a, copiee, copier, cle, bloque }: { a: Affichage; copiee: string | null; copier: Copier; cle: string; bloque: boolean }) {
  return (
    <>
      <ul className="co-lignes" role="list">
        {a.lignes.map((l: LigneAffichee) => {
          const k = `${cle}:${l.code}`;
          const qte = l.quantite === undefined ? '' : ` × ${l.quantite}`;
          return (
            <li className={l.rattacheeA ? 'co-ligne co-rattachee' : 'co-ligne'} key={l.code}>
              <div className="co-ligne-tete">
                <span className="co-jeton">
                  <span aria-hidden="true">{l.code}{qte}</span>
                  <span className="co-sr">{l.nomAccessible}{qte}</span>
                </span>
                <span className="co-raison"><TexteNoue t={l.raison} /></span>
                <span className="co-montant">{euros(l.montant)}</span>
              </div>
              <div className="co-ligne-pied">
                <Sources ids={l.sources} />
                <button type="button" className="co-copier-code" aria-label={`Copier ${l.nomAccessible}`} disabled={bloque} onClick={() => copier(l.saisie, k, 'code')} data-ph="cotations_copie_code">
                  {copiee === k ? <Coche /> : <Copie />}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="co-total" data-co-repere>
        <span>Total</span>
        <span className="co-montant">{euros(a.total)}</span>
      </p>
    </>
  );
}

function Saisie({ a, T }: { a: Affichage; T: Titre }) {
  if (!a.texteCopie) return null;
  return (
    <details className="co-saisie">
      <summary data-ph="cotations_saisie"><T className="co-sous-titre">À saisir dans ton logiciel</T></summary>
      <ul role="list">{a.lignes.map((l) => <li key={l.code}>{l.saisie}</li>)}</ul>
    </details>
  );
}

function Liste({ titre, items, T, classe }: { titre: string; items: { texte: string; sources: string[] }[]; T: Titre; classe: string }) {
  if (items.length === 0) return null;
  return (
    <div className={`co-bloc ${classe}`}>
      <T className="co-sous-titre">{titre}</T>
      <ul role="list">
        {items.map((x) => (
          <li key={x.texte}>
            <p><TexteNoue t={x.texte} /></p>
            <Sources ids={x.sources} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Un bloc secondaire, plié (retour du propriétaire du 14 décembre 2026, MIGRATION.md § 9.iy) : « À vérifier » et
 * « Rappels » ne s'ouvrent qu'à la demande. Le titre dit qu'il existe et combien de points il porte : un point qui peut
 * changer la facture (« À vérifier ») reste visible par son compte, sur une pastille. Rien n'est perdu à la copie :
 * « Copier » ne copie que les lignes (`texteCopie`), plié ou non.
 */
export function compteDePoints(n: number): string {
  return n > 1 ? `${n} points` : '1 point';
}
function ListePliee({ titre, items, T, classe, ph, signale = false, ouvert = false }: { titre: string; items: { texte: string; sources: string[] }[]; T: Titre; classe: string; ph: string; signale?: boolean; ouvert?: boolean }) {
  if (items.length === 0) return null;
  // Ouvert de lui-même quand un point tient à une question affichée et encore sans réponse, qui change le code (la tranche
  // d'âge du rendez-vous prévention : G ou RDV) ; la clé le rouvre à chaque calcul qui le demande, même refermé à la main.
  return (
    <details className={`co-bloc co-pli-res ${classe}`} open={ouvert} key={ouvert ? 'ouvert' : 'plie'}>
      <summary data-ph={ph}>
        <T className="co-sous-titre">{titre}</T>
        <span className={signale ? 'co-pli-compte co-pli-signale' : 'co-pli-compte'}><span className="co-sr"> : </span>{compteDePoints(items.length)}</span>
      </summary>
      <ul role="list">
        {items.map((x) => (
          <li key={x.texte}>
            <p><TexteNoue t={x.texte} /></p>
            <Sources ids={x.sources} />
          </li>
        ))}
      </ul>
    </details>
  );
}

function NePasAjouter({ a, T }: { a: Affichage; T: Titre }) {
  if (a.nePasAjouter.length === 0) return null;
  return (
    <div className="co-bloc co-npa">
      <T className="co-sous-titre">Ne pas ajouter</T>
      <ul role="list">
        {a.nePasAjouter.map((n) => (
          <li key={n.code}>
            <p><s className="co-jeton co-barre-jeton">{n.code}</s> <TexteNoue t={n.raison} /></p>
            <Sources ids={n.sources} />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Le titre de l'état quand ce n'est pas une cotation, et ce qu'il dit. */
const ETATS: Record<Exclude<Affichage['etat'], 'cotation'>, string> = {
  alternatives: 'cotations possibles',
  'a-completer': 'À compléter',
  'coche-un-seul': 'Une réponse à corriger',
  'rien-de-plus': 'Rien de plus à facturer',
  'hors-champ': "Cas non couvert par l'outil",
};
const NOMBRES = ['', '', 'Deux', 'Trois', 'Quatre', 'Cinq'];
export function titreDEtat(a: Affichage): string | null {
  if (a.etat === 'cotation') return null;
  if (a.etat === 'alternatives') return `${NOMBRES[a.alternatives.length] ?? a.alternatives.length} ${ETATS.alternatives}`;
  return ETATS[a.etat];
}

function Corps({ a, T, copiee, copier, reperesOutreMer, bloque, aVerifierOuvert }: { a: Affichage; T: Titre; copiee: string | null; copier: Copier; reperesOutreMer?: string; bloque: boolean; aVerifierOuvert: boolean }) {
  const etat = titreDEtat(a);
  if (a.etat === 'cotation') {
    return (
      <>
        <Lignes a={a} copiee={copiee} copier={copier} cle="tout" bloque={bloque} />
        <NePasAjouter a={a} T={T} />
        <ListePliee titre="À vérifier" items={a.questions} T={T} classe="co-questions-ouvertes" ph="cotations_a_verifier" signale ouvert={aVerifierOuvert} />
        <ListePliee titre="Rappels" items={a.rappels} T={T} classe="co-rappels" ph="cotations_rappels" />
        <Saisie a={a} T={T} />
      </>
    );
  }
  if (a.etat === 'alternatives') {
    return (
      <>
        <p className="co-etat" data-co-repere>{etat}</p>
        <p className="co-etat-texte">Elles ne se cumulent pas : retiens celle dont les conditions sont remplies. L'outil ne choisit pas pour toi.</p>
        <div className="co-alternatives">
          {a.alternatives.map((x, i) => (
            <div className="co-alternative" key={i}>
              <T className="co-sous-titre">Cotation {i + 1}</T>
              <Lignes a={x} copiee={copiee} copier={copier} cle={`alt${i}`} bloque={bloque} />
              <Liste titre="Conditions" items={x.questions} T={T} classe="co-questions-ouvertes" />
              {/* Chaque cotation possible a son propre « Ne pas ajouter » (relecture finale, I2). */}
              <NePasAjouter a={x} T={T} />
              <Liste titre="Rappels" items={x.rappels} T={T} classe="co-rappels" />
              {x.texteCopie && (
                <button type="button" className="co-btn co-btn-petit" disabled={bloque} onClick={() => copier(x.texteCopie, `alt${i}`, 'alternative')} data-ph="cotations_copie_alternative">
                  {copiee === `alt${i}` ? 'Copié' : `Copier la cotation ${i + 1}`}
                </button>
              )}
            </div>
          ))}
        </div>
        <NePasAjouter a={a} T={T} />
        <ListePliee titre="À vérifier" items={a.questions} T={T} classe="co-questions-ouvertes" ph="cotations_a_verifier" signale ouvert={aVerifierOuvert} />
      </>
    );
  }
  return (
    <>
      <p className="co-etat" data-co-repere>{etat}</p>
      <ul className="co-raisons" role="list">
        {a.questions.map((x) => (
          <li key={x.texte}>
            <p><TexteNoue t={x.texte} /></p>
            <Sources ids={x.sources} />
          </li>
        ))}
      </ul>
      {/* L'outre-mer n'est pas coté : le lien mène aux repères du moyeu, les tarifs de référence d'ameli (§ 9.iy). */}
      {a.etat === 'hors-champ' && reperesOutreMer && (
        <p className="co-reperes">
          <a className="co-lien" href={reperesOutreMer} data-ph="cotations_reperes_outre_mer">Voir les repères outre-mer</a>
        </p>
      )}
      <NePasAjouter a={a} T={T} />
      <Liste titre="Rappels" items={a.rappels} T={T} classe="co-rappels" />
    </>
  );
}

export function Resultat({ affichage, titreNiveau, dateActe, verifieLe, signaux, copiee, copier, patientSuivant, copierLien, idTitre, avant, secteur, reperesOutreMer, enCours = false, panne = null, relancer, aVerifierOuvert = false }: {
  affichage: Affichage;
  /** Un point de « À vérifier » tient à une question encore sans réponse qui change le code : le pli s'ouvre (calcul.ts). */
  aVerifierOuvert?: boolean;
  titreNiveau: 2 | 3;
  dateActe: string;
  verifieLe: string;
  signaux: SignalDeDate[];
  copiee: string | null;
  copier: Copier;
  patientSuivant: () => void;
  /** « Copier le lien du cas » : le lien se construit au clic (jamais écrit dans l'adresse visible). */
  copierLien?: () => void;
  idTitre: string;
  avant?: ReactNode;
  /** Le secteur des montants, dit en clair (« Secteur 2 sans OPTAM · tarif opposable ») : toujours écrit (R2). */
  secteur?: string;
  /** L'adresse des repères outre-mer du moyeu, quand le médecin exerce outre-mer (le cas n'est pas coté). */
  reperesOutreMer?: string;
  /** Le calcul des dernières réponses est en route : l'ancien résultat reste, voilé, « mise à jour… ». */
  enCours?: boolean;
  /** Le calcul ne vient pas : le message, à la place du résultat, avec « Réessayer ». */
  panne?: string | null;
  relancer?: () => void;
}) {
  const H = `h${titreNiveau}` as Titre;
  const T = `h${titreNiveau + 1}` as Titre;
  const dateLisible = /^\d{4}-\d{2}-\d{2}$/.test(dateActe);
  return (
    <section className="co-res" id="co-resultat" aria-labelledby={idTitre} aria-busy={enCours}>
      <H className="co-res-titre" id={idTitre} tabIndex={-1}>Ta cotation</H>
      <p className="co-maj" aria-hidden="true">mise à jour…</p>
      {secteur && <p className="co-res-secteur">{secteur}</p>}
      {avant}
      <div className="co-res-corps">
        {panne ? (
          <div className="co-panne" role="alert">
            <p className="co-etat" data-co-repere>{panne}</p>
            <p className="co-etat-texte">Aucune cotation n'est affichée tant que le calcul ne répond pas.</p>
            {relancer && (
              <button type="button" className="co-btn co-btn-petit" onClick={relancer} data-ph="cotations_reessayer">Réessayer</button>
            )}
          </div>
        ) : (
          <Corps a={affichage} T={T} copiee={copiee} copier={copier} reperesOutreMer={reperesOutreMer} bloque={enCours} aVerifierOuvert={aVerifierOuvert} />
        )}
        <div className="co-actions">
          {affichage.texteCopie && !panne && (
            <button type="button" className="co-btn co-btn-plein" disabled={enCours} onClick={() => copier(affichage.texteCopie, 'tout', 'tout')} data-ph="cotations_copie">
              {copiee === 'tout' ? <Coche /> : <Copie />}
              <span>{copiee === 'tout' ? 'Copié' : 'Copier'}</span>
            </button>
          )}
          <button type="button" className="co-btn" onClick={patientSuivant} data-ph="cotations_patient_suivant">Patient suivant</button>
          {copierLien && (
            <button type="button" className="co-btn co-btn-discret" onClick={copierLien} data-ph="cotations_copie_lien">
              {copiee === 'lien' ? 'Lien copié' : 'Copier le lien du cas'}
            </button>
          )}
        </div>
        {dateLisible && (
          <p className="co-honnete">
            Établi d'après la NGAP et la CCAM en vigueur le {dateEnClair(dateActe)}, vérifiées le {dateEnClair(verifieLe)}. Les textes font foi{' '}; chaque ligne renvoie au sien.
            {/* § 9.iy, « le calcul passe au serveur » : la fonction ne garde ni n'écrit les réponses (serveur.ts). */}
            {' '}Tes réponses sont envoyées pour le calcul, sans être gardées.
          </p>
        )}
        <p className="co-signaler">
          <a className="co-lien" href="mailto:contact@hippodoc.fr?subject=Cotations%20%3A%20une%20erreur" data-ouvre-chat data-ph="cotations_signaler">Signaler une erreur</a>
        </p>
        {/* Les signaux de date, en dernier : ils ne se calculent qu'au montage (la date du jour), et rien ne
            doit bouger au-dessus d'eux à l'hydratation. Ils suivent la ligne qui dit les dates. */}
        {signaux.length > 0 && (
          <ul className="co-signaux" role="list">
            {signaux.map((s) => <li key={s.code + s.texte}><TexteNoue t={s.texte} /></li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
