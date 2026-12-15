/**
 * Cotations (plan 2, tâche 7) : ce que les six pages d'actes calculent au build, sans rendu, et le contrôle
 * de leurs exemples. Conception : docs/superpowers/specs/2026-12-07-cotations-design.md (§ 6 « Les pages
 * d'actes », § 8). Les textes sont dans `src/data/cotations/pages.ts`.
 *
 * - `refusDesPages` : la page s'arrête si un texte ne cite aucun relevé ou cite un relevé qui n'existe pas,
 *   si une réponse d'un exemple n'est pas une réponse valide d'une question de la base (une faute de frappe
 *   serait ignorée en silence, et l'exemple dirait autre chose que son libellé), si un exemple ne rend pas
 *   une cotation (ou deux cotations possibles, toutes deux complètes), si un code « non noté » annoncé
 *   n'est pas dans « Ne pas ajouter », si ses codes ne sont pas les mêmes dans les deux secteurs.
 * - `exemple` : un exemple calculé par le moteur à une date (celle de la construction), et ses réponses
 *   écrites comme l'adresse partageable (`versAdresse`) : c'est ce que porte `data-cotations-exemple`,
 *   jamais un montant.
 * - `refusDesExemples` : le contrôle « cotations : exemples » de `scripts/verify-site.mjs`. Chaque montant
 *   affiché par une page d'acte porte ses réponses ; le contrôle les relit, recote avec le moteur et compare
 *   au centime. Il échoue aussi sur un attribut qui ne serait pas une adresse de réponses telle que
 *   `versAdresse` l'écrit, et sur un montant écrit dans un attribut (règle de la calculette, CLAUDE.md).
 * - `lastmodDeLaPage` : la plus récente des dates d'effet (`depuis`) des tarifs et des règles en vigueur
 *   qui touchent les codes de la page, et de la date de son texte.
 *
 * TypeScript pur, sans DOM ni horloge : la date des exemples est passée par la page.
 */
import { coter, Q_DATE_ACTE, Q_SECTEUR, reponseValide, tarifDe } from './moteur.ts';
import { depuisAdresse, versAdresse } from './etat.ts';
import type { Base, Iso, Reponses, Resultat } from './types.ts';

/** Un texte de la page et les relevés qui le disent (au moins un). */
export interface Bloc { texte: string; releves: string[] }

export type SlugActe =
  | 'ecg' | 'consultation-longue' | 'frottis' | 'visite-longue' | 'dossier-mdph' | 'visite-a-domicile'
  // La deuxième vague (audit SEO, phase B, MIGRATION.md § 9.jm).
  | 'sortie-hospitalisation' | 'inscription-medecin-traitant' | 'examens-obligatoires-enfant' | 'personne-agee'
  | 'sante-sexuelle-jeunes' | 'soins-non-programmes' | 'teleconsultation'
  // La troisième vague (MIGRATION.md § 9.jn).
  | 'avis-de-consultant' | 'consultations-complexes-enfant';

export interface PageActe {
  slug: SlugActe;
  /** Les codes dont la page parle (ceux que le moyeu y renvoie). */
  codes: string[];
  /** `<title>`, avec le code. */
  titre: string;
  /** `<h1>`, avec le code. */
  h1: string;
  /** Le nom de la page dans le fil d'Ariane. */
  fil: string;
  description: string;
  /** Le titre court de l'image de partage. */
  partage: string;
  /** La date du texte de la page (`lastmod` : la plus récente de celle-ci et des dates d'effet). */
  texteLe: Iso;
  /** La situation de la phrase-réponse (sans date ni secteur : la page les pose). */
  reponse: Reponses;
  /**
   * La phrase-réponse : les codes dont elle donne le tarif, et ce qu'elle dit du cumul. `s2Autre` : voir
   * les associations.
   */
  phrase: { codes: string[]; cumul: Bloc; s2Autre?: true };
  /**
   * Le petit tableau des associations, calculé par le moteur. `sans` : les codes « non notés » à montrer.
   * `s2Autre` (§ 9.jm) : le secteur 2 sans OPTAM n'a pas les mêmes codes (la MOP, la MSH, la MIC ne s'y
   * facturent pas, NGAP p. 48 et p. 51) ; la page l'écrit (la ligne du secteur 2 à part) et `sans` ne se
   * vérifie qu'en secteur 1. Sans ce drapeau, des codes qui changent de secteur arrêtent la construction ;
   * avec lui, des codes et des « non notés » identiques aussi (le drapeau ne sert à rien).
   */
  associations: { libelle: string; reponses: Reponses; sans?: string[]; s2Autre?: true }[];
  conditions: Bloc[];
  pieges: Bloc[];
  /** Ce qu'on saisit et ce que la caisse peut demander. */
  caisse: Bloc[];
  /** Trois à cinq questions. */
  faq: { q: string; r: string; releves: string[] }[];
  /** Deux ou trois pages voisines. */
  voisines: SlugActe[];
  /** Les réponses de l'assistant embarqué plus bas. */
  preRempli: Reponses;
}

