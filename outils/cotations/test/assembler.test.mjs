/**
 * Cotations (MIGRATION.md § 9.ir) : les tests de l'assembleur (`outils/cotations/assembler.mjs`).
 * `npm run test:cotations`. Plan : docs/superpowers/plans/2026-12-07-cotations-base.md (tâche 3).
 *
 * Les dossiers d'essai sont dans `fixtures/`, et tout y est fictif (documents, codes, tarifs) :
 * - `bon/` : un dossier complet (registre, relevés, fiches, cas) que l'assembleur accepte, cas
 *   compris ; la base écrite se charge et le moteur la cote sans erreur ;
 * - chaque `mauvais-…` : c'est `bon/` à un fichier près. Le test recopie `bon/` dans un dossier
 *   temporaire, pose par-dessus les fichiers de `mauvais-*`, retire les chemins que liste son
 *   éventuel `supprimer.json`, puis attend exactement UN refus, celui du tableau `REFUS` ;
 * - `bon-quantite/` (tâche 4b) : `bon/` plus une question « nombre » et une règle à quantité (une
 *   indemnité fictive au kilomètre), exercées par leurs cas ; accepté comme `bon/` ;
 * - `bon-tableau/` (tâche 5) : `bon/` plus un code dont le tarif rond (« 10 ») est une cellule
 *   entière d'une ligne de tableau, dans un relevé dont la localisation dit « en euros », et dont le
 *   code prestation (« CCE ») est écrit dans la même ligne ;
 * - `ne-pas-ajouter-base/` (tâche 5, ronde 1) : `bon/` plus un « ne pas ajouter » sur le code que la
 *   règle de base pose ; accepté, et le moteur dit ce qui reste (rien, ici) ;
 * - `bon-modificateur/` (tâche 5, famille 5) : `bon/` plus un modificateur fictif de la CCAM (un code
 *   d'un seul caractère, de nature « majoration », comme M), ajouté par une règle, et le cas qui
 *   l'exerce ; accepté, et sa ligne suit celle de l'acte ;
 * - `bon-sans-tarif/` (tâche 5, famille 5) : `bon/` plus un code sans tarif (une liste de tarifs
 *   vide, comme JKGD004), cité par une règle « ne-pas-ajouter » seulement ; accepté.
 * - `bon-alternatives/` (tâche 7) : `bon/` plus une seconde règle de base, qui donne deux cotations
 *   possibles, le cas qui les écrit dans `attendu.alternatives`, et une vérification que seules les
 *   lignes d'une alternative rendent vraie ; accepté.
 * - `bon-chemin/` (tâche 7) : `bon/` sans un cas d'école, et le cas de chemin que le générateur
 *   (`cas-chemin.mjs`) écrit à sa place ; accepté (`cas-chemin.test.mjs` le régénère et le compare).
 */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { assembler, contientEntier, contientLibelle, contientMontant, contientTaux } from '../assembler.mjs';
import { coter } from '../../../src/lib/cotations/moteur.ts';

const ici = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(ici, 'fixtures');

const temporaires = [];
after(() => temporaires.forEach((d) => rmSync(d, { recursive: true, force: true })));

/** Un dossier temporaire : `bon/`, puis le calque `nom` (fichiers posés par-dessus, chemins retirés). */
function dossier(nom = 'bon') {
  const tmp = mkdtempSync(join(tmpdir(), 'cotations-'));
  temporaires.push(tmp);
  cpSync(join(FIXTURES, 'bon'), tmp, { recursive: true });
  if (nom !== 'bon') cpSync(join(FIXTURES, nom), tmp, { recursive: true, force: true });
  const liste = join(tmp, 'supprimer.json');
  if (existsSync(liste)) {
    for (const chemin of JSON.parse(readFileSync(liste, 'utf8'))) rmSync(join(tmp, chemin), { recursive: true, force: true });
    rmSync(liste);
  }
  // La base écrite est un module TypeScript : ce dossier est en modules ES, comme le dépôt.
  writeFileSync(join(tmp, 'package.json'), '{ "type": "module" }\n');
  return tmp;
}

const F = 'fiches/zz-mauvais.json';
const ART = (n) => `exemple-texte-officiel-art-${n}`;
const AT = 'fiches/actes-techniques.json';
const CZ = 'cas/zz-mauvais.json';
const CC = 'cas-chemin/zz-mauvais.json';
const JC = 'sources/controles.json';
const REGLE_2 = "un montant se relève là où il est écrit, jamais calculé d'un coefficient (consigne-releve.md, règle 2)";
/** Le refus d'un caractère de contrôle (U+0000 à U+001F) dans un extrait : son code et sa place (à partir de 1). */
const CONTROLE = (code, signe) =>
  `caractère de contrôle U+${code} dans l'extrait (signe ${signe}) : la couche de texte du PDF code ainsi une espace ou un signe de la page ; écrire ce que montre la page (consigne-releve.md, règle 1)`;

