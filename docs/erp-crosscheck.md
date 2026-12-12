# Site vs ERP item cross-check (11 December 2026)

Sources
- Site: dermaritemedical.com, 60 product pages, 159 size rows, 158 distinct reorder numbers (see `content/site-catalog.draft.json`).
- ERP: the SION Dashboard report in Power BI (fed from Sage, "Data updated 12/11/26"), read on screen with the owner's access. Two lists were used: active items with forecast demand (Supply Outlook page) and stocked items (Inventory page).
- Only item numbers, descriptions and product family are used here. No quantities, values, sales or customer data are kept in this project.

What the ERP report holds for the app
- Item number, short description with size and pack, product family (Nutrition, Other, Skin Care, Wound Care), active flag.
- It does not hold marketing copy, indications, images, sales sheets or the selection rules. Those still come from the site and from DermaRite's clinical owner.

Result
- Active items with forecast demand in the ERP: 214. Of these, 50 are Healogics private-label items (9xxxx series).
- 149 of the 158 site reorder numbers are in that active list.
- The other 9 differences on the site side:

| Site reorder no. | Site product | ERP status seen |
|---|---|---|
| (none listed) | DermaLevin | ERP has 00280E (4x4) and 00285E (6x6); the site page shows no reorder numbers |
| 00241E | DermaView 2.2"x2.6" | not in the active or stocked lists |
| 15211 | DermaView Roll 2"x11yds | not in the active or stocked lists |
| 16310 | DermaView II Island 3.5"x10" | not in the active or stocked lists |
| 16410 | DermaView II 4"x10" | not in the active or stocked lists |
| 16240 | DermaView II Island 2.75"x4" | in the stocked list, no forecast demand |
| 23180 | Petrolatum Gauze 1"x8" | in the stocked list, no forecast demand |
| 43580 | ComfortFoam Border Heel 5"x8" | in the stocked list, no forecast demand |
| 72040414 | DermaBlue+ Foam 4x4, 20/box | in the stocked list, no forecast demand; 76040414 (10/box) is active |

- Active in the ERP but not on the site (15, Healogics excluded):
  - 00110, 00120 PrevaDRM Skin Protectant (two variants; the site shows only 00101)
  - 00280E, 00285E DermaLevin (site page has no numbers)
  - 63440, 63550, 63770 HydraLock SA with border
  - 68211, 68411, 68611 RiteFix Retention Tape
  - 72183, 72253, 72254, 72540 StayStrips
  - RULERS paper rulers

Open questions for DermaRite (not decided here)
1. Are the four numbers missing from the ERP lists discontinued, and should they leave the app?
2. Should the app show items that are active in the ERP but not on the site (HydraLock SA with border, RiteFix, StayStrips, the two PrevaDRM variants)?
3. Healogics private-label items: assumed to stay out of a DermaRite-branded app. To confirm.
4. An item-master export (item number, description, size, pack, family, active flag) would replace the on-screen reading and can be refreshed on a schedule.
