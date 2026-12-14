/**
 * Cotations (MIGRATION.md § 9.iy, « l'aide-mémoire », 14 décembre 2026) : l'aide-mémoire, à la place de la rangée « Les
 * situations à repérer ». Un bouton en tête de l'assistant (« Aide-mémoire · N cotations à penser ») ouvre un panneau :
 * à partir de 960 px, à gauche, sur les questions (le résultat, à droite, reste visible et suit chaque ajout) ; au
 * téléphone, une feuille plein écran, dont le pied dit la cotation du moment.
 *
 * Tout ce qui vaut d'y penser, par moment de la consultation (src/data/cotations/aide-memoire.ts) ; chaque ligne, sans rien
 * ouvrir : ses codes, leurs montants dans le secteur du médecin (dit en tête), la condition de chaque code (celle du
 * tableau du moyeu), « Sources » (les relevés, chargés à la demande). « Ajouter » coche l'acte (comme une situation) : la
 * ligne passe à « Ajouté » (« Annuler » la retire), la cotation se recalcule, et la ligne dit la question qui reste
 * (« Il reste à répondre : … », « Répondre » y mène). Une ligne qui n'ajoute rien (un lieu, un horaire, un adressage)
 * mène à sa question (« Répondre »), sans jamais y répondre.
 *
 * Le panneau est un `popover` natif (`role="dialog"`) : sans script, le bouton l'ouvre et « Fermer » le ferme ; Échap
 * le ferme, et le focus revient au bouton ; il passe au-dessus de tout (couche supérieure). Au téléphone, tant qu'il
 * est ouvert, la page dessous est masquée (`visibility`) et ne défile pas (cotations.css) : le clavier et les lecteurs
 * d'écran restent dans la feuille. Sans `popover` (Safari avant 17), le script l'ouvre par une classe. Le contenu est
 * dans le HTML du build.
 *
 * Mesure : `cotations_memo` (bouton), `cotations_memo_ouvert` (événement), `cotations_memo_fermer`, chaque ligne
 * `cotations_situation_<id>` (une situation, série continue) ou `cotations_memo_<id>`, `cotations_memo_annuler`,
 * `cotations_memo_question`, `cotations_memo_voir`, et `cotations_sources` ; les événements des lignes sont dans
 * `evenementsDeLaLigne` (src/lib/cotations/aide-memoire.ts). Une ligne `sansMesure` (elle dit l'âge) porte
 * `ph-no-capture` et n'émet rien. Aucun montant dans un attribut ; la racine de l'îlot est `ph-sensitive`.
 */
import { useEffect, useRef, useState } from 'react';
import type { Affichage } from '@/lib/cotations/presentation';
import { codesDeLaBarre } from '@/lib/cotations/presentation';
import type { Question, Reponses, Valeur } from '@/lib/cotations/types';
import {
  ajoutable, bornesDuSecteur, compteDesLignes, estAjoutee, montantDuSecteur, phDeLaLigne, questionDeLaLigne, type AideMemoire as Donnees, type LigneIlot,
} from '@/lib/cotations/aide-memoire';
import { TEXTES_AIDE_MEMOIRE as T } from '@/data/cotations/aide-memoire';
import { euros, Sources, titreDEtat } from './Resultat';
import { TexteNoue } from './TexteNoue';

/** Le `popover` natif est-il là ? (Lu au clic seulement : jamais au rendu.) */
const avecPopover = () => typeof HTMLElement !== 'undefined' && 'togglePopover' in HTMLElement.prototype;

/** Les attributs du popover : React 18 ne les connaît pas, ils passent tels quels (en minuscules). */
const attrs = (a: Record<string, string>) => a as Record<string, string>;

const Coche = () => (
  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10.5l4 4 8-9" />
  </svg>
);

function Montant({ valeur, autre, unite, secteur }: { valeur: number | null; autre: number | null; unite?: string; secteur: string }) {
  if (valeur === null) return <span className="co-memo-montant co-memo-sans">{autre === null ? T.sansTarif : T.sansTarifEn(secteur === 's1' ? '1' : '2')}</span>;
  return <span className="co-memo-montant">{euros(valeur)}{unite ? ` ${unite}` : ''}</span>;
}