/** Chaque fixture `mauvais-*`, ses options et le refus exact qu'elle doit produire, seul. */
const REFUS = {
  'mauvais-json': [{ sansCas: true }, /^cotations : fiches\/zz-mauvais\.json : JSON illisible \(.+\)$/],
  'mauvais-champ-manquant': [{ sansCas: true }, `cotations : règle « verification-sans-raison » (${F}) : raison manque`],
  'mauvais-champ-mal-type': [{ sansCas: true }, `cotations : règle « verification-priorite » (${F}) : priorite doit être un nombre entier`],
  'mauvais-champ-inconnu': [{ sansCas: true }, `cotations : code « Q1 », tarif 1 (${F}) : champ inconnu « jusqu_au »`],
  'mauvais-dates-inversees': [{ sansCas: true }, `cotations : code « Q1 », tarif 1 (${F}) : jusquAu (2026-03-01) doit suivre depuis (2026-07-01)`],
  'mauvais-code-double': [{ sansCas: true }, `cotations : code en double « A1 » (fiches/consultations.json, ${F})`],
  'mauvais-code-mal-ecrit': [{ sansCas: true }, `cotations : code « ZZZ901 » (${F}) : code mal écrit (CCAM : quatre majuscules et trois chiffres)`],
  'mauvais-source-inconnue': [{ sansCas: true }, `cotations : règle « verification-source-inconnue » (${F}) : source inconnue « ${ART(99)} »`],
  'mauvais-releve-sans-document': [{ sansCas: true }, 'cotations : relevé « exemple-inconnu-art-1 » (releves/zz-mauvais.json) : document « exemple-inconnu » absent du registre'],
  'mauvais-a-fournir-cite': [{ sansCas: true }, `cotations : règle « verification-a-fournir » (${F}) : la source « exemple-a-fournir-p-1 » vient d'un document à fournir (« exemple-a-fournir »)`],
  'mauvais-montant-hors-extrait': [{ sansCas: true }, `cotations : code « Q2 », tarif 1 (${F}) : montant 12,73 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(4)} ») : ${REGLE_2}`],
  'mauvais-montant-coefficient': [{ sansCas: true }, `cotations : code « Q6 », tarif 1 (${F}) : montant 7,68 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(11)} », « ${ART(12)} ») : ${REGLE_2}`],
  'mauvais-libelle-hors-extrait': [{ sansCas: true }, `cotations : code « Q7 » (${F}) : libellé « Consultation longue (fictive) » absent des extraits de ses relevés de rang 1 à 3 (« exemple-nomenclature-p-2-a1 »)`],
  'mauvais-code-sans-source': [{ sansCas: true }, `cotations : code « Q8 » (${F}) : aucune source`],
  'mauvais-exclusion-contradictoire': [{ sansCas: true }, `cotations : exclusions en cycle (contradictoires) : M1 retire ZZZZ901 (règle « exclusion-m1-t1 », ${F}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`],
  'mauvais-exclusions-en-cycle': [{ sansCas: true }, `cotations : exclusions en cycle (contradictoires) : M1 retire MT (règle « exclusion-m1-mt », ${F}), MT retire ZZZZ901 (règle « exclusion-mt-t1-cabinet », ${AT}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`],
  'mauvais-code-inconnu': [{ sansCas: true }, `cotations : règle « ajout-code-inconnu » (${F}) : code inconnu « Q9 » (code)`],
  'mauvais-question-non-declaree': [{ sansCas: true }, `cotations : règle « verification-urgence » (${F}) : question non déclarée « urgence »`],
  'mauvais-mot-interdit': [{ sansCas: true }, `cotations : règle « verification-mot-interdit » (${F}) : mot interdit « Pense à ajouter » dans raison`],
  'mauvais-rang-4-seul': [{ sansCas: true }, `cotations : règle « verification-recoupement » (${F}) : sources de rang 4 seulement (« exemple-recoupement-p-1 ») : le recoupement ne fonde jamais seul une valeur`],
  'mauvais-aucune-source': [{ sansCas: true }, `cotations : code « Q3 », tarif 1 (${F}) : aucune source`],
  'mauvais-regle-double': [{ sansCas: true }, `cotations : identifiant de règle en double « ajout-t1 » (fiches/actes-techniques.json, ${F})`],
  'mauvais-tarifs-chevauches': [{ sansCas: true }, `cotations : code « Q4 » (${F}) : deux tarifs « tous » en vigueur se chevauchent (du 2026-01-01 au 2026-07-01 exclu ; à partir du 2026-03-01)`],
  'mauvais-ligne-hors-association': [{ sansCas: true }, `cotations : règle « ajout-sur-ligne » (${F}) : condition « ligne » hors d'une association ou d'une vérification`],
  'mauvais-champ-hors-type': [{ sansCas: true }, `cotations : règle « ajout-avec-association » (${F}) : « codeAssociation » ne sert pas à une règle « ajout »`],
  'mauvais-regle-incomplete': [{ sansCas: true }, `cotations : règle « association-sans-taux » (${F}) : une règle « association » demande « taux »`],
  'mauvais-decimales-montant': [{ sansCas: true }, `cotations : code « Q5 », tarif 1 (${F}) : montant 47,735 : plus de deux décimales`],
  'mauvais-decimales-taux': [{ sansCas: true }, `cotations : règle « association-tiers » (${F}) : taux 0,3333333 : plus de six décimales`],
  'mauvais-version-a-preciser': [{ sansCas: true }, 'cotations : document « exemple-recoupement » (sources/index.json) : version « a-preciser » réservée à un document à fournir (statut « texte-en-ligne »)'],
  'mauvais-document-double': [{ sansCas: true }, 'cotations : document en double « exemple-recoupement » (sources/index.json, sources/index.json)'],
  'mauvais-adresse-manque': [{ sansCas: true }, `cotations : relevé « ${ART(11)} » (releves/zz-mauvais.json) : adresse manque (document en ligne « exemple-texte-officiel »)`],
  'mauvais-depuis-avant-2026': [{ sansCas: true }, `cotations : règle « verification-2025 » (${F}) : depuis 2025-12-22 avant le 2026-01-01 (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire 2026-01-01)`],
  'mauvais-cas-source-inconnue': [{ sansCas: false }, `cotations : cas « cas-source-inconnue » (cas/zz-mauvais.json) : source inconnue « ${ART(99)} »`],
  'mauvais-cas-double': [{ sansCas: false }, 'cotations : cas en double « outre-mer » (cas/cas.json, cas/zz-mauvais.json)'],
  'mauvais-releve-double': [{ sansCas: true }, `cotations : relevé en double « ${ART(1)} » (releves/exemple-texte-officiel.json, releves/zz-mauvais.json)`],
  'mauvais-question-double': [{ sansCas: true }, `cotations : question en double « lieu » (fiches/questions.json, ${F})`],
  'mauvais-condition': [{ sansCas: true }, `cotations : règle « verification-condition » (${F}) : condition mal écrite : {"q":"lieu"}`],
  'mauvais-valeur-condition': [{ sansCas: true }, `cotations : règle « verification-valeur » (${F}) : valeur impossible pour la question « lieu » : {"q":"lieu","egal":"cabinnet"}`],
  'mauvais-sans-cas-positif': [{ sansCas: false }, `cotations : règle « verification-domicile-enfant-suivi » (${F}) : aucun cas ne la rend vraie (cas positif)`],
  'mauvais-sans-cas-negatif': [{ sansCas: false }, `cotations : règle « verification-cabinet-ou-s2 » (${F}) : aucun cas ne la rend fausse en répondant à « lieu », « secteur » (cas négatif)`],
  'mauvais-non-exercee': [{ sansCas: false }, `cotations : règle « verification-octobre » (${F}) : aucun cas ne l'exerce (ni positif ni négatif)`],
  'mauvais-negatif-cache': [{ sansCas: false }, `cotations : règle « verification-secteur-2 » (${F}) : aucun cas ne la rend fausse en répondant à « secteur » (cas négatif)`],
  'mauvais-cas-reponse-inconnue': [{ sansCas: false }, `cotations : cas « cas-urgence », reponses (${CZ}) : champ inconnu « urgence »`],
  'mauvais-cas-valeur-impossible': [{ sansCas: false }, `cotations : cas « cas-domicil », reponses (${CZ}) : valeur impossible pour la question « lieu » : "domicil"`],
  'mauvais-cas-code-inconnu': [{ sansCas: false }, `cotations : cas « cas-code-inconnu », attendu (${CZ}) : code inconnu « Q9 » (lignes)`],
  'mauvais-cas-sans-date': [{ sansCas: false }, `cotations : cas « cas-sans-date », reponses (${CZ}) : dateActe manque (sans date de l'acte, un cas n'exerce aucune règle)`],
  'mauvais-cas-rang-4-seul': [{ sansCas: false }, `cotations : cas « cas-recoupement » (${CZ}) : sources de rang 4 seulement (« exemple-recoupement-p-1 ») : le recoupement ne fonde jamais seul une valeur`],
  'mauvais-releve-champ-inconnu': [{ sansCas: true }, 'cotations : relevé « exemple-nomenclature-p-9 » (releves/zz-mauvais.json) : champ inconnu « adress »'],
  'mauvais-releve-version': [{ sansCas: true }, `cotations : relevé « ${ART(30)} » (releves/zz-mauvais.json) : version « 2026-06-01 » différente de celle du document au registre (« 2025-12-01 »)`],
  'mauvais-fiche-vide': [{ sansCas: true }, "cotations : base incomplète : aucune question, aucun code, aucune règle dans les fiches (l'assembleur n'écrit jamais une base vide)"],
  'mauvais-taux-hors-extrait': [{ sansCas: true }, `cotations : règle « association-trois-quarts » (${F}) : taux 0,75 (75 %) absent des extraits de ses relevés de rang 1 à 3 (« ${ART(5)} »)`],
  'mauvais-montant-nombre-nu': [{ sansCas: true }, `cotations : code « Q10 », tarif 1 (${F}) : montant 30 absent des extraits de ses relevés de rang 1 à 3 (« ${ART(31)} ») : ${REGLE_2}`],
  'mauvais-sans-fiche': [{ sansCas: true }, 'cotations : aucune fiche dans fiches/ : rien à assembler'],
  'mauvais-sans-cas-du-tout': [{ sansCas: false }, "cotations : aucun cas dans cas/ : rien n'exerce les règles (lancer avec --sans-cas tant que les cas ne sont pas écrits)"],
  // Tâche 4b : question « nombre », condition « plusDe », règle à quantité, « seul l'acte le plus élevé ».
  'mauvais-nombre-sans-bornes': [{ sansCas: true }, `cotations : question « distance » (${F}) : max manque`],
  'mauvais-nombre-defaut-hors-bornes': [{ sansCas: true }, `cotations : question « distance » (${F}) : defaut doit être un nombre entier de 0 à 300`],
  'mauvais-plus-de-pas-nombre': [{ sansCas: true }, `cotations : règle « verification-plus-de » (${F}) : plusDe sur « lieu », une question « choix » : il faut une question « nombre »`],
  'mauvais-quantite-hors-ajout': [{ sansCas: true }, `cotations : règle « verification-quantite » (${F}) : « quantite » ne sert pas à une règle « verification »`],
  'mauvais-quantite-pas-nombre': [{ sansCas: true }, `cotations : règle « ajout-mt-quantite » (${F}) : quantite lit « age », une question « choix » : il faut une question « nombre »`],
  'mauvais-quantite-moins-hors-extrait': [{ sansCas: true }, `cotations : règle « ajout-ikx-trois » (${F}) : moins 3 (quantite) absent des extraits de ses relevés de rang 1 à 3 (« ${ART(40)} », « ${ART(41)} ») : l'abattement s'y lit en nombre entier`],
  'mauvais-quantite-aller-retour': [{ sansCas: true }, `cotations : règle « ajout-ikx-a-pied » (${F}) : allerRetour (quantite) : aucun extrait de ses relevés de rang 1 à 3 (« ${ART(40)} », « ${ART(42)} ») n'écrit « aller » et « retour »`],
  'mauvais-cas-nombre-hors-bornes': [{ sansCas: false }, `cotations : cas « domicile-loin », reponses (${CZ}) : valeur impossible pour la question « distance » : 301`],
  'mauvais-quantite-sans-cas-positif': [{ sansCas: false }, `cotations : règle « ajout-ikx-domicile » (${F}) : aucun cas ne fait sortir sa ligne, avec une quantité positive (cas positif)`],
  'mauvais-quantite-sans-cas-negatif': [{ sansCas: false }, `cotations : règle « ajout-ikx-toujours » (${F}) : aucun cas ne la laisse sans ligne (cas négatif) : quantité nulle ou négative en répondant à « distance »`],
  'mauvais-plus-eleve-tarif-futur': [{ sansCas: true }, `cotations : règle « exclusion-q14-m1 » (${F}) : plusEleve : « Q14 » (gardé, 5,50 €) vaut moins que « M1 » (retiré, 6,00 €) le 2026-07-01 en secteur 1`],
  'mauvais-plus-eleve-secteur': [{ sansCas: true }, `cotations : règle « exclusion-v1-q15 » (${F}) : plusEleve : « V1 » (gardé, 35,00 €) vaut moins que « Q15 » (retiré, 36,00 €) le 2026-01-01 en secteur 2`],
  'mauvais-plus-eleve-garde-sans-tarif': [{ sansCas: true }, `cotations : règle « exclusion-q14-m1 » (${F}) : plusEleve : « Q14 » (gardé) n'a pas de tarif le 2026-04-01 en secteur 1, et « M1 » (retiré) en a un (5,00 €)`],
  // Tâche 5 : montant rond d'une cellule de tableau « en euros » ; mineurs reportés de la tâche 4b.
  'mauvais-montant-cellule-sans-euros': [{ sansCas: true }, `cotations : code « Q21 », tarif 1 (${F}) : montant 10 absent des extraits de ses relevés de rang 1 à 3 (« exemple-texte-officiel-annexe-2-q21 ») : ${REGLE_2}`],
  'mauvais-montant-hors-cellule': [{ sansCas: true }, `cotations : code « Q22 », tarif 1 (${F}) : montant 10 absent des extraits de ses relevés de rang 1 à 3 (« exemple-texte-officiel-annexe-3-q22 ») : ${REGLE_2}`],
  'mauvais-nombre-defaut-au-dela-moins': [{ sansCas: true }, `cotations : règle « ajout-ikx-defaut » (${F}) : le défaut de « distance » (3) dépasse l'abattement (moins 2) : un défaut n'ajoute jamais d'argent`],
  'mauvais-code-prestation-hors-extrait': [{ sansCas: true }, `cotations : code « Q23 » (${F}) : codePrestation « CCX » absent des extraits de ses relevés de rang 1 à 3 (« exemple-nomenclature-p-2-a1 »)`],
  'mauvais-quantites-differentes': [{ sansCas: true }, `cotations : ajouts du code IKX à des quantités différentes, qui peuvent être vrais ensemble (une seule ligne : laquelle ?) : règle « ajout-ikx-a-pied » (${F}), règle « ajout-ikx-aller-retour » (${F})`],
  // Ronde 1 de la famille 2 : un caractère de contrôle (la couche de texte d'un PDF en met là où la page montre une espace).
  'mauvais-releve-caractere-controle': [{ sansCas: true }, `cotations : relevé « exemple-nomenclature-p-9 » (releves/zz-mauvais.json) : ${CONTROLE('0007', 4)}`],
  // Famille 5 : un modificateur de la CCAM (M) est un code d'un seul caractère, de nature « majoration » seulement.
  'mauvais-modificateur-acte': [{ sansCas: true }, `cotations : code « Y » (${F}) : code mal écrit (CCAM : un code d'un seul caractère est un modificateur, de nature « majoration » ; un acte : quatre majuscules et trois chiffres)`],
  'mauvais-modificateur-deux-caracteres': [{ sansCas: true }, `cotations : code « YZ » (${F}) : code mal écrit (CCAM : quatre majuscules et trois chiffres, ou, pour un modificateur, une majuscule ou un chiffre)`],
  // Famille 5 : un code sans tarif (JKGD004, carte M9) ne se cite que dans « Ne pas ajouter ».
  'mauvais-sans-tarif-ajoute': [{ sansCas: true }, `cotations : règle « ajout-zzzz903 » (${F}) : code sans tarif « ZZZZ903 » (code) : il ne se cite que dans une règle « ne-pas-ajouter »`],
  // Tâche 7 : deux cotations possibles s'écrivent dans `attendu.alternatives`.
  'mauvais-cas-alternative-code-inconnu': [{ sansCas: false }, `cotations : cas « cas-alternative-code-inconnu », attendu (${CZ}) : code inconnu « Q9 » (alternatives)`],
  'mauvais-cas-alternative-une-seule': [{ sansCas: false }, `cotations : cas « cas-une-alternative », attendu (${CZ}) : alternatives : au moins deux cotations (une seule, c'est le résultat lui-même)`],
  'mauvais-cas-alternatives-statut-ok': [{ sansCas: false }, `cotations : cas « cas-alternatives-statut-ok », attendu (${CZ}) : alternatives : le statut est « non-couvert » (deux cotations possibles, aucune ligne en propre)`],
  'mauvais-cas-alternative-mal-ecrite': [{ sansCas: false }, `cotations : cas « cas-alternative-mal-ecrite », attendu (${CZ}) : alternatives doit être une liste de { lignes, total, nePasAjouter, aVerifier } (lignes et total exigés)`],
  // Plan 2, tâche 1 : une alternative vidée n'est pas une cotation possible (consigne-cas.md, « Un cas »).
  'mauvais-cas-alternative-vide': [{ sansCas: false }, `cotations : cas « cas-alternative-vide », attendu (${CZ}) : alternatives : la cotation 2 n'a aucune ligne (une alternative vidée n'est pas une cotation possible)`],
  // Tâche 7 : les cas de chemin (`cas-chemin/`), instantanés du moteur pour les règles que les cas d'école n'exercent pas.
  'mauvais-cas-chemin-regle-inconnue': [{ sansCas: false }, `cotations : cas de chemin « p-verification-inconnue » (${CC}) : règle inconnue « verification-inconnue » (relancer node outils/cotations/cas-chemin.mjs)`],
  'mauvais-cas-chemin-n-exerce-pas': [{ sansCas: false }, `cotations : cas de chemin « p-verification-age-2026-07-01 » (${CC}) : n'exerce pas sa règle « verification-age-2026-07-01 » en positif (relancer node outils/cotations/cas-chemin.mjs)`],
  'mauvais-cas-chemin-attendu-ecrit': [{ sansCas: false }, `cotations : cas de chemin « p-verification-age-2026-07-01 » (${CC}) : attenduDe doit être « moteur » (l'attendu d'un cas de chemin est la sortie du moteur)`],
  'mauvais-cas-chemin-double': [{ sansCas: false }, 'cotations : cas en double « outre-mer » (cas/cas.json, cas-chemin/zz-mauvais.json)'],
  // Tâche 8 : le journal des contrôles mensuels (`sources/controles.json`), qui date la vérification.
  'mauvais-controle-mal-forme': [{ sansCas: true }, `cotations : contrôle « 2026-12-10 » (${JC}) : resultat manque`],
  'mauvais-controle-futur': [{ sansCas: true, aujourdhui: '2026-12-13' }, `cotations : contrôle « 2026-12-20 » (${JC}) : le 2026-12-20 est après aujourd'hui (2026-12-13) : un contrôle ne se date pas d'avance`],
  'mauvais-controle-jo-apres': [{ sansCas: true }, `cotations : contrôle « 2026-12-10 » (${JC}) : journalOfficielJusquAu (2026-12-11) après le jour du contrôle (2026-12-10) : le Journal officiel ne se lit pas d'avance`],
  'mauvais-controle-ordre': [{ sansCas: true }, `cotations : contrôle « 2026-12-05 » (${JC}) : hors de l'ordre chronologique (il suit le contrôle du 2026-12-10)`],
};

