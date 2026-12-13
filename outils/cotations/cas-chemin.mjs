#!/usr/bin/env node
/**
 * Cotations (MIGRATION.md § 9.ir) : les cas de chemin (tâche 7). Pour chaque règle en vigueur que les cas
 * d'école (`cas/*.json`) n'exercent pas, au sens de l'assembleur (un cas positif, un cas négatif :
 * `consigne-fiches.md`, « Les cas, et la règle exercée »), il cherche par programme le cas qui manque, et
 * l'écrit dans `cas-chemin/<fiche de la règle>.json`, avec la sortie du moteur pour attendu (un instantané,
 * marqué `"attenduDe": "moteur"`). Un cas de chemin prouve qu'aucune règle n'est morte et fige le
 * comportement ; il ne remplace jamais un cas d'école, n'entre ni dans la feuille de validation ni dans le
 * compte des négatifs, et n'est jamais « courant » (`consigne-cas.md`, « Les cas de chemin »).
 *
 *   node outils/cotations/cas-chemin.mjs          # cherche, écrit cas-chemin/, et dit ce qu'il a écrit
 *   node outils/cotations/cas-chemin.mjs --sec    # cherche et dit, n'écrit rien ; dit si cas-chemin/ est à jour
 *
 * Sortie : 0 quand chaque règle est exercée (cas d'école et cas de chemin) ; 1 sinon, avec chaque règle
 * restée sans cas : une règle qu'aucun jeu de réponses ne rend vraie est morte, une règle qu'aucun ne rend
 * fausse en répondant à ce qu'elle lit ne l'est pas : l'une comme l'autre se corrige dans sa fiche (page à
 * l'appui) ou se retire, jamais en la cachant ; 1 aussi, avec --sec, quand cas-chemin/ n'est pas ce que le générateur
 * écrirait (fichier absent, différent, en trop : relancer sans --sec et lire le diff) ; 1 enfin quand l'assembleur refuse
 * la base ou un cas d'école (le générateur ne part que de cas contrôlés) ; 2 pour une option inconnue.
 *
 * La recherche, déterministe (aucun hasard, aucune horloge : relancé sans changement, il réécrit les mêmes
 * fichiers à l'octet près) :
 * - un cas positif : la condition de la règle mise en forme disjonctive (négations poussées aux feuilles) ;
 *   pour chaque terme, dans l'ordre, les réponses qui le rendent vrai (la valeur par défaut quand elle
 *   convient, sinon la première option qui convient ; un nombre au-dessus du seuil, et de l'abattement d'une
 *   règle à quantité), et, pour une condition « ligne », les réponses d'un terme d'une règle qui pose le
 *   code ; puis, si aucun terme ne suffit, ces réponses avec une autre valeur permise d'une question du
 *   terme, puis complétées par les autres options d'une question qu'il ne lit pas, une question à la fois ;
 * - un cas négatif : le cas positif de la règle (de chemin ou d'école) dont une réponse qu'elle lit change
 *   (chaque autre valeur, de la question la plus basse à la plus haute : le négatif reste près du
 *   positif ; le premier qui reste une cotation, sinon le premier trouvé) ; sinon un cas d'école où elle
 *   est fausse ; puis chaque question qu'elle lit répondue telle que le moteur la lit ;
 * - un cas trouvé pour une règle exerce souvent d'autres règles : elles ne demandent plus le leur (les
 *   règles sont prises dans l'ordre de la base, par identifiant).
 * Le jour de l'acte suit la réponse `jour` (lundi 2 mars 2026, samedi 7 mars, dimanche 8 mars, vendredi
 * 15 mai, pont de l'Ascension ; d'autres dates de 2026 quand la règle n'est pas encore en vigueur) ; pour une règle
 * qu'aucune d'elles ne date, le premier jour qui convient à partir de chaque borne des périodes de la base
 * (`periodesDeLaBase`, plan 2, tâche 1 : un tarif ou une règle de 2027 a ses cas en 2027).
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assembler, casJoue, exercice, sansNegatifRequis } from './assembler.mjs';
import { questionsLues } from '../../src/lib/cotations/conditions.ts';
import { coter, enVigueur, reponsesEffectives } from '../../src/lib/cotations/moteur.ts';
import { decaler, periodesDeLaBase } from '../../src/lib/cotations/test/controles.ts';

/**
 * Les dates d'abord essayées pour chaque réponse `jour` (le jour de la semaine et la réponse concordent, comme dans les cas
 * d'école) : des jours ordinaires de 2026, ceux des cas de chemin écrits jusqu'ici.
 */