function Ligne({ l, reponses, secteur, utiles, questions, reste, ajouter, annuler, repondre }: {
  l: LigneIlot;
  reponses: Reponses;
  secteur: string;
  utiles: readonly string[];
  questions: Map<string, Question>;
  /** La question qui reste à cette ligne, après « Ajouter » (le serveur la dit) ; `undefined` : rien de connu. */
  reste: string | null | undefined;
  ajouter: (l: LigneIlot) => void;
  annuler: (l: LigneIlot) => void;
  /** `l` : l'appui sur la ligne elle-même (mesuré) ; `null` : « Il reste à répondre » (l'ajout est déjà mesuré). */
  repondre: (l: LigneIlot | null, question: string) => void;
}) {
  const ajoutee = estAjoutee(reponses, l);
  const peutAjouter = ajoutable(l);
  const versQuestion = peutAjouter ? null : questionDeLaLigne(l, utiles);
  const ph = phDeLaLigne(l);
  const bornes = l.resume ? bornesDuSecteur(l.resume, secteur) : null;
  const condition = l.resume ? l.resume.condition : null;
  const resteVisible = ajoutee && reste && utiles.includes(reste) ? questions.get(reste) : undefined;
  return (
    <li className="co-memo-ligne" data-ajoutee={ajoutee ? '' : undefined}>
      <div className="co-memo-ligne-tete">
        <p className="co-memo-libelle"><TexteNoue t={l.libelle} /></p>
        {peutAjouter ? (
          <span className="co-memo-geste">
            {ajoutee && (
              <span className="co-memo-ajoute">
                <Coche />
                {T.ajoute}
              </span>
            )}
            <button
              type="button"
              className={`co-memo-bouton${ajoutee ? ' co-memo-annuler' : ''}${l.sansMesure ? ' ph-no-capture' : ''}`}
              onClick={() => (ajoutee ? annuler(l) : ajouter(l))}
              data-ph={ajoutee ? 'cotations_memo_annuler' : ph}
            >
              {ajoutee ? T.annuler : T.ajouter}
              <span className="co-sr"> : {l.libelle}</span>
            </button>
          </span>
        ) : (
          <span className="co-memo-geste">
            <button
              type="button"
              className={`co-memo-bouton co-memo-repondre${l.sansMesure ? ' ph-no-capture' : ''}`}
              disabled={versQuestion === null}
              onClick={() => versQuestion && repondre(l, versQuestion)}
              data-ph={ph}
            >
              {T.repondre}
              <span className="co-sr"> : {l.libelle}</span>
            </button>
          </span>
        )}
      </div>
      {l.resume ? (
        <div className="co-memo-codes co-memo-resume">
          <p className="co-memo-code">
            <span className="co-jeton">{T.nCodes(l.resume.codes.length)}</span>
            {bornes ? (
              <span className="co-memo-montant">{bornes[0] === bornes[1] ? euros(bornes[0]) : T.deA(euros(bornes[0]), euros(bornes[1]))}</span>
            ) : (
              <span className="co-memo-montant co-memo-sans">{T.sansTarif}</span>
            )}
          </p>
          <p className="co-memo-liste-codes">{l.resume.codes.join(', ')}</p>
          <p className="co-memo-condition"><TexteNoue t={condition ?? T.conditionsAuxSources} /></p>
        </div>
      ) : (
        <ul className="co-memo-codes" role="list">
          {l.codes.map((c) => (
            <li key={c.code}>
              <p className="co-memo-code">
                <span className="co-jeton">{c.code}</span>
                <Montant valeur={montantDuSecteur(c, secteur)} autre={montantDuSecteur(c, secteur === 's1' ? 's2' : 's1')} unite={c.unite} secteur={secteur} />
              </p>
              {c.libelle && <p className="co-memo-condition co-memo-ccam"><TexteNoue t={c.libelle} /></p>}
              <p className="co-memo-condition"><TexteNoue t={c.condition} /></p>
            </li>
          ))}
        </ul>
      )}
      <Sources ids={l.releves} />
      {!peutAjouter && versQuestion === null && <p className="co-memo-note">{T.pasDeQuestion}</p>}
      {resteVisible && (
        <p className="co-memo-reste">
          <span>{T.reste} <TexteNoue t={resteVisible.libelle} /></span>
          <button type="button" className="co-memo-bouton co-memo-repondre" onClick={() => repondre(null, resteVisible.id)} data-ph="cotations_memo_question">
            {T.repondre}
          </button>
        </p>
      )}
    </li>
  );
}