test('chaque fixture mauvais-* a son refus attendu, et réciproquement', () => {
  const surDisque = readdirSync(FIXTURES).filter((n) => n.startsWith('mauvais-')).sort();
  assert.deepEqual(surDisque, Object.keys(REFUS).sort());
});

for (const [nom, [options, attendu]] of Object.entries(REFUS)) {
  test(`${nom} : exactement son refus`, () => {
    const d = dossier(nom);
    const sortie = join(d, 'sortie', 'base.ts');
    const { erreurs } = assembler({ dossier: d, sortie, ...options });
    assert.equal(erreurs.length, 1, `un seul refus attendu, reçu :\n${erreurs.join('\n')}`);
    if (attendu instanceof RegExp) assert.match(erreurs[0], attendu);
    else assert.equal(erreurs[0], attendu);
    assert.equal(existsSync(sortie), false, 'rien ne s\'écrit quand l\'assembleur refuse');
    assert.deepEqual(existsSync(join(d, 'sortie')) ? readdirSync(join(d, 'sortie')) : [], [], 'ni moteur.json ni releves.json');
  });
}

test('bon : accepté, cas compris ; la base écrite se charge et le moteur la cote', async () => {
  const d = dossier();
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs, base } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  const texte = readFileSync(sortie, 'utf8');
  assert.match(texte, /fichier généré par outils\/cotations\/assembler\.mjs — ne pas modifier à la main/);
  assert.match(texte, /^import type \{ Base \} from '\.\.\/\.\.\/lib\/cotations\/types\.ts';$/m);
  assert.match(texte, /^export const BASE: Base = \{$/m);
  const { BASE } = await import(pathToFileURL(sortie).href);
  assert.deepEqual(BASE, base);

  // Ce que l'assembleur range : les questions dans l'ordre des fiches, les codes par nomenclature,
  // nature puis code, les règles par identifiant ; la date de vérification, la plus récente des dates
  // des relevés cités et des contrôles du journal.
  assert.deepEqual(BASE.questions.map((q) => q.id), ['dateActe', 'region', 'lieu', 'age', 'patient', 'actes', 'secteur']);
  assert.deepEqual(BASE.codes.map((c) => c.code), ['A1', 'V1', 'M1', 'MT', 'ZZZZ901', 'ZZZZ902']);
  const ids = BASE.regles.map((r) => r.id);
  assert.deepEqual(ids, [...ids].sort());
  assert.equal(BASE.verifieLe, '2026-12-10', 'le dernier contrôle du journal, plus récent que les relevés');

  // Les relevés de la base : exactement ceux que citent questions, codes, tarifs et règles (pas ceux
  // que seuls les cas citent, ni les autres), rangés par identifiant, avec le titre de leur document.
  const fiches = readdirSync(join(d, 'fiches')).map((f) => JSON.parse(readFileSync(join(d, 'fiches', f), 'utf8')));
  const cites = new Set(
    fiches.flatMap((f) => [
      ...(f.questions ?? []).flatMap((q) => q.sources),
      ...(f.codes ?? []).flatMap((c) => [...c.sources, ...c.tarifs.flatMap((t) => t.sources)]),
      ...(f.regles ?? []).flatMap((r) => r.sources),
    ]),
  );
  assert.deepEqual(Object.keys(BASE.releves), [...cites].sort());
  assert.equal(BASE.releves['exemple-texte-officiel-art-20'], undefined, 'cité par un cas seulement');
  assert.deepEqual(BASE.releves['exemple-nomenclature-p-4-zzzz901'], {
    document: 'exemple-nomenclature',
    titreDocument: "Nomenclature fictive (essai de l'assembleur)",
    localisation: 'Page 4, tableau « Actes techniques », colonnes Code | Libellé | Tarif',
    adresse: null,
    extrait: 'ZZZZ901 | Acte technique fictif \u2013 premier | 47,73\u202f€',
    version: '2026-11-16',
  });
  assert.equal(BASE.releves[ART(1)].adresse, 'https://exemple.invalid/texte-officiel#article-1');
  for (const c of BASE.codes) assert.ok(c.sources.length > 0, c.code);

  // Les cas du dossier, rejoués : le moteur cote la base écrite sans lever d'erreur, et chaque cas
  // donne son attendu (le dossier d'essai est cohérent).
  const cas = JSON.parse(readFileSync(join(d, 'cas', 'cas.json'), 'utf8'));
  for (const c of cas) {
    const r = coter(BASE, c.reponses);
    assert.equal(r.statut, c.attendu.statut, c.id);
    if (c.attendu.lignes) assert.deepEqual(r.lignes.map((l) => ({ code: l.code, montant: l.montant })), c.attendu.lignes, c.id);
    if (c.attendu.total !== undefined) assert.equal(r.total, c.attendu.total, c.id);
    if (c.attendu.nePasAjouter) assert.deepEqual(r.nePasAjouter.map((x) => x.code), c.attendu.nePasAjouter, c.id);
    if (c.attendu.aVerifier !== undefined) assert.equal(r.aVerifier.length, c.attendu.aVerifier, c.id);
  }
  const deuxActes = coter(BASE, cas[1].reponses);
  assert.equal(deuxActes.lignes[2].saisie.association, '2');
});

test('bon : la base coupée pour l\'îlot, moteur.json (sans les relevés) et releves.json, minifiés, redonnent BASE', async () => {
  const d = dossier();
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  const { BASE } = await import(pathToFileURL(sortie).href);
  const texteMoteur = readFileSync(join(d, 'sortie', 'moteur.json'), 'utf8');
  const texteReleves = readFileSync(join(d, 'sortie', 'releves.json'), 'utf8');
  for (const t of [texteMoteur, texteReleves]) {
    assert.ok(t.endsWith('}\n'), 'un objet, puis une fin de ligne');
    assert.equal(t.slice(0, -1).includes('\n'), false, 'minifié : une seule ligne');
    assert.equal(t, `${JSON.stringify(JSON.parse(t))}\n`, 'minifié : sans espace de mise en forme');
  }
  const moteur = JSON.parse(texteMoteur);
  const releves = JSON.parse(texteReleves);
  assert.deepEqual(Object.keys(moteur), Object.keys(BASE).filter((k) => k !== 'releves'), 'les clés de la base, dans son ordre, sans les relevés');
  assert.deepEqual(Object.keys(releves), Object.keys(BASE.releves), 'par identifiant, dans l\'ordre de la base');
  assert.deepEqual({ ...moteur, releves }, BASE);
});

