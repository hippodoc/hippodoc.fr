/**
 * Cotations : les repères outre-mer du moyeu (src/data/cotations/drom.ts ; MIGRATION.md § 9.iy, « Repères
 * outre-mer »). Ce que la page calcule au build, sans rendu : le contrôle des montants contre leurs relevés
 * (`refusDesReperes`, qui arrête la construction), et les lignes à afficher, rangées comme le tableau du moyeu.
 * Ni le moteur ni l'îlot ne lisent ce module.
 */
import { tarifDe } from './moteur.ts';
import type { Code } from './types.ts';
import { DOCUMENT_DES_REPERES, NOTE_CCAM, NOTE_MAYOTTE, TERRITOIRES, type MontantsOutreMer, type RepereOutreMer } from '../../data/cotations/drom.ts';

export interface ReleveLu { id: string; document: string; extrait: string; version: string }

/** Les relevés de plusieurs fichiers de `outils/cotations/releves/`, par identifiant. */
export function relevesParId(...fichiers: { releves: ReleveLu[] }[]): Record<string, ReleveLu> {
  return Object.fromEntries(fichiers.flatMap((f) => f.releves.map((r) => [r.id, r])));
}

/** Un montant écrit dans une cellule de la page (« 36,00 », « 12 ») ; `null` pour tout autre texte (« (3) »). */
export function montantDeCellule(cellule: string): number | null {
  return /^\d+(?:,\d+)?$/.test(cellule) ? Number(cellule.replace(',', '.')) : null;
}

/**
 * Les cellules d'une ligne de la page, relevée « libellé | Métropole | Guadeloupe Martinique | Guyane Réunion |
 * Mayotte » : le libellé (qui peut porter lui-même un « | » : jamais ici), puis les quatre colonnes de montants.
 */
export function cellulesDuReleve(extrait: string): { libelle: string; metropole: string; outreMer: [string, string, string] } | null {
  const c = extrait.split(' | ');
  if (c.length < 5) return null;
  const [metropole, a, b, m] = c.slice(-4);
  return { libelle: c.slice(0, -4).join(' | '), metropole, outreMer: [a, b, m] };
}

const nommeLeCode = (libelle: string, code: string) => new RegExp(`(^|[^A-Z0-9])${code}([^A-Z0-9]|$)`).test(libelle);

/**
 * Les refus des repères, préfixés « cotations : outre-mer : ». Un code absent de la base, de la CCAM ou deux fois ;
 * une ligne sans relevé ; un relevé absent, d'un autre document, qui ne nomme pas le code ou n'a pas quatre colonnes
 * de montants ; une colonne Métropole qui n'est pas le tarif de la base à la date du relevé ; un montant d'ici qui
 * n'est pas celui de sa colonne (un `null` d'ici face à un montant, ou l'inverse) ; un code NGAP de la base sans
 * ligne ; une note citée qui manque.
 */
export function refusDesReperes(base: { codes: Code[] }, releves: Record<string, ReleveLu>, reperes: RepereOutreMer[]): string[] {
  const refus: string[] = [];
  const de = 'cotations : outre-mer :';
  const parCode = new Map(base.codes.map((c) => [c.code, c]));
  const vus = new Set<string>();
  const egal = (x: number | null, y: number | null) => (x === null || y === null ? x === y : Math.round(x * 100) === Math.round(y * 100));
  for (const r of reperes) {
    if (vus.has(r.code)) refus.push(`${de} ${r.code} a deux fois sa ligne`);
    vus.add(r.code);
    const c = parCode.get(r.code);
    if (!c) refus.push(`${de} ${r.code} n'est pas dans la base`);
    else if (c.nomenclature !== 'NGAP') refus.push(`${de} ${r.code} est un acte de la ${c.nomenclature} : la page d'ameli n'écrit pas son montant outre-mer`);
    if (r.releves.length === 0) refus.push(`${de} ${r.code} ne cite aucun relevé`);
    for (const id of r.releves) {
      const rel = releves[id];
      if (!rel) { refus.push(`${de} ${r.code} cite le relevé ${id}, qui n'existe pas`); continue; }
      if (rel.document !== DOCUMENT_DES_REPERES) refus.push(`${de} ${r.code} : le relevé ${id} est du document ${rel.document}, pas de ${DOCUMENT_DES_REPERES}`);
      const cellules = cellulesDuReleve(rel.extrait);
      if (!cellules) { refus.push(`${de} ${r.code} : le relevé ${id} n'a pas ses quatre colonnes de montants`); continue; }
      if (!nommeLeCode(cellules.libelle, r.code)) refus.push(`${de} ${r.code} : le relevé ${id} ne nomme pas ce code (« ${cellules.libelle.slice(0, 40)} »)`);
      const metropole = montantDeCellule(cellules.metropole);
      const tarif = c ? tarifDe(c, 's1', rel.version) : undefined;
      if (c && (metropole === null || !tarif || !egal(metropole, tarif.montant))) {
        refus.push(`${de} ${r.code} : la colonne Métropole du relevé ${id} (« ${cellules.metropole} ») n'est pas le tarif de la base (${tarif?.montant ?? 'aucun'})`);
      }
      cellules.outreMer.forEach((texte, i) => {
        const lu = montantDeCellule(texte);
        if (!egal(lu, r.montants[i])) refus.push(`${de} ${r.code} : ${TERRITOIRES[i].court}, ${r.montants[i] ?? '—'} ici, « ${texte} » dans le relevé ${id}`);
        if (lu === null && texte !== '(3)') refus.push(`${de} ${r.code} : ${TERRITOIRES[i].court}, la cellule « ${texte} » n'est ni un montant ni l'appel de la note (3)`);
      });
    }
  }
  for (const c of base.codes) if (c.nomenclature === 'NGAP' && !vus.has(c.code)) refus.push(`${de} ${c.code} est un code NGAP de la base sans repère outre-mer`);
  if (reperes.some((r) => r.montants.includes(null)) && !releves[NOTE_MAYOTTE]) refus.push(`${de} la note ${NOTE_MAYOTTE} manque`);
  if (!releves[NOTE_CCAM]) refus.push(`${de} la note ${NOTE_CCAM} manque`);
  return refus;
}

export interface LigneOutreMer { code: string; libelle: string; montants: MontantsOutreMer; unite?: string }

/** Les repères, groupe par groupe dans l'ordre du tableau du moyeu ; un groupe sans repère (la CCAM) disparaît. */
export function lignesOutreMer(
  base: { codes: Pick<Code, 'code' | 'libelle'>[] },
  tableau: { id: string; titre: string; lignes: { code: string }[] }[],
  reperes: RepereOutreMer[],
  unites: Record<string, string> = {},
): { id: string; titre: string; lignes: LigneOutreMer[] }[] {
  const libelles = new Map(base.codes.map((c) => [c.code, c.libelle]));
  const parCode = new Map(reperes.map((r) => [r.code, r]));
  return tableau
    .map((g) => ({
      id: g.id,
      titre: g.titre,
      lignes: g.lignes.flatMap((l) => {
        const r = parCode.get(l.code);
        if (!r) return [];
        return [{ code: r.code, libelle: libelles.get(r.code) ?? r.code, montants: r.montants, ...(unites[r.code] ? { unite: unites[r.code] } : {}) }];
      }),
    }))
    .filter((g) => g.lignes.length > 0);
}
