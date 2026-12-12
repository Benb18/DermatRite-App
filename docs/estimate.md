# Effort, time and budget

Written 11 December 2026. The hours and weeks below are an estimate, not a measurement. They
assume one person building with Claude Code on the Expo project in this repository, and they
move mostly with how fast DermaRite answers, not with how fast the code is written.

## How hard is it

The build itself is moderate. The app is a reference guide: a product list, a product page,
a search, a question-and-answer wizard and image pages. It has no sign-in, no payments and,
by the app article on dermaritemedical.com, collects no user or patient data and works
offline. The project skeleton already holds the screens, the site colours and a draft of 60
products.

The hard parts are outside the code:

1. Verified content. Every product name, size and reorder number has to come from one
   approved source, and the wizard's recommendations need a named clinical approver at
   DermaRite.
2. The store accounts. Both listings sit under "DermaRite Industries". Without a role on
   those accounts the rebuild ships as a new app and the existing installs do not update.
3. Review. Apple and Google review every new version before it goes live.

## Build hours (estimate)

| Work | Hours |
| --- | --- |
| Product list, search and product pages on the approved data | 8-12 |
| Wizard: rules file into the rules engine, screens, results | 8-12 |
| Images, sales sheets and safety data sheet links, offline packaging | 6-8 |
| Design pass in the site's look, logo and fonts from the brand guide | 6-10 |
| Testing on iPhone and Android phones, fixes | 8-12 |
| Store builds, listings, screenshots, review rounds | 6-10 |
| Total | 42-64 |

Calendar time: about 6-8 weeks from the day the content and the store access arrive, at
roughly 8 hours a week. A first test build that runs on a phone with the draft data needs
about 10-15 of those hours and none of DermaRite's answers.

## What we need, concretely

From DermaRite (Ari or whoever he names):

- The product master from the ERP: item number, product name, size, packaging, product
  group, active or discontinued. A file export is enough to start.
- The wizard's questions and rules as a file, or access to whoever holds the old app's
  source.
- A named clinical approver for the wizard results and the product texts.
- A role on the Apple developer account and on the Google Play account that hold the
  listings.
- The 2026 catalog as a PDF, the sales sheets and safety data sheets as files, product
  images, and the brand guide (logo files, colour values, font names).
- Help, About and disclaimer wording.

On our side:

- A private GitHub repository the project can be pushed to.
- An iPhone and an Android phone for testing.
- An Expo account for the store builds.

## Budget

Prices as read on each provider's own page on 11 December 2026.

| Item | Price | When it applies |
| --- | --- | --- |
| Apple Developer Program | 99 USD per membership year | Only if we cannot get a role on DermaRite's existing account |
| Google Play developer account | 25 USD, one time | Only if we cannot get a role on DermaRite's existing account |
| Expo build service, Free plan | 0 USD, up to 15 Android and 15 iOS builds a month | Enough for this project's pace; the next plan is 19 USD a month plus usage |

Not priced here: the Claude subscription used for Claude Code, and the builder's own hours.
