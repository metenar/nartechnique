import styles from './RecommendedProducts.module.css';

export interface RecommendedTier {
  label: string;
  name: string;
  note: string;
  url: string;
  image?: string;
}

export interface RecommendedExtra {
  name: string;
  note: string;
  url: string;
  image?: string;
}

export interface RecommendedExtraGroup {
  title?: string;
  intro?: string;
  items: RecommendedExtra[];
}

export interface RecommendedData {
  heading?: string;
  intro?: string;
  tiers?: RecommendedTier[];
  note?: string;
  extrasTitle?: string;
  extrasIntro?: string;
  extras?: RecommendedExtra[];
  extrasGroups?: RecommendedExtraGroup[];
}

const DEFAULT_HEADING = 'Not Sure What to Buy? Here Are Some Options by Budget';
const DEFAULT_INTRO =
  "Customers often ask me which product to buy before their appointment. These are examples I see and install regularly — grouped by budget to make comparing easier. You don't have to buy from these links; any similar product works, and I'm happy to install whatever you choose.";

function ExtraGroup({ title, intro, items }: RecommendedExtraGroup) {
  return (
    <div className={styles.extras}>
      {title && <h3>{title}</h3>}
      {intro && <p className={styles.extrasIntro}>{intro}</p>}
      <ul className={styles.extrasList}>
        {items.map((item) => (
          <li key={item.name} className={styles.extraItem}>
            {item.image && (
              <a
                href={item.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className={styles.extraThumbLink}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.name} loading="lazy" className={styles.extraThumb} />
              </a>
            )}
            <div className={styles.extraText}>
              <strong>{item.name}</strong>
              <p>{item.note}</p>
            </div>
            <a
              className={styles.extraLink}
              href={item.url}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
            >
              View on Amazon
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function RecommendedProducts({ data }: { data: RecommendedData }) {
  const intro = data.intro ?? (data.tiers ? DEFAULT_INTRO : undefined);

  return (
    <section className={styles.section}>
      <h2>{data.heading ?? DEFAULT_HEADING}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}

      {data.tiers && data.tiers.length > 0 && (
        <div className={styles.grid}>
          {data.tiers.map((tier) => (
            <div key={tier.label} className={styles.card}>
              {tier.image && (
                <a
                  href={tier.url}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className={styles.cardImageLink}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={tier.image} alt={tier.name} loading="lazy" className={styles.cardImage} />
                </a>
              )}
              <span className={styles.label}>{tier.label}</span>
              <h3>{tier.name}</h3>
              <p>{tier.note}</p>
              <a
                className={styles.button}
                href={tier.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
              >
                View on Amazon
              </a>
            </div>
          ))}
        </div>
      )}

      {data.note && <p className={styles.note}>{data.note}</p>}

      {data.extras && data.extras.length > 0 && (
        <ExtraGroup title={data.extrasTitle} intro={data.extrasIntro} items={data.extras} />
      )}

      {data.extrasGroups?.map((group, index) => (
        <ExtraGroup key={index} {...group} />
      ))}

      <p className={styles.disclosure}>
        Disclosure: Some links above are affiliate links. If you buy through them, I may earn a
        small commission at no extra cost to you. Prices and availability change — check the product
        page for current details.
      </p>
    </section>
  );
}