export function AideMemoire({ donnees, nom, Titre, reponses, secteur, secteurEnClair, utiles, questions, restes, affichage, enCours, panne, ajouter, annuler, repondre, voir, ouvert: signalerOuvert }: {
  donnees: Donnees;
  nom: string;
  Titre: 'h2' | 'h3';
  reponses: Reponses;
  secteur: Valeur | undefined;
  secteurEnClair: string;
  utiles: readonly string[];
  questions: Map<string, Question>;
  /** Par ligne ajoutée : la question qui lui reste (le serveur la dit). */
  restes: Record<string, string | null>;
  affichage: Affichage;
  enCours: boolean;
  panne: string | null;
  ajouter: (l: LigneIlot) => void;
  annuler: (l: LigneIlot) => void;
  /** Mène à une question (le panneau se ferme avant). */
  repondre: (l: LigneIlot | null, question: string) => void;
  /** « Voir ma cotation » (le panneau se ferme avant). */
  voir: () => void;
  /** Le panneau vient de s'ouvrir. */
  ouvert: () => void;
}) {
  const panneau = useRef<HTMLDivElement>(null);
  const fermer = useRef<HTMLButtonElement>(null);
  /** Sans `popover` natif, l'état ouvert par une classe. */
  const [repli, setRepli] = useState(false);
  const id = `${nom}-memo`;
  const idTitre = `${nom}-memo-titre`;
  const n = compteDesLignes(donnees);
  const s = secteur === 's1' ? 's1' : 's2';
  const G = Titre === 'h2' ? 'h3' : 'h4';

  // L'ouverture (par le bouton natif ou par la classe) : le focus va à « Fermer », l'événement part.
  useEffect(() => {
    const el = panneau.current;
    if (!el) return;
    const surBascule = (e: Event) => {
      if ((e as Event & { newState?: string }).newState === 'open') {
        fermer.current?.focus();
        signalerOuvert();
      }
    };
    el.addEventListener('toggle', surBascule);
    return () => el.removeEventListener('toggle', surBascule);
  }, [signalerOuvert]);

  const cacher = () => {
    const el = panneau.current;
    if (el && avecPopover()) {
      try {
        el.hidePopover();
      } catch {
        /* déjà fermé */
      }
    }
    setRepli(false);
  };

  const etat = panne ? 'Calcul indisponible' : titreDEtat(affichage);

  if (n === 0) return null;
  return (
    <div className="co-memo-hote">
      <button
        type="button"
        className="co-memo-ouvrir"
        {...attrs({ popovertarget: id })}
        aria-haspopup="dialog"
        onClick={() => {
          if (avecPopover()) return;
          setRepli((x) => {
            if (!x) window.setTimeout(() => (fermer.current?.focus(), signalerOuvert()), 0);
            return !x;
          });
        }}
        data-ph="cotations_memo"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="3" width="12" height="15" rx="2.2" />
          <path d="M7.5 3V2h5v1M7.5 8.5h5M7.5 11.5h5M7.5 14.5h3" />
        </svg>
        <span>
          <span className="co-memo-ouvrir-titre">{T.titre}</span> <span className="co-memo-ouvrir-compte">· {T.bouton(n)}</span>
        </span>
      </button>
      <div
        ref={panneau}
        id={id}
        className={repli ? 'co-memo co-memo-repli' : 'co-memo'}
        {...attrs({ popover: 'auto' })}
        role="dialog"
        aria-labelledby={idTitre}
      >
        <div className="co-memo-tete">
          <div>
            <Titre className="co-memo-titre" id={idTitre}>{T.titre}</Titre>
            <p className="co-memo-chapo">{T.chapo}</p>
            <p className="co-memo-secteur">{secteurEnClair}</p>
          </div>
          <button
            ref={fermer}
            type="button"
            className="co-memo-fermer"
            {...attrs({ popovertarget: id, popovertargetaction: 'hide' })}
            onClick={() => {
              if (!avecPopover()) setRepli(false);
            }}
            data-ph="cotations_memo_fermer"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" /></svg>
            <span>{T.fermer}</span>
          </button>
        </div>
        <div className="co-memo-corps">
          {donnees.map((g) => (
            <section className="co-memo-groupe" key={g.id} aria-labelledby={`${nom}-memo-${g.id}`}>
              <G className="co-memo-groupe-titre" id={`${nom}-memo-${g.id}`}>{g.titre}</G>
              <ul className="co-memo-lignes" role="list">
                {g.lignes.map((l) => (
                  <Ligne
                    key={l.id}
                    l={l}
                    reponses={reponses}
                    secteur={s}
                    utiles={utiles}
                    questions={questions}
                    reste={restes[l.id]}
                    ajouter={ajouter}
                    annuler={annuler}
                    repondre={(ligne, q) => {
                      cacher();
                      repondre(ligne, q);
                    }}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="co-memo-pied" data-attente={enCours && !panne ? '' : undefined}>
          <p className="co-memo-pied-texte">
            <span className="co-memo-pied-titre">{T.pied}</span>
            {etat === null ? (
              <>
                <span className="co-memo-pied-codes">{codesDeLaBarre(affichage)}</span>
                <span className="co-memo-pied-total">{euros(affichage.total)}</span>
              </>
            ) : (
              <span className="co-memo-pied-codes">{etat}</span>
            )}
          </p>
          <button
            type="button"
            className="co-btn co-btn-petit"
            onClick={() => {
              cacher();
              voir();
            }}
            data-ph="cotations_memo_voir"
          >
            {T.voir}
          </button>
        </div>
      </div>
    </div>
  );
}