test('bon : sans --sans-cas comme avec, la même base ; et --sec (sans sortie) n\'écrit rien', () => {
  const d = dossier();
  const a = assembler({ dossier: d, sortie: null, sansCas: false });
  const b = assembler({ dossier: d, sortie: null, sansCas: true });
  assert.deepEqual(a.erreurs, []);
  assert.deepEqual(b.erreurs, []);
  assert.deepEqual(a.base, b.base);
  assert.equal(existsSync(join(d, 'sortie')), false);
});

test('bon : relancé sans changement, les fichiers écrits (base.ts, moteur.json, releves.json) sont identiques à l\'octet près', () => {
  const d = dossier();
  const sortie = join(d, 'base.ts');
  const fichiers = [sortie, join(d, 'moteur.json'), join(d, 'releves.json')];
  assembler({ dossier: d, sortie, sansCas: false });
  const premiers = fichiers.map((f) => readFileSync(f));
  assembler({ dossier: d, sortie, sansCas: false });
  fichiers.forEach((f, i) => assert.equal(Buffer.compare(premiers[i], readFileSync(f)), 0, f));
});

for (const nom of ['bon', 'bon-quantite']) {
  test(`${nom} : l'ordre des clés, des codes, des tarifs et des règles dans les fiches ne change pas la base`, () => {
    const d = dossier(nom);
    const sortie = join(d, 'base.ts');
    assembler({ dossier: d, sortie, sansCas: false });
    const avant = readFileSync(sortie, 'utf8');
    const renverser = (v) => {
      if (Array.isArray(v)) return v.map(renverser);
      if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).reverse().map(([k, x]) => [k, renverser(x)]));
      return v;
    };
    for (const f of readdirSync(join(d, 'fiches'))) {
      const chemin = join(d, 'fiches', f);
      const fiche = JSON.parse(readFileSync(chemin, 'utf8'));
      const melangee = renverser(fiche);
      // L'ordre des questions est celui d'affichage : il compte, on ne le touche pas.
      if (fiche.questions) melangee.questions = fiche.questions.map((q) => renverser(q));
      if (melangee.codes) melangee.codes = melangee.codes.reverse().map((c) => ({ ...c, tarifs: [...c.tarifs].reverse() }));
      if (melangee.regles) melangee.regles.reverse();
      writeFileSync(chemin, JSON.stringify(melangee));
    }
    const { erreurs } = assembler({ dossier: d, sortie, sansCas: false });
    assert.deepEqual(erreurs, []);
    assert.equal(readFileSync(sortie, 'utf8'), avant);
  });
}

/** La question « nombre » et une règle datée et sourcée, pour les variantes de la tâche 4b. */
const DISTANCE = { id: 'distance', libelle: 'Distance, aller (km)', type: 'nombre', min: 0, max: 300, defaut: 0, sources: [] };
function regle4b(r) {
  return { ...r, depuis: '2026-01-01', statut: 'en-vigueur', sources: [ART(41)] };
}

/**
 * Les variantes de forme (« … doit être … », « … manque ») qui n'ont pas leur dossier d'essai : chacune
 * appliquée seule à une copie de `bon/`, chacune doit donner exactement son refus.
 */
const VARIANTES = [
  ['registre absent', (d) => rmSync(join(d, 'sources/index.json')), 'cotations : sources/index.json manque'],
  ['registre qui n\'est pas une liste', (d) => writeFileSync(join(d, 'sources/index.json'), '{}'), 'cotations : sources/index.json : le registre doit être une liste de documents'],
  ['document qui n\'est pas un objet', (d) => modifier(d, 'sources/index.json', (r) => r.push('exemple')), 'cotations : document 5 (sources/index.json) : doit être un objet'],
  ['document présent sans fichier', (d) => modifier(d, 'sources/index.json', (r) => (r[1].fichier = null)), 'cotations : document « exemple-nomenclature » (sources/index.json) : fichier doit être un chemin (document présent)'],
  ['fichier de relevés mal formé', (d) => writeFileSync(join(d, 'releves/zz.json'), '[]'), 'cotations : releves/zz.json : doit être un objet { document, releveLe, releves }'],
  ['relevé d\'un autre document que son fichier', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.releves[0].document = 'exemple-nomenclature')), 'cotations : relevé « exemple-recoupement-p-1 » (releves/exemple-recoupement.json) : document doit être « exemple-recoupement » (celui du fichier)'],
  ['fiche qui n\'est pas un objet', (d) => writeFileSync(join(d, F), '[]'), `cotations : ${F} : la fiche doit être un objet { questions, codes, regles }`],
  ['liste de fiche qui n\'est pas une liste', (d) => writeFileSync(join(d, F), '{ "regles": {} }'), `cotations : ${F} : regles doit être une liste`],
  ['options sur une question oui-non', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [{ id: 'urgence', libelle: 'Urgence ?', type: 'oui-non', options: [{ valeur: 'oui', libelle: 'Oui' }], defaut: false, sources: [] }] })), `cotations : question « urgence » (${F}) : options ne sert pas à une question « oui-non »`],
  ['question à choix sans options', (d) => modifier(d, 'fiches/questions.json', (f) => delete f.questions[2].options), 'cotations : question « lieu » (fiches/questions.json) : options manque'],
  ['deux options de même valeur', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[2].options[1].valeur = 'cabinet')), 'cotations : question « lieu », option 2 (fiches/questions.json) : valeur « cabinet » déjà prise par une autre option'],
  ['dateActe qui n\'est pas une date', (d) => modifier(d, 'fiches/questions.json', (f) => Object.assign(f.questions[0], { type: 'oui-non', defaut: false })), 'cotations : question « dateActe » (fiches/questions.json) : type doit être « date » (identifiant réservé)'],
  ['secteur aux mauvaises options', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[6].options[1].valeur = 's3')), 'cotations : question « secteur » (fiches/questions.json) : secteur doit être une question « choix » aux options « s1 » et « s2 » (identifiant réservé)'],
  ['défaut hors des options', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[2].defaut = 'jardin')), 'cotations : question « lieu » (fiches/questions.json) : defaut doit être une réponse que la question accepte'],
  ['taux hors de 0 à 1', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => (f.regles.find((r) => r.id === 'association-t2').taux = 1.5)), 'cotations : règle « association-t2 » (fiches/actes-techniques.json) : taux doit être un nombre de 0 (exclu) à 1'],
  ['code à la source inconnue', (d) => modifier(d, 'fiches/consultations.json', (f) => (f.codes[0].sources = ['exemple-inconnu'])), 'cotations : code « A1 » (fiches/consultations.json) : source inconnue « exemple-inconnu »'],
  ['code sans liste de sources', (d) => modifier(d, 'fiches/consultations.json', (f) => delete f.codes[0].sources), 'cotations : code « A1 » (fiches/consultations.json) : sources manque'],
  ['règle sans condition', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => delete f.regles.find((r) => r.id === 'ajout-t1').si), 'cotations : règle « ajout-t1 » (fiches/actes-techniques.json) : si manque'],
  ['sources qui ne sont pas une liste', (d) => modifier(d, 'fiches/actes-techniques.json', (f) => (f.regles.find((r) => r.id === 'ajout-t1').sources = 'exemple-texte-officiel-art-4')), "cotations : règle « ajout-t1 » (fiches/actes-techniques.json) : sources doit être une liste d'identifiants de relevés"],
  ['champ inconnu au registre', (d) => modifier(d, 'sources/index.json', (r) => (r[3].note = 'à revoir')), 'cotations : document « exemple-recoupement » (sources/index.json) : champ inconnu « note »'],
  ['champ inconnu dans un fichier de relevés', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.source = 'x')), 'cotations : releves/exemple-recoupement.json : champ inconnu « source »'],
  ['mot interdit à espace insécable', (d) => modifier(d, 'fiches/questions.json', (f) => (f.questions[3].aide = 'Sinon, manque\u00a0à gagner.')), 'cotations : question « age » (fiches/questions.json) : mot interdit « manque à gagner » dans aide'],
  ['exclusion datée de 2025, qui ferait un cycle : un seul refus', (d) => modifier(d, AT, (f) => f.regles.push({ ...f.regles.find((r) => r.id === 'exclusion-t1-m1'), id: 'exclusion-m1-t1', garde: 'M1', retire: 'ZZZZ901', depuis: '2025-12-22' })), `cotations : règle « exclusion-m1-t1 » (${AT}) : depuis 2025-12-22 avant le 2026-01-01 (le lot 1 couvre les actes datés à partir du 1er janvier 2026 : écrire 2026-01-01)`],
  ['cas : date de l\'acte impossible', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.dateActe = '2026-02-30')), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « dateActe » : "2026-02-30"', { sansCas: false }],
  ['cas : réponse du mauvais type', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.lieu = true)), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « lieu » : true', { sansCas: false }],
  ['cas : acte inconnu', (d) => modifier(d, 'cas/cas.json', (c) => (c[0].reponses.actes = ['t3'])), 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « actes » : ["t3"]', { sansCas: false }],
  ['cas : code inconnu dans « Ne pas ajouter »', (d) => modifier(d, 'cas/cas.json', (c) => (c[1].attendu.nePasAjouter = ['M1', 'Q9'])), 'cotations : cas « domicile-enfant-remplace-deux-actes », attendu (cas/cas.json) : code inconnu « Q9 » (nePasAjouter)', { sansCas: false }],
  ['fichier de cas qui n\'est pas une liste', (d) => writeFileSync(join(d, 'cas/zz.json'), '{}'), 'cotations : cas/zz.json : doit être une liste de cas', { sansCas: false }],
  // Tâche 8 : le journal des contrôles.
  ['journal des contrôles qui n\'est pas une liste', (d) => writeFileSync(join(d, JC), '{}'), `cotations : ${JC} : le journal des contrôles doit être une liste de { le, journalOfficielJusquAu, resultat, baseAJour }`],
  ['contrôle qui n\'est pas un objet', (d) => modifier(d, JC, (j) => j.push('2026-12-11')), `cotations : contrôle 3 (${JC}) : doit être un objet`],
  ['contrôle au champ inconnu', (d) => modifier(d, JC, (j) => (j[1].note = 'x')), `cotations : contrôle « 2026-12-10 » (${JC}) : champ inconnu « note »`],
  ['contrôle à la date mal écrite', (d) => modifier(d, JC, (j) => (j[1].le = '10/12/2026')), `cotations : contrôle « 10/12/2026 » (${JC}) : le doit être une date AAAA-MM-JJ`],
  ['contrôle au résultat vide', (d) => modifier(d, JC, (j) => (j[1].resultat = '')), `cotations : contrôle « 2026-12-10 » (${JC}) : resultat doit être un texte non vide`],
  ['contrôle sans baseAJour', (d) => modifier(d, JC, (j) => delete j[1].baseAJour), `cotations : contrôle « 2026-12-10 » (${JC}) : baseAJour manque`],
  ['contrôle à baseAJour qui n\'est pas oui ou non', (d) => modifier(d, JC, (j) => (j[1].baseAJour = 'oui')), `cotations : contrôle « 2026-12-10 » (${JC}) : baseAJour doit être true ou false`],
  ['journal des contrôles illisible', (d) => writeFileSync(join(d, JC), '[{'), /^cotations : sources\/controles\.json : JSON illisible \(.+\)$/],
  // Tâche 4b.
  ['bornes sur une question oui-non', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [{ id: 'urgence', libelle: 'Urgence ?', type: 'oui-non', min: 0, defaut: false, sources: [] }] })), `cotations : question « urgence » (${F}) : min ne sert pas à une question « oui-non »`],
  ['borne qui n\'est pas un entier', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [{ ...DISTANCE, min: 0.5 }] })), `cotations : question « distance » (${F}) : min doit être un nombre entier`],
  ['plusDe au-delà du maximum : jamais vraie', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [DISTANCE], regles: [regle4b({ id: 'verification-loin', type: 'verification', si: { q: 'distance', plusDe: 300 }, raison: 'Le trajet est-il le plus court ?' })] })), `cotations : règle « verification-loin » (${F}) : valeur impossible pour la question « distance » : {"q":"distance","plusDe":300}`],
  ['quantite mal écrite', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [DISTANCE], regles: [regle4b({ id: 'ajout-mt-quantite', type: 'ajout', si: { q: 'lieu', egal: 'domicile' }, code: 'MT', quantite: { q: 'distance', moins: -1, allerRetour: true }, raison: 'Patient suivi, à domicile' })] })), `cotations : règle « ajout-mt-quantite » (${F}) : quantite doit être { q, moins, allerRetour } : q une question, moins un nombre entier positif ou nul, allerRetour oui ou non (true, false)`],
  ['quantite sur une question non déclarée', (d) => writeFileSync(join(d, F), JSON.stringify({ regles: [regle4b({ id: 'ajout-mt-quantite', type: 'ajout', si: { q: 'lieu', egal: 'domicile' }, code: 'MT', quantite: { q: 'distance', moins: 2, allerRetour: true }, raison: 'Patient suivi, à domicile' })] })), `cotations : règle « ajout-mt-quantite » (${F}) : question non déclarée « distance » (quantite)`],
  ['plusEleve à false', (d) => writeFileSync(join(d, F), JSON.stringify({ regles: [regle4b({ id: 'exclusion-v1-a1', type: 'exclusion', si: { toujours: true }, garde: 'V1', retire: 'A1', plusEleve: false, raison: "Seul l'acte le plus élevé est facturé" })] })), `cotations : règle « exclusion-v1-a1 » (${F}) : plusEleve doit être true (sinon, ne pas l'écrire)`],
  ['plusEleve hors d\'une exclusion', (d) => writeFileSync(join(d, F), JSON.stringify({ regles: [regle4b({ id: 'ajout-mt-plus-eleve', type: 'ajout', si: { q: 'lieu', egal: 'domicile' }, code: 'MT', plusEleve: true, raison: 'Patient suivi, à domicile' })] })), `cotations : règle « ajout-mt-plus-eleve » (${F}) : « plusEleve » ne sert pas à une règle « ajout »`],
  // Tâche 5 (mineurs reportés de la tâche 4b).
  ['défaut au-delà d\'un seuil plusDe : la ligne sortirait sans réponse', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [{ ...DISTANCE, defaut: 3 }], regles: [regle4b({ id: 'ajout-mt-loin', type: 'ajout', si: { q: 'distance', plusDe: 2 }, code: 'MT', raison: 'Patient suivi, loin' })] })), `cotations : règle « ajout-mt-loin » (${F}) : le défaut de « distance » (3) dépasse le seuil (plusDe 2) : un défaut n'ajoute jamais d'argent`],
  ['code prestation qui n\'est pas un texte', (d) => modifier(d, 'fiches/consultations.json', (f) => (f.codes[0].saisie = { codePrestation: 3 })), 'cotations : code « A1 », saisie (fiches/consultations.json) : codePrestation doit être un texte non vide'],
  ['abattement lu dans le numéro de l\'article : ne compte pas', (d) => writeFileSync(join(d, F), JSON.stringify({ questions: [DISTANCE], regles: [regle4b({ id: 'ajout-mt-quarante-et-un', type: 'ajout', si: { q: 'lieu', egal: 'domicile' }, code: 'MT', quantite: { q: 'distance', moins: 41, allerRetour: false }, raison: 'Patient suivi, à domicile' })] })), `cotations : règle « ajout-mt-quarante-et-un » (${F}) : moins 41 (quantite) absent des extraits de ses relevés de rang 1 à 3 (« ${ART(41)} ») : l'abattement s'y lit en nombre entier`],
  ['cas : distance qui n\'est pas un entier', (d) => { writeFileSync(join(d, F), JSON.stringify({ questions: [DISTANCE] })); modifier(d, 'cas/cas.json', (c) => (c[0].reponses.distance = 2.5)); }, 'cotations : cas « cabinet-adulte-suivi », reponses (cas/cas.json) : valeur impossible pour la question « distance » : 2.5', { sansCas: false }],
  // Ronde 1 de la famille 2 : aucun caractère de contrôle dans un extrait, pas même un retour à la ligne (les extraits sont normalisés).
  ['retour à la ligne dans un extrait', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.releves[0].extrait = 'La majoration M1 (5 €)\nconcerne les enfants de moins de six ans.')), `cotations : relevé « exemple-recoupement-p-1 » (releves/exemple-recoupement.json) : ${CONTROLE('000A', 23)}`],
  ['tabulation dans un extrait', (d) => modifier(d, 'releves/exemple-recoupement.json', (f) => (f.releves[0].extrait = '\tLa majoration M1 (5 €) concerne les enfants de moins de six ans.')), `cotations : relevé « exemple-recoupement-p-1 » (releves/exemple-recoupement.json) : ${CONTROLE('0009', 1)}`],
];

