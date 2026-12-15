# « Mon premier rempla » Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** l'outil `/outils/premier-remplacement`, la liste des démarches du premier remplacement, adaptée au profil, cochable.

**Architecture:** page Astro statique (étapes dans le HTML, profil par radios et `:has()`), données dans
`src/data/premierRempla.ts`, logique pure testée dans `src/lib/premier-rempla/`, un îlot React (`Progression.tsx`,
la progression et la fac), feuille `src/styles/premier-rempla.css` (`pr-*`). Même modèle que les aides de l'interne.

**Tech Stack:** Astro 7, React (îlot `client:visible`), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-15-premier-remplacement-design.md`

## Global Constraints

- Chaque phrase d'étape reprend une « formulation retenue » de `outils/guide-remplacant/verification/*.md` (ordre,
  urssaf, carmf, impots) ; aucun délai, montant ni adresse d'ailleurs.
- Aucune classe Tailwind ; fichiers exclus du `content` de Tailwind ; feuille commune inchangée (`_astro_assets.BW61kIOb.css`).
- Aucune donnée qui part : cases et liste des facs sous `ph-no-capture` ; aucun événement avec le profil.
- Aucun `btn-brand` dans le `<main>` ; chaque `<a>`/`<button>` du `<main>` porte `data-ph` (`premier_rempla_*`) ou `data-track`.
- FAQPage égale aux plis `.qa` mot pour mot.

## Review Focus

1. Clé `localStorage` corrompue ou d'une ancienne version : la page s'ouvre, cases décochées, aucune erreur.
2. Une étape ajoutée ou retirée plus tard : les cases gardées sous un `id` inconnu s'ignorent.
3. Profil changé après avoir coché : le compte « n sur N » ne compte que les étapes affichées.
4. Fac sans date de fin publiée (`dateFin: null`) : la carte le dit, sans « null ».
5. Sans script : toutes les étapes du profil par défaut s'affichent, la case marche, rien ne dépend de l'îlot.

---

### Task 1: Données et logique

**Files:** Create `src/data/premierRempla.ts`, `src/lib/premier-rempla/progression.ts`,
`src/lib/premier-rempla/test/progression.test.ts` ; Modify `package.json` (`test:premier-rempla`).

**Interfaces — Produces:**
- `type Statut = 'interne' | 'dj' | 'these'`, `type Regime = 'rspm' | 'pamc' | 'indecis'`.
- `interface Etape { id; titre; quand; texte; piege?; lien?: { texte; url }; statuts: Statut[]; regimes?: Regime[]; moment: 'avant' | 'chaque' | 'annee'; question?: string }`.
- `ETAPES: Etape[]`, `PREMIER_REMPLA_LAST_UPDATED_ISO` (pages-lastmod).
- `visibles(etapes, statut, regime): Etape[]` (une étape sans `regimes` vaut pour tous ; `indecis` montre RSPM et PAMC).
- `lireCoches(brut: string | null, ids: string[]): Set<string>` (JSON invalide, autre forme, id inconnu : ignorés).
- `compte(coches, visibles): { faites: number; total: number }` (seulement `moment === 'avant'`).
- `reglesDuProfil(): string` : CSS qui masque `[data-etape]` hors profil (`.pr:has(#s-these:checked) [data-statuts]:not([data-statuts~="these"])`…).

- [ ] Tests : `visibles` (interne+rspm sans l'inscription au tableau ni le guichet PAMC ; thésé sans la licence ; indécis avec les deux URSSAF) ; `lireCoches('{', ids)` vide ; `lireCoches('["licence","inconnu"]', ids)` = {licence} ; `compte` ignore une étape masquée.
- [ ] Implémenter, `npm run test:premier-rempla` vert, commit.

### Task 2: Page, feuille, îlot

**Files:** Create `src/pages/outils/premier-remplacement.astro`, `src/styles/premier-rempla.css`,
`src/components/premier-rempla/Progression.tsx`.

- [ ] Page : tête ciel (fil, pastille « Vérifié le … », h1, chapô), profil (deux groupes de radios), liste des
  étapes (« Avant ton premier rempla », « À chaque rempla », « Chaque année »), FAQ (plis `.qa`), fin (liens).
  JSON-LD : WebPage (`reviewedBy`), BreadcrumbList (Accueil › Outils gratuits › Mon premier rempla), FAQPage, HowTo non.
- [ ] Îlot : relit et enregistre les cases (`hippodoc-premier-rempla`), affiche « n sur N » (barre), et la liste des
  facs (`CONSEILS_LICENCE` : ville, envoi, date de fin, lien `/licence-remplacement/<slug>`).
- [ ] Build, essai navigateur (cocher, recharger, changer de profil), commit.

### Task 3: Branchement et contrôles

**Files:** Modify `src/data/outils.ts` (entrée, `ICONES` de `src/pages/outils/index.astro`),
`src/lib/pages-lastmod.ts`, `src/lib/partage-pages.ts`, `src/pages/llms.txt.ts`, `tailwind.config.ts`,
`scripts/verify-site.mjs` (`PLANCHER_FAQ`), l'article `checklist-administrative-medecin-remplacant.md` (lien sur des
mots déjà là, `updatedDate`, blog-meta), `MIGRATION.md` (§ 9.jl), `CLAUDE.md`.

- [ ] Build + `verify-site.mjs` verts, feuille commune inchangée ; WebKit ; Lighthouse ≥ 95 ; commit, PR.
