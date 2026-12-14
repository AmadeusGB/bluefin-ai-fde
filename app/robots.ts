import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/knowledge-graph';

export default function robots(): MetadataRoute.Robots {
  if (process.env.PREVIEW_MODE === 'true') {
    return { rules: { userAgent: '*', disallow: '/' } };
  }

  return {
    rules: {
      // All crawlers share the same boundaries, including named search bots.
      userAgent: [
        '*',
        'Baiduspider',
        'Bytespider',
        'Sogou web spider',
        '360Spider',
        'YisouSpider',
        'Googlebot',
        'Bingbot',
        'OAI-SearchBot',
        'ChatGPT-User',
      ],
      allow: '/',
      disallow: [
        '/operations',
        '/members',
        '/community',
        '/guest',
        '/join',
        '/login',
        '/register',
        '/api/operations',
        '/api/community',
        '/api/diagnostic-applications',
        '/api/funnel-events',
        '/api/health',
      ],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