function modifier(d, fichier, change) {
  const chemin = join(d, fichier);
  const valeur = JSON.parse(readFileSync(chemin, 'utf8'));
  change(valeur);
  writeFileSync(chemin, JSON.stringify(valeur));
}

for (const [nom, changer, attendu, options = { sansCas: true }] of VARIANTES) {
  test(`variante : ${nom}`, () => {
    const d = dossier();
    changer(d);
    const { erreurs } = assembler({ dossier: d, sortie: null, ...options });
    if (attendu instanceof RegExp) {
      assert.equal(erreurs.length, 1, erreurs.join('\n'));
      assert.match(erreurs[0], attendu);
    } else assert.deepEqual(erreurs, [attendu]);
  });
}

test('caractères de contrôle : les espaces insécable (U+00A0) et fine (U+202F) d\'un extrait restent acceptées', () => {
  const d = dossier();
  modifier(d, 'releves/exemple-recoupement.json', (f) => (f.releves[0].extrait = 'La majoration M1 (5\u00a0€) concerne les enfants de moins de six\u202fans.'));
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: true }).erreurs, []);
});

test('exclusions croisées : acceptées à des périodes disjointes, refusées dès que les périodes se recoupent (statut prévu compris)', () => {
  const avec = (change) => {
    const d = dossier();
    const chemin = join(d, 'fiches', 'actes-techniques.json');
    const fiche = JSON.parse(readFileSync(chemin, 'utf8'));
    const t1m1 = fiche.regles.find((r) => r.id === 'exclusion-t1-m1');
    const m1t1 = { ...t1m1, id: 'exclusion-m1-t1-2027-01-01', garde: 'M1', retire: 'ZZZZ901', depuis: '2027-01-01' };
    change(t1m1, m1t1);
    fiche.regles.push(m1t1);
    writeFileSync(chemin, JSON.stringify(fiche));
    return assembler({ dossier: d, sortie: null, sansCas: true }).erreurs;
  };
  assert.deepEqual(avec((t1m1) => (t1m1.jusquAu = '2027-01-01')), []);
  const cycle = [`cotations : exclusions en cycle (contradictoires) : M1 retire ZZZZ901 (règle « exclusion-m1-t1-2027-01-01 », ${AT}), ZZZZ901 retire M1 (règle « exclusion-t1-m1 », ${AT})`];
  assert.deepEqual(avec((t1m1) => (t1m1.jusquAu = '2027-01-02')), cycle);
  assert.deepEqual(avec((t1m1, m1t1) => (m1t1.statut = 'prevue')), cycle);
});

test('taux : écrit en pourcentage dans l\'extrait, en nombre entier', () => {
  for (const [extrait, taux] of [['facturé à 50 % de sa valeur', 0.5], ['à 50% des honoraires', 0.5], ['à 50\u00a0% des honoraires', 0.5], ['cinquante : 50 pour cent', 0.5], ['à 100 %', 1], ['à 75 %', 0.75], ['à 33,3333 %', 0.333333]]) {
    assert.equal(contientTaux(extrait, taux), true, `${extrait} / ${taux}`);
  }
  for (const [extrait, taux] of [['à 150 % de sa valeur', 0.5], ['à 0,5 de sa valeur', 0.5], ['à 50 euros', 0.5], ['à 5,0 %', 0.5], ['code 50 : 2', 0.5]]) {
    assert.equal(contientTaux(extrait, taux), false, `${extrait} / ${taux}`);
  }
});

test('libellé : retrouvé à la casse, aux espaces, aux apostrophes et aux tirets près, en mots entiers', () => {
  const extrait = 'M1 | MAJORATION de l\u2019enfant\u00a0\u2013 visite\u202fà domicile | 5,00 €';
  for (const libelle of ["Majoration de l'enfant - visite à domicile", 'majoration DE L\u2018ENFANT \u2014 visite à  domicile', 'Majoration de l\u2019enfant']) {
    assert.equal(contientLibelle(extrait, libelle), true, libelle);
  }
  // Les accents comptent (le libellé se recopie), et un libellé ne se lit pas dans un mot plus long.
  for (const libelle of ['Majoration de l\'enfant - visite a domicile', 'Majorations', 'oration de', 'Majoration de l\'enfant - visite à domicile 2']) {
    assert.equal(contientLibelle(extrait, libelle), false, libelle);
  }
});

