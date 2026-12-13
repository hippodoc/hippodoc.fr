# Cotations, plan 2 : les décisions prises en cours de route

Recopiées telles quelles du journal du chantier (en anglais), dans l'ordre où elles ont été prises. Chacune dit ce qui a été décidé, pourquoi, et ce que cela coûte si c'est faux. Les décisions qui changent ce que voit le médecin sont aussi en français dans MIGRATION.md § 9.iv.

Rulings:
- Ruling: breadcrumbs of existing tools move « une semaine après le lancement » (spec § 8) → plan 3, though CLAUDE.md (outils) says « à ce moment-là » — the spec is the later, specific decision — cost: none before launch.
- Ruling: plan-1 deferred items triaged « FIX IN PLAN 2 » by the final review are carried in Task 1 (oracles, dates, quantity, silence, empty alternative, cas-chemin equality) and Task 5 (zoneMontagne wording, samedi-matin via date); P22 and the 56 cases stay with the owner (stop B).
  - Ruling: remove `engines` (package.json + lockfile); state Node ≥ 22.18 for the cotations tests in CLAUDE.md instead — why: the field changes the production Node on Vercel, a side effect the minor never meant — cost: no machine check of the Node version.
  - Ruling: `prevue-echue` fires only when the prévue value's `depuis` ≤ dateActe (it is about this act) and ≤ aujourdhui — why: an act dated before the announced value is not concerned — cost: none; carried into the review findings.
  - Ruling: the secteur question shown for a small suture stays (it changes what « Ne pas ajouter » shows); n° 10 counts 3 at the remembered sector — note for Task 5 (sector remembered).
  - Ruling: accept its calls — Saturday hors-champ classed coche-un-seul with a generic « Une réponse est à corriger » wording; « Ne pas ajouter » uncut when nothing is left to bill; hors-champ reasons in `questions`; generic « à compléter » sentence with `manque` ids highlighted by the island; notes repeated in each alternative — why: each keeps the doctor reading the true reason — cost: wording to reread at display (Task 5/8).
  - Ruling: date signal « après la dernière vérification » only when dateActe > verifieLe + 35 days (the monthly control's window) — why: shown every visit it is noise — cost: none.
  - Ruling: `jour` is prefilled from the date ONLY when the doctor set the date (or the link carries it); with the default date (today, from the clock) jour stays « ouvre » and a one-tap suggestion offers the derived day — why: spec « jamais de majoration tirée de l'horloge », and removes the CLS — cost: one tap on Sundays.
  - Ruling: versAdresse writes `jour` whenever the link carries a dateActe and jour ≠ jourSuggere(dateActe) (keeps a deliberate « ouvre » on a Sunday, Alsace-Moselle) — cost: none.
  - Ruling: accept the Vite guard plugin and the 7 chunk-name changes (prove text/CSS/JSON-LD identical, done) and the hub's inline script (CLAUDE.md exception in Task 8).
  - Ruling: also fix minor 7 (« Lecture de ton lien… » stuck forever if the island script fails → timeout removes data-lien) — why: a permanently hidden result is worse than any wrong one — cost: a few lines.
  - Ruling: Crisp receiving the page address when the doctor opens « Signaler une erreur » is accepted (his deliberate act, age band and relation identify no one, helps reproduce) — note in MIGRATION; owner check: GA4 enhanced measurement « history changes » off (Task 8 list).
  - Ruling: redact every PostHog event property whose value parses as an https URL on /outils/cotations (not a list), and do not load gtag on /outils/cotations (as for the pixel) — why: a list misses the next renamed property, and a GA4 setting is outside the code — cost: no GA4 on these pages (PostHog measures them).
  - Ruling: a link shared « today » carries no act date (3b) — accepted; colleague gets his own today — cost: a tariff change between share and open would use the new tariff (shown dated).
  - Ruling: fix it now (round 3) — CLAUDE.md keeps PostHog series continuous and this diff would break them site-wide — cost: one small round.
  - Ruling: accept the engine optimisation provided the code review confirms equivalence — why: Lighthouse ≥ 95 is a project invariant and the output is proven identical — cost: a reviewed engine change.
  - Ruling: every content finding enters the fix round, minors included — why: these are billing statements a GP will act on; « règle entière » (CLAUDE.md) — cost: one text round.
  - Ruling: commit a golden-output engine test now (fix round) — cost: one test file.
  - Ruling: the same two-readings mention goes into the hub's DEQP003 condition (approved earlier with the same flaw) — cost: one more line.
  - Ruling: the two minors enter the round (billing statements).
  - Ruling: minor 1 enters the round (every displayed example amount must carry data-cotations-exemple; S1/S2 label tied to the attribute's secteur) — why: spec § 7 « chaque exemple affiché est un cas du moteur » — cost: small.

Final whole-branch review (808620c..026bda2), single fix wave:
  - Ruling: the island never writes answers into the visible address; a head inline script (after Supabase's, before PostHog) keeps `location.search` in `window.__cotationsLien` and replaceStates to the bare path; the shareable link is built on click (« Copier le lien du cas »); both cotations pages send `<meta name="referrer" content="origin">` — why: the next page's referrer (Meta on /tarifs) and PostHog's first-touch cookie (`$initial_person_info`, .hippodoc.fr, read by the app) carried the answers — cost: reload no longer keeps answers; UTM parameters on these pages are not seen by PostHog.
  - Ruling: validation and publication are two conditions: `PUBLICATION_COTATIONS` (date or null, null today) must be set and reached at build date, on top of the 56 validated cases (dates must be AAAA-MM-JJ); `COTATIONS_APERCU` is ignored when `VERCEL_ENV=production`; aperçu-only pages are noindex, out of the sitemap, « en préparation » in /outils and absent from llms.txt — cost: the owner sets one constant to publish.
  - Ruling: a new day on tab return resets jour and heure when the act was dated « today » (message shown and announced); a dateless link whose jour does not fit today shows a signal — cost: one more sentence to reread.
  - Ruling: each alternative renders its own « Ne pas ajouter »; `rien-de-plus` announces the engine's sentence; `coche-un-seul` only when every reason is a « coche » one; the M line attaches to the association-code-1 act and CCAM acts are listed in association-code order — cost: the ECG + suture display order changes (suture first).
  - Ruling: the Resultat render test bundles the TSX with esbuild (already present through Vite, no new dependency) — cost: the test depends on Vite's esbuild staying installed.

