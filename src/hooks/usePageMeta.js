import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * Updates document.title and meta description per route for SEO.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.brandName}`
      : `${siteConfig.brandName} — ${siteConfig.tagline}`;
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}