test('montant : les formes écrites acceptées, et un nombre seulement en entier', () => {
  // Un montant entier ne se lit qu'avec ses décimales ou suivi de « € » ou d'« euros » : « 30 jours »
  // ou « article 30 » ne le fondent pas.
  for (const extrait of ['30,00', '30,0', '30 €', '30€', '30,00 €', '30 euros', '30 Euros', '30\u00a0€', '30,00\u202f€', 'de\u2009 30 €', 'est de 30 euro.']) {
    assert.equal(contientMontant(extrait, 30), true, extrait);
  }
  for (const extrait of ['30', 'à 30.', 'article 30 du texte', 'tous les 30 jours', 'C30 : 30 jours', 'YYYY030 | Acte | 47,73 €', '30e jour']) {
    assert.equal(contientMontant(extrait, 30), false, extrait);
  }
  assert.equal(contientMontant('DEQP003 | ECG | 14,26 €', 3), false);
  assert.equal(contientMontant('DEQP003 | ECG | 14,26 €', 14.26), true);
  assert.equal(contientMontant('DEQP003 | ECG | 14,26', 14.26), true);
  assert.equal(contientMontant('16,50 €', 16.5), true);
  assert.equal(contientMontant('16,5 €', 16.5), true);
  assert.equal(contientMontant('1 250,00 €', 1250), true);
  assert.equal(contientMontant('1\u202f250,00 €', 1250), true);
  for (const [extrait, montant] of [['112,73 €', 12.73], ['30,50 €', 30], ['130 €', 30], ['30,001 €', 30], ['3,00 €', 30], ['1 250,00 €', 250], ['47,73', 47.7]]) {
    assert.equal(contientMontant(extrait, montant), false, `${extrait} / ${montant}`);
  }
});

// ——— Tâche 4b : question « nombre », ligne à quantité, « seul l'acte le plus élevé » ———

test('bon-quantite : accepté, cas compris ; la base garde la question et la quantité, le moteur compte, et deux passages écrivent le même fichier', async () => {
  const d = dossier('bon-quantite');
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs, base } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  const premier = readFileSync(sortie);
  assert.deepEqual(assembler({ dossier: d, sortie, sansCas: false }).erreurs, []);
  assert.equal(Buffer.compare(premier, readFileSync(sortie)), 0, 'deux passages, le même fichier à l\'octet près');
  const { BASE } = await import(pathToFileURL(sortie).href);
  assert.deepEqual(BASE, base);

  // La question vient après celles de bon/ (ordre des fiches), bornes comprises ; la règle garde sa
  // quantité, ses champs rangés.
  assert.deepEqual(BASE.questions.map((q) => q.id), ['dateActe', 'region', 'lieu', 'age', 'patient', 'actes', 'secteur', 'distance']);
  const distance = BASE.questions.at(-1);
  assert.deepEqual(Object.keys(distance), ['id', 'libelle', 'type', 'min', 'max', 'defaut', 'aide', 'sources']);
  assert.deepEqual([distance.type, distance.min, distance.max, distance.defaut], ['nombre', 0, 300, 0]);
  const regle = BASE.regles.find((r) => r.id === 'ajout-ikx');
  assert.deepEqual(Object.keys(regle), ['id', 'type', 'si', 'code', 'quantite', 'raison', 'depuis', 'statut', 'sources']);
  assert.deepEqual(regle.si, { tous: [{ q: 'lieu', egal: 'domicile' }, { q: 'distance', plusDe: 2 }] });
  assert.deepEqual(Object.entries(regle.quantite), [['q', 'distance'], ['moins', 2], ['allerRetour', true]]);
  assert.deepEqual(BASE.codes.map((c) => c.code), ['A1', 'V1', 'M1', 'MT', 'IKX', 'ZZZZ901', 'ZZZZ902']);

  // Les cas, ceux de bon/ et les siens, rejoués sur la base écrite.
  for (const fichier of ['cas.json', 'zz-distance.json']) {
    for (const c of JSON.parse(readFileSync(join(d, 'cas', fichier), 'utf8'))) {
      const r = coter(BASE, c.reponses);
      assert.equal(r.statut, c.attendu.statut, c.id);
      assert.deepEqual(r.lignes.map((l) => ({ code: l.code, montant: l.montant })), c.attendu.lignes ?? [], c.id);
      if (c.attendu.total !== undefined) assert.equal(r.total, c.attendu.total, c.id);
    }
  }
  const sept = coter(BASE, { dateActe: '2026-03-02', lieu: 'domicile', distance: 7 });
  assert.deepEqual(sept.lignes.map((l) => [l.code, l.quantite, l.montant]), [['V1', undefined, 40], ['IKX', 10, 6.1]]);
});

test("plusEleve : contrôlé pour chaque secteur que la condition n'écarte pas, et à chaque date où un tarif ou la règle change", () => {
  const essai = (nom, change) => {
    const d = dossier(nom);
    modifier(d, F, change);
    return assembler({ dossier: d, sortie: null, sansCas: true });
  };
  const SECTEUR_2 = REFUS['mauvais-plus-eleve-secteur'][1];
  const JUILLET = REFUS['mauvais-plus-eleve-tarif-futur'][1];
  // En secteur 1 seulement, V1 (40,00 €) l'emporte sur Q15 (36,00 €) : accepté, et la base garde la marque.
  const s1 = essai('mauvais-plus-eleve-secteur', (f) => (f.regles[0].si = { q: 'secteur', egal: 's1' }));
  assert.deepEqual(s1.erreurs, []);
  assert.equal(s1.base.regles.find((r) => r.id === 'exclusion-v1-q15').plusEleve, true);
  // Une condition qui laisse passer le secteur 2, ou qui ne lit pas le secteur : refusé.
  for (const si of [{ q: 'secteur', egal: 's2' }, { q: 'secteur', dans: ['s1', 's2'] }, { non: { q: 'secteur', egal: 's1' } }, { q: 'lieu', egal: 'domicile' }]) {
    assert.deepEqual(essai('mauvais-plus-eleve-secteur', (f) => (f.regles[0].si = si)).erreurs, [SECTEUR_2], JSON.stringify(si));
  }
  // Le code retiré sans tarif ce jour-là ne vaut rien de plus : Q15 n'a de tarif qu'à partir du
  // 1er avril, et la règle finit ce jour-là.
  const avril = (f) => {
    f.codes[0].tarifs[0].depuis = '2026-04-01';
    f.regles[0].jusquAu = '2026-04-01';
  };
  assert.deepEqual(essai('mauvais-plus-eleve-secteur', avril).erreurs, []);
  // Avant la hausse de M1 (la règle finit le 1er juillet) : accepté ; à partir du 1er juillet, ou
  // prévue (contrôlée comme les cycles) : refusé.
  assert.deepEqual(essai('mauvais-plus-eleve-tarif-futur', (f) => (f.regles[0].jusquAu = '2026-07-01')).erreurs, []);
  assert.deepEqual(essai('mauvais-plus-eleve-tarif-futur', (f) => (f.regles[0].depuis = '2026-07-01')).erreurs, [JUILLET]);
  assert.deepEqual(essai('mauvais-plus-eleve-tarif-futur', (f) => (f.regles[0].statut = 'prevue')).erreurs, [JUILLET]);
  // Le code gardé sans tarif (mauvais-plus-eleve-garde-sans-tarif), si la règle finit avec lui : accepté.
  assert.deepEqual(essai('mauvais-plus-eleve-garde-sans-tarif', (f) => (f.regles[0].jusquAu = '2026-04-01')).erreurs, []);
});

test('exclusions croisées sur une question « nombre » : refusées seulement si une même réponse les rend vraies ensemble', () => {
  const avec = (siV1A1) => {
    const d = dossier('bon-quantite');
    modifier(d, 'fiches/zz-distance.json', (f) =>
      f.regles.push(
        regle4b({ id: 'exclusion-a1-v1-loin', type: 'exclusion', si: { q: 'distance', plusDe: 10 }, garde: 'A1', retire: 'V1', raison: 'Loin : seul A1' }),
        regle4b({ id: 'exclusion-v1-a1', type: 'exclusion', si: siV1A1, garde: 'V1', retire: 'A1', raison: 'Seul V1' }),
      ),
    );
    return assembler({ dossier: d, sortie: null, sansCas: true }).erreurs;
  };
  const cycle = [
    "cotations : exclusions en cycle (contradictoires) : A1 retire V1 (règle « exclusion-a1-v1-loin », fiches/zz-distance.json), V1 retire A1 (règle « exclusion-v1-a1 », fiches/zz-distance.json)",
  ];
  assert.deepEqual(avec({ non: { q: 'distance', plusDe: 10 } }), []);
  assert.deepEqual(avec({ q: 'distance', egal: 10 }), []);
  assert.deepEqual(avec({ q: 'distance', plusDe: 30 }), cycle);
  assert.deepEqual(avec({ q: 'distance', egal: 11 }), cycle);
  assert.deepEqual(avec({ toujours: true }), cycle);
});

test("entier : l'abattement se lit en nombre entier, ni collé à une lettre ou à un chiffre, ni à décimales", () => {
  for (const [extrait, n] of [['sous déduction de 2 kilomètres', 2], ['réduit à 1 km en montagne', 1], ['(2)', 2], ['fixé à 2 sur le trajet', 2], ['0', 0]]) {
    assert.equal(contientEntier(extrait, n), true, `${extrait} / ${n}`);
  }
  for (const [extrait, n] of [['2,00 €', 2], ['code A2', 2], ['12 km', 2], ['2km', 2], ['le 1er', 1], ['0,2', 2], ['22', 2]]) {
    assert.equal(contientEntier(extrait, n), false, `${extrait} / ${n}`);
  }
});

// ——— Tâche 5 : montant rond d'une cellule « en euros » ; mineurs reportés de la tâche 4b ———

