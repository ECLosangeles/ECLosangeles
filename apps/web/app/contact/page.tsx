import { Eyebrow, PlaceholderBanner } from '@eclosangeles/ui';
import { getContact, getPage, pageMetadata } from '@/lib/content';
import { ContactForm } from './ContactForm';
import styles from './page.module.css';

export const generateMetadata = () => pageMetadata('contactPage');

export default async function ContactPage() {
  const [page, contact] = await Promise.all([getPage('contactPage'), getContact()]);
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <PlaceholderBanner message="This is a preview. Form submissions are not delivered yet — they're mocked." />
        <Eyebrow>{page.eyebrow}</Eyebrow>
        <h1 className={styles.title}>{page.title}</h1>
        {page.lead && <p className={styles.lead}>{page.lead}</p>}

        <div className={styles.layout}>
          <ContactForm copy={page} />
          <aside className={styles.aside}>
            <h2 className={styles.asideTitle}>{page.contactTitle}</h2>
            <p className={styles.asideRow}>
              <span className={styles.asideLabel}>{page.phoneLabel}</span>
              <a href={contact.phoneHref}>{contact.phone}</a>
            </p>
            <p className={styles.asideRow}>
              <span className={styles.asideLabel}>{page.emailLabel}</span>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
            <h2 className={`${styles.asideTitle} ${styles.asideTitleSpaced}`}>
              {page.addressTitle}
            </h2>
            <p className={styles.asideAddress}>
              {contact.street}
              <br />
              {contact.cityStateZip}
            </p>
            {page.hours && <p className={styles.asideNote}>{page.hours}</p>}
          </aside>
        </div>
      </div>
    </main>
  );
}
