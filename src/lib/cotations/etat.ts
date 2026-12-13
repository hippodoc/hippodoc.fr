/**
 * Cotations (plan 2, tâche 3) : l'état de l'assistant « Ma consultation ». Les réponses du médecin
 * (`Reponses`, celles que lit le moteur) et leur adresse partageable, « Patient suivant », et le compte
 * des appuis depuis les réglages de départ (carte, § 5 : « trois appuis au plus »).
 * Plan : docs/superpowers/plans/2026-12-13-cotations-assistant.md (tâche 3, « Review Focus » 1) ;
 * conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6).
 *
 * TypeScript pur, sans DOM ni horloge : l'îlot lit `location.search`, écrit l'adresse, et seul lui touche à
 * `localStorage` (`SECTEUR_RETENU`), après le montage.
 *
 * L'adresse ne porte que les réponses valides qui diffèrent du défaut, dans l'ordre des questions :
 * `?dateActe=2026-03-02&lieu=domicile&garde=oui&actes=ecg,frottis&distanceAller=12`. Oui-non : « oui »,
 * « non » ; une liste d'actes : séparée par des virgules ; un nombre : en chiffres. En la relisant, tout ce
 * qui n'est pas une réponse valide d'une question de la base (question inconnue, option renommée, acte
 * retiré, date qui n'existe pas, nombre hors bornes) est ignoré : la question garde son défaut, qui
 * n'ajoute jamais d'argent.
 */
import { estDate, Q_DATE_ACTE, Q_SECTEUR, questionsUtiles, reponsesEffectives, reponseValide } from './moteur.ts';
import { jourDeLaDate } from './dates.ts';
import type { Base, Iso, Question, Reponses, Valeur } from './types.ts';

/** Ce que « Patient suivant » garde : le contexte de la séance (où, quand, de garde, secteur). */
export const CONTEXTE: readonly string[] = [Q_DATE_ACTE, 'territoire', 'lieu', 'jour', 'heure', 'garde', Q_SECTEUR, 'zoneMontagne'];

const Q_JOUR = 'jour';

/** La clé de `localStorage` où l'îlot retient le secteur du médecin (ou du remplacé). */
export const SECTEUR_RETENU = 'hippodoc.cotations.secteur';

/** Deux valeurs égales ; deux listes : mêmes éléments, sans ordre (comme `egal` des conditions). */
function egales(a: Valeur, b: Valeur): boolean {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    const tri = (l: string[]) => JSON.stringify([...l].sort());
    return tri(a) === tri(b);
  }
  return a === b;
}

/** La réponse si elle est valide et diffère du défaut, sinon `undefined`. */
function retenue(q: Question, v: Valeur | undefined): Valeur | undefined {
  const valide = reponseValide(q, v);
  return valide === undefined || egales(valide, q.defaut) ? undefined : valide;
}

function ecrire(v: Valeur): string {
  if (typeof v === 'boolean') return v ? 'oui' : 'non';
  if (Array.isArray(v)) return v.map(encodeURIComponent).join(',');
  return encodeURIComponent(String(v));
}

function lire(q: Question, texte: string): Valeur | undefined {
  switch (q.type) {
    case 'oui-non':
      return texte === 'oui' ? true : texte === 'non' ? false : undefined;
    case 'nombre':
      return /^-?\d+$/.test(texte) ? Number(texte) : undefined;
    case 'actes':
      return texte.split(',').filter((x) => x !== '');
    default:
      return texte;
  }
}

/**
 * Les réponses d'une adresse (`location.search`, avec ou sans « ? ») : seulement les réponses valides
 * d'une question de la base qui diffèrent de son défaut ; une question écrite deux fois : la première.
 */
