import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { getGitLastModified, getEntryFilepath } from '../utils/getLastModified';

// Build-time manifest: maps every URL whose content lives outside its
// src/pages file to that source file's git last-commit date (YYYY-MM-DD). Static .astro pages are resolved
// separately by scripts/inject-sitemap-lastmod.mjs (URL → src/pages file).
//
// This endpoint exists only to surface content-collection file paths to the
// post-build step. The emitted dist/sitemap-lastmod.json is consumed and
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

  // /lokale-seo-schweiz/ is a static .astro page, but its body lives in the
  // service-hub markdown entry — date it by that file, not the template.
  const localSeoHub = await getEntry('serviceHubs', 'local-seo-consulting--ch-de');
  if (localSeoHub) add('/lokale-seo-schweiz/', getEntryFilepath(localSeoHub));

  return new Response(JSON.stringify(map), { headers: { 'content-type': 'application/json' } });
};
