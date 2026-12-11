// Colours sampled from screenshots of dermaritemedical.com and the 2026 catalog on 11 December 2026.
// They are pixel samples, not an official brand guide. See docs/design-language.md.
export const brand = {
  /** Logo, headline accent and icons on the site. Too light for text on white (2.5:1). */
  teal: '#00B5CC',
  /** Banner teal on the site. */
  tealDeep: '#0798B1',
  /** Buttons, navigation bar and banners on the site. White text on it reads at 5.0:1. */
  purple: '#7D6696',
  /** Dark tone of the logo. */
  ink: '#231F20',
  /** Page background on the site. */
  page: '#F6F8F9',
  /** Search field background on the site. */
  field: '#EEF2F4',
  /** Section colours in the 2026 catalog. */
  catalogWoundCare: '#00ADCB',
  catalogWoundCareTint: '#CCE9F1',
  catalogSkinCare: '#BF8DC0',
  catalogSkinCareTint: '#EDE2F0',
  catalogNutrition: '#B4344D',
};

export const theme = {
  primary: brand.purple,
  accent: brand.teal,
  background: brand.page,
  surface: '#FFFFFF',
  text: brand.ink,
  /** Derived for readable secondary text (5.1:1 on the page background). The site's own grey is #7F7F7F. */
  muted: '#5F6B73',
  border: '#DCE3E7',
  field: brand.field,
};

/** Colour of each product line, following the 2026 catalog's section colours. */
export const lineColors: Record<string, { solid: string; tint: string }> = {
  'wound-care': { solid: brand.catalogWoundCare, tint: brand.catalogWoundCareTint },
  'prevadrm-skin-care': { solid: brand.catalogSkinCare, tint: brand.catalogSkinCareTint },
  'medical-foods': { solid: brand.catalogNutrition, tint: '#F3DDE2' },
};
