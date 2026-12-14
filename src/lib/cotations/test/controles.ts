/**
 * Cotations (MIGRATION.md § 9.ir) : les contrôles permanents de la vraie base (tâche 7). Chacun tire des
 * jeux de réponses (graine fixe, sans horloge : mêmes tirages à chaque passage) ou parcourt une grille, cote,
 * et rend ce qu'il trouve de faux, rangé par sorte (`Fautes` : la sorte, combien de fois, un exemple de
 * réponses). Ils viennent des contrôles des familles 3 à 6 et de la tâche 6 (scratchpad), mis au dépôt :
 * - `ecran` : chaque question affichée l'est là où la carte la pose (§ 2, « Apparaît quand »), et les
 *   invariants de ligne écrits par les familles (heures, garde, SAS, IK, CCAM, P27, MOP…) ;
 * - `invariants` : ceux du plan (tâche 7, étape 1) : jamais un code retiré à côté de celui qui le retire,
 *   jamais une ligne issue d'une règle fausse, total = somme des lignes, montant = tarif en vigueur le jour
 *   de l'acte × taux × quantité, aucune valeur prévue, un code sans tarif jamais sur une ligne, une
 *   alternative vidée écartée, « Non ajoutée : voir « À vérifier » » jamais sans un « ? » ;
 * - `silence` : aucun acte coché ne disparaît sans un mot (actes × lieux, « rien ne reste » compris) ;
 * - `ordre` : une réponse ne fait bouger aucune question au-dessus d'elle ;
 * - `m12` : aucune ligne ne porte de l'argent qu'une seule lecture facture (geste articulaire à domicile,
 *   80 ans, et chaque « ? » à deux lectures dont un code nommé serait sur la ligne) ;
 * - `p27` : contextes de majoration × actes de la CCAM qui l'emportent sur G × secteurs ;
 * - `paires` : chaque paire d'actes cochés ensemble, avec les contrôles de l'écran et des lignes.
 * Les dates (plan 2, tâche 1 ; plan 3, tâche 1) : les tirages et P27 prennent leurs dates dans les périodes de la base
 * (`periodesDeLaBase` : chaque `depuis` et chaque `jusquAu`, leur lendemain, et la veille de `jusquAu`, dernier jour d'une période
 * qui se ferme), le silence, l'ordre, les paires et M12 aussi, à tour de rôle (`dateDuJeu`) ; les montants attendus se lisent dans
 * la base au jour de l'acte, jamais écrits ici. Ainsi un nouveau tarif daté (31 € en 2027) est contrôlé sans retoucher les contrôles.
 * `ecrans.test.ts`, `controles.test.ts` en tirent un échantillon ; `outils/cotations/controles-lourds.mjs`
 * (`npm run test:cotations:lourd`) les passe en grand, sur plusieurs processus.
 */
import { coter, estDate, questionsUtiles, quantiteDe, reponsesEffectives, tarifDe } from '../moteur.ts';
import { vraie } from '../conditions.ts';
import type { Base, Code, Datee, Iso, Reponses, Resultat, Tarif } from '../types.ts';

/** Les fautes trouvées : par sorte, combien de fois, et les réponses du premier exemple. */
export type Fautes = Map<string, { fois: number; exemple: Reponses }>;
export const fautes = (): Fautes => new Map();
export function noter(f: Fautes, sorte: string, exemple: Reponses): void {
  const x = f.get(sorte);
  if (x) x.fois++;
  else f.set(sorte, { fois: 1, exemple });
}
/** Les fautes, lisibles (une par ligne), pour un message d'échec. */
export const lire = (f: Fautes): string[] => [...f].map(([k, { fois, exemple }]) => `${k} (${fois} fois) ex. ${JSON.stringify(exemple)}`);
export function fusionner(dans: Fautes, de: Fautes): void {
  for (const [k, { fois, exemple }] of de) {
    const x = dans.get(k);
    if (x) x.fois += fois;
    else dans.set(k, { fois, exemple });
  }
}

