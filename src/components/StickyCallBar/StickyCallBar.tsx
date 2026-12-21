import React from 'react';
import styles from './StickyCallBar.module.css';

export const StickyCallBar = () => {
  return (
    <div className={styles.bar}>
      <a href="tel:+16507409472" className={`${styles.half} ${styles.call}`}>
        Call Now
      </a>
      <a href="sms:+16507409472" className={`${styles.half} ${styles.text}`}>
        Text Photos for Quote
      </a>
    </div>
  );
};
