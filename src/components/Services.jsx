import React from 'react'
import { SERVICES } from '../data/siteData'
import styles from './Services.module.css'

function ServiceCard({ id, name, description }) {
  return (
    <article className={styles.card}>
      <span className={styles.num}>{id}</span>
      <h3 className={`${styles.name} cormorant`}>{name}</h3>
      <p className={styles.desc}>{description}</p>
      <span className={styles.arrow} aria-hidden="true">↗</span>
    </article>
  )
}

export default function Services() {
  return (
    <section className={`${styles.section} section-pad`} id="services">
      <p className="section-eyebrow">What We Do</p>
      <h2 className="section-title cormorant">
        Full-Spectrum<br /><em>Design &amp; Build</em>
      </h2>
      <div className="brass-divider" />

      <div className={styles.grid} role="list">
        {SERVICES.map((service) => (
          <div key={service.id} role="listitem">
            <ServiceCard {...service} />
          </div>
        ))}
      </div>
    </section>
  )
}
