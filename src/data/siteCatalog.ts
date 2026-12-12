// Draft catalog copied from the public DermaRite Medical site (see content/site-catalog.draft.json).
// It is shown in the app only with a visible draft notice until DermaRite approves it.
import raw from '../../content/site-catalog.draft.json';

export type SiteLine = { id: string; name: string };

export type SiteSubcategory = { id: string; lineId: string; name: string; sourceUrl: string };

export type SiteSection = { heading: string; paragraphs?: string[]; items?: string[] };

export type SiteDownload = { label: string; url: string };

/** A product photo as published on the site. Address only; the file is not bundled yet. */
export type SiteImage = { src: string; alt: string };

export type SiteProduct = {
  id: string;
  lineId: string;
  subcategoryId: string | null;
  /** Full product name as in the page heading. */
  name: string;
  /** Short brand name as in the site's breadcrumb. */
  shortName: string;
  sourceUrl: string;
  description: string[];
  sizesColumns: string[];
  /** One row per size, cells in the order of sizesColumns. */
  sizes: string[][];
  keyBenefits: string[];
  indicationsIntro: string;
  indications: string[];
  otherSections: SiteSection[];
  downloads: SiteDownload[];
  /** Oddities noticed in the source page that DermaRite should review. */
  sourceNotes: string;
  /** Gallery photos in the site's order. Empty when none were collected. */
  images: SiteImage[];
};

export type SiteCatalog = {
  source: string;
  readOn: string;
  status: 'draft' | 'approved';
  statusNote: string;
  /** Where the image addresses came from and what still needs confirming. */
  imagesNote?: string;
  lines: SiteLine[];
  subcategories: SiteSubcategory[];
  products: SiteProduct[];
};

export const siteCatalog = raw as SiteCatalog;

export type CatalogGroup = { id: string; lineId: string; name: string; products: SiteProduct[] };

/** Groups for the browse list: each wound care subcategory, then each line without subcategories. */
export function catalogGroups(catalog: SiteCatalog = siteCatalog): CatalogGroup[] {
  const groups: CatalogGroup[] = [];
  for (const line of catalog.lines) {
    const subs = catalog.subcategories.filter((sub) => sub.lineId === line.id);
    for (const sub of subs) {
      groups.push({
        id: sub.id,
        lineId: line.id,
        name: sub.name,
        products: catalog.products.filter((product) => product.subcategoryId === sub.id),
      });
    }
    const loose = catalog.products.filter((product) => product.lineId === line.id && !product.subcategoryId);
    if (loose.length > 0) groups.push({ id: line.id, lineId: line.id, name: line.name, products: loose });
  }
  return groups;
}
