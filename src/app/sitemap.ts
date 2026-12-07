import type { MetadataRoute } from 'next';
import { caseStudies } from '@/data/caseStudies';
import { siteConfig } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteConfig.url}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...caseStudies
      .filter((study) => !study.draft)
      .map((study) => ({
        url: `${siteConfig.url}/work/${study.slug}`,
        lastModified: new Date(),
        changeFrequency: 'yearly' as const,
        priority: 0.8,
      })),
  ];
}
