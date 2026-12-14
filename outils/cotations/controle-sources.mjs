#!/usr/bin/env node
/**
 * Cotations (MIGRATION.md § 9.ir) : le contrôle des sources (tâche 8), le volet local du contrôle
 * mensuel (`controle-mensuel.md`). Sans réseau, sans effet sur la construction du site (il n'entre
 * dans aucun script de `npm run build`). Plan : docs/superpowers/plans/2026-12-07-cotations-base.md.
 *
 *   node outils/cotations/controle-sources.mjs                    # contrôle à la date du jour (Paris)
 *   node outils/cotations/controle-sources.mjs --le 2027-01-03    # à une date donnée
 *
 * Écarts (sortie 1 s'il y en a un) :
 * - un document `present` du registre dont le fichier manque, ou dont l'empreinte sha256 n'est plus
 *   celle du registre ;
 * - une valeur « prévue » (tarif ou règle) dont la date `depuis` est atteinte : à confirmer au
 *   Journal officiel ;
 * - la date de vérification de la base écrite (`src/data/cotations/base.ts`) de plus de 35 jours ;
 * - la base écrite qui n'est plus celle que donnent les fiches (l'assembleur, appelé sans rien écrire,
 *   la refait et on compare les octets), ou des fiches que l'assembleur refuse.
 * Informations (sans échec) : les documents à fournir et ceux lus en ligne, le dernier contrôle du
 * journal (`sources/controles.json`, base à jour ou non), une entrée à `baseAJour: false` en attente et,
 * en mai et en juin, le rappel du comité d'alerte. Chaque écart renvoie au § 3 bis de
 * `controle-mensuel.md` : la session ne corrige rien seule.
 * Sortie 2 : option inconnue ou date mal écrite.
 */
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assembler, aujourdhuiAParis } from './assembler.mjs';
import { DOCUMENT as PAGE_DES_TARIFS, ecartsDeCouverture } from './couverture-codes.mjs';
import { estDate } from '../../src/lib/cotations/moteur.ts';

/** Au-delà, le contrôle mensuel (le 3 de chaque mois) a manqué un passage. */
const JOURS_MAX = 35;
/** Au-delà, la page des tarifs du registre est vieille : on en demande une nouvelle au propriétaire (avertissement). */
export const JOURS_PAGE_DES_TARIFS = 90;

const g = (x) => `« ${x} »`;
const jours = (de, a) => Math.round((Date.parse(`${a}T00:00:00Z`) - Date.parse(`${de}T00:00:00Z`)) / 86400000);
const euros = (n) => `${n.toFixed(2).replace('.', ',')} €`;
const lireJson = (chemin) => JSON.parse(readFileSync(chemin, 'utf8'));
const RAPPEL_PREVUE = 'la date est passée : ne rien changer seul, la confirmer par le relevé du texte qui la confirme (controle-mensuel.md, § 3 bis)';

/**
 * Contrôle le dossier `dossier` (celui de l'assembleur : `sources/`, `releves/`, `fiches/`, `cas/`)
 * et la base écrite `base` (chemin du `.ts`), à la date `le` (AAAA-MM-JJ). Rend { ecarts, infos }.
 */
