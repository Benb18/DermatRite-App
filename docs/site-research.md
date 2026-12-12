# Site research - dermaritemedical.com

Read live on 11 December 2026. Everything here is what the site showed on that day.

## What was collected

- All 60 product pages, one file each, in `content/source/dermaritemedical.com/2026-12-11/products/`:
  name, breadcrumb, sizes with reorder numbers and packaging, description, key benefits,
  indications, extra sections, download links (SDS and sales sheets), purchase links, related
  products, and notes on anything odd in the page.
- `content/site-catalog.draft.json` - the merged draft the app's Browse screen reads. Rebuild it
  with `node scripts/build-site-catalog.mjs`.
- Raw notes on navigation, listings, the app article and the catalog:
  `content/source/dermaritemedical.com/2026-12-11/site-notes.md`.

## Structure of the site's catalogue

- Wound Care: 55 products in 16 subcategories - Alginates 3, Cleansers 2, Collagens 4, Composite
  Dressings 2, Compression 5, Contact Layers 1, Foams 6, Gauzes 7, Honey Dressings 4,
  Hydrocolloids 1, Hydrogels 2, Silicone Dressings 7, Silver Dressings 4, Skin Prep 3,
  Superabsorbent 1, Transparent Films 3.
- PrevaDRM Skin Care: 1 product.
- Medical Foods: 4 products.

59 of the 60 pages have a sizes table (Size, Reorder, Packaging); DermaLevin has none. Four pages
have no download links: Bordered Foam, Bordered Foam Fenestrated, ComfortFoam Border, DermaGinate Ag.

## The 2026 catalog

- https://ebook.dermaritemedical.com/dermarite-medical-catalog-2026/ - 62 pages, with a
  "Download PDF" control in the viewer. The PDF is not in this repository; download it from the
  viewer and add it under `docs/reference/catalog-2026/`.
- On 11 December 2026 the ordering tables of all pages were read as text (see `catalog-2026.md`); at first only the cover and pages 2-3 were read. The catalog groups wound care into 19 groups, the site
  menu into 16. DermaRite should say which grouping the app follows.
- Resource Library on the site: a "DermaBlue + Foam" e-book, a "Dynamic Duo" PDF and a
  "Value-Based Care" PDF.

## The existing apps, as the stores and the site show them

- The site's article of 15 June 2022 describes the app as the next generation of the Interactive
  Dressing Selection Guide, says it works without an internet connection, collects no user or
  patient information, and is free for Apple and Android.
- App Store: "Dermarite", seller DermaRite Industries, LLC, version 4.2.7 of 17 May 2022.
- Google Play: package `com.dermarite.android`, developer "DermaRite Industries", 1K+ downloads,
  updated 23 August 2023 ("Only updates target version to comply with Google Play policies").
  Screenshot: `docs/reference/google-play-listing.png`. Its store screenshots show a results
  screen split into "Best matches" and "Others".

## What DermaRite must review before any of this ships

The content is the brand's own published text, but it has errors. They are kept as found (only
invisible control characters were removed) and listed per product in the `sourceNotes` field.
The main ones:

- Typos: "deal secondary dressing" (Bordered Gauze), "assesment" (ComfiTel), "Trama and Surgical
  wounds" (DermaCol 100 Sheet).
- Garbled Key Benefits bullets on DermaFoam Tracheostomy, DermaFoam and ComfortFoam Border Lite.
- DermaBlue+ Foam lists the 4x4 size twice with different reorder numbers.
- DermaCol 100 Gel: the browser title and the Reorder cell show different numbers.
- DermaCol 100 Sheet: the SDS link opens the powder's file.
- DermaHoney Border: a malformed size cell.
- Honey pages state prescription use and also show a consumer purchase link.
- UnnaRite: the contraindication line mentions UnnaRite C.
- Product names differ between heading, breadcrumb and body on many pages (trademark marks,
  spacing), and inch marks are written three different ways.
- Medical Foods pages carry no nutrition facts or ingredients as text, only as an image.
- FAQ answers on four pages were collapsed and were not captured.

## Not collected

- Product images (the pages were read as text; image files were not downloaded).
- SDS and sales sheet PDFs themselves - only their links.
- The wizard's rules. The site does not publish them; they exist only inside the old app.

## sionbrands.com (checked 12 December 2026)

- Home page and https://www.sionbrands.com/dermarite-medical were read. Neither mentions or links to a DermaRite
  app, a dressing selector, App Store or Google Play.
- The DermaRite page links only to https://dermaritemedical.com ("Visit Official Site"); no catalog or ebook links.
- Opportunity (owner's call): once the new app is live, add store badges and a short line about the app to the
  DermaRite page on sionbrands.com, and a link to the 2026 catalog. Both sites are managed by Sion's own team.
