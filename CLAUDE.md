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
- iPhone and iPad only, English only, free. Last version 4.2.7, 17 May 2022.
- Product and image updates shipped as new app versions, so content was probably bundled.
- The listing is under DermaRite Industries, LLC. That company's website says it is no longer
  operating. Whether the Apple developer account and the app rights moved to Sion is an open
  question (see `docs/access-checklist.md`).

Not known: who built the old app, what it was built with, and where its source code is.
This repository does not depend on it.

## Hard rules

- Never invent clinical content. No wizard questions, rules, product claims, indications,
  sizes or regulatory statements unless they come from a file DermaRite supplied. If content is
  missing, leave it empty and say so.
- Content ships only after a named clinical owner at DermaRite approves it. Record that in
  `approvedBy` and `approvedOn` in the content file.
- The disclaimer in `content/content.json` is copied from the current App Store listing. It
  needs DermaRite's confirmation before release.
- No camera, image analysis or AI recommendation feature until DermaRite's regulatory review
  says how it may be offered. Do not describe the app as diagnosing or treating anything.
- Do not publish, deploy, submit to a store or merge to `main` without Tomer's explicit yes.
  Work on a branch.
- No secrets in the repository: no Apple or Google credentials, signing keys or tokens.

## Structure

- `content/content.json` - all content: categories, products, wizard questions and rules.
  Keeping content in one versioned file is what lets the product list change without a store
  release (later: load it from a hosted file or ship it with an over-the-air update).
- `src/data/types.ts` - the content model.
- `src/data/wizard.ts` - rule matching. A rule matches when every answer it lists equals the
  user's answer.
- `src/screens/` - Home, Wizard, Browse, Info (Help and About).
- `src/theme.ts` - placeholder colours until the approved brand palette arrives.
- `App.tsx` - in-memory navigation for the skeleton. Move to Expo Router when building real
  screens.

## Planned improvements, in order

1. Load the real product list and wizard rules once DermaRite supplies them.
2. Product pages with images, sizes and item numbers, and search across products.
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
