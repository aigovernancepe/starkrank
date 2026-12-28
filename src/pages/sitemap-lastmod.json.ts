import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getGitLastModified, getEntryFilepath } from '../utils/getLastModified';
import { getSpokePath } from '../data/service-slugs';

// Build-time manifest: maps every CONTENT/dynamic-route URL to its source
// file's git last-commit date (YYYY-MM-DD). Static .astro pages are resolved
// separately by scripts/inject-sitemap-lastmod.mjs (URL → src/pages file).
//
// This endpoint exists only to surface getCollection() + the canonical slug
// helpers (getSpokePath, urlSlug) to the post-build step, so we never have to
// re-derive routing. The emitted dist/sitemap-lastmod.json is consumed and
// then deleted by the post-build script, and is excluded from the sitemap.

const SITE = 'https://starkrank.com';

function iso(d: Date | null): string {
  return (d ?? new Date()).toISOString().split('T')[0];
}

export const GET: APIRoute = async () => {
  const map: Record<string, string> = {};
  const add = (path: string, file: string | undefined) => {
    if (!file) return;
    map[`${SITE}${path}`] = iso(getGitLastModified(file));
  };

  // Single locale (CH-DE at root) since the CH-only trim.
  // Blog posts: /blog/{id}/
  for (const post of await getCollection('blog', (p) => p.data.locale === 'ch-de')) {
    add(`/blog/${post.id}/`, getEntryFilepath(post));
  }

  // Service hubs: /services/{urlSlug ?? serviceSlug}/
  for (const hub of await getCollection('serviceHubs', (h) => h.data.locale === 'ch-de')) {
    add(`/services/${hub.data.urlSlug ?? hub.data.serviceSlug}/`, getEntryFilepath(hub));
  }

  // City hubs: /agentur-{citySlug}/
  for (const hub of await getCollection('cityHubs', (h) => h.data.locale === 'ch-de')) {
    add(`/agentur-${hub.data.citySlug}/`, getEntryFilepath(hub));
  }

  // City spokes: generated from cities × city.services, slug via getSpokePath.
  // Date prefers the spoke entry; falls back to the city config that drives the page.
  const spokes = await getCollection('spokes');
  for (const city of await getCollection('cities', (c) => c.data.locale === 'ch-de')) {
    for (const serviceSlug of city.data.services) {
      const spokeSlug = getSpokePath(serviceSlug, city.data.citySlug, 'ch-de');
      const spoke = spokes.find(
        (s) => s.data.serviceSlug === serviceSlug && s.data.citySlug === city.data.citySlug && s.data.locale === 'ch-de',
      );
      add(`/${spokeSlug}/`, getEntryFilepath(spoke ?? city));
    }
  }

  return new Response(JSON.stringify(map), { headers: { 'content-type': 'application/json' } });
};