const DATES_PREFEREES = {
  ouvre: ['2026-03-02', '2026-07-06', '2026-12-14'],
  'samedi-matin': ['2026-03-07', '2026-07-04', '2026-12-12'],
  'samedi-aprem': ['2026-03-07', '2026-07-04', '2026-12-12'],
  'dimanche-ferie': ['2026-03-08', '2026-07-05', '2026-12-13'],
  pont: ['2026-05-15', '2026-07-13'],
};

/** Le dimanche de Pâques de l'année (calendrier grégorien, méthode de Meeus, Jones et Butcher). */
function paques(annee) {
  const a = annee % 19;
  const b = Math.floor(annee / 100);
  const c = annee % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const mois = Math.floor((h + l - 7 * m + 114) / 31);
  const jour = ((h + l - 7 * m + 114) % 31) + 1;
  return `${annee}-${String(mois).padStart(2, '0')}-${String(jour).padStart(2, '0')}`;
}
/** Les onze jours fériés de la métropole (code du travail, L3133-1) ; l'Alsace-Moselle en a deux de plus, que la réponse dit. */
const FERIES = new Map();
function estFerie(iso) {
  const annee = Number(iso.slice(0, 4));
  if (!FERIES.has(annee)) {
    const p = paques(annee);
    FERIES.set(annee, new Set([...['01-01', '05-01', '05-08', '07-14', '08-15', '11-01', '11-11', '12-25'].map((x) => `${annee}-${x}`), decaler(p, 1), decaler(p, 39), decaler(p, 50)]));
  }
  return FERIES.get(annee).has(iso);
}
/** La réponse `jour` qui convient à la date : son jour de la semaine, férié ou pont (lundi veille, vendredi lendemain d'un férié). */
export function convient(jour, iso) {
  const semaine = new Date(`${iso}T00:00:00Z`).getUTCDay();
  const ferie = estFerie(iso);
  const pont = !ferie && ((semaine === 1 && estFerie(decaler(iso, 1))) || (semaine === 5 && estFerie(decaler(iso, -1))));
  if (jour === 'dimanche-ferie') return semaine === 0 || ferie;
  if (jour === 'samedi-matin' || jour === 'samedi-aprem') return semaine === 6 && !ferie;
  if (jour === 'pont') return pont;
  return semaine >= 1 && semaine <= 5 && !ferie && !pont;
}

const DATES = new WeakMap();
/**
 * Pour chaque réponse `jour`, les dates à essayer : les dates préférées, puis, à partir de chaque borne des périodes de la base,
 * le premier jour qui lui convient (au plus un an plus loin) ; ainsi chaque période a ses dates, même hors de 2026.
 */
function datesDuJour(base) {
  if (!DATES.has(base)) {
    const bornes = periodesDeLaBase(base);
    DATES.set(
      base,
      Object.fromEntries(
        Object.entries(DATES_PREFEREES).map(([jour, preferees]) => {
          const tirees = bornes.flatMap((b) => {
            for (let i = 0; i < 366; i++) if (convient(jour, decaler(b, i))) return [decaler(b, i)];
            return [];
          });
          return [jour, [...preferees, ...[...new Set(tirees)].filter((d) => !preferees.includes(d)).sort()]];
        }),
      ),
    );
  }
  return DATES.get(base);
}
/** Le jour de l'acte selon la réponse `jour` : la première des dates à essayer qui tombe dans la période de la règle. */
const dateDu = (base, jour, regle) => {
  const tout = datesDuJour(base);
  const dates = tout[jour] ?? tout.ouvre;
  return dates.find((d) => enVigueur(regle, d)) ?? dates[0];
};
const TERMES_AU_PLUS = 400;
const SUPPORTS_AU_PLUS = 6;

