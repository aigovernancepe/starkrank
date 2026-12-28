/**
 * Site navigation — CH-only site since the 2026-12 trim.
 *
 * One locale (de-CH) at root, so hrefs are final URLs; no locale mapping.
 */

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const industryNav: NavItem[] = [
  { label: 'SEO für Ärzte', href: '/seo-fuer-aerzte/' },
  { label: 'SEO für Zahnärzte', href: '/seo-fuer-zahnaerzte/' },
  { label: 'SEO für Praxisgründer', href: '/seo-fuer-praxisgruender/' },
  { label: 'SEO für Anwälte', href: '/seo-fuer-anwaelte/' },
  { label: 'SEO für Notare', href: '/seo-fuer-notare/' },
  { label: 'SEO für Vermögensverwalter', href: '/seo-fuer-vermoegensverwalter/' },
];

export const mainNav: NavItem[] = [
  { label: 'Lokales SEO', href: '/lokale-seo-schweiz/' },
  { label: 'Fallstudien', href: '/fallstudien/' },
  { label: 'Branchen', href: '/seo-fuer-aerzte/', children: industryNav },
  { label: 'Preise', href: '/preise/' },
  { label: 'Über uns', href: '/ueber-uns/' },
  { label: 'Kontakt', href: '/kontakt/' },
];

export const footerNav = {
  service: [
    { label: 'Lokales SEO Schweiz', href: '/lokale-seo-schweiz/' },
    { label: 'Preise', href: '/preise/' },
  ],
  industries: industryNav,
  company: [
    { label: 'Fallstudien', href: '/fallstudien/' },
    { label: 'Über uns', href: '/ueber-uns/' },
    { label: 'Kontakt', href: '/kontakt/' },
  ],
};

export const primaryCta: NavItem = { label: 'Kostenloses Erstgespräch', href: '/kontakt/' };