export async function controler({ dossier, base, le }) {
  const ecarts = [];
  const infos = [];

  // 1. Le registre : les documents présents, leur fichier et leur empreinte ; les autres, pour mémoire.
  const registre = lireJson(join(dossier, 'sources', 'index.json'));
  for (const doc of registre) {
    if (doc.statut === 'present') {
      const relatif = `sources/${doc.fichier}`;
      const chemin = join(dossier, 'sources', doc.fichier);
      if (!existsSync(chemin)) {
        ecarts.push(`document ${g(doc.id)} : fichier ${relatif} absent : ne rien remettre seul (controle-mensuel.md, § 3 bis)`);
        continue;
      }
      const empreinte = createHash('sha256').update(readFileSync(chemin)).digest('hex');
      if (empreinte !== doc.empreinte) {
        ecarts.push(
          `document ${g(doc.id)} : l'empreinte de ${relatif} n'est plus celle du registre (registre ${String(doc.empreinte).slice(0, 12)}…, fichier ${empreinte.slice(0, 12)}…) : ne jamais recalculer l'empreinte seul ; le propriétaire dit si le document a changé (controle-mensuel.md, § 3 bis)`,
        );
      }
    } else if (doc.statut === 'a-fournir') infos.push(`à fournir : ${g(doc.id)} (${doc.titre})`);
    else if (doc.statut === 'texte-en-ligne') infos.push(`texte en ligne : ${g(doc.id)} (version ${doc.version})`);
  }

  // 2. La base écrite : ses valeurs prévues et sa date de vérification.
  let ecrite = null;
  if (!existsSync(base)) ecarts.push(`base absente (${base}) : node outils/cotations/assembler.mjs`);
  else {
    // Une adresse par lecture : deux contrôles du même fichier dans un processus relisent le disque.
    ecrite = (await import(`${pathToFileURL(base).href}?lu=${Date.now()}-${Math.random()}`)).BASE;
    for (const c of ecrite.codes) {
      for (const t of c.tarifs) {
        if (t.statut === 'prevue' && t.depuis <= le) ecarts.push(`tarif prévu de ${g(c.code)} (secteur ${t.secteur}, ${euros(t.montant)}, depuis le ${t.depuis}) : ${RAPPEL_PREVUE}`);
      }
    }
    for (const r of ecrite.regles) {
      if (r.statut === 'prevue' && r.depuis <= le) ecarts.push(`règle prévue ${g(r.id)} (depuis le ${r.depuis}) : ${RAPPEL_PREVUE}`);
    }
    const age = jours(ecrite.verifieLe, le);
    if (age > JOURS_MAX) {
      ecarts.push(`base vérifiée le ${ecrite.verifieLe}, il y a ${age} jours (plus de ${JOURS_MAX}) : le contrôle mensuel est en retard (outils/cotations/controle-mensuel.md)`);
    }
  }

  // 3. La base que donnent les fiches, refaite par l'assembleur dans un dossier temporaire.
  const tmp = mkdtempSync(join(tmpdir(), 'cotations-controle-'));
  try {
    const sortie = join(tmp, 'base.ts');
    const { erreurs } = assembler({ dossier, sortie, aujourdhui: le });
    if (erreurs.length > 0) {
      ecarts.push(`l'assembleur refuse les fiches (${erreurs.length} refus) : ne rien corriger seul (controle-mensuel.md, § 3 bis)\n- ${erreurs.join('\n- ')}`);
    } else if (ecrite !== null && Buffer.compare(readFileSync(sortie), readFileSync(base)) !== 0) {
      ecarts.push("la base écrite n'est plus celle que donnent les fiches : quelqu'un a changé la base ou les fiches à la main ; ne rien réassembler seul (controle-mensuel.md, § 3 bis)");
    }
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }

  // 3 bis. La couverture (plan 3, tâche 2) : la liste des codes de la page des tarifs est celle du PDF du
  // registre, et chaque code a un verdict dans couverture.md. Une nouvelle page des tarifs rangée au registre
  // change l'empreinte : relancer couverture-codes.mjs, puis donner un verdict à chaque code nouveau.
  const pageDesTarifs = registre.find((d) => d.id === PAGE_DES_TARIFS);
  if (pageDesTarifs && estDate(pageDesTarifs.version) && jours(pageDesTarifs.version, le) > JOURS_PAGE_DES_TARIFS) {
    infos.push(
      `page des tarifs du ${pageDesTarifs.version}, il y a ${jours(pageDesTarifs.version, le)} jours (plus de ${JOURS_PAGE_DES_TARIFS}) : demander au propriétaire la page du jour sur ameli, pour la comparer (controle-mensuel.md, § 3 ter)`,
    );
  }
  const cheminCodes = join(dossier, 'couverture-codes.json');
  const cheminCouverture = join(dossier, 'couverture.md');
  if (existsSync(cheminCodes) && existsSync(cheminCouverture)) {
    const liste = lireJson(cheminCodes);
    const page = registre.find((d) => d.id === PAGE_DES_TARIFS);
    if (!page || liste.empreinte !== page.empreinte) {
      ecarts.push(
        `couverture : la liste des codes (couverture-codes.json) n'est pas tirée de la page des tarifs du registre (${g(PAGE_DES_TARIFS)}) : node outils/cotations/couverture-codes.mjs, puis un verdict pour chaque code nouveau dans couverture.md, à inscrire au journal (controle-mensuel.md, § 3 ter)`,
      );
    } else if (ecrite !== null) {
      for (const e of ecartsDeCouverture({ codes: liste.codes, md: readFileSync(cheminCouverture, 'utf8'), codesDeLaBase: ecrite.codes.map((c) => c.code) })) {
        ecarts.push(`${e} : à inscrire au journal, verdict à donner d'après le texte (controle-mensuel.md, § 3 ter)`);
      }
    }
  }

  // 4. Le journal des contrôles, et la saison du comité d'alerte.
  const cheminJournal = join(dossier, 'sources', 'controles.json');
  const journal = existsSync(cheminJournal) ? lireJson(cheminJournal) : [];
  const dernier = Array.isArray(journal) ? journal.at(-1) : undefined;
  infos.push(
    dernier
      ? `dernier contrôle : le ${dernier.le}, Journal officiel lu jusqu'au ${dernier.journalOfficielJusquAu}, ${dernier.baseAJour === true ? 'base à jour' : 'du nouveau, base inchangée'} : ${dernier.resultat}`
      : 'dernier contrôle : aucun au journal (sources/controles.json)',
  );
  if (dernier && dernier.baseAJour !== true) {
    infos.push(
      `en attente : le contrôle du ${dernier.le} a trouvé du nouveau, que la base ne reflète pas encore ; toute nouvelle entrée reste à baseAJour false tant que les documents ne sont pas relevés et la base réassemblée (controle-mensuel.md, § 3 bis)`,
    );
  }
  const mois = le.slice(5, 7);
  if (mois === '05' || mois === '06') {
    infos.push(
      "comité d'alerte : son avis sur l'objectif national de dépenses d'assurance maladie de l'année se rend au plus tard le 1er juin (CSS L114-4-1) ; s'il voit un risque sérieux de dépassement, l'entrée en vigueur des revalorisations est reportée, à défaut d'avenant, au 1er janvier de l'année suivante (CSS L162-14-1-1, II) : chercher l'avis, relire les dates des valeurs prévues (controle-mensuel.md, § 2)",
    );
  }
  return { ecarts, infos };
}