// ——— L'attendu d'un cas de chemin : la sortie du moteur ———

const lignesDe = (r) => r.lignes.map((l) => ({ code: l.code, montant: l.montant }));
/** La sortie du moteur dans la forme d'un attendu de cas (statut, lignes, total, « Ne pas ajouter », nombre de « ? », alternatives). */
export function instantane(r) {
  const a = { statut: r.statut, lignes: lignesDe(r), total: r.total, nePasAjouter: r.nePasAjouter.map((x) => x.code), aVerifier: r.aVerifier.length };
  if (r.alternatives.length > 0) {
    a.alternatives = r.alternatives.map((x) => ({ lignes: lignesDe(x), total: x.total, nePasAjouter: x.nePasAjouter.map((y) => y.code), aVerifier: x.aVerifier.length }));
  }
  return a;
}

// ——— La condition, en forme disjonctive ———

/** Les négations poussées aux feuilles : { et: […] }, { ou: […] }, { feuille, non }, true, false. */
function nnf(c, non = false) {
  if ('toujours' in c) return !non;
  if ('tous' in c) return non ? { ou: c.tous.map((x) => nnf(x, true)) } : { et: c.tous.map((x) => nnf(x)) };
  if ('un' in c) return non ? { et: c.un.map((x) => nnf(x, true)) } : { ou: c.un.map((x) => nnf(x)) };
  if ('non' in c) return nnf(c.non, !non);
  return { feuille: c, non };
}

/** Les termes (listes de feuilles), au plus `TERMES_AU_PLUS`, chacun d'abord contrôlé contre les questions (contradictoire : écarté). */
function* termes(n, questions) {
  if (n === true) {
    yield [];
    return;
  }
  if (n === false) return;
  if ('feuille' in n) {
    yield [n];
    return;
  }
  if ('ou' in n) {
    for (const x of n.ou) yield* termes(x, questions);
    return;
  }
  // « et » : le produit, branche après branche, en écartant tôt un terme contradictoire.
  const produit = function* (i, acc) {
    if (i === n.et.length) {
      yield acc;
      return;
    }
    for (const t of termes(n.et[i], questions)) {
      const suite = [...acc, ...t];
      if (contraintes(suite, questions) !== null) yield* produit(i + 1, suite);
    }
  };
  yield* produit(0, []);
}

/**
 * Les contraintes d'un terme, question par question (`null` s'il se contredit) : pour un choix ou un oui-non,
 * les valeurs permises ; pour un nombre, un intervalle (et des valeurs exclues) ; pour les actes, ceux qu'il
 * faut et ceux qu'il ne faut pas ; pour une ligne, les codes qu'il faut et ceux qu'il ne faut pas.
 */
