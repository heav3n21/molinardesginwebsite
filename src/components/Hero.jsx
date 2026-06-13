import React from 'react'
import { scrollToSection } from '../utils/scrollTo'
import styles from './Hero.module.css'

function HeroRooflines() {
  return (
    <svg
      className={styles.rooflineSvg}
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Primary roofline */}
      <polyline
        className={styles.drawLine}
        points="0,480 120,220 380,60 640,200 800,420"
        fill="none"
        stroke="#C9A96E"
        strokeWidth="1"
        opacity="0.2"
        style={{ '--dash-length': 1300 }}
      />
      {/* Secondary, subtler line */}
      <polyline
        className={styles.drawLine}
        points="0,520 200,300 400,120 600,280 800,460"
        fill="none"
        stroke="#C9A96E"
        strokeWidth="0.5"
        opacity="0.1"
        style={{ '--dash-length': 1200, animationDelay: '0.5s' }}
      />
      {/* Vertical plumb line from peak */}
      <line
        className={styles.drawLine}
        x1="380" y1="60"
        x2="380" y2="600"
        stroke="#C9A96E"
        strokeWidth="0.4"
        opacity="0.07"
        style={{ '--dash-length': 560, animationDelay: '1.1s' }}
      />
    </svg>
  )
}

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      {/* Ambient radial glow */}
      <div className={styles.heroBg} aria-hidden="true" />

      {/* Animated architectural lines */}
      <HeroRooflines />

      {/* Content */}
      <div className={styles.heroContent}>
        <p className={`${styles.eyebrow} section-eyebrow`}>
          Los Angeles · Licensed Design-Build · Est. 2015
        </p>

        <h1 className={`${styles.headline} cormorant`}>
          Where Architecture<br />
          Meets <em>Craftsmanship</em>
        </h1>

        <p className={styles.subtext}>
          Architectural designers. Licensed engineers. General contractors.<br />
          One team, one vision — from permit to keys.
        </p>

        <div className={styles.actions}>
          <button
            className="btn-primary"
            onClick={() => scrollToSection('contact', 64)}
          >
            Start Your Project
          </button>
          <button
            className="btn-ghost"
            onClick={() => scrollToSection('projects', 64)}
          >
            View Our Work
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span className={styles.scrollLabel}>Scroll</span>
      </div>
    </section>
  )
}
