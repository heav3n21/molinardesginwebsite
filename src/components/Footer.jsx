import React from 'react'
import MolinarLogo from './MolinarLogo'
import { FOOTER_NAV, SOCIAL_LINKS, CONTACT_INFO } from '../data/siteData'
import { scrollToSection } from '../utils/scrollTo'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()

  const handleLinkClick = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      scrollToSection(href.replace('#', ''), 64)
    }
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <MolinarLogo size={24} color="#F7F5F1" />
          <p className={styles.tagline}>
            Design-build excellence across<br />Los Angeles County since 2015.
          </p>
          <div className={styles.socialRow} aria-label="Social media links">
            {SOCIAL_LINKS.map(({ label, href, symbol }) => (
              <a
                key={label}
                href={href}
                className={styles.socialIcon}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {symbol}
              </a>
            ))}
          </div>
        </div>

        {/* Services column */}
        <div className={styles.navCol}>
          <span className={styles.colLabel}>Services</span>
          {FOOTER_NAV.services.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={styles.footerLink}
              onClick={(e) => handleLinkClick(e, href)}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Company column */}
        <div className={styles.navCol}>
          <span className={styles.colLabel}>Company</span>
          {FOOTER_NAV.company.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={styles.footerLink}
              onClick={(e) => handleLinkClick(e, href)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <p className={styles.copy}>
          © {year} Molinar Design Inc. All rights reserved.
        </p>
        <p className={styles.license}>
          General Contractor License #1024641 &nbsp;·&nbsp;
          1132 Spence St, Los Angeles, CA 90023
        </p>
      </div>
    </footer>
  )
}
