// Single locale since the CH-only trim (2026-12): the site serves the
// Deutschschweiz in Swiss Standard German at root.
export const localeConfig = {
  'ch-de': {
    label: 'Schweiz',
    lang: 'de-CH',
    hreflang: 'de-CH',
    currency: 'CHF',
    flag: 'CH',
    dir: 'ltr',
  },
} as const;

export type Locale = keyof typeof localeConfig;
export const defaultLocale: Locale = 'ch-de';
export const locales = Object.keys(localeConfig) as Locale[];
