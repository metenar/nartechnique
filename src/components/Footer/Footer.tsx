import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        <div className={styles.column}>
          <h3>Nar Technique</h3>
          <p>Professional, reliable, and clean handyman and installation services in the Bay Area.</p>
          <p><strong>Call or Text:</strong><br/><a href="tel:6507409472">(650) 740-9472</a></p>
          <div className={styles.socialLinks}>
            <a href="https://instagram.com/nartechnique" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://nextdoor.com/page/nar-technique-burlingame-ca-1/" aria-label="Nextdoor" target="_blank" rel="noopener noreferrer">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            </a>
          </div>
        </div>
        
        <div className={styles.column}>
          <h3>Service Areas</h3>
          <ul className={styles.multiColumnLinks}>
            <li><Link href="/areas/san-mateo">San Mateo</Link></li>
            <li><Link href="/areas/san-jose">San Jose</Link></li>
            <li><Link href="/areas/sunnyvale">Sunnyvale</Link></li>
            <li><Link href="/areas/hillsborough">Hillsborough</Link></li>
            <li><Link href="/areas/foster-city">Foster City</Link></li>
            <li><Link href="/areas/burlingame">Burlingame</Link></li>
            <li><Link href="/areas/belmont">Belmont</Link></li>
            <li><Link href="/areas/redwood-city">Redwood City</Link></li>
            <li><Link href="/areas/san-carlos">San Carlos</Link></li>
            <li><Link href="/areas/palo-alto">Palo Alto</Link></li>
            <li><Link href="/areas/fremont">Fremont</Link></li>
            <li>Newark</li>
            <li>Hayward</li>
            <li>Oakland</li>
            <li><Link href="/areas/san-francisco">San Francisco</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h3>Primary Services</h3>
          <ul className={styles.multiColumnLinks}>
            <li><Link href="/services/tv-mounting-san-mateo">TV Mounting</Link></li>
            <li><Link href="/services/appliance-installation-san-mateo">Appliance Install</Link></li>
            <li><Link href="/services/faucet-replacement-san-mateo">Faucet Replace</Link></li>
            <li><Link href="/services/light-fixture-installation-san-mateo">Lighting Install</Link></li>
            <li><Link href="/services/furniture-assembly-san-mateo">Furniture Assembly</Link></li>
            <li><Link href="/services/art-installation-san-mateo">Art & Mirrors</Link></li>
            <li><Link href="/services/smart-home-installation-san-mateo">Smart Home</Link></li>
            <li><Link href="/services/water-treatment-installation-san-mateo">Water Systems</Link></li>
            <li><Link href="/services/window-ac-installation-san-mateo">AC Installation</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        &copy; {new Date().getFullYear()} Nar Technique. All rights reserved.
        {' · '}
        <Link href="/admin" className={styles.adminLink}>Admin</Link>
      </div>
    </footer>
  );
};
