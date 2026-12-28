import type { MetadataRoute } from 'next';
import { buildCanonicalUrl } from '@/lib/seo';
import { ALL_SITEMAP_PATHS, LAST_UPDATED_ISO } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_SITEMAP_PATHS.map((path) => {
    let priority = 0.7;
    if (path === '/') priority = 1.0;
    else if (path === '/services/erp-development/') priority = 0.95;
    else if (path.startsWith('/erp-development/')) priority = 0.85;
    else if (path.startsWith('/services/') || path.startsWith('/industries/')) priority = 0.8;
    else if (path.startsWith('/software-development/')) priority = 0.78;
    else if (path === '/privacy/' || path === '/cookies/' || path === '/terms/') priority = 0.3;

    return {
      url: buildCanonicalUrl(path),
      lastModified: new Date(LAST_UPDATED_ISO),
      changeFrequency: path === '/' ? 'weekly' : 'monthly',
      priority,
    };
  });
}