test("montant rond : accepté quand il forme à lui seul une cellule d'une ligne de tableau dont la localisation dit « en euros »", () => {
  const EUROS = 'Annexe 1, article 1, tableau « Tarifs en vigueur en euros », colonnes Code | Libellé | Métropole';
  for (const [extrait, montant, localisation] of [
    ["RQD : acte de demande d'une téléexpertise | 10 | 12 | 12 | 12", 10, EUROS],
    ['Q20 | Acte fictif |\u00a010\u00a0| 12', 10, EUROS],
    ['Q20 | Acte fictif | 1 250', 1250, EUROS],
    ['Q20 | Acte fictif | 10', 10, 'Tableau « Tarifs En Euros »'],
  ]) {
    assert.equal(contientMontant(extrait, montant, localisation), true, `${extrait} / ${localisation}`);
  }
  for (const [extrait, montant, localisation] of [
    ['Q20 | Acte fictif | 10', 10, 'Annexe 1, tableau « Tarifs », colonnes Code | Libellé | Métropole'],
    ['Q20 | Acte fictif | 10', 10, undefined],
    ['Q20 | Acte fictif | 10', 10, 'Tableau « Tarifs en euro »'],
    ['Q20 | Acte fictif, 10 par an | 12,50', 10, EUROS],
    ['Q20 | Acte fictif | 10 jours', 10, EUROS],
    ['Le tableau en euros donne 10 pour cet acte.', 10, EUROS],
    ['Q20 | Acte fictif | 110', 10, EUROS],
    ['Q20 | Acte fictif | 10', 1, EUROS],
  ]) {
    assert.equal(contientMontant(extrait, montant, localisation), false, `${extrait} / ${montant} / ${localisation}`);
  }
  // Un montant à centimes, ou rond avec ses décimales ou « € », se lit comme avant, localisation ou non.
  assert.equal(contientMontant('Q20 | Acte fictif | 10,00', 10), true);
  assert.equal(contientMontant('Q20 | Acte fictif | 12,50', 12.5, 'Tableau « Tarifs »'), true);
});

test('bon-tableau : accepté ; le montant rond d\'une cellule « en euros » fonde le tarif', () => {
  const d = dossier('bon-tableau');
  const { erreurs, base } = assembler({ dossier: d, sortie: null, sansCas: false });
  assert.deepEqual(erreurs, []);
  const q20 = base.codes.find((c) => c.code === 'Q20');
  assert.deepEqual(q20.tarifs.map((t) => t.montant), [10]);
  assert.match(base.releves['exemple-texte-officiel-annexe-1-q20'].localisation, /en euros/);
});

test("entier : un nombre qui suit « Article », « article », « art. » ou « p. » n'est pas l'abattement", () => {
  for (const [extrait, n] of [['Article 2. La distance est calculée…', 2], ["à l'article 2 du texte", 2], ['Articles 2 et 3', 2], ['art. 2', 2], ['(NGAP, p. 19)', 19], ['p.\u00a019', 19]]) {
    assert.equal(contientEntier(extrait, n), false, `${extrait} / ${n}`);
  }
  for (const [extrait, n] of [['Article 41. Sous déduction de 2 kilomètres.', 2], ['cap. 2', 2], ['particle 2', 2]]) {
    assert.equal(contientEntier(extrait, n), true, `${extrait} / ${n}`);
  }
});

test('deux ajouts du même code à des quantités différentes : acceptés si leurs conditions s\'excluent', () => {
  const d = dossier('mauvais-quantites-differentes');
  modifier(d, F, (f) => (f.regles[1].si = { q: 'lieu', egal: 'cabinet' }));
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: true }).erreurs, []);
  // La même quantité (même abattement, même aller et retour) : une seule ligne possible, accepté.
  const e = dossier('mauvais-quantites-differentes');
  modifier(e, F, (f) => (f.regles[1].quantite.allerRetour = true));
  modifier(e, F, (f) => (f.regles[1].sources = f.regles[0].sources));
  assert.deepEqual(assembler({ dossier: e, sortie: null, sansCas: true }).erreurs, []);
});

test('un défaut égal à l\'abattement ou au seuil est accepté (la quantité est nulle, la condition fausse)', () => {
  const d = dossier('mauvais-nombre-defaut-au-dela-moins');
  modifier(d, F, (f) => (f.questions[0].defaut = 2));
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: true }).erreurs, []);
});

// ——— Tâche 5, famille 1, ronde 1 ———

test('ne-pas-ajouter-base : un « ne pas ajouter » sur le code de base est accepté ; le moteur dit ce qui reste', async () => {
  const d = dossier('ne-pas-ajouter-base');
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs } = assembler({ dossier: d, sortie, sansCas: true });
  assert.deepEqual(erreurs, []);
  const { BASE } = await import(pathToFileURL(sortie).href);
  const remplace = coter(BASE, { dateActe: '2026-03-02', lieu: 'cabinet', patient: 'remplace' });
  assert.equal(remplace.statut, 'non-couvert');
  assert.deepEqual(remplace.lignes, []);
  assert.ok(remplace.nePasAjouter.some((x) => x.code === 'A1'));
  assert.deepEqual(remplace.aVerifier.map((v) => v.question), ['Aucun code ne reste sur la ligne : voir « Ne pas ajouter ».']);
  // Pour un autre patient, la règle est fausse : A1 reste.
  const suivi = coter(BASE, { dateActe: '2026-03-02', lieu: 'cabinet', patient: 'suivi' });
  assert.equal(suivi.statut, 'ok');
  assert.equal(suivi.lignes[0].code, 'A1');
});

test('code prestation : gardé dans la base, porté par la ligne', () => {
  const { erreurs, base } = assembler({ dossier: dossier('bon-tableau'), sortie: null, sansCas: true });
  assert.deepEqual(erreurs, []);
  assert.deepEqual(base.codes.find((c) => c.code === 'Q20').saisie, { codePrestation: 'CCE' });
  const avecLigne = { ...base, regles: [...base.regles, { id: 'ajout-q20', type: 'ajout', si: { toujours: true }, code: 'Q20', raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: [] }] };
  const ligne = coter(avecLigne, { dateActe: '2026-03-02', lieu: 'cabinet' }).lignes.find((l) => l.code === 'Q20');
  assert.deepEqual(ligne.saisie, { codePrestation: 'CCE' });
});

test("défaut d'une question nombre : comparé au plus grand de min et du seuil ; seuls les seuils qui ajoutent comptent", () => {
  const essai = (question, regle) => {
    const d = dossier();
    writeFileSync(join(d, F), JSON.stringify({ questions: [{ ...DISTANCE, ...question }], regles: [regle4b(regle)] }));
    return assembler({ dossier: d, sortie: null, sansCas: true }).erreurs;
  };
  const ajout = (si, extra = {}) => ({ id: 'ajout-mt-loin', type: 'ajout', si, code: 'MT', raison: 'Patient suivi, loin', ...extra });
  // Égal au seuil : accepté.
  assert.deepEqual(essai({ defaut: 2 }, ajout({ q: 'distance', plusDe: 2 })), []);
  // Un minimum au-dessus du seuil ou de l'abattement : le défaut peut être ce minimum.
  assert.deepEqual(essai({ min: 3, defaut: 3 }, ajout({ q: 'distance', plusDe: 2 })), []);
  assert.deepEqual(essai({ min: 3, defaut: 3 }, ajout({ q: 'lieu', egal: 'domicile' }, { quantite: { q: 'distance', moins: 2, allerRetour: true } })), []);
  // Sous un « non », ou dans une règle qui n'ajoute rien, le seuil ne met pas d'argent sur la ligne.
  assert.deepEqual(essai({ defaut: 3 }, ajout({ non: { q: 'distance', plusDe: 2 } })), []);
  assert.deepEqual(essai({ defaut: 3 }, { id: 'verification-loin', type: 'verification', si: { q: 'distance', plusDe: 2 }, raison: 'Le trajet est-il le plus court ?' }), []);
  // Sous deux « non », il en remet : refusé.
  assert.equal(essai({ defaut: 3 }, ajout({ non: { non: { q: 'distance', plusDe: 2 } } })).length, 1);
});

// ——— Tâche 5, famille 5 : le code d'un modificateur de la CCAM ———

test("bon-modificateur : un modificateur de la CCAM (un seul caractère, nature « majoration ») est accepté, cas compris ; sa ligne suit celle de l'acte", async () => {
  const d = dossier('bon-modificateur');
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs, base } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  const { BASE } = await import(pathToFileURL(sortie).href);
  assert.deepEqual(BASE, base);
  // Rangé avec les codes de la CCAM, après les actes (nature « majoration ») : sa ligne vient après celle de l'acte.
  assert.deepEqual(BASE.codes.map((c) => c.code), ['A1', 'V1', 'M1', 'MT', 'ZZZZ901', 'ZZZZ902', 'Y']);
  const y = BASE.codes.find((c) => c.code === 'Y');
  assert.deepEqual([y.nomenclature, y.nature, y.tarifs.map((t) => t.montant)], ['CCAM', 'majoration', [26.88]]);
  const [cas] = JSON.parse(readFileSync(join(d, 'cas', 'zz-modificateur.json'), 'utf8'));
  const r = coter(BASE, cas.reponses);
  assert.equal(r.statut, cas.attendu.statut);
  assert.deepEqual(r.lignes.map((l) => ({ code: l.code, montant: l.montant })), cas.attendu.lignes);
  assert.equal(r.total, cas.attendu.total);
  // Un chiffre aussi (les modificateurs 7 et 3 de la rubrique 19.03) ; le format d'un acte, lui, ne change pas.
  const chiffre = dossier('bon-modificateur');
  modifier(chiffre, 'fiches/zz-modificateur.json', (f) => {
    f.codes[0].code = '7';
    f.regles[0].code = '7';
  });
  modifier(chiffre, 'releves/zz-modificateur.json', (f) => (f.releves[0].extrait = "7 | Modificateur fictif d'urgence | 26,88 €"));
  modifier(chiffre, 'cas/zz-modificateur.json', (c) => (c[0].attendu.lignes[2].code = '7'));
  assert.deepEqual(assembler({ dossier: chiffre, sortie: null, sansCas: false }).erreurs, []);
  const minuscule = dossier('bon-modificateur');
  modifier(minuscule, 'fiches/zz-modificateur.json', (f) => {
    f.codes[0].code = 'y';
    f.regles[0].code = 'y';
  });
  assert.deepEqual(assembler({ dossier: minuscule, sortie: null, sansCas: true }).erreurs, [
    'cotations : code « y » (fiches/zz-modificateur.json) : code mal écrit (CCAM : quatre majuscules et trois chiffres, ou, pour un modificateur, une majuscule ou un chiffre)',
  ]);
});

