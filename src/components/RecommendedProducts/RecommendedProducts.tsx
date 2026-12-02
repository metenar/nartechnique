import styles from './RecommendedProducts.module.css';

export interface RecommendedTier {
  label: string;
  name: string;
  note: string;
  url: string;
}

export interface RecommendedExtra {
  name: string;
  note: string;
  url: string;
}

export interface RecommendedData {
  tiers: RecommendedTier[];
  note?: string;
  extrasTitle?: string;
  extrasIntro?: string;
  extras?: RecommendedExtra[];
}

export function RecommendedProducts({ data }: { data: RecommendedData }) {
  return (
    <section className={styles.section}>
      <h2>Not Sure What to Buy? Here Are Some Options by Budget</h2>
      <p className={styles.intro}>
        Customers often ask me which product to buy before their appointment. These are examples I
        see and install regularly — grouped by budget to make comparing easier. You don&apos;t have
        to buy from these links; any similar product works, and I&apos;m happy to install whatever
        you choose.
      </p>

      <div className={styles.grid}>
        {data.tiers.map((tier) => (
          <div key={tier.label} className={styles.card}>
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

      {data.note && <p className={styles.note}>{data.note}</p>}

      {data.extras && data.extras.length > 0 && (
        <div className={styles.extras}>
          {data.extrasTitle && <h3>{data.extrasTitle}</h3>}
          {data.extrasIntro && <p className={styles.extrasIntro}>{data.extrasIntro}</p>}
          <ul className={styles.extrasList}>
            {data.extras.map((item) => (
              <li key={item.name} className={styles.extraItem}>
                <div>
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
      )}

      <p className={styles.disclosure}>
        Disclosure: Some links above are affiliate links. If you buy through them, I may earn a
        small commission at no extra cost to you. Prices and availability change — check the product
        page for current details.
      </p>
    </section>
  );
}
