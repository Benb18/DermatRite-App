// Builds content/site-catalog.draft.json from the product pages saved under content/source.
// Run: node scripts/build-site-catalog.mjs
// The output is a DRAFT copied from the public site. It is not approved for use in the app.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const readOn = '2026-12-11';
const sourceDir = join('content', 'source', 'dermaritemedical.com', readOn, 'products');
const outFile = join('content', 'site-catalog.draft.json');

// Invisible C1 control characters (seen in two source pages) are removed; nothing else is corrected.
const clean = (value) =>
  typeof value === 'string'
    ? value.replace(/[\u0080-\u009f]/g, '').replace(/ {2,}/g, ' ')
    : Array.isArray(value)
      ? value.map(clean)
      : value && typeof value === 'object'
        ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)]))
        : value;

const slugify = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const lines = [];
const subcategories = [];
const products = [];

for (const file of readdirSync(sourceDir).filter((name) => name.endsWith('.json')).sort()) {
  const page = clean(JSON.parse(readFileSync(join(sourceDir, file), 'utf8')));
  const lineId = slugify(page.category);
  if (!lines.some((line) => line.id === lineId)) lines.push({ id: lineId, name: page.category });

  let subcategoryId = null;
  if (page.subcategory) {
    subcategoryId = slugify(page.subcategory);
    if (!subcategories.some((sub) => sub.id === subcategoryId)) {
      subcategories.push({ id: subcategoryId, lineId, name: page.subcategory, sourceUrl: page.subcategory_url });
    }
  }

  products.push({
    id: page.slug,
    lineId,
    subcategoryId,
    name: page.name,
    shortName: page.breadcrumb[page.breadcrumb.length - 1],
    sourceUrl: page.url,
    description: page.description,
    sizesColumns: page.sizes_columns,
    sizes: page.sizes,
    keyBenefits: page.key_benefits,
    indicationsIntro: page.indications_intro,
    indications: page.indications,
    otherSections: page.other_sections,
    downloads: page.downloads,
    sourceNotes: page.notes,
  });
}

const lineOrder = ['wound-care', 'prevadrm-skin-care', 'medical-foods'];
lines.sort((a, b) => lineOrder.indexOf(a.id) - lineOrder.indexOf(b.id));
subcategories.sort((a, b) => a.name.localeCompare(b.name));
products.sort((a, b) => a.shortName.localeCompare(b.shortName));

const catalog = {
  source: 'https://dermaritemedical.com',
  readOn,
  status: 'draft',
  statusNote:
    'Copied as published on the public DermaRite Medical site. Not reviewed or approved by DermaRite for use in the app. Invisible control characters were removed; typos and inconsistencies in the source are kept as found. See docs/site-research.md.',
  lines,
  subcategories,
  products,
};

writeFileSync(outFile, JSON.stringify(catalog, null, 2) + '\n');
console.log(`${lines.length} lines, ${subcategories.length} subcategories, ${products.length} products -> ${outFile}`);