function contraintes(terme, questions) {
  const parQ = new Map();
  const lignes = { avec: new Set(), sans: new Set() };
  const de = (id) => {
    if (!parQ.has(id)) {
      const q = questions.get(id);
      if (!q) return null;
      if (q.type === 'actes') parQ.set(id, { q, avec: new Set(), sans: new Set(), egal: null });
      else if (q.type === 'nombre') parQ.set(id, { q, bas: q.min, haut: q.max, hors: new Set() });
      else if (q.type === 'oui-non') parQ.set(id, { q, permis: new Set([true, false]) });
      else if (q.type === 'choix') parQ.set(id, { q, permis: new Set(q.options.map((o) => o.valeur)) });
      else parQ.set(id, { q, permis: null, egal: undefined });
    }
    return parQ.get(id);
  };
  for (const { feuille: f, non } of terme) {
    if ('ligne' in f) {
      (non ? lignes.sans : lignes.avec).add(f.ligne);
      continue;
    }
    const c = de(f.q);
    if (!c) return null;
    const type = c.q.type;
    if (type === 'actes') {
      if ('contient' in f) (non ? c.sans : c.avec).add(f.contient);
      else if ('egal' in f && !non) c.egal = new Set(f.egal);
      else return null; // forme que les fiches n'écrivent pas
    } else if (type === 'nombre') {
      if ('plusDe' in f) {
        if (non) c.haut = Math.min(c.haut, f.plusDe);
        else c.bas = Math.max(c.bas, f.plusDe + 1);
      } else if ('egal' in f) {
        if (non) c.hors.add(f.egal);
        else {
          c.bas = Math.max(c.bas, f.egal);
          c.haut = Math.min(c.haut, f.egal);
        }
      } else return null;
    } else if (type === 'date') {
      if ('egal' in f && !non) c.egal = f.egal;
      else return null;
    } else {
      const valeurs = 'egal' in f ? [f.egal] : 'dans' in f ? f.dans : null;
      if (!valeurs) return null;
      c.permis = new Set([...c.permis].filter((v) => (non ? !valeurs.includes(v) : valeurs.includes(v))));
    }
  }
  for (const c of parQ.values()) {
    if (c.permis && c.permis.size === 0) return null;
    if (c.q.type === 'actes') {
      if ([...c.avec].some((x) => c.sans.has(x))) return null;
      if (c.egal && ([...c.avec].some((x) => !c.egal.has(x)) || [...c.egal].some((x) => c.sans.has(x)))) return null;
    }
    if (c.q.type === 'nombre') {
      while (c.bas <= c.haut && c.hors.has(c.bas)) c.bas++;
      if (c.bas > c.haut) return null;
    }
  }
  if ([...lignes.avec].some((x) => lignes.sans.has(x))) return null;
  return { parQ, lignes };
}

/** Des réponses qui tiennent les contraintes : le défaut quand il convient (la question peut rester sans réponse), sinon la première valeur permise. */
function reponsesDe(cs, regle) {
  const r = {};
  for (const [id, c] of cs.parQ) {
    const q = c.q;
    if (q.type === 'actes') {
      const liste = c.egal ? [...c.egal] : [...c.avec];
      if (liste.length > 0) r[id] = q.options.map((o) => o.valeur).filter((v) => liste.includes(v));
    } else if (q.type === 'nombre') {
      let v = Math.max(c.bas, Math.min(c.haut, q.defaut));
      // Une règle à quantité : au-delà de l'abattement, pour que sa ligne sorte.
      if (regle.quantite?.q === id) v = Math.max(v, Math.min(c.haut, regle.quantite.moins + 1));
      while (c.hors.has(v) && v < c.haut) v++;
      if (v !== q.defaut) r[id] = v;
    } else if (q.type === 'date') {
      if (c.egal !== undefined) r[id] = c.egal;
    } else if (!c.permis.has(q.defaut)) {
      const premier = (q.type === 'oui-non' ? [true, false] : q.options.map((o) => o.valeur)).find((v) => c.permis.has(v));
      r[id] = premier;
    }
  }
  return r;
}

/** Deux jeux de contraintes réunis (`null` s'ils se contredisent). */
const reunir = (terme, autre, questions) => contraintes([...terme, ...autre], questions);

// ——— Jouer un jeu de réponses ———