type BaseMoteur = Pick<Base, 'questions' | 'codes' | 'regles'>;
const complete = (base: BaseMoteur) => base as Base;

/** Les secteurs, dans l'ordre d'affichage. */
export const SECTEURS = ['s1', 's2'] as const;
export type Secteur = (typeof SECTEURS)[number];

export interface Exemple { reponses: Reponses; attribut: string; resultat: Resultat }

/**
 * Un exemple : les réponses de la page, à la date `date` (celle de la construction) et dans le secteur
 * donné ; l'attribut est l'adresse de ces réponses, date comprise (`versAdresse` sans « aujourd'hui »).
 */
export function exemple(base: BaseMoteur, reponses: Reponses, date: Iso, secteur: Secteur): Exemple {
  const r: Reponses = { ...reponses, [Q_DATE_ACTE]: date, [Q_SECTEUR]: secteur };
  return { reponses: r, attribut: versAdresse(base, r), resultat: coter(complete(base), r) };
}

/** Les résultats complets d'un exemple : lui-même, ou ses alternatives. */
const cotations = (r: Resultat): Resultat[] => (r.statut === 'ok' ? [r] : r.alternatives);
/** La forme d'un résultat (codes, taux, quantités), sans montants : elle doit être la même dans les deux secteurs. */
const forme = (r: Resultat) => JSON.stringify(cotations(r).map((c) => c.lignes.map((l) => [l.code, l.taux, l.quantite ?? 1])));

/** Le montant d'une cotation : son total, ou la somme des lignes d'un code. */
function montantDe(r: Resultat, code?: string): number | undefined {
  if (code === undefined) return r.total;
  const lignes = r.lignes.filter((l) => l.code === code);
  return lignes.length === 0 ? undefined : Math.round(lignes.reduce((s, l) => s + l.montant, 0) * 100) / 100;
}

/**
 * Le montant que montrent des réponses écrites en adresse : `code` absent, le total ; sinon la ligne de ce
 * code ; `alternative` : la n-ième de deux cotations possibles (à partir de 0). `undefined` si les
 * réponses ne donnent pas ce montant.
 */
export function montantDeLExemple(base: BaseMoteur, attribut: string, code?: string, alternative?: number): number | undefined {
  const r = coter(complete(base), depuisAdresse(base, attribut));
  const c = alternative === undefined ? (r.statut === 'ok' ? r : undefined) : r.alternatives[alternative];
  return c && c.statut === 'ok' ? montantDe(c, code) : undefined;
}

/** La date d'effet la plus récente des tarifs des lignes d'un résultat (« En vigueur depuis … »). */
export function depuisDuResultat(base: BaseMoteur, r: Resultat, secteur: Secteur): Iso | undefined {
  const dates = cotations(r)
    .flatMap((c) => c.lignes)
    .map((l) => base.codes.find((x) => x.code === l.code))
    .map((c) => (c ? tarifDe(c, secteur, r.dateValeurs)?.depuis : undefined))
    .filter((d): d is Iso => d !== undefined);
  return dates.sort().at(-1);
}

/**
 * `lastmod` de la page : la plus récente des dates d'effet des tarifs (en vigueur) de ses codes, des règles
 * (en vigueur) qui les nomment, et de la date de son texte. Jamais la date d'une construction.
 */
