import { type Locale, defaultCity } from './locales';
import { getFlatLocaleSlug, getSpokePath, hasLocalizedService } from './service-slugs';

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
  hiddenInLocales?: Locale[];
}

export const mainNav: NavItem[] = [
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Search & AI Intelligence', href: '/services/#search-ai-intelligence' },
      { label: 'Performance Media', href: '/services/#performance-media' },
      { label: 'Digital PR', href: '/services/#authority-pr' },
      { label: 'Content', href: '/services/#content-copywriting' },
      { label: 'Data & Web', href: '/services/#data-web' },
    ],
  },
  {
    label: 'Pricing',
    href: '/preise/seo/',
    hiddenInLocales: ['en'],
  },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const footerNav = {
  pillars: [
    { label: 'Search & AI', href: '/services/#search-ai-intelligence' },
    { label: 'Performance Media', href: '/services/#performance-media' },
    { label: 'Digital PR', href: '/services/#authority-pr' },
    { label: 'Content', href: '/services/#content-copywriting' },
    { label: 'Data & Web', href: '/services/#data-web' },
  ],
  company: [
    { label: 'About', href: '/about/' },
    { label: 'Blog', href: '/blog/' },
    { label: 'Contact', href: '/contact/' },
  ],
  audits: [
    { label: 'Free Google Ads Audit', href: '/free-google-ads-audit/' },
    { label: 'Copywriting Audit', href: '/free-copywriting-audit/' },
    { label: 'Free AI Search Optimization Score', href: '/aiso-score/' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy/' },
    { label: 'Impressum', href: '/impressum/' },
  ],
};

/** Locale-specific overrides for non-service navigation paths. */
const contactPaths: Record<Locale, string> = {
  en: '/en/contact/',
  pe: '/pe/contacto/',
  de: '/kontakt/',
  'ch-de': '/kontakt/',
};

const privacyPaths: Record<Locale, string> = {
  en: '/en/privacy/',
  pe: '/pe/privacidad/',
  de: '/datenschutz/',
  'ch-de': '/datenschutz/',
};

const impressumPaths: Record<string, string> = {
  en: '/en/imprint/',
  de: '/impressum/',
  'ch-de': '/impressum/',
};

const aboutPaths: Record<Locale, string> = {
  en: '/en/about/',
  pe: '/pe/',
  de: '/ueber-uns/',
  'ch-de': '/ueber-uns/',
};

/** Locale-specific lead magnet overrides for footer audits section. */
const auditPaths: Record<Locale, NavItem[]> = {
  en: [
    { label: 'Free AI Search Optimization Score', href: '/en/aiso-score/' },
    { label: 'Free Google Ads Audit', href: '/en/free-google-ads-audit/' },
    { label: 'Free Copywriting Audit', href: '/en/free-copywriting-audit/' },
  ],
  pe: [
    { label: '¿Apareces en Google?', href: '/pe/apareces-en-google/' },
  ],
  de: [
    { label: 'Kostenloser AI Search Optimization Check', href: '/aiso-check/' },
    { label: 'Kostenloser Google Ads Check', href: '/kostenloser-google-ads-check/' },
    { label: 'Kostenloser Copywriting Check', href: '/kostenloser-copywriting-check/' },
  ],
  'ch-de': [
    { label: 'Kostenloser AI Search Optimization Check', href: '/aiso-check/' },
    { label: 'Kostenloser Google Ads Check', href: '/kostenloser-google-ads-check/' },
    { label: 'Kostenloser Copywriting Check', href: '/kostenloser-copywriting-check/' },
  ],
};

/** Get locale-specific audit lead magnets for footer. */
export function getLocalizedAudits(locale: Locale): NavItem[] {
  return auditPaths[locale] ?? auditPaths.en;
}

/**
 * CH-DE service hubs — Phase 3d (2026-04-26).
 * Six greenfield hubs at /services/<urlSlug>/, all using <service>-schweiz
 * keyword pattern (validated against CH SERP buyer-intent in starkrank-v2 briefs).
 */
const chDeServiceHubSlugMap = new Map<string, string>([
  ['technical-web-design', 'webdesign-schweiz'],
  ['performance-web-development', 'webagentur-schweiz'],
  ['technical-seo-audit', 'seo-audit-schweiz'],
  ['google-ads-management', 'google-ads-schweiz'],
  ['local-seo-consulting', 'lokale-seo-schweiz'],
  // Pillar hub: AI Search Optimization → "ai-seo-schweiz" (CH "ai seo" 260/mo +
  // GEO 260/mo, DataForSEO 2026-06-19). Follows the -schweiz CH convention; the
  // DE side uses bare "ai-seo" only because the (now-moot) .ai reservation sat there.
  ['ai-search-optimization', 'ai-seo-schweiz'],
  // urlSlug gleich serviceSlug (keine Keyword-Migration).
  ['google-ads-audit', 'google-ads-audit'],
]);

/**
 * Prefix a root-relative path with the locale's URL namespace.
 * DE is served at root (no prefix); EN at /en/*; CH-DE at /*.
 */
function localePrefixFor(_locale: Locale): string {
  // CH-DE is served at root since the CH-only trim; no locale prefixes remain.
  return '';
}

/**
 * Convert a navigation href (written in canonical EN-slug form) to its
 * locale-aware equivalent. Since the CH-only trim (2026-12) CH-DE is the only
 * live locale and is served at root; the other branches are dead code until
 * the navigation is rewritten.
 */
export function getLocalizedNavHref(href: string, locale: Locale): string {
  // Legal + company pages — explicit per-locale slugs
  if (href === '/impressum/' || href === '/imprint/') return impressumPaths[locale] ?? href;
  if (href === '/contact/') return contactPaths[locale];
  if (href === '/privacy/') return privacyPaths[locale];
  if (href === '/about/') return aboutPaths[locale];

  const prefix = localePrefixFor(locale);

  // Blog index (CH-DE, at root since the CH-only trim).
  if (href === '/blog/') return '/blog/';

// Pricing — DE + CH-DE keep the /preise/seo/ page; hidden in EN nav via
  // hiddenInLocales. PE has no fixed-price page (consultative pricing) — point
  // it at the Spanish pricing guide instead of leaking the German /preise/ URL.
  // Currently a single entry pointing at /preise/seo/; will restructure
  // to a dropdown when /preise/google-ads/ unparks.
  if (href === '/preise/seo/') {
    if (locale === 'ch-de') return '/preise/seo/';
    if (locale === 'pe') return '/pe/blog/precios-seo-peru/';
    return '/preise/seo/';
  }

  // Services hub — PE uses the Spanish slug /pe/servicios/ (the 5-Bausteine hub).
  if (href === '/services/') return locale === 'pe' ? '/pe/servicios/' : `${prefix}/services/`;

  // Services hub anchor links (pillar headers in mega-menu)
  if (href.startsWith('/services/#')) {
    if (locale === 'pe') return `/pe/servicios/${href.slice('/services/'.length)}`;
    return `${prefix}${href}`;
  }

  // Individual service pages → flat locale page first (for non-city-scoped services),
  // DE service hub, else the city spoke in the default city, else fall through to EN cross-locale.
  const serviceMatch = href.match(/^\/services\/([^/]+)\/$/);
  if (serviceMatch) {
    const serviceSlug = serviceMatch[1];

    // EN locale: services live at /en/services/{slug}/
    if (locale === 'en') return `/en${href}`;


    // CH-DE locale: services with a CH-DE hub (Phase 3d, 6 services) go to their
    // /services/<urlSlug>/ page. Other CH-DE services fall through to the
    // city-spoke fallback.
    if (locale === 'ch-de' && chDeServiceHubSlugMap.has(serviceSlug)) {
      return `/services/${chDeServiceHubSlugMap.get(serviceSlug)}/`;
    }

    const flatSlug = getFlatLocaleSlug(serviceSlug, locale);
    if (flatSlug !== null) {
      return `${prefix}/${flatSlug}/`;
    }
    // No CH page for this service (EN catalog is retired) → services hub.
    if (!hasLocalizedService(serviceSlug, locale)) {
      return '/services/';
    }
    const city = defaultCity[locale];
    const spokePath = getSpokePath(serviceSlug, city, locale);
    return `${prefix}/${spokePath}/`;
  }

  // Fallthrough: generic localization by prefix
  return `${prefix}${href}`;
}
