import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/knowledge-graph';
import { siteContent } from '@/lib/site-content';

export default function sitemap(): MetadataRoute.Sitemap {
  if (process.env.PREVIEW_MODE === 'true') return [];

  return siteContent.map((item) => ({
    url: absoluteUrl(item.path),
    // Omit unknown dates instead of dating every page to the last release.
    ...(item.updatedAt && { lastModified: item.updatedAt }),
  }));
}
