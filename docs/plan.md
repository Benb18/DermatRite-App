# End-to-end plan (updated 11 December 2026)

Goal: a current DermaRite selection guide and catalogue on iPhone, iPad and Android, in the language of the new site, with data that matches DermaRite's ERP.

Data sources
- Item numbers, sizes, pack and active status: DermaRite's ERP (via an item-master export from the data team). See `erp-crosscheck.md`.
- Product copy, sales sheets, SDS links, images: dermaritemedical.com and the 2026 catalogue.
- Selection rules (wound type, exudate, depth to dressing): DermaRite's clinical owner. Nothing clinical is written by this project.

Phases
1. Access and inputs (blocking): private GitHub repository; item-master export; answers to the open questions in `erp-crosscheck.md`; selection rules and a named clinical approver; store-account access (see `store-strategy.md`); brand fonts and product images.
2. Data layer: one catalogue file built from the ERP export joined to the site content by item number; a check that fails the build when a number in the app is not active in the export.
3. App screens: home, selection guide, catalogue with search and filters, product page with sizes and documents, contact. Design tokens from the site.
4. Test builds: internal builds for iPhone and Android, review by DermaRite's clinical approver and by the owner.
5. Store release: as an update to the existing listings where access allows, otherwise as a new app (see `store-strategy.md`). Nothing is submitted without the owner's approval.
6. Upkeep: refresh the catalogue from a new ERP export, rebuild, release.

Effort: see `estimate.md` (an estimate, not a quote).

## Owner's direction, 11 December 2026 evening (plan not yet rewritten - continue Sunday 13 December)

- Build a NEW app named "DermaRite Medical", even without the old app's code or store access, and try to remove the
  old app or compete with it in parallel. This replaces "release as an update to the existing listing" as the main
  path. Removing the old listing still depends on whoever holds the old store accounts (see `store-strategy.md`).
- Stay with the language and style of the new site and the catalogs; the app makes the existing content accessible
  rather than inventing new content. Understand the old app's purpose and improve on it per the CEO's request.
- Content sources: 2026 catalog and the Publitas ebooks (see `catalog-2026.md`), the site, and the active item list.
- People: the data specialist at DermaRite and DermaRite's marketing manager (Penina) for images and content.
- Still to do: rewrite the phases above for this direction and write the recommendation.
