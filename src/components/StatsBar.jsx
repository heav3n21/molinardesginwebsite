import React from 'react'
import { STATS } from '../data/siteData'
import styles from './StatsBar.module.css'

export default function StatsBar() {
  return (
    <div className={styles.statsBar} aria-label="Company highlights">
      {STATS.map(({ number, label }) => (
        <div className={styles.stat} key={label}>
          <span className={`${styles.number} cormorant`}>{number}</span>
          <span className={styles.label}>{label}</span>
        </div>
      ))}
    </div>
  )
}
