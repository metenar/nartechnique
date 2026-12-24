import { MetadataRoute } from 'next';
import { cities } from '@/data/cityPages';

const serviceSlugPart: Record<string, string> = {
  appliance: 'appliance-installation', water: 'water-filter-installation',
  faucet: 'faucet-replacement', tv: 'tv-mounting', light: 'light-fixture-installation',
  disposal: 'garbage-disposal-installation', art: 'art-installation', furniture: 'furniture-assembly',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.nartechnique.com';
  
  const services = [
    'tv-mounting-san-mateo',
    'ceiling-fan-installation-san-mateo',
    'faucet-replacement-san-mateo',
    'garbage-disposal-installation-san-mateo',
    'light-fixture-installation-san-mateo',
    'toilet-installation-san-mateo',
    'appliance-installation-san-mateo',
    'furniture-assembly-san-mateo',
    'art-installation-san-mateo',
    'water-treatment-installation-san-mateo',
    'window-ac-installation-san-mateo',
    'ceiling-fan-installation-burlingame',
    'smart-home-installation-san-mateo',
    'garbage-disposal-installation-burlingame',
    'appliance-installation-burlingame'
  ];

  const serviceUrls: MetadataRoute.Sitemap = services.map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/gallery`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    ...serviceUrls,
    ...cities.flatMap((city) => [
      { url: `${baseUrl}/areas/${city.slug}`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
      ...city.combos.map((combo) => ({
        url: `${baseUrl}/areas/${serviceSlugPart[combo.service]}-${city.slug}`,
        lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8,
      })),
    ]),
  ];
}
