import type { MetadataRoute } from 'next';

const baseUrl = 'https://fund-care-two.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '', '/about', '/services', '/calculators', '/insights', '/contact',
    '/book-appointment', '/faq', '/privacy-policy', '/terms', '/disclaimer',
  ];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : 0.7,
  }));
}
