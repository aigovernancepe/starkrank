import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const faqItem = z.object({
  question: z.string(),
  answer: z.string(),
});

// SERP meta-description budget. Google truncates DE/CH-DE descriptions around
// 155 chars on most viewports. Caught 5 over-length hubs in the Phase 3d audit
// post-write — this lint surfaces them at build-time instead.
const metaDescription = z
  .string()
  .max(155, { message: 'description must be ≤155 chars (SERP meta budget)' });

const serviceHubs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/service-hubs' }),
  schema: z.object({
    serviceSlug: z.string(),
    // Optional keyword-friendly URL slug per locale (Phase 3d). Falls back to
    // serviceSlug if not set. Matches /services/<urlSlug>/ on DE and
    // /services/<urlSlug>/ on CH-DE. See feedback_serp_intent_locale_verification
    // for the rationale (DE bare-keyword SERPs are guide/tool gravity wells;
    // agency hubs need buyer-qualified suffixes).
    urlSlug: z.string().optional(),
    locale: z.literal('ch-de'),
    title: z.string().optional(),
    description: metaDescription,
    heroLede: z.string().optional(),
    faq: z.array(faqItem).optional(),
    updatedDate: z.coerce.date().optional(),
    processTotalTime: z.string().optional(),
    processSteps: z.array(z.object({
      name: z.string(),
      description: z.string(),
      tools: z.array(z.string()).optional(),
    })).optional(),
    schemaAbout: z.array(z.string()).optional(),
    schemaMentions: z.array(z.string()).optional(),
    areaServed: z.array(z.object({
      type: z.enum(['Country', 'AdministrativeArea', 'State', 'City']),
      name: z.string(),
    })).optional(),
    showVerticals: z.boolean().optional(),
  }),
});

// CH-only trim (2026-12): only the local-SEO hub entry remains; it is
// rendered by src/pages/lokale-seo-schweiz.astro.
export const collections = { serviceHubs };