// ——— La commande ———

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const ici = dirname(fileURLToPath(import.meta.url));
  const args = process.argv.slice(2);
  const usage = 'usage : node outils/cotations/controle-sources.mjs [--le AAAA-MM-JJ]';
  const options = { le: aujourdhuiAParis(), dossier: ici, base: join(resolve(ici, '../..'), 'src/data/cotations/base.ts') };
  for (let i = 0; i < args.length; i += 2) {
    const nom = { '--le': 'le', '--dossier': 'dossier', '--base': 'base' }[args[i]];
    if (!nom || args[i + 1] === undefined) {
      console.error(`option inconnue : ${args.slice(i).join(' ')}\n${usage}`);
      process.exit(2);
    }
    options[nom] = args[i + 1];
  }
  if (!estDate(options.le)) {
    console.error(`date mal écrite : ${options.le} (AAAA-MM-JJ)\n${usage}`);
    process.exit(2);
  }
  const { ecarts, infos } = await controler(options);
  console.log(`cotations : contrôle des sources au ${options.le}`);
  for (const i of infos) console.log(`  · ${i}`);
  if (ecarts.length > 0) {
    console.error(`✗ ${ecarts.length} écart(s) :\n- ${ecarts.join('\n- ')}`);
    process.exit(1);
  }
  console.log('✓ aucun écart : documents présents inchangés, aucune valeur prévue échue, base à jour et vérifiée depuis moins de 36 jours');
}