function jouer(base, reponses, regle) {
  const dateActe = reponses.dateActe ?? dateDu(base, reponsesEffectives(base, { ...reponses, dateActe: dateDu(base, 'ouvre', regle) }).jour, regle);
  // Les réponses dans l'ordre des questions, la date d'abord.
  const r = { dateActe, ...Object.fromEntries(base.questions.filter((q) => q.id !== 'dateActe' && q.id in reponses).map((q) => [q.id, reponses[q.id]])) };
  const attendu = instantane(coter(base, r));
  return { reponses: r, attendu };
}

/** Le cas joué tel que la couverture le lit, et ce qu'il fait de la règle. */
const sens = (base, cas, regle) => exercice(regle, casJoue(base, cas));

// ——— La recherche ———

/**
 * Un cas positif pour `regle` : terme après terme, ses réponses (et celles d'une règle qui pose chaque code
 * de ligne qu'il demande), puis les mêmes complétées d'une autre valeur, une question à la fois. `null` si
 * aucun jeu ne la rend vraie (règle morte, ou recherche trop courte : le rapport le dit).
 */
function chercherPositif(base, regle, questions, poseurs, essais) {
  const n = nnf(regle.si);
  let k = 0;
  const vus = new Set();
  const tenter = (reponses) => {
    const cle = JSON.stringify(Object.entries(reponses).sort());
    if (vus.has(cle)) return null;
    vus.add(cle);
    essais.n++;
    const cas = jouer(base, reponses, regle);
    return sens(base, cas, regle) === 'positif' ? cas : null;
  };
  const candidats = [];
  for (const t of termes(n, questions)) {
    if (k++ >= TERMES_AU_PLUS) break;
    const cs = contraintes(t, questions);
    if (!cs) continue;
    // Les codes de ligne demandés : un terme d'une règle qui pose chacun, réuni au terme.
    let jeux = [t];
    for (const code of cs.lignes.avec) {
      const suite = [];
      for (const j of jeux) {
        for (const p of poseurs.get(code) ?? []) {
          let m = 0;
          for (const tp of termes(nnf(p.si), questions)) {
            if (m++ >= SUPPORTS_AU_PLUS) break;
            if (reunir(j, tp, questions)) suite.push([...j, ...tp]);
          }
          if (suite.length >= SUPPORTS_AU_PLUS) break;
        }
      }
      jeux = suite;
    }
    for (const j of jeux) {
      const c = contraintes(j, questions);
      if (!c) continue;
      const reponses = reponsesDe(c, regle);
      candidats.push({ reponses, contraintes: c });
      const cas = tenter(reponses);
      if (cas) return cas;
    }
  }
  // Puis chaque candidat avec une autre valeur permise d'une question contrainte (« 81 ans et plus » quand « 80 ans »
  // mène hors du champ), une question à la fois.
  for (const { reponses, contraintes: c } of candidats.slice(0, 40)) {
    for (const [id, x] of c.parQ) {
      if (!x.permis || x.permis.size < 2) continue;
      const valeurs = (x.q.type === 'oui-non' ? [true, false] : x.q.options.map((o) => o.valeur)).filter((v) => x.permis.has(v));
      const actuelle = id in reponses ? reponses[id] : x.q.defaut;
      for (const v of valeurs) {
        if (v === actuelle) continue;
        const cas = tenter({ ...reponses, [id]: v });
        if (cas) return cas;
      }
    }
  }
  // Puis chaque candidat complété d'une autre valeur, une question à la fois (une question non contrainte).
  for (const { reponses, contraintes: c } of candidats.slice(0, 40)) {
    for (const q of base.questions) {
      if (q.id === 'dateActe' || c.parQ.has(q.id)) continue;
      const valeurs = q.type === 'oui-non' ? [true, false] : q.type === 'choix' ? q.options.map((o) => o.valeur) : q.type === 'nombre' ? [q.min, 3, 7, 12] : [];
      for (const v of valeurs) {
        if (v === q.defaut) continue;
        const cas = tenter({ ...reponses, [q.id]: v });
        if (cas) return cas;
      }
    }
  }
  return null;
}

