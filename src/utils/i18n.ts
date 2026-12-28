import { localeConfig, defaultLocale, type Locale } from '../data/locales';
import { chde } from './translations/ch-de';

const translations: Record<Locale, Record<string, string>> = {
  'ch-de': chde,
};

/**
 * The site has a single locale (CH-DE at root) since the CH-only trim
 * (2026-12). Kept as a function so callers stay unchanged.
 */
export function getCurrentLocale(_url: URL): Locale {
  return 'ch-de';
}

/**
 * Simple translation lookup.
 */
export function t(key: string, locale: Locale = defaultLocale): string {
  return translations[locale]?.[key] ?? translations[defaultLocale][key] ?? key;
}

/**
 * Translation with variable interpolation. Replaces {varName} placeholders.
 */
export function tf(key: string, vars: Record<string, string>, locale: Locale = defaultLocale): string {
  let result = t(key, locale);
  for (const [k, v] of Object.entries(vars)) {
    result = result.replaceAll(`{${k}}`, v);
  }
  return result;
}

/**
 * Get the lang attribute value for a locale.
 */
export function getLangAttribute(locale: Locale): string {
  return localeConfig[locale].lang;
}

/**
 * hreflang alternates. The site has a single locale (de-CH) since the CH-only
 * trim, so there is no cross-locale cluster to declare and no x-default.
 */
export function getHreflangAlternates(
  _pathname: string,
  _site: string
): Array<{ hreflang: string; href: string }> {
  return [];
}
