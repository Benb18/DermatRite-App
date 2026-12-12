# The current DermaRite app: flow, screen by screen

Source: the owner's 1:04 screen recording of the live iPhone app, 11 December 2026 (stills in
`reference/old-app-video/`, file names give the second in the recording), plus the About screenshot of
12 December 2026. Only what is visible in the recording is written here.

## Purpose
"Interactive Wound Dressings Selection Guide": describe a wound, get DermaRite dressing options. Second job:
browse the product list by dressing category. Part of DermaRite's "D.E.P.T.H" support program (About screen).

## Flow
1. **Home** (0s): blue header with the DermaRite logo and the guide's name; two tiles, Selection Wizard and
   Browse Products; two plain rows, Help and About. About opens as a modal.
2. **Wizard** (10s to 35s): one screen, five collapsible blocks; tapping a block opens its options as pills.
   A selected block gets a teal border and a check mark. "Wound Images" link at top right. NEXT button.
   - Wound Type: Pressure Ulcer, Partial Thickness, Full Thickness, Skin Tear, Venous Leg Ulcer
   - Exudate: wizard list not fully visible; the Help scale is None, Light, Moderate, Heavy, Very Heavy
   - Color: five colour-only pills with no text (pink, red, yellow, black, brown)
   - Status: Improving, Delayed Healing, Infection Risk, Fragile
   - Depth: Shallow, Moderate, Deep
   - Every block starts pre-filled (Partial Thickness, None, Pink, Improving, Shallow).
3. **Input check** (20s): a pop-up rejects combinations that do not fit the wound type (for example a
   partial thickness wound with deep depth or yellow/black colour). This is clinical logic owned by DermaRite.
4. **Results** (25s): "Best Matches" then "Others", one row per product with a short type in brackets.
   Back returns to the wizard with the answers kept. In the recording, Partial Thickness / Light / Red /
   Infection Risk / Shallow gave five best matches, all silver or antimicrobial dressings.
5. **Browse** (40s to 60s): search bar, then an alphabetical list of dressing categories (Collagen, Composite,
   Contact Layer, Foam, Hydrocolloid, Hydrogel, Impregnated Gauze, Silk Tape, Skin Closure Strips, Skin
   Sealant/Protectant, Tape, Transparent Film, Wound Cleanser and more). A category expands in place to its
   products. A product opens a details screen (earlier screenshot `reference/current-app-product-details.png`).
6. **Help** (45s): one long text: dressing change and removal, reevaluation every 7 to 14 days, what each wound
   status suggests (by dressing category), an exudate scale with drop icons, and a sheet of outside links.
7. **Bottom bar** on every inner screen: Home, Wizard, Browse, Help.

## What to keep
- The core job and the five wound attributes: clinicians already know this flow.
- One-screen wizard with answers kept on Back; Best Matches then Others.
- Browse by dressing category with search.

## What to improve (each item seen in the recording)
- Pre-filled answers: a user can press NEXT without describing the wound. New app: nothing pre-selected.
- Colour pills have no text: unusable for colour-blind users and screen readers. New app: label plus swatch.
- Product names and categories are from the old range (several names differ from the 2026 site and catalog).
  New app: products, sizes and reorder numbers from the site, the 2026 catalog and the active item list.
- Results are names only. New app: each result opens the product page with sizes, reorder numbers and documents.
- Help is one wall of text. New app: short sections, exudate guide as a visual scale, wound images per type.
- Old brand, old contact details and 2021 copyright. New app: DermaRite Medical name and the new site's look.

## What only DermaRite can supply
- The selection rules (which dressings for which answers, best vs other) and the input checks.
- Help text, wound images and their rights, and a named clinical approver.

## Data point for the rules
On dermaritemedical.com, 33 of the 60 product pages have an indications list. By wound type: full thickness 27
products, pressure ulcer 24, venous/leg ulcer 20, partial thickness 10, skin tear 0. The site's indications can be
a first draft of the wound type rules for DermaRite to correct; they say nothing about exudate, colour, status or
depth, and no site page lists skin tears.
