# 2026 catalog and Publitas publications (state on 12 December 2026)

Status: catalog ordering tables VERIFIED page by page (12 December 2026). Other publications not read yet.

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
  Saved as `content/source/catalog-2026/catalog-2026-rows.csv` - 162 rows, 63 product names, printed pages 5-61.
  The catalog prints no HCPCS codes in the ordering tables.
- DermaHoney ebook: table of contents only (comparison page, sell sheets and IFUs for Soft Gel, Tulle and Border,
  clinical takeaways summary, manufacturer certificate, reference papers, infographic).
- NOT read yet: DermaBlue ebook, the last part of the DermaHoney ebook, Dynamic Duo PDF, Value-Based Care PDF,
  product descriptions/indications text per catalog page, sionbrands.com.

## Verification state

12 December 2026: every one of the 162 rows was checked by eye against the page images in the Publitas viewer
(spreads 4-5 to 60-61). Product, reorder number, size and packaging all match the printed pages.

- The Page column now holds the PRINTED page number. The first text read was one page off throughout
  (SafeWash was 7, it is printed on page 6); all rows were shifted by one.
- Page 40, HydraLock SA Border 63550: the catalog itself prints 5'x5" (a typo); the CSV keeps 5"x5".
- Pages with no ordering table: 26 ("Take the drip CHALLENGE" promo), the cover, contents and back pages.
- FlexPress packaging confirmed on the printed pages: 79000 1 Kit/Box (page 54), 79202 1 Kit/Case (page 55),
  79200 1 Kit/Case (page 56). The site shows 4 Kits/Case for 79000 and 79200, so catalog and site still differ:
  DermaRite marketing has to say which is right.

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

## Next steps

1. Done 12 December 2026: catalog rows checked against the page images.
2. Read the remaining publications; record per product which documents exist (sell sheet, IFU, SDS, video).
3. Capture per catalog page the product description and indications exactly as printed (no rewording of clinical text).
4. Look at sionbrands.com for anything that helps the app.
5. Update `plan.md` and write the recommendation (see "Owner's direction" in `plan.md`).
