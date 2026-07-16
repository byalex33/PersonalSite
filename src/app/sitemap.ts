import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://byalex.gg/',
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: 'https://byalex.gg/contact',
      changeFrequency: 'yearly',
      priority: 0.7,
    },
    {
      url: 'https://byalex.gg/work',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: 'https://byalex.gg/privacy',
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];
}
