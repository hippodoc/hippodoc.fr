/**
 * Cotations (MIGRATION.md § 9.iy, « l'aide-mémoire », 14 décembre 2026) : l'aide-mémoire calculé à la construction,
 * côté serveur seulement (le greffon `gardeDeLaBase` le sert à l'îlot sous `virtual:cotations/aide-memoire`, et le rendu
 * du build l'écrit dans la page, dans un <script type="application/json"> : jamais dans un attribut, où l'autocapture
 * lirait ses montants ; jamais dans un morceau JS : il cite des relevés).
 *
 * - `refusDeLAideMemoire` : la garde de la construction (comme `refusDuMoyeu`). Une ligne sans code, un code absent de
 *   la base ou du tableau du moyeu, un relevé cité par la condition d'un code qui n'existe pas, une action qui vise un
 *   acte, une situation ou une question inconnus, un identifiant en double ou qui n'est pas neutre, un acte de la base ou
 *   une situation sans ligne : la page s'arrête.
 * - `aideMemoireDeLaBase` : ce que l'îlot reçoit, pour la date de la construction (montants en vigueur ce jour-là, par
 *   secteur). Sur une page d'acte, seules les lignes qui, ajoutées à son acte, donnent une cotation ou une réponse à
 *   compléter (jamais un hors champ) et qui ajoutent quelque chose à la page ; les lignes qui mènent à une question
 *   restent.
 *
 * Les conditions ne s'écrivent pas ici : celle de chaque code est la ligne du tableau du moyeu (`TABLEAU`), avec ses
 * relevés. Une ligne de plus de `MAX_CODES_DETAILLES` codes prend la condition commune de ses codes, ou aucune (« voir les
 * sources ») quand elles diffèrent : jamais un résumé écrit à la main.
 */
import { coter, tarifDe } from './moteur.ts';
import { presenter } from './presentation.ts';
import type { Base, Code, Iso, Reponses } from './types.ts';
import type { AideMemoire, CodeDeLaLigne, LigneIlot, ResumeDeLaLigne } from './aide-memoire.ts';
import { actesDeLaLigne, avecLaLigne } from './aide-memoire.ts';
import { MAX_CODES_DETAILLES, type GroupeDeLAideMemoire, type LigneDeLAideMemoire } from '../../data/cotations/aide-memoire.ts';
import type { Situation } from '../../data/cotations/situations.ts';
import { codesDesActes } from './recherche.ts';

type BaseMoteur = Omit<Base, 'releves'>;
interface LigneDuTableau { code: string; condition: string; releves: string[] }
interface GroupeDuTableau { lignes: LigneDuTableau[] }

/** Les identifiants des lignes qui mènent à une question : neutres (un code, un lieu, un contexte), jamais un mot clinique. */
const NEUTRE = /^[a-z0-9-]+$/;

