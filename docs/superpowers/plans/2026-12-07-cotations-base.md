# Cotations, plan 1 : la base (sources, données, moteur, cas d'école) — plan de construction

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal :** une base de cotations de médecine générale où chaque code, tarif et règle vient d'un texte
officiel cité et daté, un moteur qui en déduit la cotation d'une consultation, et environ 150 cas
d'école sourcés (dont une cinquantaine validés par le propriétaire) qui le testent.

**Architecture :** comme la licence (§ 9.ia) : documents → relevés mot pour mot → fiches → un
assembleur qui refuse toute valeur sans relevé et écrit `src/data/cotations/base.ts`. Le moteur
(`src/lib/cotations/`) est du TypeScript pur, sans DOM ni réseau, piloté par des données
déclaratives (questions, codes, règles) ; il tourne sous Vite (plan 2 : l'assistant et les pages) et
sous `node --test`. Ce plan ne crée aucune page.

**Tech Stack :** TypeScript, Node 22 (`node --test`, types effacés à l'exécution), aucune dépendance
nouvelle ; outil Légifrance de la session pour les textes du Journal officiel.

**Spec :** `docs/superpowers/specs/2026-12-07-cotations-design.md` (§ 5 la base, § 7 la carte et les
cas). Plans suivants : plan 2 (assistant, moyeu, pages d'actes, registre) et plan 3 (menu, fils
d'Ariane, liens d'articles), écrits quand celui-ci est terminé.

## Global Constraints

- Aucun tarif, code, condition ou règle écrit à la main : tout vient d'un relevé (extrait mot pour mot d'un document) ; l'assembleur refuse le reste.
- Rang des sources : 1 Journal officiel (convention du 4 juin 2024 approuvée par l'arrêté du 20 juin 2024, avenants, décisions UNCAM) ; 2 NGAP datée et CCAM de l'Assurance Maladie (livres I et III, fiches d'actes) ; 3 documents de l'Assurance Maladie (tableaux de tarifs, circulaires publiées, cahiers des charges régionaux de la permanence des soins) ; 4 recoupement seulement (SESAM-Vitale, présentations syndicales et d'URPS, OMNIPrat), jamais seule source d'une valeur.
- Un point contesté ou un texte muet : jamais tranché ; une règle `verification` qui donne les lectures.
- Chaque valeur porte `depuis` et, s'il y a lieu, `jusquAu` (exclu) ; `statut: 'prevue'` n'est jamais appliqué par le moteur.
- Périmètre : médecine générale, métropole, tarifs opposables des secteurs 1 et 2 ; DROM et dépassements hors champ (le moteur le dit).
- Jamais choisir le mieux payé de deux codes valides : le moteur rend les deux (`alternatives`).
- Mots interdits dans tout texte de la base : « optimiser », « optimisation », « manque à gagner », « pense à ajouter », toute promesse de gain.
- Moteur : TypeScript pur, imports relatifs avec l'extension `.ts`, `import type` pour les types, aucun `@/`, aucun accès au DOM, au réseau, à l'horloge (la date de l'acte est une entrée).
- Aucune dépendance npm nouvelle ; les tests : `node --test` ; commande `npm run test:cotations`.
- Tout texte nouveau se signale dans MIGRATION.md, § 9.io ; commits sur `claude/zealous-gates-bvac0b`, avec les deux lignes de fin de session.

## Review Focus

1. **Date de l'acte sur un changement de tarif** (le jour de `depuis`, le jour de `jusquAu`) : la nouvelle valeur s'applique dès `depuis`, l'ancienne jusqu'à la veille de `jusquAu`. Test en tâche 2.
2. **Deux règles de base valides à la fois** : deux résultats dans `alternatives`, jamais le mieux payé seul. Test en tâche 2.
3. **Une réponse à une question devenue inutile** (« urgence : oui » gardée dans l'adresse après le passage au cabinet en jour ouvré) : ignorée ; la question cachée vaut sa valeur par défaut. Test en tâche 2.
4. **Ordre des règles** : mêmes réponses, même résultat, quel que soit l'ordre des règles dans la base (exclusions en chaîne comprises). Test en tâche 2.
5. **Un montant d'une fiche absent de l'extrait de son relevé** (ou un relevé sans document) : l'assembleur refuse. Test en tâche 3.

---

## Fichiers

| Fichier | Rôle | Tâche |
|---|---|---|
| `outils/cotations/README.md` | la méthode, les commandes, le rang des sources | 1 |
| `outils/cotations/sources/index.json` | registre des documents (id, rang, émetteur, adresse, version, empreinte, statut) | 1 |
| `outils/cotations/releves/*.json` | relevés mot pour mot | 1, 5 |
| `outils/cotations/consigne-releve.md`, `consigne-fiches.md`, `consigne-cas.md` | consignes pour qui relève | 1, 3, 6 |
| `src/lib/cotations/types.ts`, `conditions.ts`, `moteur.ts` | le moteur | 2 |
| `src/lib/cotations/test/*.test.ts`, `src/lib/cotations/test/base-exemple.ts` | tests du moteur sur une base d'exemple | 2 |
| `outils/cotations/assembler.mjs`, `outils/cotations/test/assembler.test.mjs` | l'assembleur et ses refus | 3 |
| `outils/cotations/carte.md` | la carte des situations du lot 1 | 4 |
| `outils/cotations/fiches/*.json` | questions, codes, règles | 5 |
| `src/data/cotations/base.ts` | **généré** par l'assembleur | 5 |
| `outils/cotations/cas/*.json`, `docs/cotations/validation-cas-courants.html` | cas d'école ; feuille de validation | 6 |
| `src/lib/cotations/test/cas.test.ts` | les cas rejoués sur la vraie base, invariants | 7 |
| `outils/cotations/controle-sources.mjs`, `outils/cotations/controle-mensuel.md` | contrôle local ; procédure mensuelle | 8 |
| `package.json` (script `test:cotations`), `MIGRATION.md` § 9.io, `CLAUDE.md` | | 2, 8 |

Deux arrêts pour le propriétaire : **A** après la tâche 1 (documents d'ameli à fournir), **B** après
la tâche 6 (cas à valider). Pendant l'attente de A, les tâches 2, 3 et 4 avancent.

---

### Task 1 : Les sources et le registre des documents

Livrable : le registre des documents du lot 1, les relevés des textes du Journal officiel déjà
lisibles, et la liste exacte des documents d'ameli à demander au propriétaire.

**Files :** Create `outils/cotations/README.md`, `outils/cotations/consigne-releve.md`,
`outils/cotations/sources/index.json`, `outils/cotations/releves/jo-*.json`.

**Interfaces :**
- Produces (`sources/index.json`) : un tableau de documents
  `{ id: string, titre: string, emetteur: string, rang: 1|2|3|4, adresse: string, version: string /* date ISO ou numéro */, empreinte: string|null /* sha256 du fichier */, fichier: string|null /* chemin dans sources/ */, statut: 'present'|'a-fournir'|'texte-en-ligne' }`.
- Produces (relevé) : `{ id: string /* 'jo-2024-06-20-art-xx' */, document: string /* id du registre */, localisation: string /* article, annexe, page */, extrait: string /* mot pour mot */, version: string, releveLe: string /* ISO */ }`, un fichier par document (`releves/<document>.json` : `{ document, releveLe, releves: [...] }`).

- [ ] **Step 1 : écrire le README et la consigne de relevé** (méthode de la spec § 5, rang des sources, ce qu'un relevé contient, « mot pour mot, espaces normalisées seulement », jamais de valeur déduite d'un autre document).
- [ ] **Step 2 : relever les textes du Journal officiel** avec l'outil Légifrance de la session (`rechercher_texte_legal`, `consulter_journal_officiel`) : l'arrêté du 20 juin 2024 et la convention (articles et annexes qui fixent les tarifs et les mesures de médecine générale, avec leur calendrier), ses avenants, et les décisions de l'UNCAM de 2024 à 2026 qui modifient la NGAP ou la CCAM pour la médecine générale. Un relevé par passage utile, avec l'adresse Légifrance.
- [ ] **Step 3 : remplir le registre**, statut `texte-en-ligne` pour le Journal officiel ; `a-fournir` pour chaque document d'ameli nécessaire (NGAP datée en PDF, tableau des tarifs des médecins généralistes, fiches CCAM des actes de la carte prévisionnelle : ECG, frottis, biopsie cutanée, ponction ou infiltration articulaire, DIU, implant, spirométrie, sutures ; livre III de la CCAM ; cahier des charges de la permanence des soins de la région du propriétaire), avec l'adresse exacte de la page où le télécharger ; rang 4 pour les documents de recoupement (présentation URPS Île-de-France du 3 décembre 2024, communiqué CNAM du 22 décembre 2025, fiches OMNIPrat), jamais seuls.
- [ ] **Step 4 : vérifier** — Run : `node -e "const d=require('./outils/cotations/sources/index.json'); const ids=new Set(); for (const x of d){ if(ids.has(x.id)) throw 'double '+x.id; ids.add(x.id); if(![1,2,3,4].includes(x.rang)) throw x.id }; console.log(d.length,'documents', d.filter(x=>x.statut==='a-fournir').length,'à fournir')"` ; Expected : le compte, sans erreur.
- [ ] **Step 5 : commit** `Cotations : registre des sources et relevés du Journal officiel`.
- [ ] **Step 6 : arrêt A** — le contrôleur envoie au propriétaire la liste des documents `a-fournir` (titre, adresse, où cliquer), en français simple.

---

### Task 2 : Le moteur, sur une base d'exemple

Livrable : un moteur testé, indépendant du contenu médical (base d'exemple fictive).

**Files :** Create `src/lib/cotations/types.ts`, `conditions.ts`, `moteur.ts`,
`src/lib/cotations/test/base-exemple.ts`, `src/lib/cotations/test/moteur.test.ts` ; Modify
`package.json` (script `"test:cotations": "node --test src/lib/cotations/test/ outils/cotations/test/"`).

**Interfaces (Produces, `types.ts`) :**
```ts
export type Iso = string; // 'AAAA-MM-JJ'
export type Valeur = string | boolean | string[];
export type Reponses = Record<string, Valeur>; // dont 'dateActe' (Iso) et 'actes' (ids)
export interface Datee { depuis: Iso; jusquAu?: Iso; statut: 'en-vigueur' | 'prevue'; sources: string[] }
export interface Question { id: string; libelle: string; type: 'choix' | 'oui-non' | 'date' | 'actes';
  options?: { valeur: string; libelle: string }[]; defaut: Valeur; aide?: string; sources: string[] }
export type Condition =
  | { q: string; egal: Valeur } | { q: string; dans: string[] } | { q: string; contient: string }
  | { tous: Condition[] } | { un: Condition[] } | { non: Condition } | { toujours: true };
export interface Tarif extends Datee { secteur: 's1' | 's2' | 'tous'; montant: number }
export interface Code { code: string; nomenclature: 'NGAP' | 'CCAM'; libelle: string;
  nature: 'acte' | 'majoration' | 'forfait' | 'indemnite'; tarifs: Tarif[];
  saisie: { activite?: string; phase?: string; modificateurs?: string[]; parcours?: string; tiersPayantObligatoire?: boolean } }
export interface Regle extends Datee { id: string;
  type: 'base' | 'ajout' | 'exclusion' | 'association' | 'verification' | 'hors-champ';
  si: Condition; code?: string; garde?: string; retire?: string; taux?: number;
  raison: string; priorite?: number }
export interface Base { questions: Question[]; codes: Code[]; regles: Regle[]; verifieLe: Iso }
export interface Ligne { code: string; libelle: string; taux: number; montant: number; raison: string; sources: string[]; saisie: Code['saisie'] }
export interface Resultat { statut: 'ok' | 'non-couvert' | 'hors-champ'; lignes: Ligne[]; total: number;
  nePasAjouter: { code: string; raison: string; sources: string[] }[];
  aVerifier: { question: string; sources: string[] }[];
  alternatives: Resultat[]; manque: string[]; dateValeurs: Iso }
```
**Produces (`moteur.ts`) :** `questionsUtiles(base: Base, reponses: Reponses): Question[]` ;
`reponsesEffectives(base: Base, reponses: Reponses): Reponses` (une question inutile prend sa valeur
par défaut) ; `coter(base: Base, reponses: Reponses): Resultat`. **Produces (`conditions.ts`) :**
`vraie(c: Condition, r: Reponses): boolean` ; `questionsLues(c: Condition): string[]`.

**L'algorithme de `coter` (ce que les signatures ne fixent pas) :**
1. Réponses effectives (Review Focus 3), puis règles et tarifs dont `statut === 'en-vigueur'` et
   `depuis <= dateActe < jusquAu` (Review Focus 1).
2. `hors-champ` vraie → `statut: 'hors-champ'`, sa raison dans `aVerifier`, aucune ligne.
3. Règles `base` vraies : aucune → `non-couvert`, `manque` = questions lues par les bases fausses ;
   plusieurs → un résultat par base dans `alternatives` (chacun calculé comme ci-dessous), résultat
   principal = `non-couvert` sans ligne, `aVerifier` qui dit de choisir (Review Focus 2).
4. Ajouts : chaque règle `ajout` vraie ajoute son code (un code n'apparaît qu'une fois).
5. Exclusions : jusqu'à stabilité, pour chaque règle `exclusion` vraie dont `garde` et `retire` sont
   présents, retirer `retire` et l'inscrire dans `nePasAjouter` (raison, sources) ; résultat
   indépendant de l'ordre (Review Focus 4 ; une exclusion contradictoire A↔B lève une erreur à
   l'assemblage, pas ici).
6. Associations : pour chaque règle `association` vraie, le code concerné prend `taux` ; montant de
   ligne = arrondi au centime (demi vers le haut) de `tarif × taux` ; total = somme des lignes.
7. Tarif : celui du `secteur` de la réponse `secteur` (sinon `tous`) en vigueur à `dateActe` ; aucun
   → `non-couvert` avec `manque: ['tarif:<code>']`.
8. Vérifications vraies → `aVerifier` ; `nePasAjouter` trié par `priorite` décroissante.

- [ ] **Step 1 : base d'exemple** (`base-exemple.ts`) : codes fictifs `A1` (base cabinet), `A2` (base domicile), `M1` (majoration enfant), `M2` (majoration exclue avec `M1`), `T1`, `T2` (actes techniques, association à 0,5), un tarif qui change le `2026-01-01`, une règle `prevue`, une règle `hors-champ` (`region: drom`), deux bases vraies ensemble pour une réponse (`lieu: double`).
- [ ] **Step 2 : tests qui échouent** (`moteur.test.ts`) :
  ```ts
  test('base cabinet seule', () => { const r = coter(B, { dateActe: '2026-03-01', lieu: 'cabinet', actes: [] });
    assert.equal(r.statut, 'ok'); assert.deepEqual(r.lignes.map(l => l.code), ['A1']); });
  test('date limite', () => { assert.equal(coter(B, {...cab, dateActe: '2025-12-31'}).total, ANCIEN);
    assert.equal(coter(B, {...cab, dateActe: '2026-01-01'}).total, NOUVEAU); });
  test('prévue jamais appliquée', ...);           test('hors champ', ...);
  test('deux bases → alternatives, sans total principal', ...);
  test('exclusion M1 garde, M2 retiré, dans nePasAjouter', ...);
  test('ordre des règles sans effet', () => { for (const p of permutations(B.regles).slice(0, 50)) assert.deepEqual(coter({...B, regles: p}, r), attendu); });
  test('réponse à une question inutile ignorée', ...);
  test('association : second acte à 0,5, arrondi au centime', ...);
  test('questionsUtiles : seules les questions lues par une règle accessible', ...);
  ```
  (valeurs exactes tirées de `base-exemple.ts`).
- [ ] **Step 3 : lancer et voir échouer** — Run : `npm run test:cotations` ; Expected : FAIL (modules absents).
- [ ] **Step 4 : écrire `types.ts`, `conditions.ts`, `moteur.ts`.**
- [ ] **Step 5 : relancer** — Expected : PASS, sortie propre ; `npx astro check` n'ajoute aucune erreur dans `src/lib/cotations/`.
- [ ] **Step 6 : commit** `Cotations : le moteur et ses tests`.

---

### Task 3 : L'assembleur et ses refus

Livrable : `assembler.mjs` qui lit fiches, relevés, registre et cas, refuse, et écrit
`src/data/cotations/base.ts` ; testé sur des fixtures.

**Files :** Create `outils/cotations/assembler.mjs`, `outils/cotations/consigne-fiches.md`,
`outils/cotations/test/assembler.test.mjs`, `outils/cotations/test/fixtures/{bon,mauvais-*}/`.

**Interfaces :**
- Consumes : registre et relevés (tâche 1) ; types `Base`, `Code`, `Regle`, `Question`, `Tarif` (tâche 2).
- Produces : une fiche = `{ questions?: Question[], codes?: Code[], regles?: Regle[] }` où chaque
  `sources` liste des ids de relevés ; `assembler({ dossier, sortie, sansCas }): { erreurs: string[] }`
  exporté, et la commande `node outils/cotations/assembler.mjs [--sec] [--sans-cas]` (comme celle de la
  licence) ; sortie `src/data/cotations/base.ts` : `export const BASE: Base = {...}` avec
  `import type { Base } from '../../lib/cotations/types.ts'` et un en-tête « fichier généré ».
- Refus (un message par cas, préfixe `cotations :`) : champ manquant ou mal typé ; code en double ou
  mal écrit ; source inconnue ; relevé sans document du registre ; document `a-fournir` cité ;
  **montant d'un tarif absent de l'extrait d'un de ses relevés** (formes « 30 », « 30,00 », « 30 € »,
  espaces normalisées) ; règle `exclusion` contradictoire (A garde B et B garde A) ; règle qui cite un
  code inconnu ; question citée par une condition et non déclarée ; mot interdit (Global Constraints)
  dans un `libelle`, une `raison` ou une `aide` ; source de rang 4 seule ; sans `--sans-cas` : règle
  qu'aucun cas positif et aucun cas négatif n'exerce (cas : tâche 6).

- [ ] **Step 1 : fixtures et tests qui échouent** : `bon/` produit une base ; chaque `mauvais-*` produit exactement son message (montant hors extrait ; source inconnue ; exclusion contradictoire ; mot interdit ; rang 4 seul ; règle non exercée).
- [ ] **Step 2 : lancer, voir échouer** — `npm run test:cotations`.
- [ ] **Step 3 : écrire `assembler.mjs` et `consigne-fiches.md`.**
- [ ] **Step 4 : relancer** — Expected : PASS.
- [ ] **Step 5 : commit** `Cotations : l'assembleur et ses refus`.

---

### Task 4 : La carte des situations du lot 1

Livrable : `outils/cotations/carte.md`, relue par un agent spécialiste de la facturation.

**Files :** Create `outils/cotations/carte.md`.

- [ ] **Step 1 : écrire la carte** : les questions de l'assistant (ids, options, valeurs par défaut qui n'ajoutent jamais d'argent, dépendances), d'après la spec § 6 (contexte : lieu, moment avec ses tranches, de garde, adressé par le 15 ou le SAS, urgence au sens de la NGAP, date de l'acte ; patient : relation vue du remplaçant, tranches d'âge dont 2, 6, 16, 26 et 80 ans, secteur du remplacé, ALD seulement là où elle change un code ; actes : liste et sous-questions) ; puis un tableau des situations (contexte × patient × actes → cotation attendue, avec les relevés qui la fondent ou le document à fournir qui la fondera) ; la liste des douze situations « trois appuis au plus » ; les points contestés et leurs lectures (dont la hausse 2026 des visites régulées).
- [ ] **Step 2 : relecture** par un agent spécialiste de la facturation (le contrôleur la lance) ; corrections.
- [ ] **Step 3 : commit** `Cotations : carte des situations du lot 1`.

---

### Task 4b : Le moteur compte les kilomètres (question numérique, ligne à quantité)

Ajoutée le 7 décembre 2026 (décision du contrôleur, relecture de la carte) : la page « visite à
domicile » du lot 1 donne les indemnités kilométriques. Le moteur reste générique : il ne connaît ni
« IK » ni « km » ; ce qu'il faut calculer est écrit, sourcé, dans `outils/cotations/carte.md`,
section « Les IK » (lecture A de l'abattement : 2 km à l'aller et 2 km au retour en plaine, 1 et 1 en
montagne ; distance aller saisie par le médecin, en kilomètres entiers).

**Files :** Modify `src/lib/cotations/types.ts`, `conditions.ts`, `moteur.ts`,
`src/lib/cotations/test/base-exemple.ts`, `src/lib/cotations/test/moteur.test.ts`,
`outils/cotations/assembler.mjs` (et ses modules), `outils/cotations/test/assembler.test.mjs` et
ses fixtures, `outils/cotations/consigne-fiches.md`.

**Interfaces :**
- `Valeur` gagne `number`.
- `Question.type` gagne `'nombre'`, avec `min: number` et `max: number` (entiers ; `defaut` entier
  entre les deux, celui qui n'ajoute pas d'argent : 0 pour une distance) ; `reponseValide` n'accepte
  qu'un entier fini dans `[min, max]` (sinon `undefined`, donc le défaut).
- `Condition` gagne `{ q: string; plusDe: number }` : vraie si la réponse est un nombre
  strictement supérieur ; une réponse qui n'est pas un nombre ne la vérifie pas ; inconnue : `null`.
- `Regle` (type `ajout` seulement) gagne `quantite?: { q: string; moins: number; allerRetour: boolean }` :
  quantité = `(allerRetour ? 2 : 1) × (réponse − moins)`. Quantité ≤ 0 : pas de ligne, et rien dans
  « Ne pas ajouter ».
- `Ligne` gagne `quantite?: number` (seulement sur une ligne à quantité) ; son montant = arrondi au
  centime, demi vers le haut, de tarif × quantité × taux, en entiers (comme `centimes`) ; le total
  l'additionne.
- Utilité : une question `nombre` est utile tant qu'une règle en vigueur qui la lit (dans `si`, ou
  comme `quantite.q`) n'est pas fausse ; `questionsLues` d'une règle ne change pas, l'analyse lit
  `quantite.q` à part.
- Assembleur : refuse une `quantite` hors d'une règle `ajout`, dont `q` n'est pas une question
  `nombre`, dont `moins` n'apparaît pas comme nombre entier isolé dans un relevé de rang 1 à 3 de la
  règle, ou avec `allerRetour: true` sans « aller » et « retour » dans un tel relevé ; refuse
  `plusDe` sur une question qui n'est pas `nombre`, une question `nombre` sans `min`/`max` entiers ou
  dont le défaut sort de l'intervalle ; contrôle les réponses numériques des cas par `reponseValide`.
  Une règle à quantité est « exercée » par un cas positif où sa ligne sort avec une quantité > 0,
  et un cas négatif où elle ne sort pas.
- `Regle` (type `exclusion` seulement) gagne `plusEleve?: true` (« seul l'acte le plus élevé », carte
  M6) : l'assembleur refuse la base si, sur une période où la règle est en vigueur et pour un secteur
  que sa condition n'écarte pas (`secteur` lu dans `si`, sinon les deux), le tarif de `garde` est
  plus bas que celui de `retire` ; un changement de tarif qui inverserait l'ordre arrête donc la
  construction. Fixtures `mauvais-*` : un tarif futur qui inverse l'ordre, un secteur qui l'inverse.

- [ ] **Step 1 : tests du moteur qui échouent** (`moteur.test.ts`, sur la base d'exemple étendue d'un
  code `IKX` à 0,61 € et d'une question `distance` de 0 à 300, défaut 0) :
  `nombre : un entier dans l'intervalle est gardé, 2.5, -1, 301, "12" et NaN prennent le défaut` ;
  `plusDe : 3 > 2 vrai, 2 > 2 faux, sans réponse faux` ;
  `ligne à quantité : distance 7, moins 2, aller et retour → quantite 10, montant 6,10 €, total compris` ;
  `ligne à quantité : distance 2 → pas de ligne, rien dans « Ne pas ajouter »` ;
  `ligne à quantité : distance 1, moins 1 → pas de ligne ; distance 9, moins 1, aller seul → 8` ;
  `ligne à quantité au taux 0,5 : 0,61 × 10 × 0,5 = 3,05 €` (arrondi exact, sans dérive) ;
  `la question numérique est utile tant que la règle à quantité n'est pas fausse, inutile sinon, et
  sa réponse ignorée quand elle est inutile` ;
  `une exclusion retire une ligne à quantité comme une autre` ;
  `ordre des règles indifférent avec une règle à quantité`.
  Run : `npm run test:cotations` ; Expected : ces tests FAIL, les autres PASS.
- [ ] **Step 2 : le moteur** (types, conditions, moteur) ; Run : `npm run test:cotations` ;
  Expected : PASS.
- [ ] **Step 3 : tests de l'assembleur qui échouent** (une fixture `mauvais-*` par refus ci-dessus,
  et une base valide avec une règle à quantité, exercée), puis l'assembleur ; Run :
  `npm run test:cotations` ; Expected : PASS ; deux passages donnent le même `base.ts`, octet pour octet.
- [ ] **Step 4 : consigne** : `consigne-fiches.md` dit comment écrire une question `nombre`, une
  condition `plusDe` et une règle à quantité, avec l'exemple des IK de la carte.
- [ ] **Step 5 : commit** `Cotations : le moteur compte les kilomètres`.

---

### Task 5 : Les relevés et les fiches du lot 1 (après l'arrêt A)

Livrable : relevés de tous les documents fournis, fiches de toutes les questions, codes et règles de
la carte ; `src/data/cotations/base.ts` généré (`--sans-cas`).

**Files :** Create `outils/cotations/releves/<document>.json`, `outils/cotations/fiches/*.json`
(une par famille : `questions.json`, `consultations.json`, `visites.json`, `majorations.json`,
`regimes-horaires.json`, `actes-techniques.json`, `associations.json`, `hors-champ.json`),
`src/data/cotations/base.ts` (généré).

- [ ] **Step 1 : déposer les documents fournis** dans `outils/cotations/sources/` (ou leur empreinte s'ils sont trop lourds), statut `present`, empreinte sha256.
- [ ] **Step 2 : relever** chaque passage utile (consigne-releve.md).
- [ ] **Step 3 : écrire les fiches**, famille par famille, chaque champ sourcé ; les points contestés en règles `verification`.
- [ ] **Step 4 : assembler** — Run : `node outils/cotations/assembler.mjs --sans-cas` ; Expected : aucune erreur, `base.ts` écrit ; Run : `npm run test:cotations` ; Expected : PASS.
- [ ] **Step 5 : relecture** de chaque famille par un agent spécialiste de la facturation sur les extraits (le contrôleur la lance) ; corrections.
- [ ] **Step 6 : commit** par famille, `Cotations : fiches <famille>`.

---

### Task 6 : Les cas d'école et la feuille de validation

Livrable : environ 150 cas dans `outils/cotations/cas/*.json`, au moins 40 % négatifs, chacun avec
ses sources ; la feuille de validation des cas courants pour le propriétaire.

**Files :** Create `outils/cotations/consigne-cas.md`, `outils/cotations/cas/*.json`,
`docs/cotations/validation-cas-courants.html`.

**Interfaces :** un cas = `{ id: string, titre: string, courant: boolean, negatif: boolean,
reponses: Reponses, attendu: { statut: Resultat['statut'], lignes?: { code: string; montant: number }[],
total?: number, nePasAjouter?: string[], aVerifier?: number /* nombre */ }, sources: string[] /* relevés */,
valideParMedecin: { le: Iso } | null }`.

- [ ] **Step 1 : écrire les cas** (consigne-cas.md : un cas par situation de la carte, plus les négatifs : cumul interdit, condition non remplie, hors champ, de part et d'autre de chaque changement de date, chaque relation au patient du remplaçant) ; `courant: true` pour la cinquantaine de la pratique quotidienne.
- [ ] **Step 2 : relecture** de tous les cas par un agent spécialiste de la facturation, sur les extraits.
- [ ] **Step 3 : la feuille de validation** (`validation-cas-courants.html`, autonome, sans script externe) : pour chaque cas courant, la situation en français simple, la cotation attendue, ses sources, une case « juste » et un champ « remarque » ; un bouton « Copier mes réponses » qui produit un texte à coller dans la conversation.
- [ ] **Step 4 : commit** `Cotations : cas d'école et feuille de validation`.
- [ ] **Step 5 : arrêt B** — le contrôleur envoie la feuille au propriétaire ; ses réponses reviennent ; chaque cas validé reçoit `valideParMedecin.le` ; un désaccord avec un texte se tranche sur le texte (spec § 5), avec le propriétaire.

---

### Task 7 : Les cas rejoués et les invariants

Livrable : la vraie base passe ses cas d'école (environ 200) et ses cas de chemin, et les invariants ; l'assembleur passe sans `--sans-cas`.

**Files :** Create `src/lib/cotations/test/cas.test.ts` ; Modify `moteur.ts` ou les fiches si un cas
échoue (jamais le cas pour le faire passer : un cas faux se corrige sur son texte).

- [ ] **Step 1 : tests** : chaque cas de `outils/cotations/cas/` rejoué contre `BASE` (statut, lignes, total, `nePasAjouter`, nombre d'`aVerifier`) ; invariants sur toutes les combinaisons des questions (bornées par leurs options, actes par paires) : jamais un code `retire` avec son `garde`, jamais une ligne issue d'une règle fausse, total = somme des lignes, aucune valeur hors de ses dates, aucune valeur `prevue`.
- [ ] **Step 1 bis (ajouté le 8 décembre 2026) : cas de chemin et contrôles permanents** : pour chaque règle que les cas d'école n'exercent pas, un cas positif et un cas négatif cherchés par programme (attendu = sortie du moteur, marqués comme tels, hors feuille de validation et hors compte des 40 %) ; une règle qu'aucun jeu de réponses ne rend vraie est une règle morte : refusée. Entrent aussi dans le dépôt, comme tests : le contrôle des écrans (réponses tirées au hasard contre « Apparaît quand » de la carte), le contrôle du silence (aucun acte coché ne disparaît sans un mot, actes × lieux), le contrôle d'ordre (une réponse ne fait bouger aucune question au-dessus d'elle), la règle M12 (aucune ligne ne porte de l'argent qu'une seule lecture facture), une alternative vidée écartée (`rienNeReste`), un code sans tarif jamais sur une ligne (association comprise).
- [ ] **Step 2 : lancer** — `npm run test:cotations` ; corriger fiches ou moteur jusqu'au vert.
- [ ] **Step 3 : assembler sans `--sans-cas`** — Run : `node outils/cotations/assembler.mjs` ; Expected : aucune règle non exercée.
- [ ] **Step 4 : commit** `Cotations : cas rejoués et invariants`.

---

### Task 8 : Le contrôle mensuel et la trace

Livrable : contrôle local des sources, procédure mensuelle, et documentation.

**Files :** Create `outils/cotations/controle-sources.mjs`, `outils/cotations/controle-mensuel.md` ;
Modify `MIGRATION.md` (§ 9.io après la dernière section 9), `CLAUDE.md` (section « Les cotations »,
après « Les outils gratuits »).

- [ ] **Step 1 : `controle-sources.mjs`** : empreinte de chaque document `present` égale au registre ; chaque valeur `prevue` dont `depuis` est passé est signalée (à confirmer au Journal officiel) ; `verifieLe` de la base de plus de 35 jours signalé ; sortie non nulle si un écart ; aucun effet sur la construction du site.
- [ ] **Step 2 : `controle-mensuel.md`** : la procédure d'une session de contrôle (interroger le Journal officiel avec l'outil Légifrance depuis la dernière date pour les décisions UNCAM, avenants et arrêtés touchant la médecine générale ; le comité d'alerte en juin ; lancer `controle-sources.mjs` ; si du nouveau : demander au propriétaire les documents d'ameli concernés, relever, réassembler, rejouer les cas, relever `verifieLe`).
- [ ] **Step 3 : trace** : MIGRATION.md § 9.io « Cotations : la base sourcée, le moteur et les cas d'école » (méthode, sources, documents fournis, cas validés, points contestés et leurs lectures) ; CLAUDE.md, section « Les cotations » (commandes, règles de la base, du moteur et des cas, contrôle mensuel).
- [ ] **Step 4 : vérifier** — Run : `npm run test:cotations && node outils/cotations/assembler.mjs --sec && node outils/cotations/controle-sources.mjs && npm run build && node scripts/verify-site.mjs` ; Expected : tout vert, la construction du site inchangée (aucune page nouvelle).
- [ ] **Step 5 : commit et push** `Cotations : contrôle mensuel et trace § 9.io`.
- [ ] **Step 6 (contrôleur)** : programmer la tâche mensuelle (le 3 de chaque mois) qui suit `controle-mensuel.md` et rend compte au propriétaire.
