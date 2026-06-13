import React, { useRef } from 'react'
import { CONTACT_INFO } from '../data/siteData'
import { useToast } from '../hooks/useToast'
import styles from './Contact.module.css'

function ContactInfoItem({ label, children }) {
  return (
    <div className={styles.infoItem}>
      <span className={styles.infoLabel}>{label}</span>
      <div className={styles.infoValue}>{children}</div>
    </div>
  )
}

function ContactForm({ onSubmit }) {
  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.formRow}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            className={styles.input}
            type="text"
            placeholder="Maria"
            required
            autoComplete="given-name"
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            className={styles.input}
            type="text"
            placeholder="Garcia"
            required
            autoComplete="family-name"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="email">Email Address</label>
        <input
          id="email"
          className={styles.input}
          type="email"
          placeholder="maria@email.com"
          required
          autoComplete="email"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="phone">Phone Number</label>
        <input
          id="phone"
          className={styles.input}
          type="tel"
          placeholder="(323) 000-0000"
          autoComplete="tel"
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="projectType">Project Type</label>
        <select id="projectType" className={styles.input}>
          <option value="">Select a service…</option>
          <option>Design-Build</option>
          <option>ADU / Garage Conversion</option>
          <option>Hillside / Structural Engineering</option>
          <option>Permit Package</option>
          <option>Fire / Water Damage Restoration</option>
          <option>Other</option>
        </select>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor="message">Tell Us About Your Project</label>
        <textarea
          id="message"
          className={styles.textarea}
          rows={4}
          placeholder="Describe your project, address, and ideal timeline…"
        />
      </div>

      <button type="submit" className={styles.submit}>
        Send Message →
      </button>
    </form>
  )
}

export default function Contact() {
  const formRef = useRef(null)
  const { visible, show } = useToast(3200)

  const handleSubmit = (e) => {
    e.preventDefault()
    show()
    e.target.reset()
  }

  return (
    <>
      <section className={`${styles.section} section-pad`} id="contact">
        <p className="section-eyebrow">Get In Touch</p>
        <h2 className="section-title cormorant">
          Let's Build<br /><em>Something</em>
        </h2>
        <div className="brass-divider" style={{ background: 'var(--charcoal)' }} />

        <div className={styles.grid}>
          {/* Contact info panel */}
          <aside className={styles.info} aria-label="Contact information">
            <ContactInfoItem label="Phone">
              <a href={`tel:${CONTACT_INFO.phoneRaw}`}>{CONTACT_INFO.phone}</a>
            </ContactInfoItem>
            <ContactInfoItem label="Email">
              <a href={`mailto:${CONTACT_INFO.email}`} className={styles.emailLink}>
                {CONTACT_INFO.email}
              </a>
            </ContactInfoItem>
            <ContactInfoItem label="Office">
              {CONTACT_INFO.address.split('\n').map((line, i) => (
                <span key={i} style={{ display: 'block' }}>{line}</span>
              ))}
            </ContactInfoItem>
            <ContactInfoItem label="License">
              <span style={{ opacity: 0.65, fontSize: '0.85rem' }}>
                {CONTACT_INFO.license}
              </span>
            </ContactInfoItem>
          </aside>

          {/* Contact form */}
          <ContactForm onSubmit={handleSubmit} ref={formRef} />
        </div>
      </section>

      {/* Toast notification */}
      <div
        className={`${styles.toast} ${visible ? styles.toastVisible : ''}`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        Message sent — we'll be in touch shortly.
      </div>
    </>
  )
}