/** Les refus de l'aide-mémoire, préfixés « cotations : aide-mémoire : ». La page s'arrête s'il y en a un. */
export function refusDeLAideMemoire(
  base: Pick<BaseMoteur, 'codes' | 'questions'>,
  releves: Record<string, unknown>,
  tableau: GroupeDuTableau[],
  situations: Pick<Situation, 'id' | 'reponses' | 'question'>[],
  groupes: GroupeDeLAideMemoire[],
): string[] {
  const de = 'cotations : aide-mémoire :';
  const refus: string[] = [];
  const codes = new Set(base.codes.map((c) => c.code));
  const duTableau = new Map(tableau.flatMap((g) => g.lignes).map((l) => [l.code, l]));
  const questions = new Map(base.questions.map((q) => [q.id, q]));
  const actes = new Set((base.questions.find((q) => q.type === 'actes')?.options ?? []).map((o) => o.valeur));
  const parSituation = new Map(situations.map((s) => [s.id, s]));
  const vues = new Set<string>();
  const actesVus = new Set<string>();
  const situationsVues = new Set<string>();
  if (groupes.length === 0) refus.push(`${de} aucun groupe`);
  for (const g of groupes) {
    if (g.lignes.length === 0) refus.push(`${de} le groupe ${g.id} n'a aucune ligne`);
    for (const l of g.lignes) {
      const ici = `${de} ${l.id} :`;
      if (vues.has(l.id)) refus.push(`${ici} identifiant en double`);
      vues.add(l.id);
      if (!NEUTRE.test(l.id)) refus.push(`${ici} identifiant qui n'est pas neutre`);
      if (l.codes.length === 0) refus.push(`${ici} aucun code`);
      if (new Set(l.codes).size !== l.codes.length) refus.push(`${ici} un code en double`);
      for (const c of l.codes) {
        if (!codes.has(c)) refus.push(`${ici} ${c} n'est pas dans la base`);
        const t = duTableau.get(c);
        if (!t) refus.push(`${ici} ${c} n'a pas de ligne au tableau du moyeu (sa condition)`);
        else {
          if (t.releves.length === 0) refus.push(`${ici} la condition de ${c} ne cite aucun relevé`);
          for (const r of t.releves) if (!(r in releves)) refus.push(`${ici} la condition de ${c} cite le relevé ${r}, qui n'existe pas`);
        }
      }
      const a = l.action;
      if ('situation' in a) {
        const s = parSituation.get(a.situation);
        if (!s) refus.push(`${ici} la situation ${a.situation} n'existe pas`);
        if (l.id !== a.situation) refus.push(`${ici} une ligne de situation porte l'identifiant de sa situation (${a.situation})`);
        if (l.libelle !== undefined) refus.push(`${ici} une ligne de situation reprend le libellé de sa situation`);
        situationsVues.add(a.situation);
        for (const x of s && Array.isArray(s.reponses.actes) ? s.reponses.actes : []) actesVus.add(x);
      } else {
        if (!l.libelle) refus.push(`${ici} sans libellé`);
        if (parSituation.has(l.id)) refus.push(`${ici} l'identifiant d'une situation, sur une ligne qui n'en est pas une`);
        if ('acte' in a) {
          if (!actes.has(a.acte)) refus.push(`${ici} l'acte ${a.acte} n'est pas dans la base`);
          if (l.id !== a.acte) refus.push(`${ici} une ligne d'acte porte la valeur de son acte (${a.acte})`);
          actesVus.add(a.acte);
        } else {
          if (!questions.has(a.question)) refus.push(`${ici} la question ${a.question} n'est pas dans la base`);
          if (a.repli !== undefined && !questions.has(a.repli)) refus.push(`${ici} la question ${a.repli} n'est pas dans la base`);
          if (actes.has(l.id)) refus.push(`${ici} la valeur d'un acte, sur une ligne qui n'en coche pas`);
        }
      }
    }
  }
  // Tout ce qui vaut d'y penser : chaque acte de la base et chaque situation a sa ligne.
  for (const x of actes) if (!actesVus.has(x)) refus.push(`${de} l'acte ${x} est dans la base et n'a aucune ligne`);
  for (const s of situations) if (!situationsVues.has(s.id)) refus.push(`${de} la situation ${s.id} n'a aucune ligne`);
  return refus;
}

const bornes = (valeurs: (number | null)[]): [number, number] | null => {
  const v = valeurs.filter((x): x is number => x !== null);
  return v.length === 0 ? null : [Math.min(...v), Math.max(...v)];
};

/** Les réponses qu'« Ajouter » pose, la demande au serveur, la question d'une ligne sans acte. */
function actionDeLaLigne(
  l: LigneDeLAideMemoire,
  situations: Map<string, Situation>,
  codesDActes: Record<string, string[]>,
): Pick<LigneIlot, 'sorte' | 'reponses' | 'demande' | 'question' | 'repli' | 'libelle'> {
  const a = l.action;
  if ('situation' in a) {
    const s = situations.get(a.situation) as Situation;
    const sesActes = Array.isArray(s.reponses.actes) ? s.reponses.actes : [];
    return {
      sorte: 'situation',
      libelle: s.libelle,
      reponses: s.reponses,
      demande: { codes: s.codes, ...(s.question ? { question: s.question } : {}), ...(sesActes.length > 0 ? { actes: sesActes } : {}) },
      ...(sesActes.length === 0 && s.question ? { question: s.question } : {}),
    };
  }
  if ('acte' in a) {
    return { sorte: 'acte', libelle: l.libelle as string, reponses: { actes: [a.acte] }, demande: { codes: codesDActes[a.acte] ?? l.codes, actes: [a.acte] } };
  }
  return { sorte: 'question', libelle: l.libelle as string, reponses: {}, demande: { codes: l.codes, question: a.question }, question: a.question, ...(a.repli ? { repli: a.repli } : {}) };
}