/** Les autres valeurs d'une question lue par la règle, pour la rendre fausse. */
function autresValeurs(q, regle, actuelle) {
  if (q.type === 'oui-non') return [!actuelle];
  if (q.type === 'choix') return q.options.map((o) => o.valeur).filter((v) => v !== actuelle);
  if (q.type === 'nombre') {
    const seuils = JSON.stringify(regle.si).match(new RegExp(`"q":"${q.id}","(?:plusDe|egal)":(\\d+)`, 'g')) ?? [];
    const n = seuils.map((s) => Number(s.split(':').at(-1)));
    return [...new Set([q.min, ...n, ...n.map((x) => x + 1), regle.quantite?.q === q.id ? regle.quantite.moins : q.min])].filter((v) => v !== actuelle && v >= q.min && v <= q.max);
  }
  if (q.type === 'actes') {
    const nommes = [...new Set((JSON.stringify(regle.si).match(new RegExp(`"q":"${q.id}","contient":"[^"]+"`, 'g')) ?? []).map((s) => s.split('"').at(-2)))];
    const l = Array.isArray(actuelle) ? actuelle : [];
    return nommes.map((a) => (l.includes(a) ? l.filter((x) => x !== a) : [...l, a]));
  }
  return [];
}

/** Les réponses d'un cas, chaque question que la règle lit répondue telle que le moteur la lit (et la quantité). */
function explicite(base, regle, reponses) {
  const eff = reponsesEffectives(base, 'dateActe' in reponses ? reponses : { ...reponses, dateActe: dateDu(base, 'ouvre', regle) });
  const r = { ...reponses };
  for (const q of [...questionsLues(regle.si), ...(regle.quantite ? [regle.quantite.q] : [])]) r[q] = eff[q];
  return r;
}

/** Un cas négatif pour `regle`, à partir des cas où elle est vraie (un changement à la fois), sinon d'un cas où elle est fausse. */
function chercherNegatif(base, regle, questions, positifs, autres, essais) {
  const lues = questionsLues(regle.si);
  const ordre = base.questions.map((q) => q.id);
  const tenter = (reponses) => {
    essais.n++;
    const cas = jouer(base, explicite(base, regle, reponses), regle);
    return sens(base, cas, regle) === 'negatif' ? cas : null;
  };
  // Le premier négatif dont la cotation reste une cotation (statut « ok ») ; sinon le premier trouvé.
  let repli = null;
  for (const p of positifs) {
    const eff = reponsesEffectives(base, p.reponses);
    // De la question la plus basse (la plus précise : le geste, la distance) à la plus haute (le lieu) : le cas négatif reste
    // près du positif, au lieu de changer de lieu ou de jour.
    const aChanger = [...lues, ...(regle.quantite ? [regle.quantite.q] : [])].sort((x, y) => ordre.indexOf(y) - ordre.indexOf(x));
    for (const id of aChanger) {
      const q = questions.get(id);
      if (!q) continue;
      for (const v of autresValeurs(q, regle, eff[id])) {
        const r = { ...p.reponses, [id]: v };
        if (id === 'jour') delete r.dateActe;
        const cas = tenter(r);
        if (cas && cas.attendu.statut === 'ok') return cas;
        repli ??= cas;
      }
    }
  }
  if (repli) return repli;
  for (const c of autres) {
    if (!enVigueur(regle, reponsesEffectives(base, c.reponses).dateActe)) continue;
    const cas = tenter(c.reponses);
    if (cas) return cas;
  }
  return null;
}

/**
 * Cherche les cas de chemin du dossier `dossier` (registre, relevés, fiches, cas d'école). Rend les cas
 * trouvés (rangés par fiche), la couverture et les règles restées sans cas (`mortes` : aucun positif ;
 * `sansNegatif` : aucun négatif), et le nombre de jeux essayés.
 */
