import type { Metadata } from 'next';
import { Eyebrow, PlaceholderBanner } from '@eclosangeles/ui';
import { CONTACT } from '@/lib/content';
import { ContactForm } from './ContactForm';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with ECLA — by email, phone, or in person at ${CONTACT.street}, Los Angeles.`,
};

export default function ContactPage() {
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <PlaceholderBanner message="This is a preview. Form submissions are not delivered yet — they're mocked." />
        <Eyebrow>Get in touch</Eyebrow>
        <h1 className={styles.title}>Reach the people behind ECLA.</h1>
        <p className={styles.lead}>
          Drop in during walk-in hours, send an email, or use the form below. Real-person replies go
          out within a couple of business days.
        </p>

        <div className={styles.layout}>
          <ContactForm />
          <aside className={styles.aside}>
            <h2 className={styles.asideTitle}>By phone &amp; email</h2>
            <p className={styles.asideRow}>
              <span className={styles.asideLabel}>Phone</span>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </p>
            <p className={styles.asideRow}>
              <span className={styles.asideLabel}>Email</span>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </p>
            <h2 className={`${styles.asideTitle} ${styles.asideTitleSpaced}`}>In person</h2>
            <p className={styles.asideAddress}>
              {CONTACT.street}
              <br />
              {CONTACT.cityStateZip}
            </p>
            <p className={styles.asideNote}>
              Walk-in immigration clinic: Tuesdays, 10 AM – 2 PM. Other programs by appointment.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
