import { siteCatalog, type SiteProduct } from './siteCatalog';
import type { Content, Product, WizardRule } from './types';

export type Answers = Record<string, string>;

export function matchingRules(content: Content, answers: Answers): WizardRule[] {
  return content.wizard.rules.filter((rule) =>
    Object.entries(rule.when).every(([questionId, optionId]) => answers[questionId] === optionId),
  );
}

/** Approved results, split like the current app: best matches first, then others. */
export function recommendedProducts(content: Content, answers: Answers): { best: Product[]; other: Product[] } {
  const rules = matchingRules(content, answers);
  const best = new Set(rules.filter((rule) => rule.tier !== 'other').flatMap((rule) => rule.productIds));
  const other = new Set(
    rules.filter((rule) => rule.tier === 'other').flatMap((rule) => rule.productIds).filter((id) => !best.has(id)),
  );
  return {
    best: content.products.filter((product) => best.has(product.id)),
    other: content.products.filter((product) => other.has(product.id)),
  };
}

// Draft preview only, for DermaRite's review of the new app. It is not a selection rule.
// It lists products whose page on dermaritemedical.com names the chosen wound type under indications.
// The real results come from rules that DermaRite's clinical owner supplies and approves.
const woundTypePatterns: Record<string, RegExp> = {
  'pressure-ulcer': /pressure (ulcer|injur)/i,
  'partial-thickness': /partial[- ]thickness/i,
  'full-thickness': /full[- ]thickness/i,
  'skin-tear': /skin tear/i,
  'venous-leg-ulcer': /venous|leg ulcer/i,
};

export function siteIndicationMatches(woundTypeId: string | undefined): SiteProduct[] {
  const pattern = woundTypeId ? woundTypePatterns[woundTypeId] : undefined;
  if (!pattern) return [];
  return siteCatalog.products.filter((product) =>
    pattern.test([product.indicationsIntro, ...product.indications].join(' ')),
  );
}