export function chercherCasDeChemin({ dossier }) {
  // Les cas d'école, contrôlés par l'assembleur (forme, réponses, attendu) avant d'être lus : sans quoi un cas mal écrit ferait
  // une erreur sans message, ou exercerait des règles de travers.
  const { erreurs, base, ecole } = assembler({ dossier, sansCas: true, casDEcole: true });
  if (erreurs.length > 0) throw new Error(`l'assembleur refuse la base ou un cas d'école (node outils/cotations/assembler.mjs --sans-cas) :\n${erreurs.join('\n')}`);
  const questions = new Map(base.questions.map((q) => [q.id, q]));
  const ficheDe = new Map();
  for (const f of readdirSync(join(dossier, 'fiches')).filter((x) => x.endsWith('.json')).sort()) {
    for (const r of JSON.parse(readFileSync(join(dossier, 'fiches', f), 'utf8')).regles ?? []) ficheDe.set(r.id, f.replace(/\.json$/, ''));
  }
  const regles = base.regles.filter((r) => r.statut === 'en-vigueur');
  const poseurs = new Map();
  for (const r of regles) if ((r.type === 'base' || r.type === 'ajout') && r.code) poseurs.set(r.code, [...(poseurs.get(r.code) ?? []), r]);
  // Ce que chaque cas exerce ; une règle qui ne lit rien ne demande pas de négatif.
  const pos = new Map(regles.map((r) => [r.id, []]));
  const neg = new Map(regles.map((r) => [r.id, []]));
  const marquer = (cas) => {
    const joue = casJoue(base, cas);
    for (const r of regles) {
      const s = exercice(r, joue);
      if (s === 'positif') pos.get(r.id).push(cas);
      else if (s === 'negatif') neg.get(r.id).push(cas);
    }
  };
  for (const c of ecole) marquer(c);
  const parEcole = { positif: regles.filter((r) => pos.get(r.id).length > 0).length, negatif: regles.filter((r) => neg.get(r.id).length > 0 || sansNegatifRequis(r)).length };
  const trouves = [];
  const mortes = [];
  const sansNegatif = [];
  const essais = { n: 0 };
  for (const r of regles) {
    if (pos.get(r.id).length === 0) {
      const cas = chercherPositif(base, r, questions, poseurs, essais);
      if (cas) {
        const c = { id: `p-${r.id}`, regle: r.id, sens: 'positif', attenduDe: 'moteur', ...cas };
        trouves.push({ fiche: ficheDe.get(r.id), cas: c });
        marquer(c);
      } else mortes.push(r.id);
    }
    if (neg.get(r.id).length === 0 && !sansNegatifRequis(r)) {
      const cas = chercherNegatif(base, r, questions, pos.get(r.id), [...ecole, ...trouves.map((t) => t.cas)], essais);
      if (cas) {
        const c = { id: `n-${r.id}`, regle: r.id, sens: 'negatif', attenduDe: 'moteur', ...cas };
        trouves.push({ fiche: ficheDe.get(r.id), cas: c });
        marquer(c);
      } else sansNegatif.push(r.id);
    }
  }
  const parFiche = new Map();
  for (const { fiche, cas } of trouves) parFiche.set(fiche, [...(parFiche.get(fiche) ?? []), cas]);
  for (const liste of parFiche.values()) liste.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return { base, parFiche, regles: regles.length, ecole: ecole.length, parEcole, mortes, sansNegatif, essais: essais.n, trouves: trouves.length };
}

/** Les fichiers de `cas-chemin/` tels que le générateur les écrit : nom → contenu, un par fiche. */
export function fichiersCasDeChemin(parFiche) {
  return new Map([...parFiche].sort().map(([fiche, liste]) => [`${fiche}.json`, `${JSON.stringify(liste.map(ordonner), null, 2)}\n`]));
}

