# 2026 catalog and Publitas publications (state on 11 December 2026, work paused)

Status: PARTIAL. Work was stopped on the owner's request on 11 December 2026 and continues on Sunday 13 December.

## Sources found

Publications on ebook.dermaritemedical.com (Publitas):
- DermaRite Medical Catalog 2026 - 62 pages - https://ebook.dermaritemedical.com/dermarite-medical-catalog-2026/
- DermaHoney Ebook - 58 pages - https://ebook.dermaritemedical.com/dermahoney-ebook/page/1
- DermaBlue + Foam ebook - 42 pages - https://ebook.dermaritemedical.com/dermablue_ebook/page/1

Resource Library on dermaritemedical.com lists three items: the DermaBlue + Foam ebook, a "Dynamic Duo" PDF
(DermaBlue + DermaKlenz) and a "Value-Based Care" PDF.

Each Publitas viewer has a "Download this publication as a PDF" control. The PDF files and page images are NOT in
this repository: they could not be saved from the working environment. Add them by hand under
`docs/reference/` or get the originals and product photos from DermaRite marketing.

## What was read

- Catalog 2026: page structure and every ordering table (Size, Reorder #, Packaging), read from the PDF text.
  Saved as `content/source/catalog-2026/catalog-2026-rows.csv` - 162 rows, 63 product names, pages 6-62.
  The catalog prints no HCPCS codes in the ordering tables.
- DermaHoney ebook: table of contents only (comparison page, sell sheets and IFUs for Soft Gel, Tulle and Border,
  clinical takeaways summary, manufacturer certificate, reference papers, infographic).
- NOT read yet: DermaBlue ebook, the last part of the DermaHoney ebook, Dynamic Duo PDF, Value-Based Care PDF,
  product descriptions/indications text per catalog page, sionbrands.com.

## Verification state

The rows were read from the PDF text through an automated text reader and have NOT been checked against the page
images yet. Treat every row as unverified until that check is done. One known point to check on the page: page 41,
item 63550 was read as 5'x5" (entered here as 5"x5").

## Cross-check: catalog vs site vs active item list (item numbers only)

Script: join by reorder number. Site table = 157 reorder numbers on 60 product pages. Active list = item numbers
only, from DermaRite's ERP report (no other ERP data is kept here).

- In both catalog and site: 150 numbers. In catalog, site and active list: 149.
- In the catalog but not on the site (12, all in the active list): DermaLevin 00280E, 00285E;
  HydraLock SA Border 63440, 63550, 63770; RiteFix 68211, 68411, 68611; StayStrips 72183, 72253, 72254, 72540.
- On the site but not in the catalog (7, none in the active list): 00241E, 15211, 16240, 16310, 16410, 23180,
  72040414.
- In the catalog but not in the active list (1): 43580 (ComfortFoam Border Heel/Elbow).
- In the active list (non-Healogics) but not in the catalog (3): 00110, 00120, RULERS.
- Packaging differs between catalog and site: FlexPress 4 79000 (catalog 1 Kit/Box, site 4 Kits/Case);
  FlexPress 2 Lite 79200 (catalog 1 Kit/Case, site 4 Kits/Case). Size wording differs only in notation elsewhere.

Reading (to confirm with DermaRite, not a fact): the 2026 catalog looks closer to the active list than the site is.

## Next steps (Sunday)

1. Check the catalog rows against the page images, page by page; fix the CSV.
2. Read the remaining publications; record per product which documents exist (sell sheet, IFU, SDS, video).
3. Capture per catalog page the product description and indications exactly as printed (no rewording of clinical text).
4. Look at sionbrands.com for anything that helps the app.
5. Update `plan.md` and write the recommendation (see "Owner's direction" in `plan.md`).
