import React from 'react'
import { PROCESS_STEPS } from '../data/siteData'
import styles from './Process.module.css'

function ProcessStep({ numeral, title, description }) {
  return (
    <div className={styles.step}>
      <span className={`${styles.numeral} cormorant`}>{numeral}</span>
      <div className={styles.content}>
        <h3 className={`${styles.title} cormorant`}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  )
}

export default function Process() {
  return (
    <section className={`${styles.section} section-pad`} id="process">
      <p className="section-eyebrow">How It Works</p>
      <h2 className="section-title cormorant">
        A Clear Path<br /><em>Forward</em>
      </h2>
      <div className="brass-divider" />

      <div className={styles.steps}>
        {PROCESS_STEPS.map((step) => (
          <ProcessStep key={step.numeral} {...step} />
        ))}
      </div>
    </section>
  )
}
