# DermaRite Selection Guide - rebuild

Read `AGENTS.md` first for the Expo rules (it ships with the Expo template and tells you to
check the versioned docs before touching any Expo API).

## What this is

A rebuild of the DermaRite "Interactive Wound Dressings Selection Guide" app as one codebase
for iPhone, Android and web. Sion Medical's marketing and AI team owns the work. The request
came from the CEO on 11 December 2026: improve the app with AI, possibly using the phone
camera later.

## What the existing app does (checked on the App Store listing, 11 December 2026)

- Home screen with four entries: Selection Wizard, Browse Products, Help, About.
- Wizard: the user answers questions about the wound and gets suggested DermaRite dressings.
- Browse: a searchable catalogue. The iPad screenshot shows 21 categories; they are in
  `content/content.json`. Treat that list as copied from a screenshot, not as an approved list.
- iPhone and iPad version: English only, free. Last version 4.2.7, 17 May 2022.
- An Android version is also listed on Google Play (`com.dermarite.android`, developer
  "DermaRite Industries", updated 23 August 2023; checked 11 December 2026).
- Product and image updates shipped as new app versions, so content was probably bundled.
- The listing is under DermaRite Industries, LLC. That company's website says it is no longer
  operating. Whether the Apple developer account and the app rights moved to Sion is an open
  question (see `docs/access-checklist.md`).

## The old app's About screen (owner's iPhone screenshot, 12 December 2026)

`docs/reference/current-app-about.png`. What it states, in its own words where quoted:
- Title: "Interactive Wound Dressings Selection Guide".
- Purpose: help select a dressing "based on wound: type, depth, color, exudate, amount, and status".
  These are the wizard's inputs. The selection rules behind them are still unknown.
- "Wound Images" in the upper right of the wizard shows examples of wound types.
- Products can be browsed by scrolling or searched by keyword.
- Part of the DermaRite "Educate.Prevent.Treat.Heal (D.E.P.T.H) Support program".
- Disclaimer: educational and informational purposes only, not medical advice. Keep an approved
  disclaimer in the new app; the wording must come from DermaRite.
- Footer: (c)2021 DermaRite Industries LLC, with the old dermarite.com contact details (old company,
  old domain). Do not reuse those contacts; the new app uses dermaritemedical.com contacts from DermaRite.
- Open: who owns the wound images and whether the D.E.P.T.H program is still in use.

## What the live app looks like (owner's iPhone screenshots, 11 December 2026)

The four screenshots are in `docs/reference/`. They show the structure, not the full content.

- Home: brand panel on the top half, then two tiles (Selection Wizard, Browse Products) and two
  rows (Help, About). Bottom bar on inner screens: home, wizard, browse, help - icons only.
- Wizard: one form, not a step-by-step flow. Six drop-down fields: Wound Type, Pressure Ulcer
  Stage, Exudate, Color, Status, Depth, then a NEXT button. "Pressure Ulcer Stage" was shown with
  Wound Type set to "Pressure Ulcer"; whether it appears for other wound types is not known.
  A "Wound Images" link sits at the top right.
- The values seen in the fields (one example each) are not the option lists. The option lists,
  the results screen and the rules behind them have not been seen.
- Browse: a search field and expandable categories. On the phone the list started with
  "Adhesive Remover"; the older iPad store screenshot started with "4 Bandage Compression
  System". The category list in `content/content.json` comes from that older screenshot and
  must be checked against the current app.
- Product details open as a sheet: product name, package photo, an "Available in" list of
  sizes, and a description paragraph. The reorder number is visible only inside the package
  photo, not as text.

UX gaps visible in these screens (things to fix in the rebuild):

- Help and About labels and the tile labels are light grey on a light background.
- The bottom bar has icons without text labels.
- The wizard needs up to six drop-downs opened one by one, with no explanation of the terms
  next to the fields.
- Product details have no item numbers as text, no way to share, and no link back to why the
  wizard suggested the product.