/** La ligne est-elle déjà toute dite par les réponses de la page (son acte) ? */
const dejaDite = (reponses: Reponses, r: Reponses) =>
  Object.keys(r).length > 0 && Object.entries(r).every(([id, v]) => [v].flat().every((x) => [reponses[id]].flat().includes(x)));

/**
 * L'aide-mémoire que l'îlot reçoit, le jour `date` (les montants en vigueur ce jour-là). `preRempli` : les réponses d'une
 * page d'acte (voir l'en-tête) ; absent, le moyeu : toutes les lignes. Une ligne dont un code n'est pas dans la base n'est
 * pas rendue (garde fermée : base vide, aucune ligne).
 */
export function aideMemoireDeLaBase(
  base: BaseMoteur,
  { tableau, situations, groupes, unites = {}, date, preRempli }: {
    tableau: GroupeDuTableau[];
    situations: Situation[];
    groupes: GroupeDeLAideMemoire[];
    unites?: Record<string, string>;
    date: Iso;
    preRempli?: Reponses;
  },
): AideMemoire {
  const codes = new Map<string, Code>(base.codes.map((c) => [c.code, c]));
  const duTableau = new Map(tableau.flatMap((g) => g.lignes).map((l) => [l.code, l]));
  const parSituation = new Map(situations.map((s) => [s.id, s]));
  const codesDActes = codesDesActes(base);
  const resultat: AideMemoire = [];
  for (const g of groupes) {
    const lignes: LigneIlot[] = [];
    for (const l of g.lignes) {
      if (!l.codes.every((c) => codes.has(c) && duTableau.has(c))) continue;
      if ('situation' in l.action && !parSituation.has(l.action.situation)) continue;
      const action = actionDeLaLigne(l, parSituation, codesDActes);
      if (preRempli && actesDeLaLigne(action).length > 0) {
        if (dejaDite(preRempli, action.reponses)) continue;
        const etat = presenter(base, coter(base as Base, avecLaLigne({ ...preRempli, dateActe: date }, action))).etat;
        if (etat !== 'cotation' && etat !== 'a-completer') continue;
      }
      const ccam = l.codes.filter((c) => codes.get(c)?.nomenclature === 'CCAM').length;
      const detail: CodeDeLaLigne[] = l.codes.map((c) => {
        const code = codes.get(c) as Code;
        const t = duTableau.get(c) as LigneDuTableau;
        const libelle = l.codes.length > 1 && ccam > 1 && code.nomenclature === 'CCAM' ? code.libelle : undefined;
        return {
          code: c,
          s1: tarifDe(code, 's1', date)?.montant ?? null,
          s2: tarifDe(code, 's2', date)?.montant ?? null,
          ...(unites[c] ? { unite: unites[c] } : {}),
          ...(libelle ? { libelle } : {}),
          condition: t.condition,
        };
      });
      const releves = [...new Set(l.codes.flatMap((c) => duTableau.get(c)?.releves ?? []))];
      let resume: ResumeDeLaLigne | undefined;
      if (detail.length > MAX_CODES_DETAILLES) {
        const conditions = new Set(detail.map((d) => d.condition));
        resume = {
          codes: detail.map((d) => d.code),
          s1: bornes(detail.map((d) => d.s1)),
          s2: bornes(detail.map((d) => d.s2)),
          condition: conditions.size === 1 ? detail[0].condition : null,
        };
      }
      lignes.push({
        id: l.id,
        ...action,
        ...(l.sansMesure ? { sansMesure: true as const } : {}),
        codes: resume ? [] : detail,
        ...(resume ? { resume } : {}),
        releves,
      });
    }
    if (lignes.length > 0) resultat.push({ id: g.id, titre: g.titre, lignes });
  }
  return resultat;
}
