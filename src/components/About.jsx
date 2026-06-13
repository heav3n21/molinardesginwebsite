import React from 'react'
import { CREDENTIALS } from '../data/siteData'
import styles from './About.module.css'

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        {/* Left: headline */}
        <div className={styles.headlineCol}>
          <p className="section-eyebrow">Who We Are</p>
          <h2 className={`${styles.title} section-title cormorant`}>
            Licensed to Build<br />the <em>Whole Vision</em>
          </h2>
        </div>

        {/* Right: copy + badges */}
        <div className={styles.contentCol}>
          <p className={styles.body}>
            Molinar Design Inc. is a Los Angeles-based design-build firm founded
            on a simple principle: your project deserves one accountable team.
            We hold architectural design, engineering, and general contractor
            licenses — so from the first sketch to the final inspection, there's
            no handoff, no gap, and no excuse.
          </p>
          <p className={styles.body}>
            We specialize in the complexity that characterizes LA: hillside
            conditions, tight lots, ADU legislation, aging infrastructure, and
            demanding plan-check departments. We know the terrain.
          </p>

          <ul className={styles.badges} aria-label="Credentials">
            {CREDENTIALS.map((cred) => (
              <li key={cred} className={styles.badge}>{cred}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
