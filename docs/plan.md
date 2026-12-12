# End-to-end plan (updated 12 December 2026)

Goal: a current DermaRite selection guide and catalogue on iPhone, iPad and Android, in the language of the new site, with data that matches DermaRite's ERP.

Data sources
- Item numbers, sizes, pack and active status: DermaRite's ERP (via an item-master export from the data team). See `erp-crosscheck.md`.
- Product copy, sales sheets, SDS links, images: dermaritemedical.com and the 2026 catalogue.
- Selection rules (wound type, exudate, depth to dressing): DermaRite's clinical owner. Nothing clinical is written by this project.

Phases (rewritten 12 December 2026 for a new app named DermaRite Medical)
1. Start now, no approval needed: build the new app on the skeleton. Catalog, search and product pages from the
   site, the 2026 catalog and the active item list; the wizard screens in the current app's flow
   (see `old-app-flow.md`) with the selection rules locked behind a draft notice.
2. Inputs from DermaRite, in parallel: selection rules and input checks with a named clinical approver; Help text
   and wound images; product images and brand files (marketing manager); item-master export and answers to
   `erp-crosscheck.md` (data specialist); who holds the old store accounts.
3. Data layer: one product file joined by item number, with a build check that fails when a number in the app
   is not active.
4. Test builds on iPhone and Android for the owner, then for DermaRite marketing and clinical review.
5. Store release as "DermaRite Medical": as an update to the old listings if their owner hands them over,
   otherwise as a new app, with the old one removed by its account holder. Nothing is submitted without the
   owner's approval.
6. Upkeep: refresh products from a new export, rebuild, release.

Recommendation: start building on Sunday with the parts that rest on published DermaRite content, and do not
ship any wizard result until the clinical rules are approved. The site and catalog already give 60 product pages
and 162 catalog order rows, 149 of them confirmed active; the one missing input that blocks release is the
selection rules.

Effort: see `estimate.md` (an estimate, not a quote).

## Owner's direction, 11 December 2026 evening (phases above rewritten on 12 December)

- Build a NEW app named "DermaRite Medical", even without the old app's code or store access, and try to remove the
  old app or compete with it in parallel. This replaces "release as an update to the existing listing" as the main
  path. Removing the old listing still depends on whoever holds the old store accounts (see `store-strategy.md`).
- Stay with the language and style of the new site and the catalogs; the app makes the existing content accessible
  rather than inventing new content. Understand the old app's purpose and improve on it per the CEO's request.
- Content sources: 2026 catalog and the Publitas ebooks (see `catalog-2026.md`), the site, and the active item list.
- People: the data specialist at DermaRite and DermaRite's marketing manager (Penina) for images and content.