test("bon-sans-tarif : un code sans tarif, cité par un « ne pas ajouter » seulement, est accepté, cas compris ; il ne va jamais sur la ligne", () => {
  const d = dossier('bon-sans-tarif');
  const { erreurs, base } = assembler({ dossier: d, sortie: null, sansCas: false });
  assert.deepEqual(erreurs, []);
  const z = base.codes.find((c) => c.code === 'ZZZZ903');
  assert.deepEqual(z.tarifs, []);
  const r = coter(base, { dateActe: '2026-03-02', lieu: 'domicile', age: 'adulte', patient: 'remplace', actes: ['t2'], secteur: 's2' });
  assert.equal(r.statut, 'ok');
  assert.ok(r.nePasAjouter.some((x) => x.code === 'ZZZZ903'));
  assert.ok(!r.lignes.some((l) => l.code === 'ZZZZ903'));
  // Ailleurs qu'en « Ne pas ajouter » : refusé (base, exclusion, association, condition « ligne »).
  const ailleurs = (regle) => {
    const e = dossier('bon-sans-tarif');
    modifier(e, 'fiches/zz-sans-tarif.json', (f) => f.regles.push({ ...regle, depuis: '2026-01-01', statut: 'en-vigueur', sources: ['exemple-nomenclature-p-4-zzzz903'] }));
    return assembler({ dossier: e, sortie: null, sansCas: true }).erreurs;
  };
  const refus = (id, k) => `cotations : règle « ${id} » (fiches/zz-sans-tarif.json) : code sans tarif « ZZZZ903 » (${k}) : il ne se cite que dans une règle « ne-pas-ajouter »`;
  assert.deepEqual(ailleurs({ id: 'base-zzzz903', type: 'base', si: { q: 'lieu', egal: 'cabinet' }, code: 'ZZZZ903', raison: 'Essai' }), [refus('base-zzzz903', 'code')]);
  assert.deepEqual(ailleurs({ id: 'exclusion-zzzz903-a1', type: 'exclusion', si: { toujours: true }, garde: 'ZZZZ903', retire: 'A1', raison: 'Essai' }), [refus('exclusion-zzzz903-a1', 'garde')]);
  assert.deepEqual(ailleurs({ id: 'exclusion-a1-zzzz903', type: 'exclusion', si: { toujours: true }, garde: 'A1', retire: 'ZZZZ903', raison: 'Essai' }), [refus('exclusion-a1-zzzz903', 'retire')]);
  assert.deepEqual(ailleurs({ id: 'verification-zzzz903', type: 'verification', si: { ligne: 'ZZZZ903' }, raison: 'Essai' }), [refus('verification-zzzz903', 'condition « ligne »')]);
  // Une liste de tarifs absente, ou qui n'est pas une liste, reste refusée.
  const sansListe = dossier('bon-sans-tarif');
  modifier(sansListe, 'fiches/zz-sans-tarif.json', (f) => delete f.codes[0].tarifs);
  assert.deepEqual(assembler({ dossier: sansListe, sortie: null, sansCas: true }).erreurs, ['cotations : code « ZZZZ903 » (fiches/zz-sans-tarif.json) : tarifs manque']);
});

// ——— Tâche 7 : les alternatives d'un cas ———

test("bon-alternatives : deux cotations possibles s'écrivent dans « attendu.alternatives » ; acceptées, et leurs lignes exercent les règles qui lisent la ligne", async () => {
  const d = dossier('bon-alternatives');
  const sortie = join(d, 'sortie', 'base.ts');
  const { erreurs, base } = assembler({ dossier: d, sortie, sansCas: false });
  assert.deepEqual(erreurs, []);
  // Le moteur rend bien ces deux cotations.
  const [c] = JSON.parse(readFileSync(join(d, 'cas', 'zz-alternatives.json'), 'utf8'));
  const r = coter(base, c.reponses);
  assert.equal(r.statut, 'non-couvert');
  assert.deepEqual(r.alternatives.map((a) => a.lignes.map((l) => [l.code, l.montant])), c.attendu.alternatives.map((a) => a.lignes.map((l) => [l.code, l.montant])));
  assert.deepEqual(r.alternatives.map((a) => a.total), [35, 40]);
  assert.deepEqual(r.alternatives[0].nePasAjouter.map((x) => x.code), ['MT']);
  assert.ok(r.alternatives[1].aVerifier.some((v) => v.question.startsWith('Visite V1 vue au cabinet')));
  // Sans ce cas, la vérification qui lit V1 au cabinet n'est rendue vraie par aucun cas : seules les lignes d'une alternative la portent.
  const sans = dossier('bon-alternatives');
  rmSync(join(sans, 'cas', 'zz-alternatives.json'));
  assert.deepEqual(assembler({ dossier: sans, sortie: null, sansCas: false }).erreurs, [
    'cotations : règle « base-v1-cabinet-enfant-remplace » (fiches/zz-alternatives.json) : aucun cas ne la rend vraie (cas positif)',
    'cotations : règle « verification-v1-au-cabinet » (fiches/zz-alternatives.json) : aucun cas ne la rend vraie (cas positif)',
  ]);
});

test("l'association d'un code sans tarif est refusée, comme la base, l'exclusion et la condition « ligne »", () => {
  const e = dossier('bon-sans-tarif');
  modifier(e, 'fiches/zz-sans-tarif.json', (f) => f.regles.push({ id: 'association-zzzz903', type: 'association', si: { ligne: 'ZZZZ901' }, code: 'ZZZZ903', taux: 0.5,
    raison: 'Essai', depuis: '2026-01-01', statut: 'en-vigueur', sources: ['exemple-nomenclature-p-4-zzzz903', 'exemple-texte-officiel-art-5'] }));
  assert.deepEqual(assembler({ dossier: e, sortie: null, sansCas: true }).erreurs, [
    'cotations : règle « association-zzzz903 » (fiches/zz-sans-tarif.json) : code sans tarif « ZZZZ903 » (code) : il ne se cite que dans une règle « ne-pas-ajouter »',
  ]);
});

test("bon-chemin : un cas de chemin exerce la règle qu'aucun cas d'école n'exerce plus ; sans lui, elle est refusée", () => {
  const d = dossier('bon-chemin');
  const { erreurs, resume } = assembler({ dossier: d, sortie: null, sansCas: false });
  assert.deepEqual(erreurs, []);
  assert.deepEqual([resume.cas, resume.casChemin], [5, 1]);
  rmSync(join(d, 'cas-chemin'), { recursive: true });
  assert.deepEqual(assembler({ dossier: d, sortie: null, sansCas: false }).erreurs, [
    'cotations : règle « verification-age-2026-07-01 » (fiches/majorations.json) : aucun cas ne la rend vraie (cas positif)',
  ]);
  // Avec --sans-cas, les cas de chemin ne sont pas lus non plus.
  assert.deepEqual(assembler({ dossier: dossier('mauvais-cas-chemin-regle-inconnue'), sortie: null, sansCas: true }).erreurs, []);
});

test('journal des contrôles : la date de vérification suit le plus récent des contrôles et des relevés', () => {
  // Avec le journal de `bon/` : son dernier contrôle (10 décembre), plus récent que les relevés (7 décembre).
  assert.equal(assembler({ dossier: dossier(), sansCas: true }).base.verifieLe, '2026-12-10');
  // Sans journal (facultatif) : le relevé cité le plus récent.
  const sans = dossier();
  rmSync(join(sans, JC));
  assert.equal(assembler({ dossier: sans, sansCas: true }).base.verifieLe, '2026-12-07');
  // Un journal plus ancien que les relevés ne recule pas la date ; un journal vide n'y change rien.
  const ancien = dossier();
  writeFileSync(join(ancien, JC), JSON.stringify([{ le: '2026-12-01', journalOfficielJusquAu: '2026-11-30', resultat: 'rien de nouveau', baseAJour: true }]));
  assert.equal(assembler({ dossier: ancien, sansCas: true }).base.verifieLe, '2026-12-07');
  writeFileSync(join(ancien, JC), '[]');
  assert.equal(assembler({ dossier: ancien, sansCas: true }).base.verifieLe, '2026-12-07');
  // Un contrôle qui a trouvé du nouveau, ou un écart (`baseAJour` à false), ne relève pas la date : la base
  // ne reflète pas encore ce qu'il a vu.
  const nouveau = dossier();
  modifier(nouveau, JC, (j) => j.push({ le: '2026-12-12', journalOfficielJusquAu: '2026-12-12', resultat: 'une décision de l\'UNCAM : documents demandés', baseAJour: false }));
  const avecNouveau = assembler({ dossier: nouveau, sansCas: true });
  assert.deepEqual(avecNouveau.erreurs, []);
  assert.equal(avecNouveau.base.verifieLe, '2026-12-10');
  // Deux contrôles le même jour : acceptés (l'ordre chronologique n'exige pas deux jours différents).
  const meme = dossier();
  modifier(meme, JC, (j) => j.push({ ...j[1], resultat: 'rien de nouveau (second passage)' }));
  assert.deepEqual(assembler({ dossier: meme, sansCas: true }).erreurs, []);
});

test("journal des contrôles : sans date donnée, « aujourd'hui » est l'horloge, à Paris", () => {
  const d = dossier();
  const demain = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Paris' }).format(new Date(Date.now() + 2 * 86400000));
  modifier(d, JC, (j) => j.push({ le: demain, journalOfficielJusquAu: demain, resultat: 'rien de nouveau', baseAJour: true }));
  const { erreurs } = assembler({ dossier: d, sansCas: true });
  assert.equal(erreurs.length, 1, erreurs.join('\n'));
  assert.match(erreurs[0], /un contrôle ne se date pas d'avance$/);
});

test('la base du dépôt : src/data/cotations/moteur.json et releves.json redonnent BASE de base.ts (écrits ensemble par l\'assembleur)', async () => {
  const donnees = join(ici, '../../../src/data/cotations');
  const { BASE } = await import(pathToFileURL(join(donnees, 'base.ts')).href);
  const moteur = JSON.parse(readFileSync(join(donnees, 'moteur.json'), 'utf8'));
  const releves = JSON.parse(readFileSync(join(donnees, 'releves.json'), 'utf8'));
  assert.equal('releves' in moteur, false);
  assert.deepEqual({ ...moteur, releves }, BASE);
});
