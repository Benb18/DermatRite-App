import type { Content, Product, WizardRule } from './types';

export type Answers = Record<string, string>;

export function matchingRules(content: Content, answers: Answers): WizardRule[] {
  return content.wizard.rules.filter((rule) =>
    Object.entries(rule.when).every(([questionId, optionId]) => answers[questionId] === optionId),
  );
}

export function recommendedProducts(content: Content, answers: Answers): Product[] {
  const ids = new Set(matchingRules(content, answers).flatMap((rule) => rule.productIds));
  return content.products.filter((product) => ids.has(product.id));
}
