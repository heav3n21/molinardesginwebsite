import React, { useState } from 'react'
import MolinarLogo from './MolinarLogo'
import { NAV_LINKS } from '../data/siteData'
import { useScrolled } from '../hooks/useScrolled'
import { scrollToSection } from '../utils/scrollTo'
import styles from './Navbar.module.css'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled(40)

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    scrollToSection(id, 64)
    setMenuOpen(false)
  }

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        {/* Logo */}
        <a
          href="#hero"
          className={styles.logoLink}
          onClick={(e) => handleNavClick(e, '#hero')}
          aria-label="Molinar Design — back to top"
        >
          <MolinarLogo size={26} color="#F7F5F1" />
        </a>

        {/* Desktop nav links */}
        <nav aria-label="Main navigation">
          <ul className={styles.navLinks}>
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className={styles.navLink}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <button
          className={styles.ctaBtn}
          onClick={() => scrollToSection('contact', 64)}
        >
          Free Consultation
        </button>

        {/* Mobile hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {/* Mobile full-screen menu */}
      <div
        className={`${styles.mobileMenu} ${menuOpen ? styles.menuOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={styles.mobileLink}
              onClick={(e) => handleNavClick(e, href)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          className={styles.mobileCta}
          onClick={() => { scrollToSection('contact', 64); setMenuOpen(false) }}
          tabIndex={menuOpen ? 0 : -1}
        >
          Free Consultation
        </button>
      </div>
    </>
  )
}
