import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/Button/Button';
import { cities, cityBySlug, services } from '@/data/cityPages';
import styles from './page.module.css';

// Slugs: "<city>" (hub) and "<service>-<city>" for the combos in cityPages.ts,
// e.g. /areas/san-jose and /areas/water-filter... -> service keys are short
// (appliance, water, faucet, tv, light, disposal, art, furniture).
const serviceSlugPart: Record<string, string> = {
  appliance: 'appliance-installation',
  water: 'water-filter-installation',
  faucet: 'faucet-replacement',
  tv: 'tv-mounting',
  light: 'light-fixture-installation',
  disposal: 'garbage-disposal-installation',
  art: 'art-installation',
  furniture: 'furniture-assembly',
};

interface Parsed { citySlug: string; serviceKey?: string }

function parseSlug(slug: string): Parsed | null {
  if (cityBySlug[slug]) return { citySlug: slug };
  for (const city of cities) {
    if (!slug.endsWith(`-${city.slug}`)) continue;
    const part = slug.slice(0, -(city.slug.length + 1));
    const key = Object.keys(serviceSlugPart).find((k) => serviceSlugPart[k] === part);
    if (key && city.combos.some((c) => c.service === key)) {
      return { citySlug: city.slug, serviceKey: key };
    }
  }
  return null;
}

export function comboSlug(serviceKey: string, citySlug: string) {
  return `${serviceSlugPart[serviceKey]}-${citySlug}`;
}

export function generateStaticParams() {
  const params: { slug: string }[] = [];
  for (const city of cities) {
    params.push({ slug: city.slug });
    for (const combo of city.combos) params.push({ slug: comboSlug(combo.service, city.slug) });
  }
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) return { title: 'Not Found' };
  const city = cityBySlug[parsed.citySlug];
  if (parsed.serviceKey) {
    const svc = services[parsed.serviceKey];
    return {
      title: `${svc.name} in ${city.name} | Nar Technique`,
      description: `${svc.name} in ${city.name}, CA. ${svc.price}. 5.0 on Thumbtack, 500+ reviews. Call or text (650) 740-9472 for a firm quote.`,
      alternates: { canonical: `/areas/${slug}` },
    };
  }
  return {
    title: `Handyman & Installation Services in ${city.name} | Nar Technique`,
    description: `Handyman and installation services in ${city.name}, CA: appliance, water filter, faucet, TV mounting and more, with published starting prices. Call or text (650) 740-9472.`,
    alternates: { canonical: `/areas/${slug}` },
  };
}

function TrustStrip() {
  return (
    <div className={styles.trustStrip}>
      <span className={styles.trustPart}>
        <span className={styles.trustStars} aria-hidden="true">★★★★★</span>
        <span>5.0 on Thumbtack · 500+ reviews ·</span>
      </span>
      <span className={styles.trustPart}><span>700+ completed jobs</span></span>
    </div>
  );
}

function Sidebar({ heading }: { heading: string }) {
  return (
    <div className={styles.sidebar}>
      <h3>{heading}</h3>
      <p style={{ marginBottom: '1.5rem', color: 'var(--color-text-muted)' }}>
        Text photos of the job for a firm price — no obligation, and no travel surcharge.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Button href="tel:6507409472" fullWidth>Call: (650) 740-9472</Button>
        <Button href="sms:6507409472" variant="outline" fullWidth>Text Us Photos</Button>
      </div>
    </div>
  );
}

function PriceTable({ citySlug }: { citySlug: string }) {
  const city = cityBySlug[citySlug];
  return (
    <table className={styles.priceTable}>
      <tbody>
        {Object.values(services).map((svc) => {
          const hasCombo = city.combos.some((c) => c.service === svc.key);
          const href = hasCombo ? `/areas/${comboSlug(svc.key, citySlug)}` : `/services/${svc.existingSlug}`;
          return (
            <tr key={svc.key}>
              <td><Link href={href}>{svc.name}</Link></td>
              <td>{svc.price}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const parsed = parseSlug(slug);
  if (!parsed) notFound();
  const city = cityBySlug[parsed.citySlug];
  const svc = parsed.serviceKey ? services[parsed.serviceKey] : null;
  const combo = parsed.serviceKey ? city.combos.find((c) => c.service === parsed.serviceKey) : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: svc ? `${svc.name} in ${city.name}` : `Handyman & Installation Services in ${city.name}`,
    areaServed: { '@type': 'City', name: city.name, address: { '@type': 'PostalAddress', addressRegion: 'CA', addressCountry: 'US' } },
    provider: {
      '@type': 'LocalBusiness',
      name: 'Nar Technique',
      telephone: '+1-650-740-9472',
      url: 'https://www.nartechnique.com',
      address: { '@type': 'PostalAddress', addressLocality: 'Burlingame', addressRegion: 'CA', addressCountry: 'US' },
    },
  };

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={styles.header}>
        <h1 className={styles.title}>
          {svc ? `${svc.name} in ${city.name}` : `Handyman & Installation Services in ${city.name}`}
        </h1>
        <p className={styles.subtitle}>
          {svc
            ? `${svc.detail}`
            : `Appliance, water filter, faucet, TV mounting, lighting and more — installed cleanly in ${city.name} homes, with starting prices published up front.`}
        </p>
        {svc && <p className={styles.priceLine}>{svc.price}</p>}
        <TrustStrip />
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          {svc && combo ? (
            <>
              <h2>{svc.name} in {city.name}: what to know</h2>
              <p>{combo.localNote}</p>
              <p>{city.housingNote}</p>
              <p>
                More about this service:{' '}
                <Link href={`/services/${svc.existingSlug}`}>{svc.name} details, FAQs and product recommendations</Link>.
                {' '}See everything we do in <Link href={`/areas/${city.slug}`}>{city.name}</Link> below.
              </p>
            </>
          ) : (
            <>
              <h2>Working in {city.name}</h2>
              <p>{city.intro}</p>
              <p>{city.housingNote}</p>
            </>
          )}

          <h2>Starting prices in {city.name}</h2>
          <PriceTable citySlug={city.slug} />
          <p>Final price depends on the job, not the zip code — there is no travel surcharge for {city.name}. Text photos to (650) 740-9472 for a firm quote before we come out.</p>

          <div className={styles.areasSection}>
            <h2>Neighborhoods we serve in {city.name}</h2>
            <ul>
              {city.neighborhoods.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>

          <div className={styles.faqSection}>
            <h2>Frequently Asked Questions</h2>
            {city.faqs.map((faq) => (
              <div key={faq.q} className={styles.faqItem}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>

          <h2>Nearby areas</h2>
          <ul className={styles.linkList}>
            {city.nearby.map((n) => (
              <li key={n}><Link href={`/areas/${n}`}>Handyman services in {cityBySlug[n].name}</Link></li>
            ))}
          </ul>
        </div>

        <Sidebar heading={svc ? `Ready to book ${svc.name.toLowerCase()} in ${city.name}?` : `Need a handyman in ${city.name}?`} />
      </div>
    </div>
  );
}
