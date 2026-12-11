// Content model for the selection guide.
// All clinical content (products, wizard questions, rules) comes from DermaRite
// and must be approved by their clinical owner before it ships. Nothing here is invented.

export type Category = {
  id: string;
  name: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  /** Text supplied and approved by DermaRite. */
  description?: string;
  /** File name inside content/images, supplied by DermaRite. */
  image?: string;
  /** Item numbers, sizes or other fields from DermaRite's product list. */
  attributes?: Record<string, string>;
};

export type WizardOption = {
  id: string;
  label: string;
};

export type WizardQuestion = {
  id: string;
  title: string;
  options: WizardOption[];
};

/** A rule matches when every listed answer equals the user's answer. */
export type WizardRule = {
  id: string;
  when: Record<string, string>;
  productIds: string[];
  /** Usage note supplied and approved by DermaRite. */
  note?: string;
};

export type Content = {
  /** Version of the content file, so the product list can change without a store release. */
  contentVersion: string;
  /** Who approved this content on DermaRite's clinical side, and when. Empty means not approved. */
  approvedBy?: string;
  approvedOn?: string;
  disclaimer: string;
  categories: Category[];
  products: Product[];
  wizard: {
    questions: WizardQuestion[];
    rules: WizardRule[];
  };
};