export function depuisAdresse(base: Pick<Base, 'questions'>, recherche: string): Reponses {
  const params = new URLSearchParams(recherche);
  const reponses: Reponses = {};
  for (const q of base.questions) {
    const texte = params.get(q.id);
    if (texte === null) continue;
    const lue = lire(q, texte);
    // `jour` se relit même à son défaut : un lien ne l'écrit que quand il n'est pas celui de sa date.
    const v = lue === undefined ? undefined : q.id === Q_JOUR ? reponseValide(q, lue) : retenue(q, lue);
    if (v !== undefined) reponses[q.id] = v;
  }
  return reponses;
}

/**
 * L'adresse des réponses : « » quand rien ne diffère des défauts, sinon « ?… » (à poser après le chemin
 * de la page). La date de l'acte ne s'écrit pas quand elle est `aujourdhui` (un rechargement n'est pas un
 * lien) ; quand elle s'écrit, `jour` s'écrit s'il n'est pas celui que la date donne (`jourDeLaDate`), même
 * à son défaut (« du lundi au vendredi » un dimanche), et `depuisAdresse` le relit tel quel. `depuisAdresse(base, versAdresse(base, r))` redonne `r` sans ses défauts ni ses réponses
 * invalides.
 */
export function versAdresse(base: Pick<Base, 'questions'>, reponses: Reponses, aujourdhui?: Iso): string {
  const morceaux: string[] = [];
  const date = reponses[Q_DATE_ACTE];
  const dateEcrite = estDate(date) && date !== aujourdhui;
  for (const q of base.questions) {
    let v = retenue(q, reponses[q.id]);
    if (q.id === Q_DATE_ACTE && !dateEcrite) v = undefined;
    if (q.id === Q_JOUR && dateEcrite) {
      // Le lien porte sa date : le jour s'écrit s'il n'est pas celui que cette date donne (même au défaut).
      const jour = reponseValide(q, reponses[q.id]) ?? q.defaut;
      v = jour === jourDeLaDate(date as Iso) ? undefined : jour;
    }
    if (v !== undefined) morceaux.push(`${encodeURIComponent(q.id)}=${ecrire(v)}`);
  }
  return morceaux.length === 0 ? '' : `?${morceaux.join('&')}`;
}

/**
 * Le lien du cas, construit au clic sur « Copier le lien du cas » (relecture finale, I1 : l'îlot n'écrit plus
 * les réponses dans l'adresse visible) : le moyeu et `versAdresse`, sur l'origine de la page.
 */
export function lienDuCas(origine: string, base: Pick<Base, 'questions'>, reponses: Reponses, aujourdhui?: Iso): string {
  return `${origine}/outils/cotations${versAdresse(base, reponses, aujourdhui)}`;
}

/** « Patient suivant » : le contexte reste (`CONTEXTE`), le patient et les actes s'effacent. */
export function patientSuivant(reponses: Reponses): Reponses {
  const gardees: Reponses = {};
  for (const id of CONTEXTE) {
    const v = reponses[id];
    if (v !== undefined) gardees[id] = Array.isArray(v) ? [...v] : v;
  }
  return gardees;
}

/**
 * Les appuis depuis les réglages de départ (carte, § 5) : parmi les questions utiles, les réponses qui
 * diffèrent du défaut, plus un par acte coché. La date de l'acte ne compte pas (l'îlot la pré-remplit),
 * ni une réponse restée sur une question cachée.
 */
export function appuisDepuisLesDefauts(base: Omit<Base, 'releves'>, reponses: Reponses): number {
  // Le moteur ne lit jamais `releves` : la base de l'îlot (`moteur.json`) lui suffit.
  const complete = base as Base;
  const effectives = reponsesEffectives(complete, reponses);
  let appuis = 0;
  for (const q of questionsUtiles(complete, reponses)) {
    if (q.id === Q_DATE_ACTE) continue;
    const v = effectives[q.id];
    if (q.type === 'actes') appuis += Array.isArray(v) ? v.length : 0;
    else if (v !== undefined && !egales(v, q.defaut)) appuis++;
  }
  return appuis;
}