/** Un générateur reproductible (mulberry32) : la graine fixe les tirages. */
export function hasard(graine: number): () => number {
  let g = graine >>> 0;
  return () => {
    g = (g + 0x6d2b79f5) >>> 0;
    let t = g;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const parmi = <T>(h: () => number, l: readonly T[]): T => l[Math.floor(h() * l.length)];
const optionsDe = (base: Base, id: string): string[] => (base.questions.find((q) => q.id === id)?.options ?? []).map((o) => o.valeur);

/** Les actes de la liste qui mènent à la CCAM. */
const ACTES_CCAM = ['ecg', 'frottis', 'articulaire', 'diu', 'implant', 'suture', 'biopsie', 'spirometrie', 'oreille', 'canal-carpien', 'test-evaluation', 'depistage-enfant', 'traumatologie', 'petit-geste'];
const GESTES_ARTICULAIRES = ['MZHB002', 'NZHB002', 'MZJB001', 'NZJB001', 'MZLB001', 'NZLB001', 'LHLB001'];
/** Les actes de la CCAM qui l'emportent sur G seule (carte I29 à I40, QZGA002, GLQP012 hors BPCO). */
const GAGNE_G = [
  'QZJA017', 'QZJA015', 'QAJA013', 'QAJA005', 'QAJA002', 'QZJA016', 'QZJA012', 'QZJA001', 'QAJA004', 'QAJA006', 'QAJA012', 'QCJA001', 'QZGA002',
  // Les actes des plaquettes de MG France (14 décembre 2026) qui l'emportent sur G seule dans les deux grilles (CAGD002 : en secteur 1 seulement).
  'AHLB006', 'ALQP003', 'ALQP006', 'CDRP002', 'MADP001', 'MEEP002', 'MFEP001', 'MZMP001', 'MGMP001', 'NFMP001', 'NFMP002', 'NGMP002', 'MJPA010', 'EGFA007', 'QAGA003',
];
/** Les actes des plaquettes de MG France qui portent le modificateur M (liste entre crochets de la CCAM) et l'emportent sur G seule. */
const M_DU_CABINET = ['MADP001', 'MEEP002', 'MZMP001', 'NFMP001'];
/** Les suppléments de la CCAM : une ligne à plein tarif, en sus de l'acte (CCAM, livre III, article III-3 B 1), pas un second acte. */
const SUPPLEMENTS = ['YYYY490'];
const CONSULTATIONS = ['G', 'VG', 'TCG', 'COE', 'COD', 'COB', 'GL1', 'GL2', 'GL3', 'IMT', 'MPH', 'CCP', 'VL', 'VSP', 'TE2', 'RQD'];
const NUIT = ['20-21', '21-24', '0-6', '6-8'];
const CR = ['CRN', 'CRM', 'CRD', 'CRS', 'VRN', 'VRM', 'VRD', 'VRS'];
const URGN = ['MN', 'MM', 'F'];
const DEPL = ['MD', 'MDM', 'MDN', 'MDI', 'MDD'];
/** « Non ajoutée : voir « À vérifier » » : un code qu'une seule lecture facture (M12). */
const NON_AJOUTEE = /^Non ajoutée : voir « À vérifier »/;
/**
 * Les consultations complexes et très complexes de la base, avec qui ni SNP ni SHE (NGAP p. 26 ; tâche 7, ronde 1) : CCP
 * (NGAP p. 32 et p. 80), COE (p. 80), MPH (p. 67, article 15.9, a), IMT (p. 83), VL et VSP (article 15.2.3, p. 43-44).
 */
const COMPLEXES = ['CCP', 'COE', 'MPH', 'IMT', 'VL', 'VSP'];
/** Les tranches d'âge sous 26 ans : pas de dépistage de la BPCO (« plus de 40 ans », LAP p. 22, point 11 ; tâche 7, ronde 1). */
const MOINS_DE_26 = ['0-5', '6-15', '16-25'];
/** Les majorations de la visite qu'on compte avec elle par analogie, à domicile (P27 ; tâche 7, ronde 1). */
const MAJ_VISITE = ['VRN', 'VRM', 'VRD', 'VRS', 'MHP', 'MVR'];
/** Le code de chaque geste articulaire (carte § 3). */
const CODE_DU_GESTE: Record<string, string> = {
  'ponction membre-superieur': 'MZHB002', 'ponction membre-inferieur': 'NZHB002', 'evacuation membre-superieur': 'MZJB001',
  'evacuation membre-inferieur': 'NZJB001', 'injection membre-superieur': 'MZLB001', 'injection membre-inferieur': 'NZLB001', 'injection rachis': 'LHLB001',
};
/** Le début de la raison hors champ d'un geste articulaire à domicile dans la bande (fiche `hors-champ.json`). */
export const RAISON_BANDE = /^Geste articulaire à domicile, qui vaut plus que VG seule/;

// ——— Les périodes de la base ———

/** Le jour `d` décalé de `jours` (calcul sur la date seule, en temps universel : aucune horloge). */
export const decaler = (d: Iso, jours: number): Iso => new Date(Date.parse(`${d}T00:00:00Z`) + jours * 86_400_000).toISOString().slice(0, 10);

/**
 * Les bornes des périodes de la base : chaque `depuis` et chaque `jusquAu` de ses tarifs et de ses règles (prévus compris : on
 * vérifie le jour même qu'ils ne s'appliquent pas), le lendemain de chacun, et la veille de chaque `jusquAu` (le dernier jour de
 * la période qui se ferme : plan 3, tâche 1), triés, sans doublon. Chaque période de la base commence à l'une d'elles : y prendre
 * ses dates, c'est en prendre une dans chaque période, et le jour même de chaque borne.
 */
export function periodesDeLaBase(base: Base): Iso[] {
  const bornes = new Set<Iso>();
  for (const d of [...base.codes.flatMap((c) => c.tarifs), ...base.regles]) {
    for (const b of [d.depuis, d.jusquAu]) {
      if (b === undefined) continue;
      bornes.add(b);
      bornes.add(decaler(b, 1));
    }
    if (d.jusquAu !== undefined) bornes.add(decaler(d.jusquAu, -1));
  }
  return [...bornes].sort();
}

const DATES = new WeakMap<Base, { veille: Iso; dates: Iso[] }>();
/**
 * Les dates des tirages : les bornes de `periodesDeLaBase` (le jour même de chacune), le milieu de chaque période de plus de deux
 * jours, six mois après la dernière borne (la période ouverte), et à part, la veille de la première (avant le lot : rien ne vaut).
 */
export function datesDesTirages(base: Base): { veille: Iso; dates: Iso[] } {
  const deja = DATES.get(base);
  if (deja) return deja;
  const bornes = periodesDeLaBase(base);
  const jours = (a: Iso, b: Iso) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
  const milieux = bornes.flatMap((a, i) => {
    const b = bornes[i + 1];
    if (b === undefined) return [decaler(a, 180)];
    return jours(a, b) > 2 ? [decaler(a, Math.floor(jours(a, b) / 2))] : [];
  });
  const x = { veille: decaler(bornes[0], -1), dates: [...new Set([...bornes, ...milieux])].sort() };
  DATES.set(base, x);
  return x;
}

/**
 * La date du `k`-ième jeu des contrôles du silence, de l'ordre, des paires et de M12 (plan 3, tâche 1) : les dates des tirages
 * (`datesDesTirages`, sans la veille du lot), à tour de rôle. Sans tirage au hasard : les autres réponses tirées restent celles
 * d'avant, seule la date change.
 */
export function dateDuJeu(base: Base, k: number): Iso {
  const { dates } = datesDesTirages(base);
  return dates[k % dates.length];
}

/** Valeur datée qui vaut le jour `date`, lue ici sans le moteur : `depuis` ≤ date < `jusquAu`. Le statut se lit à part. */
const dansSesDates = (d: Datee, date: Iso) => d.depuis <= date && (d.jusquAu === undefined || date < d.jusquAu);

/**
 * Les tarifs d'un code le jour `date` au statut donné, lus sans le moteur : ceux du secteur s'il en a, sinon ceux de « tous ».
 */
function tarifsDuJour(code: Code, secteur: unknown, date: Iso, statut: Tarif['statut']): Tarif[] {
  const duJour = code.tarifs.filter((t) => t.statut === statut && dansSesDates(t, date));
  const duSecteur = duJour.filter((t) => (secteur === 's1' || secteur === 's2') && t.secteur === secteur);
  return duSecteur.length > 0 ? duSecteur : duJour.filter((t) => t.secteur === 'tous');
}

// ——— Les tirages ———

/**
 * Un jeu de réponses tiré au hasard, comme les contrôles des familles 5 et 6 : `tout` (tous lieux), `visite`
 * (à domicile, premier patient plus souvent), `ccam` (les actes de la CCAM plus souvent). Une question sur
 * trois environ reste sans réponse (son défaut), sauf le jour et l'heure. La date est prise dans les périodes de la base
 * (`datesDesTirages`) ; une sur vingt est la veille de la première (avant le lot).
 */
export function tirer(base: Base, h: () => number, profil: 'tout' | 'visite' | 'ccam' = 'tout'): Reponses {
  const { veille, dates } = datesDesTirages(base);
  const dateActe = h() < 0.05 ? veille : parmi(h, dates);
  const r: Reponses =
    profil === 'visite'
      ? { dateActe, lieu: 'domicile', rangDomicile: parmi(h, ['premier', 'premier', 'premier', 'etablissement', 'famille']) }
      : { dateActe, lieu: parmi(h, ['cabinet', 'cabinet', 'domicile', 'domicile', 'domicile', 'teleconsultation', 'sans-patient']) };
  for (const q of base.questions) {
    if (q.id === 'dateActe' || q.id in r || (h() < (profil === 'visite' ? 0.1 : 0.35) && !['jour', 'heure'].includes(q.id))) continue;
    if (q.id === 'territoire') r[q.id] = h() < 0.03 ? 'drom' : 'metropole';
    else if (q.type === 'oui-non') r[q.id] = h() < 0.5;
    else if (q.type === 'choix') r[q.id] = parmi(h, (q.options ?? []).map((o) => o.valeur));
    else if (q.type === 'nombre') r[q.id] = parmi(h, [0, 2, 3, 7]);
    else if (q.type === 'actes') {
      r[q.id] = (q.options ?? []).map((o) => o.valeur).filter((v) => h() < (profil === 'ccam' && ACTES_CCAM.includes(v) ? 0.2 : 0.06));
    }
  }
  return r;
}

// ——— L'écran contre « Apparaît quand » (carte § 2) ———

type Eff = Reponses;
const nuit = (e: Eff) => NUIT.includes(e.heure as string);
const CD = (e: Eff) => ['cabinet', 'domicile'].includes(e.lieu as string);
const AVEC = (e: Eff) => ['cabinet', 'domicile', 'teleconsultation'].includes(e.lieu as string);
const a = (e: Eff, acte: string) => Array.isArray(e.actes) && e.actes.includes(acte);

/**
 * « Apparaît quand », lu sur les réponses effectives (carte § 2, et ce que les familles 3 à 6 et la tâche 6
 * y ont précisé) ; une question absente de la table n'est pas contrôlée (`dateActe`, `lieu`, `actes`).
 */
function apparaitQuand(base: Base): Record<string, (e: Eff) => boolean> {
  const litTerritoire = base.regles.some((r) => JSON.stringify(r.si).includes('"territoire"'));
  return {
    territoire: () => litTerritoire,
    rangDomicile: (e) => e.lieu === 'domicile',
    jour: AVEC, heure: AVEC, age: AVEC, relation: AVEC,
    garde: (e) => CD(e) && (nuit(e) || ['samedi-aprem', 'pont', 'dimanche-ferie'].includes(e.jour as string)),
    adresse: (e) => AVEC(e) && e.garde === false && ['ouvre', 'samedi-matin'].includes(e.jour as string) && ['jour', '19-20', '20-21'].includes(e.heure as string),
    sas24h: (e) => e.lieu === 'domicile' && e.adresse === 'sas',
    urgence: (e) => CD(e) && e.garde === false && e.adresse === 'non' && (nuit(e) || e.jour === 'dimanche-ferie'),
    justifiee: (e) => e.lieu === 'domicile' && ((e.garde === false && ['premier', 'etablissement'].includes(e.rangDomicile as string)) || (e.garde === true && e.rangDomicile === 'premier')),
    mu: (e) => e.lieu === 'domicile' && e.rangDomicile === 'premier' && e.garde === false && e.adresse !== 'sas' && ['ouvre', 'samedi-matin'].includes(e.jour as string) && ['jour', '19-20'].includes(e.heure as string),
    zoneMontagne: (e) => e.lieu === 'domicile' && (e.justifiee === true || (e.rangDomicile === 'premier' && (e.mu === true || e.garde === true))),
    appel19h7h: (e) => nuit(e) && e.garde === false && (e.urgence === true || e.justifiee === true),
    adresseParMt: (e) => e.relation === 'autre-mt' && e.adresse === 'non',
    sollicite4j: (e) => ['autre-mt', 'sans-mt'].includes(e.relation as string) && e.garde === false && e.adresse !== 'sas' && ['ouvre', 'samedi-matin'].includes(e.jour as string) && ['jour', '19-20'].includes(e.heure as string),
    tcParcours: (e) => e.lieu === 'teleconsultation' && e.relation !== 'mt',
    tcRegulee: (e) =>
      e.lieu === 'teleconsultation' &&
      (e.jour === 'dimanche-ferie' ||
        (nuit(e) && !(['ouvre', 'samedi-matin'].includes(e.jour as string) && e.heure === '20-21')) ||
        (['ouvre', 'samedi-matin'].includes(e.jour as string) && e.heure === '20-21' && e.adresse === 'non')),
    frottisDepistage: (e) => a(e, 'frottis'), articulaireGeste: (e) => a(e, 'articulaire'), articulaireSiege: (e) => a(e, 'articulaire'),
    diuGeste: (e) => a(e, 'diu'), implantGeste: (e) => a(e, 'implant'), plaie: (e) => a(e, 'suture'), spiroBpco: (e) => a(e, 'spirometrie') && !MOINS_DE_26.includes(e.age as string),
    examenEnfant: (e) => a(e, 'examen-enfant'), hospitMotif: (e) => a(e, 'apres-hospit'), hospitDelai: (e) => a(e, 'apres-hospit'),
    dossier: (e) => a(e, 'dossier'), vlContexte: (e) => a(e, 'visite-longue'), imtAld: (e) => a(e, 'imt'), annonceMotif: (e) => a(e, 'annonce'),
    choixMajoration: (e) => e.justifiee === true && (e.mu === true || (e.urgence === true && (!nuit(e) || e.appel19h7h === true))),
    memeAgglomeration: (e) => e.lieu === 'domicile' && e.rangDomicile === 'premier' && (e.justifiee === true || e.mu === true || e.garde === true),
    distanceAller: (e) => e.memeAgglomeration === false,
    c2s: (e) => e.secteur === 's2' && a(e, 'apres-hospit'),
    plaieLongueur: (e) => a(e, 'suture') && ['superficielle-face', 'superficielle-ailleurs', 'profonde-face', 'profonde-ailleurs'].includes(e.plaie as string),
    soinsUrgence: (e) =>
      a(e, 'suture') || (a(e, 'implant') && e.implantGeste === 'ablation-changement' && (nuit(e) || e.jour === 'dimanche-ferie')) ||
      (a(e, 'traumatologie') && ['clavicule', 'epaule', 'contention-membre-superieur', 'contention-genou', 'contention-cheville'].includes(e.traumaGeste as string)) ||
      (a(e, 'petit-geste') && e.petitGeste === 'tamponnement'),
    oreilleGeste: (e) => a(e, 'oreille'), testEvaluation: (e) => a(e, 'test-evaluation'), depistageEnfant: (e) => a(e, 'depistage-enfant'),
    traumaGeste: (e) => a(e, 'traumatologie'), petitGeste: (e) => a(e, 'petit-geste'),
    surditeMoins3Ans: (e) => a(e, 'depistage-enfant') && ['surdite', 'les-deux'].includes(e.depistageEnfant as string) && e.age === '0-5',
    ecgDomicile: (e) => e.lieu === 'domicile' && e.rangDomicile === 'premier' && a(e, 'ecg'),
    secteur: (e) => ACTES_CCAM.some((x) => a(e, x)) || ['80', '81-plus'].includes(e.age as string) || a(e, 'apres-hospit') || a(e, 'annonce'),
  };
}

/**
 * L'écran d'un jeu de réponses contre « Apparaît quand », puis les invariants de ligne des familles sur sa
 * cotation (et chacune de ses alternatives). Rend le résultat, pour que l'appelant le réutilise.
 */
export function controlerEcran(base: Base, r: Reponses, f: Fautes, aq = apparaitQuand(base)): Resultat {
  const e = reponsesEffectives(base, r);
  const ecran = questionsUtiles(base, r).map((q) => q.id);
  for (const id of ecran) if (aq[id] && !aq[id](e)) noter(f, `${id} affichée hors de « Apparaît quand »`, r);
  const x = coter(base, r);
  if (e.territoire === 'drom') {
    if (ecran.join(',') !== 'dateActe,territoire') noter(f, `DROM : ${ecran.join(',')}`, r);
    if (x.statut !== 'hors-champ') noter(f, 'DROM sans hors champ', r);
    return x;
  }
  if (e.lieu === 'sans-patient' && ecran.some((q) => !['dateActe', 'territoire', 'lieu', 'actes'].includes(q))) noter(f, `sans le patient : ${ecran.join(',')}`, r);
  for (const res of [x, ...x.alternatives]) lignesDesFamilles(base, e, res, (sorte) => noter(f, sorte, r));
  return x;
}

/**
 * Un geste articulaire à domicile, premier patient (tâche 7, ronde 1) : son code et son tarif, la visite des mêmes réponses sans
 * le geste (VG et les majorations VRN, VRM, VRD, VRS, MHP ou MVR qu'elle porte, sur sa ligne ou en « Non ajoutée » : une lecture
 * la facture alors), et si l'acte tombe dans la bande où l'ordre change selon la lecture, plus que VG seule et moins que VG avec ces
 * majorations (P27 par analogie). `null` hors de ce contexte, ou quand la visite sans le geste n'est pas VG.
 */
export function bandeDuGeste(base: Base, e: Reponses): { acte: string; montant: number; visite: number; dans: boolean } | null {
  if (e.lieu !== 'domicile' || e.rangDomicile !== 'premier' || !a(e, 'articulaire')) return null;
  const acte = CODE_DU_GESTE[`${e.articulaireGeste} ${e.articulaireSiege}`];
  const tarif = (c: string) => {
    const code = base.codes.find((k) => k.code === c);
    return code ? tarifDe(code, e.secteur as string, e.dateActe as string)?.montant : undefined;
  };
  const montant = acte ? tarif(acte) : undefined;
  if (montant === undefined) return null;
  const b = coter(base, { ...e, actes: (e.actes as string[]).filter((v) => v !== 'articulaire') });
  const vg = b.lignes.find((l) => l.code === 'VG');
  if (b.statut !== 'ok' || !vg) return null;
  const portees = [...b.lignes.map((l) => l.code), ...b.nePasAjouter.filter((x) => NON_AJOUTEE.test(x.raison)).map((x) => x.code)];
  const visite = [...new Set(portees.filter((c) => MAJ_VISITE.includes(c)))].reduce((s, c) => s + (tarif(c) ?? 0), vg.montant);
  return { acte, montant, visite, dans: vg.montant < montant && montant < visite };
}

/** Les invariants de ligne écrits par les familles 4 à 6 et la tâche 6 (contrôle des écrans du scratchpad). */
function lignesDesFamilles(base: Base, e: Eff, res: Resultat, faute: (sorte: string) => void): void {
  const NATURE = new Map(base.codes.map((c) => [c.code, c.nature]));
  const CCAM = new Set(base.codes.filter((c) => c.nomenclature === 'CCAM').map((c) => c.code));
  const MAJ_NGAP = new Set(base.codes.filter((c) => c.nomenclature === 'NGAP' && c.nature === 'majoration').map((c) => c.code));
  const c = res.lignes.map((l) => l.code);
  const has = (s: string) => c.includes(s);
  const n = (l: string[]) => l.filter(has).length;
  const ligne = c.join('+');
  if (has('MHP') && (e.garde === true || n([...URGN, 'MDN', 'MDI', 'MDD', 'MD', ...CR, 'SNP', 'SHE', 'MRT']) > 0)) faute(`MHP avec une majoration exclue : ${ligne}`);
  if (n(CR) > 0 && e.garde !== true) faute('majoration de garde sans garde');
  if (n(CR) > 1) faute('deux majorations de garde');
  if (n([...CR, ...URGN, 'MDN', 'MDI', 'MDD', 'MHP', 'MU']) > 1) faute(`deux majorations horaires : ${ligne}`);
  if (e.lieu === 'teleconsultation' && n([...CR, ...URGN, 'MDN', 'MDI', 'MDD']) > 0) faute('majoration d’urgence ou de garde en téléconsultation');
  if (has('MHP') && e.lieu === 'teleconsultation' && !has('TCG')) faute('MHP sans TCG en téléconsultation');
  if (n(['MDN', 'MDI', 'MDD']) > 0 && !['premier', 'etablissement'].includes(e.rangDomicile as string)) faute('MDN, MDI, MDD hors du premier patient ou du 2e et 3e de l’établissement');
  if (has('MHP') && ['samedi-aprem', 'pont'].includes(e.jour as string) && !NUIT.includes(e.heure as string)) faute('MHP le samedi après midi ou un jour de pont');
  if (c.length === 1 && c[0] === 'MHP') faute('MHP seule sur la ligne');
  if (c.length > 0 && !c.some((x) => NATURE.get(x) === 'acte')) faute(`ligne sans acte : ${ligne}`);
  if (n(URGN) > 0 && e.urgence !== true) faute('urgence sans urgence');
  if (n(['MDN', 'MDI', 'MDD']) > 0 && e.justifiee !== true) faute('MDN, MDI, MDD sans visite justifiée');
  const gesteSeul = GESTES_ARTICULAIRES.some(has) && !has('VG');
  if ((has('IK') || has('IKM')) && n([...DEPL, 'MU', ...CR]) === 0 && !gesteSeul) faute(`IK sans MD, MU ni garde : ${ligne}`);
  if ((has('IK') || has('IKM')) && gesteSeul && !(e.justifiee === true || e.mu === true || e.garde === true)) faute(`IK avec le geste seul, sans visite justifiée, MU ni garde : ${ligne}`);
  if (has('MOP') && !(e.age === '81-plus' && e.relation === 'sans-mt' && e.secteur === 's1')) faute(`MOP hors de 81 ans et plus, sans médecin traitant, secteur 1 : ${ligne}`);
  if ((has('IK') || has('IKM')) && n(CR) > 0 && e.justifiee !== true) faute(`IK en garde sans visite justifiée : ${ligne}`);
  // P27 par analogie : jamais l'acte seul quand G et la majoration qu'elle porterait le dépasseraient. Cette majoration se lit sur
  // la cotation des mêmes réponses sans les actes de la CCAM (tâche 7, ronde 1 : la MHP compte pour un acte urgent la nuit demandé
  // avant 19 h, où ni MN ni MM ne sont dues) ; et le « ? » de la MHP sort quand G la porterait, et alors seulement.
  const seul = res.lignes.filter((l) => [...GAGNE_G, 'GLQP012'].includes(l.code));
  if (e.lieu === 'cabinet' && res.statut === 'ok' && seul.length === 1 && !has('G') && !has('DEQP003')) {
    const sansActe = coter(base, { ...e, actes: ((e.actes as string[]) ?? []).filter((v) => !ACTES_CCAM.includes(v)) });
    const g = sansActe.lignes.find((l) => l.code === 'G');
    if (g) {
      const surG = sansActe.lignes.filter((l) => ['CRN', 'CRM', 'CRD', 'CRS', 'MHP', 'MUT', 'MCU'].includes(l.code)).reduce((s, l) => s + l.montant, 0);
      if (g.montant + surG > seul[0].montant) faute(`P27 : l’acte seul alors que G et sa majoration le dépassent : ${ligne}`);
      const mhp = sansActe.lignes.some((l) => l.code === 'MHP');
      if (mhp !== res.aVerifier.some((v) => v.question.includes('sans sa majoration MHP'))) faute(`P27 : « ? » de la MHP ${mhp ? 'absent quand G la porterait' : 'quand G ne la porterait pas'} : ${ligne}`);
    }
  }
  if (has('SNP') && e.adresse !== 'sas') faute('SNP sans le SAS');
  if ((has('SNP') || (has('SHE') && e.adresse === 'sas')) && ['associe', 'choisit', 'mt'].includes(e.relation as string)) faute(`SNP ou SHE pour associe, choisit ou mt : ${ligne}`);
  // Tâche 7, section 0 : la MD (ou la MDM) pour le patient du médecin, adressé par le SAS, visite justifiée faite plus de 24 h
  // après l'appel, de 8 h à 20 h ; jamais ailleurs pour un patient adressé par le SAS.
  const mdSasMt = e.relation === 'mt' && e.sas24h === false && e.justifiee === true && ['jour', '19-20'].includes(e.heure as string);
  if ((has('MD') || has('MDM')) && e.adresse === 'sas' && !mdSasMt) faute(`MD adressé par le SAS : ${ligne}`);
  if (e.adresse === 'sas' && mdSasMt && e.lieu === 'domicile' && e.rangDomicile === 'premier' && res.statut === 'ok' && !(has('MD') || has('MDM')) && !gesteSeul) faute(`SAS, patient du médecin, après 24 h, de jour, sans MD : ${ligne}`);
  // Tâche 7, section 0 : `associe` et `choisit` adressés par le SAS : le « ? » de la SNP seulement quand un acte de la NGAP reste
  // sur la ligne ; sur un acte de la CCAM qui l'emporte, la raison de l'acte.
  // (À domicile, un geste articulaire qui l'emporte sur la visite la laisse « Non ajoutée » : M12, les deux lectures du geste.)
  const porteur = c.some((x) => NATURE.get(x) === 'acte' && !CCAM.has(x)) || (e.lieu === 'domicile' && GESTES_ARTICULAIRES.some(has));
  if (['associe', 'choisit'].includes(e.relation as string) && res.nePasAjouter.some((x) => x.code === 'SNP' && NON_AJOUTEE.test(x.raison)) && !porteur) {
    faute(`SNP « Non ajoutée » sans acte de la NGAP sur la ligne : ${ligne}`);
  }
  if (['associe', 'choisit'].includes(e.relation as string) && res.nePasAjouter.some((x) => x.code === 'SNP' && x.raison.startsWith('Majoration de la NGAP')) && res.aVerifier.some((v) => /adressé par le SAS : la SNP exclut/.test(v.question))) {
    faute('« ? » de la SNP avec la raison de l’acte de la CCAM');
  }
  // Tâche 7, ronde 1 : ni SNP ni SHE à côté d'une consultation complexe ou très complexe (« Les majorations SNP et SHE ne se
  // cumulent pas avec : […] les consultations complexes et très complexes du champ des soins non programmés », NGAP p. 26), pour
  // toutes les relations : ni sur la ligne, ni « Non ajoutée », ni le « ? » de l'associé ou du patient qui choisit le médecin.
  if (COMPLEXES.some(has)) {
    if (has('SNP') || has('SHE')) faute(`SNP ou SHE avec une consultation complexe ou très complexe : ${ligne}`);
    if (res.nePasAjouter.some((x) => ['SNP', 'SHE'].includes(x.code) && NON_AJOUTEE.test(x.raison))) faute(`SNP ou SHE « Non ajoutée » avec une consultation complexe ou très complexe : ${ligne}`);
    if (res.aVerifier.some((v) => /adressé par le SAS : la SNP exclut/.test(v.question))) faute(`« ? » de la SNP avec une consultation complexe ou très complexe : ${ligne}`);
  }
  // Tâche 7, ronde 1 : la spirométrie ne se cumule avec G qu'au dépistage de la BPCO, « plus de 40 ans » (LAP p. 22, point 11) :
  // jamais avant 26 ans.
  if (has('G') && has('GLQP012') && (e.spiroBpco !== true || MOINS_DE_26.includes(e.age as string))) faute(`spirométrie avec G hors du dépistage de la BPCO, ou avant 26 ans : ${ligne}`);
  // Tâche 7, ronde 1 : un geste articulaire à domicile qui vaut plus que VG seule et moins que VG et la majoration qu'elle porterait
  // n'est jamais sur une ligne (l'ordre change selon la lecture : non couvert).
  if (e.lieu === 'domicile' && GESTES_ARTICULAIRES.some(has) && bandeDuGeste(base, e)?.dans) faute(`geste articulaire à domicile entre VG seule et VG avec sa majoration : ${ligne}`);
  // Tâche 7, section 0 : les « ? » de la MOP réservée au secteur 1 ne sortent qu'en secteur 1.
  if (res.aVerifier.some((v) => /réservée au secteur 1 et à l’OPTAM/.test(v.question)) && e.secteur !== 's1') faute('« ? » de la MOP hors du secteur 1');
  if ((has('MIS') || has('PIV')) && e.secteur !== 's1') faute('MIS ou PIV hors secteur 1');
  if (has('SHE') && !['19-20', '20-21'].includes(e.heure as string)) faute('SHE hors de 19 h-21 h');
  if (has('SHE') && !(has('SNP') || has('MRT'))) faute('SHE sans SNP ni MRT');
  if (has('MRT') && !(e.adresse === '15' && e.relation === 'mt' && e.lieu === 'cabinet')) faute('MRT hors du cabinet du médecin traitant, à la demande du 15');
  if (has('MVR') && !(e.lieu === 'domicile' && e.adresse === 'sas' && e.sas24h === true)) faute('MVR hors visite SAS sous 24 h');
  if (n(DEPL) > 0 && e.garde === true) faute('MD et garde');
  if (has('VRN') && !(e.lieu === 'domicile' && e.rangDomicile === 'premier')) faute('VRx hors premier patient');
  // Famille 5 : la CCAM sur la ligne.
  const ccam = c.filter((x) => CCAM.has(x));
  if (ccam.length > 0 && !CONSULTATIONS.some(has) && c.some((x) => MAJ_NGAP.has(x))) faute(`majoration NGAP sans consultation, sur un acte CCAM : ${ligne}`);
  if (has('G') && GAGNE_G.some(has)) faute(`G avec un acte qui l’emporte : ${ligne}`);
  if (has('M') && (has('G') || has('DEQP003') || ![...GAGNE_G.slice(0, 12), ...M_DU_CABINET].some(has))) faute(`M hors de son contexte : ${ligne}`);
  if (has('M') && !(e.lieu === 'cabinet' && e.soinsUrgence === true && ['ouvre', 'samedi-matin'].includes(e.jour as string) && ['jour', '19-20'].includes(e.heure as string))) faute('M hors du cabinet en journée, ou sans urgence');
  if (ccam.length > 0 && e.lieu === 'teleconsultation') faute('acte CCAM en téléconsultation');
  if (has('JKGD004')) faute('JKGD004 sur la ligne');
  // Famille 6.
  // Plan 2, tâche 1 : la MHP d'une téléconsultation seulement quand le médecin répond qu'elle n'est pas régulée (« à préciser »,
  // le défaut, n'ajoute rien).
  if (has('MHP') && e.lieu === 'teleconsultation' && e.tcRegulee !== 'non') faute('MHP en téléconsultation sans « non » à tcRegulee');
  if (has('IKM') && e.zoneMontagne !== 'les-deux') faute(`IKM sans les deux en zone de montagne : ${ligne}`);
  if (has('IK') && e.zoneMontagne === 'les-deux') faute(`IK de plaine, les deux en zone de montagne : ${ligne}`);
  if (has('IKM') && e.zoneMontagne === 'un-seul') faute('IKM sur un trajet mixte');
  if (e.lieu === 'cabinet' && a(e, 'ecg') && a(e, 'diu') && e.diuGeste === 'ablation-simple' && has('DEQP003') && (has('G') || c.some((x) => MAJ_NGAP.has(x)))) faute(`ECG + JKGD004 avec la consultation ou une majoration : ${ligne}`);
  if (res.aVerifier.some((v) => v.question.startsWith('ECG et ablation simple')) && !(has('DEQP003') && !has('G'))) faute(`« ? » de JKGD004 hors de sa ligne : ${ligne}`);
  if (res.aVerifier.some((v) => v.question.startsWith('Tarif de la CCAM'))) faute('« ? » du tarif de la CCAM');
  if (has('MDM') && !['un-seul', 'les-deux'].includes(e.zoneMontagne as string)) faute('MDM hors de la zone de montagne');
  if (has('MD') && ['un-seul', 'les-deux'].includes(e.zoneMontagne as string) && e.rangDomicile === 'premier') faute(`MD en zone de montagne, premier patient : ${ligne}`);
  if (res.aVerifier.some((v) => /^ECG et un second acte : la ligne suit/.test(v.question)) && !['QZHA001', ...GESTES_ARTICULAIRES, 'JKLD001', 'JKKD001', 'JKGD001', 'GLQP012', 'JKHD001'].some(has)) {
    faute(`« ? » à deux lectures de l’ECG sans acte à cumul propre : ${ligne}`);
  }
  if (res.aVerifier.some((v) => /garde régulée \(CRN, CRM, CRD\) ne nomment|le texte ne dit rien de la téléconsultation/.test(v.question))) faute('ancien « ? » de la téléconsultation régulée');
  const actesCcam = ccam.filter((x) => x !== 'M' && !SUPPLEMENTS.includes(x));
  if (has('YYYY490') && !(has('DEQP003') && e.lieu === 'domicile' && e.rangDomicile === 'premier' && e.ecgDomicile === 'domicile')) faute(`YYYY490 hors de l’ECG chez le patient : ${ligne}`);
  if (actesCcam.length > 2) faute(`trois actes CCAM : ${ligne}`);
  if (actesCcam.length === 2) {
    const l = res.lignes.filter((x) => actesCcam.includes(x.code));
    if (has('G') || has('VG')) faute(`deux actes CCAM avec la consultation : ${ligne}`);
    if (!(l.some((x) => x.taux === 1 && x.saisie.association === '1') && l.some((x) => x.taux === 0.5 && x.saisie.association === '2'))) faute(`deux actes CCAM sans 100 % (code 1) et 50 % (code 2) : ${ligne}`);
    // Plaquettes de MG France, ronde 1 : le dépistage de la surdité et l'examen de la vision s'associent sans ECG (CCAM, III-3 B 1).
    if (!has('DEQP003') && !(has('CDRP002') && has('BLQP010'))) faute(`deux actes CCAM sans ECG : ${ligne}`);
  }
  if (actesCcam.length === 1 && res.lignes.find((x) => x.code === actesCcam[0])?.saisie.association) faute(`code association sur un acte seul : ${ligne}`);
  if (has('QZHA001') && has('G') && res.lignes.find((x) => x.code === 'QZHA001')?.taux !== 0.5) faute('biopsie avec G à un autre taux que 50 %');
  if (GESTES_ARTICULAIRES.some(has) && (has('VG') || has('VL') || has('VSP'))) faute(`geste articulaire avec VG, VL ou VSP : ${ligne}`);
  if (actesCcam.length > 0 && e.lieu === 'domicile' && !(e.rangDomicile === 'premier' && actesCcam.every((x) => ['DEQP003', ...GESTES_ARTICULAIRES].includes(x)))) {
    faute(`acte CCAM à domicile hors de l’ECG et de l’articulation, ou hors du premier patient : ${ligne}`);
  }
}

// ——— Les invariants du plan (tâche 7, étape 1) ———

/** Arrondi au centime, demi vers le haut, comme le moteur (en entiers). */
const centimes = (euros: number, taux: number, quantite = 1) =>
  Math.floor((Math.round(euros * 100) * Math.round(taux * 1_000_000) * quantite + 500_000) / 1_000_000);

/**
 * Les invariants du plan sur un résultat (et ses alternatives) : chacun se lit sur les règles et les tarifs
 * de la base, sans refaire le calcul du moteur. Ce qui vaut le jour de l'acte se décide ici, depuis `r.dateActe`, sans
 * `enVigueur` ni `dateValeurs` du moteur (plan 2, tâche 1) : sans quoi un tarif prévu que le moteur appliquerait passerait.
 */
export function controlerInvariants(base: Base, r: Reponses, x: Resultat, f: Fautes): void {
  const e = reponsesEffectives(base, r);
  const date = estDate(r.dateActe) ? r.dateActe : '';
  if (x.dateValeurs !== date) noter(f, `dateValeurs ${x.dateValeurs || '-'} ≠ date de l’acte ${date || '-'}`, r);
  const enCours = base.regles.filter((g) => date && g.statut === 'en-vigueur' && dansSesDates(g, date));
  const vraies = enCours.filter((g) => g.type !== 'association' && g.type !== 'verification' && vraie(g.si, e));
  const sansTarif = new Set(base.codes.filter((c) => c.tarifs.length === 0).map((c) => c.code));
  if (x.alternatives.length === 1) noter(f, 'une seule alternative (c’est le résultat lui-même)', r);
  if (x.alternatives.length > 0 && (x.statut !== 'non-couvert' || x.lignes.length > 0 || x.total !== 0)) noter(f, 'alternatives avec un statut ou des lignes en propre', r);
  const vues = new Set<string>();
  for (const res of [x, ...x.alternatives]) {
    const codes = res.lignes.map((l) => l.code);
    // Une alternative vidée (« rien ne reste ») est écartée, et deux alternatives n'ont pas les mêmes lignes.
    if (res !== x && res.lignes.length === 0) noter(f, `alternative vide (${res.statut})`, r);
    const sig = JSON.stringify(res.lignes.map((l) => [l.code, l.taux, l.montant]));
    if (res !== x && vues.has(sig)) noter(f, 'deux alternatives aux mêmes lignes', r);
    vues.add(sig);
    // Total = somme des lignes (au centime).
    const somme = res.lignes.reduce((s, l) => s + Math.round(l.montant * 100), 0);
    if (somme !== Math.round(res.total * 100)) noter(f, `total ${res.total} ≠ somme des lignes ${somme / 100}`, r);
    if (res.statut !== 'ok' && res.lignes.length > 0) noter(f, `des lignes au statut ${res.statut}`, r);
    for (const l of res.lignes) {
      const code = base.codes.find((c) => c.code === l.code);
      if (!code) {
        noter(f, `code inconnu sur la ligne : ${l.code}`, r);
        continue;
      }
      if (sansTarif.has(l.code)) noter(f, `code sans tarif sur la ligne : ${l.code}`, r);
      // Jamais une ligne issue d'une règle fausse : une base ou un ajout vrai, en vigueur, qui pose ce code avec cette raison, et
      // à la quantité qu'il compte (une ligne à quantité : la réponse moins l'abattement, positive ; sinon, aucune quantité).
      const quantites = vraies
        .filter((g) => (g.type === 'base' || g.type === 'ajout') && g.code === l.code && g.raison === l.raison)
        .map((g) => quantiteDe(g, e))
        .filter((q) => q === undefined || q > 0);
      if (quantites.length === 0) noter(f, `ligne ${l.code} sans règle vraie qui la pose`, r);
      else if (!quantites.includes(l.quantite)) noter(f, `quantité de ${l.code} : ${l.quantite ?? '-'} pour ${quantites.map((q) => q ?? '-').join(' ou ')}`, r);
      // Montant = tarif en vigueur le jour de l'acte (celui du secteur, sinon « tous »), × taux × quantité ; jamais une valeur prévue.
      const enVig = date ? tarifsDuJour(code, e.secteur, date, 'en-vigueur') : [];
      const montant = (t: Tarif) => centimes(t.montant, l.taux, l.quantite ?? 1);
      if (date && tarifsDuJour(code, e.secteur, date, 'prevue').some((t) => montant(t) === Math.round(l.montant * 100) && !enVig.some((v) => montant(v) === montant(t)))) {
        noter(f, `ligne ${l.code} au tarif prévu`, r);
      }
      if (enVig.length === 0) noter(f, `ligne ${l.code} sans tarif en vigueur le ${date}`, r);
      else if (enVig.length > 1) noter(f, `ligne ${l.code} : deux tarifs en vigueur le ${date}`, r);
      else if (montant(enVig[0]) !== Math.round(l.montant * 100)) noter(f, `montant de ${l.code} : ${l.montant} pour ${enVig[0].montant} × ${l.taux} × ${l.quantite ?? 1}`, r);
      // Un taux autre que 1 vient d'une association vraie sur la ligne, qui vise ce code avec ce taux.
      if (l.taux !== 1 && !enCours.some((g) => g.type === 'association' && g.code === l.code && g.taux === l.taux && vraie(g.si, e, codes))) noter(f, `taux de ${l.code} sans association vraie`, r);
    }
    // Jamais un code retiré à côté de celui qui le retire (exclusion vraie).
    for (const g of vraies) if (g.type === 'exclusion' && codes.includes(g.garde as string) && codes.includes(g.retire as string)) noter(f, `${g.retire} sur la ligne avec ${g.garde} (exclusion ${g.id})`, r);
    // Un code en « Ne pas ajouter » n'est pas sur la ligne ; « Non ajoutée : voir « À vérifier » » renvoie à un « ? ».
    for (const npa of res.nePasAjouter) {
      if (codes.includes(npa.code)) noter(f, `${npa.code} sur la ligne et en « Ne pas ajouter »`, r);
      if (NON_AJOUTEE.test(npa.raison) && res.aVerifier.length === 0 && x.aVerifier.length === 0) noter(f, `${npa.code} « Non ajoutée : voir « À vérifier » » sans aucun « ? »`, r);
    }
  }
  // Avant le lot (aucune règle en vigueur) : rien.
  if (date && enCours.length === 0 && (x.statut !== 'non-couvert' || x.lignes.length > 0)) noter(f, `une cotation le ${date}, avant toute règle`, r);
}

// ——— Les actes par paires ———

/**
 * Chaque paire d'actes de la liste (190), cochés ensemble : les écrans, les invariants des familles et du plan, et les lectures,
 * sur des réponses tirées pour le reste. `parLieu` : chaque paire dans chaque lieu (`n` jeux chacun) ; sinon un seul jeu par
 * paire, le lieu tiré. Rend le nombre de jeux.
 */
export function controlerPaires(base: Base, n: number, graine: number, parLieu: boolean, f: Fautes): number {
  const h = hasard(graine);
  const actes = optionsDe(base, 'actes');
  const lieux = optionsDe(base, 'lieu');
  const aq = apparaitQuand(base);
  let joues = 0;
  for (let i = 0; i < actes.length; i++) {
    for (let j = i + 1; j < actes.length; j++) {
      for (const lieu of parLieu ? lieux : [null]) {
        for (let k = 0; k < (parLieu ? n : 1); k++) {
          const r: Reponses = { dateActe: dateDuJeu(base, joues), territoire: 'metropole', lieu: lieu ?? parmi(h, ['cabinet', 'cabinet', 'domicile', 'teleconsultation', 'sans-patient']), actes: [actes[i], actes[j]] };
          for (const q of base.questions) {
            if (q.id in r || q.id === 'dateActe' || h() < 0.3) continue;
            if (q.id === 'rangDomicile') r[q.id] = h() < 0.6 ? 'premier' : parmi(h, optionsDe(base, q.id));
            else if (q.type === 'oui-non') r[q.id] = h() < 0.5;
            else if (q.type === 'choix') r[q.id] = parmi(h, optionsDe(base, q.id));
            else if (q.type === 'nombre') r[q.id] = parmi(h, [0, 3, 7]);
          }
          joues++;
          const x = controlerEcran(base, r, f, aq);
          controlerInvariants(base, r, x, f);
          controlerLectures(base, r, x, f);
        }
      }
    }
  }
  return joues;
}

// ——— Le silence : aucun acte coché ne disparaît sans un mot ———

/** Les codes qui nomment chaque acte de la liste : en mots entiers, à la casse (« MIC », pas « domicile »). */
const CODES_DES_ACTES: Record<string, string[]> = {
  'examen-enfant': ['COE', 'COD', 'COB'], 'apres-hospit': ['GL1', 'MSH', 'MIC'], deprescription: ['GL2'], dossier: ['MPH', 'GL3'], 'visite-longue': ['VL'],
  'soins-palliatifs': ['VSP'], imt: ['IMT'], ccp: ['CCP'], annonce: ['MIS', 'PIV'], 'adressage-4j': ['MUT'], 'teleexpertise-donnee': ['TE2'],
  'teleexpertise-demandee': ['RQD'], ecg: ['DEQP003'], frottis: ['JKHD001'], articulaire: GESTES_ARTICULAIRES, diu: ['JKLD001', 'JKKD001', 'JKGD001', 'JKGD004'],
  implant: ['QZLA004', 'QZGA002'], suture: [...GAGNE_G.slice(0, 12), 'QZJA002'], biopsie: ['QZHA001'], spirometrie: ['GLQP012'],
  epg: ['EPG'], rdv: ['RDV'], 'avis-consultant': ['APC', 'APV'], cso: ['CSO'], cse: ['CSE'], ase: ['ASE'], cte: ['CTE'],
  oreille: ['CAGD001', 'CAGD002'], 'canal-carpien': ['AHLB006'], 'test-evaluation': ['ALQP003', 'ALQP006'], 'depistage-enfant': ['CDRP002', 'BLQP010'],
  traumatologie: ['MADP001', 'MEEP002', 'MFEP001', 'MZMP001', 'MGMP001', 'NFMP001', 'NFMP002', 'NGMP001', 'NGMP002'], 'petit-geste': ['MJPA010', 'EGFA007', 'QAGA003', 'GABD002'],
};
/** Les mots qui nomment chaque acte : au début d'un mot, sans la casse (« articul », pas « particulier »). */
const MOTS_DES_ACTES: Record<string, string[]> = {
  'examen-enfant': ['examen obligatoire'], 'apres-hospit': ['séjour'], dossier: ['dossier'], 'visite-longue': ['visite longue'], annonce: ['pathologie annoncée'],
  ecg: ['ECG'], frottis: ['frottis'], articulaire: ['articul'], diu: ['stérilet'], implant: ['implant'], suture: ['plaie', 'suture'], biopsie: ['biopsie'],
  spirometrie: ['spirom'], epg: ['coparent'], rdv: ['rendez-vous prévention'], 'avis-consultant': ['avis ponctuel'], cso: ['obésité'], cse: ['autiste'],
  ase: ['protection de l'], cte: ['repérage'], oreille: ['bouchon'], 'canal-carpien': ['canal carpien'], 'test-evaluation': ['test'],
  'depistage-enfant': ['dépistage'], traumatologie: ['contention', 'attelle', 'réduction'], 'petit-geste': ['petit geste', 'panaris', 'tamponnement'],
};
const echapper = (t: string) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Le résultat nomme l'acte : un de ses codes sur la ligne, en « Ne pas ajouter », ou en mot entier dans une raison ou un « ? » ;
 * ou un de ses mots au début d'un mot d'une raison ou d'un « ? ».
 */
export function nommeLActe(acte: string, x: Resultat): boolean {
  const codes = CODES_DES_ACTES[acte] ?? [];
  const mots = MOTS_DES_ACTES[acte] ?? [];
  if ([...x.lignes.map((l) => l.code), ...x.nePasAjouter.map((y) => y.code)].some((c) => codes.includes(c))) return true;
  const textes = [...x.nePasAjouter.map((y) => y.raison), ...x.aVerifier.map((v) => v.question)];
  return textes.some(
    (t) =>
      codes.some((c) => new RegExp(`(^|[^A-Za-z0-9])${echapper(c)}([^A-Za-z0-9]|$)`).test(t)) ||
      mots.some((m) => new RegExp(`(^|[^\\p{L}\\p{N}])${echapper(m)}`, 'iu').test(t)),
  );
}

/**
 * Chaque acte de la liste × chaque lieu, `n` jeux de réponses tirés (l'acte seul coché quatre fois sur cinq,
 * sinon avec un second) : un résultat est muet pour l'acte s'il n'est ni hors champ, ni « manque », ni à deux
 * cotations, et que ni ses lignes, ni « Ne pas ajouter », ni « À vérifier » ne nomment l'acte (`acteMuet`). Contrôle de la
 * famille 6 (« rien ne reste » compris).
 */
/**
 * L'acte coché disparaît sans un mot du résultat `x` des réponses `r` : ni hors champ, ni « manque », ni deux cotations, et
 * `nommeLActe` faux. Un « Précise » n'excuse un acte de la NGAP que s'il le concerne (plan 2, tâche 1, ronde 1) : répondre à
 * l'une des questions encore « à préciser » (réponse effective) le fait paraître (une autre option, et le résultat est hors
 * champ, à deux cotations, ou nomme l'acte). Sans quoi n'importe quel « Précise » (celui de `tcRegulee`, la nuit en
 * téléconsultation) excusait n'importe quel acte disparu.
 */
export function acteMuet(base: Base, r: Reponses, acte: string, x: Resultat): boolean {
  const parle = (y: Resultat) => y.statut === 'hors-champ' || y.alternatives.length > 0 || nommeLActe(acte, y);
  if (parle(x) || x.manque.length > 0) return false;
  if (ACTES_CCAM.includes(acte) || !x.aVerifier.some((v) => /^Précise/.test(v.question))) return true;
  const e = reponsesEffectives(base, r);
  const ouvertes = base.questions.filter((q) => e[q.id] === 'a-preciser');
  return !ouvertes.some((q) => optionsDe(base, q.id).some((o) => o !== 'a-preciser' && parle(coter(base, { ...r, [q.id]: o }))));
}

export function controlerSilence(base: Base, n: number, graine: number, f: Fautes): number {
  const h = hasard(graine);
  const lieux = optionsDe(base, 'lieu');
  const tous = optionsDe(base, 'actes');
  const inconnus = tous.filter((x) => !(x in CODES_DES_ACTES));
  if (inconnus.length > 0) noter(f, `acte sans mots pour le contrôle du silence : ${inconnus.join(', ')}`, {});
  let joues = 0;
  for (const acte of tous) {
    for (const lieu of lieux) {
      for (let k = 0; k < n; k++) {
        const r: Reponses = { dateActe: dateDuJeu(base, joues), territoire: 'metropole', lieu, actes: h() < 0.8 ? [acte] : [...new Set([acte, parmi(h, tous)])] };
        for (const q of base.questions) {
          if (q.id in r || q.id === 'dateActe' || h() < 0.35) continue;
          if (q.id === 'rangDomicile') r[q.id] = h() < 0.4 ? 'famille-au-dela' : parmi(h, optionsDe(base, q.id));
          else if (q.id === 'tcParcours') r[q.id] = h() < 0.4 ? 'non' : parmi(h, optionsDe(base, q.id));
          else if (q.type === 'oui-non') r[q.id] = h() < 0.5;
          else if (q.type === 'choix') r[q.id] = parmi(h, optionsDe(base, q.id));
          else if (q.type === 'nombre') r[q.id] = parmi(h, [0, 3, 7]);
        }
        joues++;
        const x = coter(base, r);
        if (acteMuet(base, r, acte, x)) noter(f, `${acte} × ${lieu} (${x.statut}) : l'acte disparaît sans un mot`, r);
      }
    }
  }
  return joues;
}

// ——— L'ordre : une réponse ne fait bouger aucune question au-dessus d'elle ———

/** `n` paires de jeux de réponses qui ne diffèrent que d'une réponse (changée ou retirée) : l'écran au-dessus d'elle ne bouge pas. */
export function controlerOrdre(base: Base, n: number, graine: number, f: Fautes): void {
  const h = hasard(graine);
  const Q = base.questions;
  const valeurs = (q: (typeof Q)[number]): unknown[] =>
    q.options ? q.options.map((o) => o.valeur) : q.type === 'oui-non' ? [true, false] : q.type === 'nombre' ? [0, 3, 12] : q.type === 'date' ? [dateDuJeu(base, 1), '2025-06-02'] : [true, false];
  for (let k = 0; k < n; k++) {
    const r: Reponses = {};
    for (const q of Q) if (h() < 0.7) r[q.id] = (q.type === 'actes' ? valeurs(q).filter(() => h() < 0.15) : parmi(h, valeurs(q))) as never;
    r.dateActe = dateDuJeu(base, k);
    const avant = new Set(questionsUtiles(base, r).map((q) => q.id));
    const i = Math.floor(h() * Q.length);
    const q = Q[i];
    const r2: Reponses = { ...r };
    if (h() < 0.4) delete r2[q.id];
    else r2[q.id] = (q.type === 'actes' ? valeurs(q).filter(() => h() < 0.2) : parmi(h, valeurs(q))) as never;
    const apres = new Set(questionsUtiles(base, r2).map((x) => x.id));
    for (let j = 0; j < i; j++) if (avant.has(Q[j].id) !== apres.has(Q[j].id)) noter(f, `${q.id} fait bouger ${Q[j].id}, au-dessus`, r);
  }
}

// ——— M12 : aucune ligne ne porte de l'argent qu'une seule lecture facture ———

/** Les lignes, comparables : code et montant, triés. */
const signature = (x: Resultat) => JSON.stringify([x.statut, x.lignes.map((l) => [l.code, l.montant]).sort(), x.alternatives.map((y) => y.lignes.map((l) => l.code).sort()).sort()]);

/**
 * À domicile, premier patient, un geste articulaire avec la visite (famille 6) : lecture B, la visite et ses majorations sans
 * l'acte (on cote sans le geste). Un code en « Non ajoutée » y est facturé (ou l'est par une autre lecture déjà signalée), un
 * code « dû dans aucune lecture » ne l'est pas ; la ligne est l'acte seul (avec les IK que la visite ouvre aussi, à la même
 * quantité, et l'ID en « Non ajoutée »), ou celle de la lecture B.
 */
export function controlerM12Domicile(base: Base, n: number, graine: number, f: Fautes): void {
  const h = hasard(graine);
  const GESTES = [['ponction', 'membre-superieur'], ['ponction', 'membre-inferieur'], ['evacuation', 'membre-superieur'], ['evacuation', 'membre-inferieur'],
    ['injection', 'membre-superieur'], ['injection', 'membre-inferieur'], ['injection', 'rachis']];
  for (let k = 0; k < n; k++) {
    const [geste, siege] = parmi(h, GESTES);
    const r: Reponses = { dateActe: dateDuJeu(base, k), lieu: 'domicile', rangDomicile: 'premier', articulaireGeste: geste, articulaireSiege: siege };
    for (const q of base.questions) {
      if (q.id in r || q.id === 'dateActe' || q.id === 'territoire' || (h() < 0.15 && !['jour', 'heure', 'actes'].includes(q.id))) continue;
      if (q.type === 'oui-non') r[q.id] = h() < 0.5;
      else if (q.type === 'choix') r[q.id] = parmi(h, optionsDe(base, q.id));
      else if (q.type === 'nombre') r[q.id] = parmi(h, [0, 2, 3, 7, 12]);
      else if (q.type === 'actes') r[q.id] = ['articulaire', ...optionsDe(base, q.id).filter((v) => v !== 'articulaire' && h() < 0.03)];
    }
    controlerM12DomicileJeu(base, r, f);
  }
}

/** Le contrôle M12 à domicile sur un jeu de réponses (plan 3, tâche 2c : sorti de la boucle, pour épingler un jeu dans les essais légers). */
export function controlerM12DomicileJeu(base: Base, r: Reponses, f: Fautes): void {
  const x = coter(base, r);
  // Tâche 7, ronde 1 : dans la bande (plus que VG seule, moins que VG et sa majoration), aucune ligne ; la raison de la bande
  // seulement dans la bande.
  const bd = bandeDuGeste(base, reponsesEffectives(base, r));
  if (bd?.dans && x.lignes.length > 0) noter(f, `geste dans la bande, sur une ligne : ${bd.acte} (${bd.montant}) entre VG et ${bd.visite}`, r);
  // Plan 3, tâche 1 : sans le geste, le cas reste hors champ (un autre acte à domicile, le dossier, la montagne la nuit) :
  // la raison de la bande peut s'y ajouter aux autres, la cotation n'en dépend pas.
  const horsChampSansGeste = !bd && coter(base, { ...r, actes: (r.actes as string[]).filter((v) => v !== 'articulaire') }).statut === 'hors-champ';
  if (!bd?.dans && !horsChampSansGeste && x.aVerifier.some((v) => RAISON_BANDE.test(v.question))) noter(f, `raison de la bande hors de la bande : ${bd ? `${bd.acte} (${bd.montant}), visite ${bd.visite}` : 'sans visite VG'}`, r);
  if (x.statut !== 'ok') return;
  const b = coter(base, { ...r, actes: (r.actes as string[]).filter((v) => v !== 'articulaire') });
  if (b.statut !== 'ok') return;
  const lb = new Set(b.lignes.map((l) => l.code));
  const acte = x.lignes.find((l) => GESTES_ARTICULAIRES.includes(l.code));
  for (const npa of x.nePasAjouter) {
    const autre = b.nePasAjouter.some((m) => m.code === npa.code && NON_AJOUTEE.test(m.raison));
    if (NON_AJOUTEE.test(npa.raison) && !GESTES_ARTICULAIRES.includes(npa.code) && npa.code !== 'ID' && !lb.has(npa.code) && !autre) noter(f, `« Non ajoutée » sans être facturé en lecture B : ${npa.code}`, r);
    if (npa.code === 'ID' && NON_AJOUTEE.test(npa.raison) && !acte) noter(f, 'ID en « Ne pas ajouter » sans que l’acte reste seul', r);
    if (/^Due dans aucune lecture/.test(npa.raison) && lb.has(npa.code)) noter(f, `« Due dans aucune lecture » mais facturé en lecture B : ${npa.code}`, r);
  }
  if (acte) {
    for (const l of x.lignes) if (l.code !== acte.code && !['IK', 'IKM'].includes(l.code)) noter(f, `acte seul, avec ${l.code}`, r);
    for (const ik of ['IK', 'IKM']) {
      const ia = x.lignes.find((l) => l.code === ik);
      const ib = b.lignes.find((l) => l.code === ik);
      if (!!ia !== !!ib || (ia && ib && ia.quantite !== ib.quantite)) noter(f, `${ik} : ${ia?.quantite ?? '-'} avec l'acte seul, ${ib?.quantite ?? '-'} en lecture B`, r);
    }
    if (!x.nePasAjouter.some((y) => y.code === 'ID' && NON_AJOUTEE.test(y.raison))) noter(f, 'acte seul sans ID en « Non ajoutée »', r);
  } else if (x.lignes.map((l) => l.code).join('+') !== b.lignes.map((l) => l.code).join('+')) {
    noter(f, `la visite : ${x.lignes.map((l) => l.code).join('+')} contre ${b.lignes.map((l) => l.code).join('+')} sans l'acte`, r);
  }
}

/**
 * 80 ans, pas encore 81 (P11), une consultation longue cochée (après une hospitalisation, déprescription, dossier) : hors
 * des cas non couverts, la ligne est celle de 26 à 79 ans (lecture B) ; jamais une GL sur la ligne (famille 6).
 */
export function controlerM12Quatrevingts(base: Base, n: number, graine: number, f: Fautes): void {
  const h = hasard(graine);
  for (let k = 0; k < n; k++) {
    const r: Reponses = { dateActe: dateDuJeu(base, k), territoire: 'metropole', lieu: 'cabinet', relation: 'mt', age: '80' };
    for (const q of base.questions) {
      if (q.id in r || q.id === 'dateActe' || (h() < 0.2 && !['jour', 'heure', 'actes'].includes(q.id))) continue;
      if (q.id === 'actes') r.actes = [parmi(h, ['apres-hospit', 'deprescription', 'dossier']), ...optionsDe(base, 'actes').filter(() => h() < 0.04)];
      else if (q.type === 'oui-non') r[q.id] = h() < 0.5;
      else if (q.type === 'choix') r[q.id] = parmi(h, optionsDe(base, q.id));
      else if (q.type === 'nombre') r[q.id] = parmi(h, [0, 7]);
    }
    const x = coter(base, r);
    if (x.statut === 'hors-champ') continue;
    if ([x, ...x.alternatives].some((y) => y.lignes.some((l) => /^GL[123]$/.test(l.code)))) noter(f, 'GL sur la ligne à 80 ans', r);
    const b = coter(base, { ...r, age: '26-79' });
    if (b.statut !== 'hors-champ' && signature(x) !== signature(b)) noter(f, `80 ans : ${signature(x)} contre 26-79 ans : ${signature(b)}`.slice(0, 220), r);
  }
}

/**
 * Les « ? » à deux lectures dont un code nommé est sur la ligne parce que toutes les lectures le facturent : le code contesté,
 * lui, n'y est pas. Chacun relu (lectures de la famille 6, § 2 ; tâche 7), avec sa raison ; il vaut pour toutes les règles
 * qui portent le même texte (une par chemin). Un « ? » nouveau qui met sur la ligne un code qu'il nomme échoue jusqu'à sa
 * relecture ; une entrée qui ne correspond plus à rien échoue aussi (`lecturesPerimees`).
 */
export const LECTURES_RELUES: Record<string, { codes: string[]; raison: string }> = {
  'verification-articulaire-visite': {
    codes: ['VG', 'MD', 'MDM', 'MDN', 'MDI', 'MDD', 'MHP', 'MN', 'MM', 'F', 'IK'],
    raison: 'geste articulaire à domicile : la ligne porte la visite et ce qu’elle ouvre quand VG seule vaut au moins l’acte (les deux lectures la facturent alors) ; l’acte seul et les IK que la visite ouvre aussi quand il vaut plus que VG et les majorations VRN, VRM, VRD, VRS, MHP ou MVR qu’elle porterait ; entre les deux, l’ordre change selon la lecture : non couvert, sans ligne (famille 6 ; tâche 7, ronde 1 ; contrôle M12 à domicile)',
  },
  'verification-cse-frequence': { codes: ['CSE'], raison: 'CSE : « une par an » se lit par médecin ou pour l’enfant ; quand aucune autre CSE n’a été facturée cette année pour l’enfant, les deux lectures la facturent, et le « ? » demande de le vérifier (tâche 2b, ronde 1)' },
  'verification-msh-mic-consultation-complexe': { codes: ['VL', 'VSP', 'MPH', 'CCP'], raison: 'le « ? » porte sur MSH et MIC : les consultations complexes et très complexes « ne sont pas facturables avec une majoration complexe ou très complexe » (NGAP, 15.8 et 15.9), et MSH, MIC (15.5) ne sont pas dans leurs listes ; la consultation elle-même (VL, VSP, MPH, CCP) est due dans les deux lectures, seule la majoration est contestée (tâche 2c)' },
  'verification-gl1-80-ans': { codes: ['MSH', 'MIC'], raison: 'P11 : la GL1 est contestée ; G et la MSH ou la MIC, quand elles sont dues, le sont dans les deux lectures (famille 6)' },
  'verification-gl3-80-ans': { codes: ['MPH'], raison: 'P11, P12 : la GL3 est contestée ; la MPH du dossier APA est due dans les deux lectures (famille 6)' },
  'verification-gl-teleconsultation': { codes: ['TCG'], raison: 'C9 : la GL est contestée en téléconsultation ; la TCG est due dans les deux lectures' },
  'verification-id-visite': { codes: ['VG'], raison: 'P18 : l’ID est contestée avec la visite ; la visite est due dans les deux lectures' },
  'verification-ik-zone-montagne-md': { codes: ['IK'], raison: 'IKM sur un trajet mixte : l’IKM est contestée ; les IK de plaine, que les deux lectures remboursent au moins, sont sur la ligne (famille 6, ronde 2)' },
  'verification-md-sas': { codes: ['MVR', 'SNP', 'SHE'], raison: 'P7 : la MD est contestée ; la MVR, la SNP et la SHE sont dues dans les deux lectures (D5, D6 ; tâche 6)' },
  'verification-md-sas-sans-mvr': { codes: ['SNP'], raison: 'P7 bis : la MD est contestée ; la SNP (et la SHE) est due dans les deux lectures (D11 ; tâche 6)' },
  'verification-modificateur-m': { codes: ['M'], raison: 'le M suit la réponse du médecin (« soins d’urgence »), pas une lecture du texte (famille 6, § 2)' },
  'verification-msh-mic-pdsa': { codes: ['MSH', 'MIC'], raison: 'la nuit, à domicile : les IK sont contestées ; la MSH ou la MIC, dues, sont sur la ligne (famille 4)' },
  'verification-msh-mic-teleconsultation': { codes: ['TCG'], raison: 'C9 : la MSH et la MIC sont contestées en téléconsultation ; la TCG est due dans les deux lectures (famille 3)' },
  'verification-mu-visite-longue': { codes: ['VSP'], raison: 'la MU avec la visite longue ou la VSP est contestée et n’est pas ajoutée ; la VL ou la VSP est due (famille 2)' },
  'verification-remplacant-codes-medecin-traitant': {
    codes: ['GL1', 'GL3', 'VL', 'VSP', 'MSH', 'MIC', 'MRT', 'MUT'],
    raison: 'P22, point décidé « à confirmer » (le remplaçant adopte la situation du remplacé, convention 10-4), pas contesté : M12 ne s’y applique pas (famille 6, § 2)',
  },
};

/** Ce qui marque, dans un « ? », un point à deux lectures (contrôle « lectures » de la famille 6). */
export const DEUX_LECTURES = /lecture|deux façons|se lit|à confirmer|Autre lecture|ne dit pas|ne dit rien|texte muet|n’est pas nommé|n'est pas nommé|aucun texte ne/i;
const codesNommes = (base: Base, t: string) =>
  base.codes.map((c) => c.code).filter((c) => (c.length > 1 || c === 'F' || c === 'M') && new RegExp(`(^|[^A-Za-z0-9])${c}([^A-Za-z0-9]|$)`).test(t));

/**
 * Sur un résultat, chaque « ? » à deux lectures : les codes qu'il nomme et que la ligne porte doivent être de ceux que
 * `LECTURES_RELUES` dit facturés par toutes les lectures, pour l'une des règles qui portent ce texte.
 */
export function controlerLectures(base: Base, r: Reponses, x: Resultat, f: Fautes): void {
  const parTexte = new Map<string, string[]>();
  for (const g of base.regles) if (g.type === 'verification' && DEUX_LECTURES.test(g.raison)) parTexte.set(g.raison, [...(parTexte.get(g.raison) ?? []), g.id]);
  for (const res of [x, ...x.alternatives]) {
    for (const v of res.aVerifier) {
      const ids = parTexte.get(v.question);
      if (!ids) continue;
      const relus = new Set(ids.flatMap((id) => LECTURES_RELUES[id]?.codes ?? []));
      for (const c of codesNommes(base, v.question)) if (res.lignes.some((l) => l.code === c) && !relus.has(c)) noter(f, `« ? » à deux lectures (${ids[0]}) qui nomme ${c}, sur la ligne`, r);
    }
  }
}

/** Les entrées de `LECTURES_RELUES` qui ne correspondent plus à la base : règle absente, sans lecture, ou code qu'elle ne nomme pas. */
export function lecturesPerimees(base: Base): string[] {
  const p: string[] = [];
  for (const [id, { codes }] of Object.entries(LECTURES_RELUES)) {
    const g = base.regles.find((x) => x.id === id);
    if (!g || g.type !== 'verification') p.push(`${id} : pas une vérification de la base`);
    else if (!DEUX_LECTURES.test(g.raison)) p.push(`${id} : son « ? » ne dit plus deux lectures`);
    else for (const c of codes) if (!codesNommes(base, g.raison).includes(c)) p.push(`${id} : ne nomme pas ${c}`);
  }
  return p;
}

// ——— P27 : contextes de majoration × actes qui l'emportent sur G × secteurs ———

/**
 * P27 par analogie (relecture de la tâche 6) : pour chaque contexte de majoration, chaque acte qui l'emporte sur G seule et
 * chaque secteur, l'outil rend l'acte seul si l'acte vaut au moins G et la majoration, et « hors champ » sinon ; quand G porterait
 * la MHP, l'acte seul a le « ? » de la MHP, sinon jamais (tâche 7, ronde 1). 13 contextes × 14 actes × 2 secteurs = 364
 * combinaisons, à chaque date de `periodesDeLaBase` ; G, la majoration et l'acte à leur tarif de ce jour (plan 2, tâche 1).
 */
export function controlerP27(base: Base, f: Fautes): number {
  const tarif = (c: string, s: string, date: Iso) => {
    const code = base.codes.find((k) => k.code === c);
    return code ? tarifDe(code, s, date)?.montant ?? NaN : NaN;
  };
  const SUT: Record<string, [string, string | null]> = {
    QZJA017: ['superficielle-ailleurs', '3-10'], QZJA015: ['superficielle-ailleurs', 'plus-10'], QAJA013: ['superficielle-face', 'moins-3'],
    QAJA005: ['superficielle-face', '3-10'], QAJA002: ['superficielle-face', 'plus-10'], QZJA016: ['profonde-ailleurs', 'moins-3'],
    QZJA012: ['profonde-ailleurs', '3-10'], QZJA001: ['profonde-ailleurs', 'plus-10'], QAJA004: ['profonde-face', 'moins-3'],
    QAJA006: ['profonde-face', '3-10'], QAJA012: ['profonde-face', 'plus-10'], QCJA001: ['profonde-main', null],
  };
  const acte = (c: string): Reponses =>
    c in SUT
      ? { actes: ['suture'], plaie: SUT[c][0], ...(SUT[c][1] ? { plaieLongueur: SUT[c][1] as string } : {}), soinsUrgence: false }
      : c === 'QZGA002'
        ? { actes: ['implant'], implantGeste: 'ablation-changement', soinsUrgence: false }
        : { actes: ['spirometrie'], spiroBpco: false };
  // Chaque contexte et les majorations que G y porterait (leurs tarifs se lisent dans la base, au jour de l'acte).
  const CTX: [string, string[], Reponses & { plus?: string }][] = [
    ['CRN', ['CRN'], { jour: 'ouvre', heure: '21-24', garde: true }], ['CRM', ['CRM'], { jour: 'ouvre', heure: '0-6', garde: true }],
    ['CRD', ['CRD'], { jour: 'dimanche-ferie', heure: 'jour', garde: true }], ['CRS', ['CRS'], { jour: 'samedi-aprem', heure: 'jour', garde: true }],
    ['MHP', ['MHP'], { jour: 'ouvre', heure: '21-24', garde: false, urgence: false }],
    ['MHP soir', ['MHP'], { jour: 'ouvre', heure: '20-21', garde: false, adresse: 'non', urgence: false }],
    ['MHP appel', ['MHP'], { jour: 'ouvre', heure: '0-6', garde: false, urgence: true, appel19h7h: false }],
    ['MHP+MUT', ['MHP', 'MUT'], { jour: 'ouvre', heure: '21-24', garde: false, urgence: false, relation: 'mt', plus: 'adressage-4j' }],
    ['MUT', ['MUT'], { jour: 'ouvre', heure: 'jour', relation: 'mt', plus: 'adressage-4j' }],
    ['MUT samedi', ['MUT'], { jour: 'samedi-aprem', heure: 'jour', garde: false, relation: 'mt', plus: 'adressage-4j' }],
    ['MCU', ['MCU'], { jour: 'ouvre', heure: 'jour', relation: 'sans-mt', sollicite4j: true }],
    // Tâche 7, ronde 1 : G porterait F ou MN (« en sus des honoraires »), qui excluent la MHP : l'acte seul, sans le « ? » de la MHP.
    ['F', [], { jour: 'dimanche-ferie', heure: 'jour', garde: false, urgence: true }],
    ['MN', [], { jour: 'ouvre', heure: '21-24', garde: false, urgence: true, appel19h7h: true }],
  ];
  let n = 0;
  for (const date of periodesDeLaBase(base)) for (const [nom, majorations, ctx] of CTX) {
    for (const code of [...Object.keys(SUT), 'QZGA002', 'GLQP012']) {
      for (const s of ['s1', 's2']) {
        const x = acte(code);
        const { plus, ...c } = ctx;
        if (plus) x.actes = [...(x.actes as string[]), plus];
        const r: Reponses = { dateActe: date, lieu: 'cabinet', ...c, ...x, secteur: s };
        const res = coter(base, r);
        n++;
        const gEtMaj = [{ code: 'G' }, ...majorations.map((m) => ({ code: m }))].reduce((t, { code: m }) => t + tarif(m, s, date), 0);
        const attendu = gEtMaj > tarif(code, s, date) ? 'hors-champ' : 'ok';
        const lignes = res.lignes.map((l) => l.code).join('+');
        if (res.statut !== attendu || (attendu === 'ok' && lignes !== code)) noter(f, `P27 ${nom} ${code} ${s} : ${res.statut} ${lignes}, attendu ${attendu}`, r);
        // Le « ? » de la MHP (« sans sa majoration MHP ») quand G la porterait, et seulement alors (tâche 7, ronde 1).
        const mhp = nom.startsWith('MHP');
        if (res.statut === 'ok' && mhp !== res.aVerifier.some((v) => v.question.includes('sans sa majoration MHP'))) noter(f, `P27 ${nom} ${code} ${s} : « ? » de la MHP ${mhp ? 'absent' : 'présent'}`, r);
      }
    }
  }
  return n;
}

/**
 * Les réglages par défaut n'ajoutent jamais d'argent (relecture finale) : avec seulement `lieu` et `actes` répondus (le
 * reste à son défaut, le secteur à son défaut puis à `s1`), aucune ligne d'une autre nature que « acte » ne sort, ni
 * dans le résultat ni dans ses alternatives. Chaque lieu × aucun acte puis chaque acte × deux secteurs, puis chaque paire
 * d'actes × chaque lieu (secteur par défaut). Date de l'acte : un jour ouvré de mars 2026. Rend les jeux joués et les
 * fautes (« lieu acte secteur : CODE (nature) »).
 */
export function controlerDefauts(base: Base): { joues: { seuls: number; paires: number }; fautes: string[] } {
  const nature = new Map(base.codes.map((c) => [c.code, c.nature]));
  const options = (id: string) => base.questions.find((q) => q.id === id)?.options?.map((o) => o.valeur) ?? [];
  const lieux = options('lieu');
  const actes = options('actes');
  const sortie: string[] = [];
  const voir = (nom: string, r: Reponses) => {
    const x = coter(base, r);
    for (const res of [x, ...x.alternatives]) {
      const autres = res.lignes.filter((l) => nature.get(l.code) !== 'acte');
      if (autres.length > 0) sortie.push(`${nom} : ${autres.map((l) => `${l.code} (${nature.get(l.code)})`).join(', ')}`);
    }
  };
  let seuls = 0;
  let paires = 0;
  for (const lieu of lieux) {
    for (const a of [null, ...actes]) {
      for (const secteur of [undefined, 's1']) {
        const r: Reponses = { dateActe: '2026-03-02', lieu, actes: a ? [a] : [] };
        if (secteur) r.secteur = secteur;
        voir(`${lieu} ${a ?? '-'} ${secteur ?? 'défaut'}`, r);
        seuls++;
      }
    }
    for (let i = 0; i < actes.length; i++) {
      for (let j = i + 1; j < actes.length; j++) {
        voir(`${lieu} ${actes[i]}+${actes[j]} défaut`, { dateActe: '2026-03-02', lieu, actes: [actes[i], actes[j]] });
        paires++;
      }
    }
  }
  return { joues: { seuls, paires }, fautes: sortie };
}
