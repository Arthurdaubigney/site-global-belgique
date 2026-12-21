import type { MetadataRoute } from 'next';
import { CITIES } from '@/lib/cities';
import { GUIDES } from '@/lib/guides';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

const PAGES = [
  ['/', 1],
  ['/expertise-estimation/', 0.9],
  ['/rachat-succession/', 0.9],
  ['/fourrures/', 0.9],
  ['/bijoux-anciens/', 0.9],
  ['/collections/', 0.8],
  ['/estimation-antiquites/', 0.8],
  ['/guides/', 0.7],
  ['/bruxelles/', 0.8],
  ['/wallonie/', 0.8],
  ['/flandre/', 0.8],
  ['/la-maison/', 0.6],
  ['/contact/', 0.9],
  ['/mentions-legales/', 0.2],
  ['/politique-de-confidentialite/', 0.2],
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const dyn: [string, number][] = [
    ...CITIES.map((c): [string, number] => [`/estimation-antiquites/${c.slug}/`, 0.6]),
    ...GUIDES.map((g): [string, number] => [`/guides/${g.slug}/`, 0.5]),
  ];
  return [...PAGES, ...dyn].map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'monthly',
    priority,
  }));
}