/** Écrit `cas-chemin/` : un fichier par fiche, et retire ceux qui n'ont plus de cas. */
export function ecrireCasDeChemin(dossier, parFiche) {
  const d = join(dossier, 'cas-chemin');
  mkdirSync(d, { recursive: true });
  const fichiers = fichiersCasDeChemin(parFiche);
  for (const [nom, texte] of fichiers) writeFileSync(join(d, nom), texte);
  for (const f of readdirSync(d)) if (f.endsWith('.json') && !fichiers.has(f)) rmSync(join(d, f));
}

/**
 * Ce qui sépare `cas-chemin/` de ce que le générateur y écrirait (plan 2, tâche 1) : un fichier absent, différent (à l'octet
 * près) ou en trop, par nom. Vide : les cas de chemin du dépôt sont ceux d'aujourd'hui. `npm run test:cotations:lourd` le vérifie.
 */
export function ecartsCasDeChemin(dossier, parFiche) {
  const d = join(dossier, 'cas-chemin');
  const attendus = fichiersCasDeChemin(parFiche);
  const presents = existsSync(d) ? readdirSync(d).filter((f) => f.endsWith('.json')) : [];
  const ecarts = [];
  for (const nom of [...new Set([...attendus.keys(), ...presents])].sort()) {
    if (!presents.includes(nom)) ecarts.push(`${nom} : absent`);
    else if (!attendus.has(nom)) ecarts.push(`${nom} : en trop`);
    else if (readFileSync(join(d, nom), 'utf8') !== attendus.get(nom)) ecarts.push(`${nom} : différent`);
  }
  return ecarts;
}

/** Un cas de chemin, ses champs dans l'ordre (les réponses dans l'ordre des questions, la date d'abord). */
function ordonner(c) {
  return { id: c.id, regle: c.regle, sens: c.sens, attenduDe: c.attenduDe, reponses: c.reponses, attendu: c.attendu };
}

// ——— La commande ———

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const options = process.argv.slice(2);
  const inconnues = options.filter((o) => o !== '--sec');
  if (inconnues.length > 0) {
    console.error(`option inconnue : ${inconnues.join(' ')}\nusage : node outils/cotations/cas-chemin.mjs [--sec]`);
    process.exit(2);
  }
  const dossier = dirname(fileURLToPath(import.meta.url));
  const res = chercherCasDeChemin({ dossier });
  const positifs = [...res.parFiche.values()].flat().filter((c) => c.sens === 'positif').length;
  console.log(
    `cotations : ${res.regles} règles en vigueur ; les ${res.ecole} cas d'école en exercent ${res.parEcole.positif} en positif et ${res.parEcole.negatif} en négatif ; ` +
      `${res.trouves} cas de chemin (${positifs} positifs, ${res.trouves - positifs} négatifs), ${res.essais} jeux essayés`,
  );
  let perime = false;
  if (!options.includes('--sec')) {
    ecrireCasDeChemin(dossier, res.parFiche);
    console.log(`✓ écrit : outils/cotations/cas-chemin/ (${[...res.parFiche.keys()].sort().map((f) => `${f}.json`).join(', ')})`);
  } else {
    const ecarts = ecartsCasDeChemin(dossier, res.parFiche);
    perime = ecarts.length > 0;
    if (perime) console.error(`✗ cas-chemin/ n'est pas ce que le générateur écrirait (relancer sans --sec, puis lire le diff) :\n- ${ecarts.join('\n- ')}`);
    else console.log('✓ cas-chemin/ à jour');
  }
  if (res.mortes.length + res.sansNegatif.length > 0) {
    console.error(`✗ règles sans cas : ${res.mortes.length} sans positif (morte : aucun jeu de réponses ne la rend vraie), ${res.sansNegatif.length} sans négatif`);
    for (const id of res.mortes) console.error(`- morte : ${id}`);
    for (const id of res.sansNegatif) console.error(`- jamais fausse en répondant à ce qu'elle lit : ${id}`);
    process.exit(1);
  }
  console.log('✓ chaque règle est exercée, en positif et en négatif');
  if (perime) process.exit(1);
}