The product texts and sizes in the screenshots are DermaRite's existing content. Do not type
them into the content file from the pictures. Product content now comes from the public site as
a draft (see Structure); it still needs DermaRite's approval before release.

Not known: who built the old app, what it was built with, and where its source code is.
This repository does not depend on it.

## Hard rules

- Never invent clinical content. No wizard questions, rules, product claims, indications,
  sizes or regulatory statements unless they come from a file DermaRite supplied or from the
  saved pages of DermaRite's own site. If content is missing, leave it empty and say so.
- Do not correct or rewrite the site's product text here. Fixes go to DermaRite as a list
  (`docs/site-research.md`) and come back as approved content.
- The draft notice stays on the Browse and product screens until `status` in the catalogue file
  is `approved`.
- Content ships only after a named clinical owner at DermaRite approves it. Record that in
  `approvedBy` and `approvedOn` in the content file.
- The disclaimer in `content/content.json` is copied from the current App Store listing. It
  needs DermaRite's confirmation before release.
- No camera, image analysis or AI recommendation feature until DermaRite's regulatory review
  says how it may be offered. Do not describe the app as diagnosing or treating anything.
- Do not publish, deploy, submit to a store or merge to `main` without Tomer's explicit yes.
  Work on a branch.
- No secrets in the repository: no Apple or Google credentials, signing keys or tokens.

## Data and release decisions (11 December 2026)

- ERP is the source of truth for item numbers, sizes, pack and active status; the site for copy and documents; DermaRite's clinical owner for selection rules. See `docs/plan.md`. Internal cross-checks stay outside this repository.
- Never store ERP data, quantities, values, sales, customer data, estimates or budgets in this repository. It is public.
- Private-label items stay out unless DermaRite says otherwise.
- Release path and what happens to the old app: see `docs/plan.md` (store details are kept outside this public repository).

## Structure

- `content/content.json` - all content: categories, products, wizard questions and rules.
  Keeping content in one versioned file is what lets the product list change without a store
  release (later: load it from a hosted file or ship it with an over-the-air update).
- `src/data/types.ts` - the content model.
- `src/data/wizard.ts` - rule matching. A rule matches when every answer it lists equals the
  user's answer.
- `src/screens/` - Home, Wizard, Browse, Info (Help and About).
- `content/site-catalog.draft.json` - DRAFT catalogue of 60 products copied from
  dermaritemedical.com on 11 December 2026 (sizes, reorder numbers, descriptions, benefits,
  indications, file links). Built by `scripts/build-site-catalog.mjs` from the page files in
  `content/source/`. The Browse screen reads it and shows a draft notice on every screen.
- `src/data/siteCatalog.ts` - model and grouping for that draft catalogue.
- `src/theme.ts` - colours sampled from the site and the 2026 catalog. See
  `docs/design-language.md`. Fonts are not verified; the app uses the system font.
- `docs/site-research.md` - what was collected from the site, and the errors in the source text
  that DermaRite must review.
- `App.tsx` - in-memory navigation for the skeleton. Move to Expo Router when building real
  screens.

## Planned improvements, in order

1. Get the wizard rules from DermaRite, and their approval of the draft catalogue.
2. Product images, and links from product pages to the SDS and sales sheet files.
3. Wizard: progress indicator, back step, a results page that explains why each dressing matched.
4. Accessibility: text scaling, contrast, 44pt touch targets, screen-reader labels.
5. Content updates without a store release.
6. Android and web builds from the same code.
7. Phase two, only after regulatory review: camera-assisted features.

## Commands

```bash
npm install
npm run typecheck
npx expo start        # then press w for web, or scan the code with Expo Go
```

## The current app's full flow (owner's screen recording, 11 December 2026)

See `docs/old-app-flow.md` and the stills in `docs/reference/old-app-video/`. The skeleton now follows that flow:
bottom bar Home, Wizard, Browse, Help; a one-screen wizard with five blocks and nothing pre-selected; results as
Best matches then Others. With no approved rules, results show only a labelled draft preview of site products
whose indications name the chosen wound type. Never add selection rules, input checks or Help text that DermaRite
has not supplied.
