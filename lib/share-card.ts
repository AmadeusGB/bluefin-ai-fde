import type { Metadata } from 'next';
import { company } from './company';

// Next replaces the full openGraph object when a route has a custom image.
// Title and description inherit the final page metadata.
export function shareCard(
  path: string,
  image: string,
  alt: string,
  type: 'website' | 'article' | 'profile' = 'website',
): Metadata['openGraph'] {
  return {
    url: path,
    type,
    siteName: company.name,
    locale: 'zh_CN',
    images: [{ url: image, alt }],
  };
}
