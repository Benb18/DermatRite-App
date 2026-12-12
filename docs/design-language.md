# Design language - from dermaritemedical.com and the 2026 catalog

Read on 11 December 2026 from live screenshots. Colours are pixel samples, not an official brand
guide. Ask DermaRite marketing for the brand guide and the logo files before release.

Screenshots: `docs/reference/site/` and `docs/reference/catalog-2026/`.

## Colours

| Use on the site | Hex | Note |
| --- | --- | --- |
| Logo, headline accent, icons | `#00B5CC` | 2.5:1 on white - decoration only, never body text |
| Banner teal | `#0798B1` | 3.4:1 on white - large text only |
| Buttons, navigation bar, banners | `#7D6696` | 5.0:1 with white text - used as the app's primary |
| Logo dark tone / text | `#231F20` | 16:1 on white |
| Page background | `#F6F8F9` | |
| Search field background | `#EEF2F4` | |
| Breadcrumb grey | `#7F7F7F` | 4.0:1 on white - the app uses a darker derived grey `#5F6B73` |

Catalog section colours (print): wound care `#00ADCB` with tint `#CCE9F1`; PrevaDRM skin care
`#BF8DC0` with tint `#EDE2F0`; nutrition `#B4344D`; teal gradient `#0086AC` to `#00ABC9`.

All of these are in `src/theme.ts`.

## Shapes and layout seen on the site

- Hero images with one large rounded corner (bottom right).
- Rounded, pill-like purple buttons.
- Product cards: centred image, bold product name, one-line descriptor, "Learn More".
- Category bars in the section colour.
- White header and white cards on the light grey page background.

## Product photos and logo (12 December 2026)

- 117 product photo addresses for 49 of the 60 site products are in `content/site-catalog.draft.json`
  (`images` on each product, and `imagesNote`). They were collected by a page reader, partly from stored
  copies of the pages, so they are not checked against the live pages. Three of them were opened in a
  browser on 12 December 2026 and loaded. 11 products have none yet: bordered-foam, bordered-gauze,
  comfortfoam-border-lite, comfortfoam-border, dermafilm, dermagauze, dermaview-ii, dermaview,
  flexpress2, hydralock-sa, proheal-protein-supplement.
- The app shows them from their site addresses: a thumbnail in the product list and a gallery at the
  top of the product page, in white cards with the site's one large rounded corner. Before release the
  files should be bundled from originals that DermaRite supplies, with confirmed rights.
- Logo on the site, header: `/wp-content/uploads/2025/12/DermaRite-Medical-Logo-e1770985684452.png`
  (1441x223, opened and loaded). Footer: `DermaRite-Medical-Logo_sionbrands-300x68.png`
  ("a division of SION BRANDS"). The app keeps a text header until DermaRite supplies the logo files.

## Fonts - not verified

The style sheets could not be read, so the font names are not known. Headings look like a
geometric sans serif and body text like a humanist sans serif. The app uses the system font until
DermaRite names the fonts and confirms the licence.

## Wording on the site

- Home headline: "Trusted Experts. Tailored Solutions."
- Three audiences: Patients & Caregivers, Healthcare Providers, Industry Supply Partners.
- Footer: "DermaRite Medical a division of SION BRANDS".
