import React from 'react'
import MolinarLogo from './MolinarLogo'
import { PROJECTS } from '../data/siteData'
import { scrollToSection } from '../utils/scrollTo'
import styles from './Projects.module.css'

function ProjectCard({ tag, name, location, bgColor, featured }) {
  return (
    <article className={`${styles.card} ${featured ? styles.featured : ''}`}>
      {/* Background — replace `background` with `backgroundImage: url(...)` when you have real photos */}
      <div
        className={styles.cardBg}
        style={{ background: bgColor }}
        aria-hidden="true"
      >
        {/* Placeholder logo watermark — remove when real images are in place */}
        <div className={styles.placeholder} aria-hidden="true">
          <MolinarLogo size={20} color="rgba(247,245,241,0.1)" />
        </div>
      </div>

      {/* Gradient overlay + text */}
      <div className={styles.overlay}>
        <span className={styles.tag}>{tag}</span>
        <h3 className={`${styles.name} cormorant`}>{name}</h3>
        <p className={styles.location}>{location}</p>
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section className={`${styles.section} section-pad`} id="projects">
      <p className="section-eyebrow">Our Work</p>
      <h2 className="section-title cormorant">
        Built Across<br /><em>Los Angeles</em>
      </h2>
      <div className="brass-divider" />

      <div className={styles.grid}>
        {PROJECTS.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      <div className={styles.cta}>
        <button
          className="btn-ghost"
          onClick={() => scrollToSection('contact', 64)}
        >
          Request Full Portfolio →
        </button>
      </div>
    </section>
  )
}