export function lastmodDeLaPage(base: BaseMoteur, page: Pick<PageActe, 'codes' | 'texteLe'>): Iso {
  const codes = new Set(page.codes);
  const dates = [
    page.texteLe,
    ...base.codes.filter((c) => codes.has(c.code)).flatMap((c) => c.tarifs.filter((t) => t.statut === 'en-vigueur').map((t) => t.depuis)),
    ...base.regles
      .filter((r) => r.statut === 'en-vigueur' && [r.code, r.garde, r.retire].some((c) => c !== undefined && codes.has(c)))
      .map((r) => r.depuis),
  ];
  return dates.sort().at(-1) as Iso;
}

/** Les relevés que cite la page, dans l'ordre où elle les cite (phrase, conditions, pièges, caisse, questions). */
export function relevesDeLaPage(page: PageActe): string[] {
  const tous = [page.phrase.cumul, ...page.conditions, ...page.pieges, ...page.caisse].flatMap((b) => b.releves).concat(page.faq.flatMap((q) => q.releves));
  return [...new Set(tous)];
}

/**
 * Les refus des pages, préfixés « cotations : page <slug> : ». `date` : celle à laquelle les exemples sont
 * calculés (la construction). La page s'arrête s'il y en a un.
 */
export function refusDesPages(base: BaseMoteur, releves: Record<string, unknown>, pages: PageActe[], date: Iso): string[] {
  const refus: string[] = [];
  const slugs = new Set(pages.map((p) => p.slug));
  const codesDeLaBase = new Set(base.codes.map((c) => c.code));
  const vus = new Set<string>();
  for (const p of pages) {
    const de = `cotations : page ${p.slug} :`;
    if (vus.has(p.slug)) refus.push(`${de} deux fois`);
    vus.add(p.slug);
    for (const c of p.codes) if (!codesDeLaBase.has(c)) refus.push(`${de} le code ${c} n'est pas dans la base`);
    if (!p.codes.some((c) => p.titre.includes(c))) refus.push(`${de} le <title> ne nomme aucun de ses codes`);
    if (!p.codes.some((c) => p.h1.includes(c))) refus.push(`${de} le <h1> ne nomme aucun de ses codes`);
    if (p.titre.length >= 60) refus.push(`${de} <title> de ${p.titre.length} signes (moins de 60)`);
    for (const c of p.phrase.codes) if (!p.codes.includes(c)) refus.push(`${de} la phrase donne le tarif de ${c}, qui n'est pas un code de la page`);

    const blocs: [string, Bloc][] = [
      ['la phrase', p.phrase.cumul],
      ...p.conditions.map((b, i): [string, Bloc] => [`la condition ${i + 1}`, b]),
      ...p.pieges.map((b, i): [string, Bloc] => [`le piège ${i + 1}`, b]),
      ...p.caisse.map((b, i): [string, Bloc] => [`le point ${i + 1} de « ce que la caisse peut demander »`, b]),
      ...p.faq.map((q, i): [string, Bloc] => [`la réponse ${i + 1} de la FAQ`, { texte: q.r, releves: q.releves }]),
    ];
    for (const [nom, b] of blocs) {
      if (b.releves.length === 0) refus.push(`${de} ${nom} ne cite aucun relevé`);
      for (const id of b.releves) if (!(id in releves)) refus.push(`${de} ${nom} cite le relevé ${id}, qui n'existe pas`);
    }
    if (p.conditions.length === 0 || p.pieges.length === 0) refus.push(`${de} une page d'acte a ses conditions et ses pièges`);
    if (p.faq.length < 3 || p.faq.length > 5) refus.push(`${de} ${p.faq.length} questions (trois à cinq)`);
    if (p.voisines.length < 2 || p.voisines.length > 3) refus.push(`${de} ${p.voisines.length} voisines (deux ou trois)`);
    for (const v of p.voisines) if (!slugs.has(v) || v === p.slug) refus.push(`${de} voisine ${v} inconnue`);
    if (p.associations.length < 2) refus.push(`${de} moins de deux associations`);

    const situations: [string, Reponses, string[], boolean][] = [
      ['la phrase', p.reponse, [], p.phrase.s2Autre === true],
      ...p.associations.map((a): [string, Reponses, string[], boolean] => [`l'association « ${a.libelle} »`, a.reponses, a.sans ?? [], a.s2Autre === true]),
      ['le pré-remplissage', p.preRempli, [], false],
    ];
    for (const [nom, reponses, sans, s2Autre] of situations) {
      for (const [id, v] of Object.entries(reponses)) {
        const q = base.questions.find((x) => x.id === id);
        if (!q || id === Q_DATE_ACTE || id === Q_SECTEUR) refus.push(`${de} ${nom} : « ${id} » n'est pas une réponse que la page peut poser`);
        else if (reponseValide(q, v) === undefined || JSON.stringify(reponseValide(q, v)) !== JSON.stringify(v)) refus.push(`${de} ${nom} : « ${id} = ${JSON.stringify(v)} » n'est pas une réponse valide`);
      }
      if (nom === 'le pré-remplissage') continue;
      const parSecteur = SECTEURS.map((s) => exemple(base, reponses, date, s).resultat);
      for (const [i, r] of parSecteur.entries()) {
        const complets = cotations(r);
        if (complets.length === 0 || complets.some((c) => c.statut !== 'ok')) refus.push(`${de} ${nom} ne rend pas une cotation en ${SECTEURS[i]} (statut ${r.statut})`);
        if (s2Autre && SECTEURS[i] === 's2') continue;
        for (const c of sans) if (!r.nePasAjouter.some((n) => n.code === c)) refus.push(`${de} ${nom} : ${c} annoncé « non noté », absent de « Ne pas ajouter » en ${SECTEURS[i]}`);
      }
      const formesEgales = forme(parSecteur[0]) === forme(parSecteur[1]);
      if (!s2Autre && !formesEgales) refus.push(`${de} ${nom} : les codes diffèrent entre les deux secteurs`);
      if (s2Autre && formesEgales && sans.every((c) => parSecteur[1].nePasAjouter.some((n) => n.code === c))) refus.push(`${de} ${nom} : s2Autre, alors que les deux secteurs ont les mêmes codes`);
      if (nom === 'la phrase') {
        if (parSecteur.some((r) => r.statut !== 'ok')) refus.push(`${de} la phrase doit rendre une seule cotation`);
        for (const c of p.phrase.codes) if (montantDe(parSecteur[0], c) === undefined) refus.push(`${de} la phrase donne le tarif de ${c}, qui n'est pas sur sa ligne`);
      }
    }
  }
  return refus;
}

