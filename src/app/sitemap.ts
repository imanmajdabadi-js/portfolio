import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const languages = {
    ...Object.fromEntries(locales.map((l) => [l, `${base}/${l}`])),
    'x-default': `${base}/en`,
  };
  const lastModified = new Date();
  return locales.map((l) => ({
    url: `${base}/${l}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 1,
    alternates: { languages },
  }));
}
