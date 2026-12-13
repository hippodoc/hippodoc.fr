/**
 * Cotations (plan 2, tâche 6) : ce que le moyeu `/outils/cotations` calcule au build, sans rendu. Le
 * tableau des codes (depuis la base, avec les conditions de `src/data/cotations/moyeu.ts`), le contrôle
 * de ces conditions, « Ce qui a changé », « Relu par ». Aucune horloge : la date du tableau est passée
 * par la page (la date de la construction, comme celle de l'îlot).
 */
import { COURANTS_MINIMUM } from './publication.ts';
import { AUTEURS, SITE_URL } from '../site.ts';
import { enVigueur, tarifDe } from './moteur.ts';
import type { Code, Iso, Tarif } from './types.ts';

export interface GroupeSource { id: string; titre: string; lignes: { code: string; condition: string; releves: string[] }[] }

/**
 * Les refus du tableau, préfixés « cotations : moyeu : » : un code de la base sans ligne, une ligne dont le
 * code n'est pas dans la base ou qui revient deux fois, une ligne sans relevé, un relevé cité qui n'existe
 * pas. La page s'arrête s'il y en a un.
 */
export function refusDuMoyeu(base: { codes: Pick<Code, 'code'>[] }, releves: Record<string, unknown>, tableau: GroupeSource[]): string[] {
  const refus: string[] = [];
  const dansLaBase = new Set(base.codes.map((c) => c.code));
  const vus = new Set<string>();
  for (const l of tableau.flatMap((g) => g.lignes)) {
    if (vus.has(l.code)) refus.push(`cotations : moyeu : ${l.code} a deux fois sa ligne`);
    vus.add(l.code);
    if (!dansLaBase.has(l.code)) refus.push(`cotations : moyeu : ${l.code} a une ligne mais n'est pas dans la base`);
    if (l.releves.length === 0) refus.push(`cotations : moyeu : la condition de ${l.code} ne cite aucun relevé`);
    for (const id of l.releves) if (!(id in releves)) refus.push(`cotations : moyeu : la condition de ${l.code} cite le relevé ${id}, qui n'existe pas`);
  }
  for (const c of dansLaBase) if (!vus.has(c)) refus.push(`cotations : moyeu : ${c} est dans la base et n'a aucune ligne au tableau`);
  return refus;
}

export interface TarifAffiche { secteur?: 'S1' | 'S2'; montant: number; depuis: Iso }
export interface TarifsAffiches { lignes: TarifAffiche[]; suivants: { montant: number; depuis: Iso; prevu: boolean }[] }

/**
 * Ce que la colonne « Tarif » montre le jour `date` : un montant quand les deux secteurs paient pareil,
 * sinon un par secteur (S1, S2), le secteur 1 seul quand le S2 n'a pas de tarif (MIS, PIV, MOP), rien
 * quand le code n'en a aucun (JKGD004). `suivants` : les tarifs qui commencent après `date`, prévus ou
 * déjà publiés.
 */
export function tarifsAffiches(c: Code, date: Iso): TarifsAffiches {
  const s1 = tarifDe(c, 's1', date);
  const s2 = tarifDe(c, 's2', date);
  const ligne = (t: Tarif, secteur?: 'S1' | 'S2'): TarifAffiche => (secteur ? { secteur, montant: t.montant, depuis: t.depuis } : { montant: t.montant, depuis: t.depuis });
  let lignes: TarifAffiche[] = [];
  if (s1 && s2 && s1.montant === s2.montant && s1.depuis === s2.depuis) lignes = [ligne(s1)];
  else lignes = [...(s1 ? [ligne(s1, 'S1')] : []), ...(s2 ? [ligne(s2, 'S2')] : [])];
  const suivants = c.tarifs
    .filter((t) => t.depuis > date && !enVigueur(t, date))
    .sort((a, b) => (a.depuis < b.depuis ? -1 : a.depuis > b.depuis ? 1 : 0))
    .map((t) => ({ montant: t.montant, depuis: t.depuis, prevu: t.statut === 'prevue' }));
  return { lignes, suivants };
}

/**
 * Les tarifs que le tableau du moyeu montre en vigueur le jour `date` et qui ont commencé après `derniereMiseAJour`
 * (`COTATIONS_LAST_UPDATED_ISO`), rangés par date d'effet (plan 3, tâche 1) : la page a changé sans que son `lastmod` ni
 * son `dateModified` ne le disent. `verify-site.mjs` en fait un avertissement : relever la date et écrire le changement
 * dans « Ce qui a changé ». Les tarifs à venir (« suivants ») n'y entrent pas : ils s'affichent dès qu'ils sont dans la base.
 */