// ——— Le contrôle des exemples (`verify-site.mjs`) ———

const ENTITES: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
/** Les entités d'un attribut ou d'un texte HTML (nommées courantes, décimales, hexadécimales). */
export function decoderHtml(t: string): string {
  return t.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) =>
    e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENTITES[e.toLowerCase()] ?? m),
  );
}

/** « 44,77 € », espaces de toute sorte : 44.77 ; `undefined` pour tout autre texte. */
export function lireMontant(texte: string): number | undefined {
  const t = texte.replace(/[\s  ]+/g, ' ').trim();
  const m = /^(\d{1,3}(?: \d{3})*|\d+),(\d{2}) ?€$/.exec(t);
  return m ? Number(`${m[1].replace(/ /g, '')}.${m[2]}`) : undefined;
}

const MONTANT_DANS_UN_ATTRIBUT = /\b\d+(?:[.,]\d{1,2})?\s*(?:€|&#8364;|&euro;|euros?\b)/i;

/**
 * Les refus d'une page construite : `html` est la page entière, `chemin` son adresse. Un élément porteur de
 * `data-cotations-exemple` (avec `data-cotations-code` : la ligne de ce code ; `data-cotations-alternative` :
 * la n-ième cotation possible) doit montrer exactement le montant que le moteur rend pour ces réponses, et
 * son attribut doit être l'adresse que `versAdresse` écrit pour elles (rien d'autre : ni montant, ni
 * paramètre inconnu). `auMoins` : le nombre d'exemples attendus au minimum (une page d'acte en a).
 */
export function refusDesExemples(base: BaseMoteur, chemin: string, html: string, auMoins = 1): string[] {
  const refus: string[] = [];
  const de = `cotations : exemples : ${chemin} :`;
  let n = 0;
  const balise = /<([a-z][a-z0-9]*)\b([^>]*\bdata-cotations-exemple="([^"]*)"[^>]*)>([\s\S]*?)<\/\1>/gi;
  for (const m of html.matchAll(balise)) {
    n++;
    const attrs = m[2];
    const attribut = decoderHtml(m[3]);
    const code = /\bdata-cotations-code="([^"]*)"/.exec(attrs)?.[1];
    const alt = /\bdata-cotations-alternative="(\d+)"/.exec(attrs)?.[1];
    const texte = decoderHtml(m[4].replace(/<[^>]*>/g, ''));
    const affiche = lireMontant(texte);
    const reponses = depuisAdresse(base, attribut);
    if (versAdresse(base, reponses) !== attribut) refus.push(`${de} « ${attribut} » n'est pas une adresse de réponses telle que versAdresse l'écrit`);
    const attendu = montantDeLExemple(base, attribut, code, alt === undefined ? undefined : Number(alt));
    if (affiche === undefined) refus.push(`${de} « ${texte} » n'est pas un montant (exemple ${attribut})`);
    else if (attendu === undefined) refus.push(`${de} le moteur ne rend aucun montant${code ? ` pour ${code}` : ''} avec ${attribut}`);
    else if (Math.round(affiche * 100) !== Math.round(attendu * 100)) refus.push(`${de} ${texte} affiché, le moteur rend ${attendu.toFixed(2)} pour ${attribut}${code ? ` (${code})` : ''}`);
    // Le secteur affiché à côté du montant (« en secteur 1 ou OPTAM » après lui, « S1 » devant lui) est celui de ses réponses.
    const secteur = reponses[Q_SECTEUR] === 's1' ? '1' : '2';
    const apres = decoderHtml(html.slice(m.index! + m[0].length, m.index! + m[0].length + 300).replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ');
    const avant = html.slice(Math.max(0, m.index! - 200), m.index!);
    const affiche1 = /^ ?en secteur ([12])\b/.exec(apres)?.[1]
      ?? /<span class="co-t-secteur">S([12])<\/span>\s*(?:<span class="co-t-ou">[^<]*<\/span>\s*)?$/.exec(avant)?.[1];
    if (affiche1 !== undefined && affiche1 !== secteur) refus.push(`${de} ${texte} affiché en secteur ${affiche1}, ses réponses sont en secteur ${secteur} (${attribut})`);
  }
  // Tout montant d'exemple de la page (classes `co-montant`, `co-t-euros`) porte ses réponses ; l'îlot, qui a
  // ses propres montants (calculés dans le navigateur), est hors du contrôle.
  const horsIlot = html.replace(/<astro-island\b[\s\S]*?<\/astro-island>/g, '');
  for (const t of horsIlot.matchAll(/<[a-z][a-z0-9]*\b[^>]*\bclass="[^"]*\b(?:co-montant|co-t-euros)\b[^"]*"[^>]*>([^<]*)/gi)) {
    if (!/\bdata-cotations-exemple="/.test(t[0])) refus.push(`${de} un montant d'exemple sans data-cotations-exemple (« ${decoderHtml(t[1]).trim()} »)`);
  }
  if (n < auMoins) refus.push(`${de} ${n} exemple(s), au moins ${auMoins} attendu(s)`);
  // Aucun montant dans un attribut (aria-label, title, data-*, style…).
  for (const t of html.matchAll(/<[a-z][^>]*>/gi)) {
    for (const a of t[0].matchAll(/\s([a-z][\w:-]*)="([^"]*)"/gi)) {
      if (['content', 'href', 'src', 'srcset'].includes(a[1].toLowerCase())) continue;
      if (MONTANT_DANS_UN_ATTRIBUT.test(decoderHtml(a[2]))) refus.push(`${de} un montant dans l'attribut ${a[1]} (« ${a[2]} »)`);
    }
  }
  return refus;
}