export function tarifsPlusRecentsQueLaPage(base: { codes: Code[] }, derniereMiseAJour: Iso, date: Iso): { depuis: Iso; codes: string[] }[] {
  const parDate = new Map<Iso, Set<string>>();
  for (const c of base.codes) {
    for (const t of tarifsAffiches(c, date).lignes) {
      if (t.depuis > derniereMiseAJour) (parDate.get(t.depuis) ?? parDate.set(t.depuis, new Set()).get(t.depuis))?.add(c.code);
    }
  }
  return [...parDate].sort(([a], [b]) => (a < b ? -1 : 1)).map(([depuis, codes]) => ({ depuis, codes: [...codes].sort() }));
}

export interface LigneAffichee { code: string; nomenclature: string; libelle: string; condition: string; releves: string[]; ancre: string; tarifs: TarifsAffiches; unite?: string }

/** Le tableau, groupe par groupe, dans l'ordre de `tableau`, au jour `date`. */
export function lignesDuTableau(
  base: { codes: Code[] },
  tableau: GroupeSource[],
  date: Iso,
  unites: Record<string, string> = { IK: 'le km', IKM: 'le km' },
): { id: string; titre: string; lignes: LigneAffichee[] }[] {
  const parCode = new Map(base.codes.map((c) => [c.code, c]));
  return tableau.map((g) => ({
    id: g.id,
    titre: g.titre,
    lignes: g.lignes.map((l) => {
      const c = parCode.get(l.code);
      if (!c) throw new Error(`cotations : moyeu : ${l.code} n'est pas dans la base`);
      return {
        code: c.code,
        nomenclature: c.nomenclature,
        libelle: c.libelle,
        condition: l.condition,
        releves: l.releves,
        ancre: `code-${c.code.toLowerCase()}`,
        tarifs: tarifsAffiches(c, date),
        ...(unites[c.code] ? { unite: unites[c.code] } : {}),
      };
    }),
  }));
}

/** La date d'effet la plus fréquente des tarifs affichés : le chapô la dit une fois, une ligne qui diffère dit la sienne. */
export function dateCommune(lignes: Pick<LigneAffichee, 'tarifs'>[]): Iso | undefined {
  const compte = new Map<Iso, number>();
  for (const t of lignes.flatMap((l) => l.tarifs.lignes)) compte.set(t.depuis, (compte.get(t.depuis) ?? 0) + 1);
  return [...compte].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1))[0]?.[0];
}

export interface Controle { le: Iso; journalOfficielJusquAu: Iso; resultat: string; baseAJour: boolean }
export interface EntreeDuJournal { le: Iso; texte: string; controle?: Iso; releves?: string[] }

/**
 * « Ce qui a changé » : les changements écrits à la main et les contrôles sans nouvelle (`baseAJour:
 * true` ; un contrôle qui a trouvé du nouveau attend son changement, qui s'écrira avec sa date), du plus
 * récent au plus ancien ; à date égale, le contrôle d'abord. `texte` d'un contrôle : vide, la page l'écrit
 * (`texteDuControle`).
 */
export function journalDesChangements(changements: { le: Iso; texte: string; releves?: string[] }[], controles: Controle[]): EntreeDuJournal[] {
  const entrees: EntreeDuJournal[] = [
    ...controles.filter((c) => c.baseAJour).map((c) => ({ le: c.le, texte: '', controle: c.journalOfficielJusquAu })),
    ...changements.map((c) => ({ ...c })),
  ];
  return entrees
    .map((e, i) => ({ e, i }))
    .sort((a, b) => (a.e.le < b.e.le ? 1 : a.e.le > b.e.le ? -1 : a.i - b.i))
    .map(({ e }) => e);
}

/** « Relu par » : le médecin nommé, seulement si tous les cas courants (au moins le minimum) sont validés. */
export function relecture<T>(reluPar: T | null, etat: { courants: number; valides: number }): T | null {
  return reluPar !== null && etat.courants >= COURANTS_MINIMUM && etat.valides === etat.courants ? reluPar : null;
}

/**
 * Le relecteur nommé (`RELU_PAR`) : sa fiche de /qui-sommes-nous (table `AUTEURS` de src/lib/site.ts, comme
 * l'auteur d'un article, § 9.fj) et la Person du JSON-LD (`reviewedBy` du moyeu et des pages d'actes, même
 * `@id` que la fiche). Un nom absent de la table arrête la construction : il serait nommé sans fiche.
 */
export function relecteur(nom: string): { lien: string; personne: { '@type': 'Person'; '@id': string; name: string; url: string } } {
  const fiche = AUTEURS[nom];
  if (!fiche) throw new Error(`cotations : RELU_PAR.nom (« ${nom} ») n'est pas dans AUTEURS (src/lib/site.ts) : la relecture se nomme avec une fiche`);
  return {
    lien: fiche.ancre,
    personne: { '@type': 'Person', '@id': `${SITE_URL}${fiche.ancre}`, name: nom, url: `${SITE_URL}${fiche.ancre.split('#')[0]}` },
  };
}

/** L'année des données, pour le titre : celle de la dernière vérification de la base. */
export const anneeDesDonnees = (verifieLe: Iso): string => verifieLe.slice(0, 4);
