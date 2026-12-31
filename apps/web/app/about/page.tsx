import type { Metadata } from 'next';
import { Eyebrow, OriginStory, ValuesBlock } from '@eclosangeles/ui';
import { CONTACT, TIMELINE, getAboutContent } from '@/lib/content';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'ECLA is a 501(c)(3) civic nonprofit founded in 2019 by an eleven-member volunteer board, serving Ethiopian families across Greater Los Angeles.',
};

export default async function AboutPage() {
  // Same CMS fields the home page shows, so the official statements and the
  // values can only ever be edited in one place.
  const { mission, vision, values } = await getAboutContent();

  return (
    <>
      <main className={styles.main}>
        <div className={styles.intro}>
          <Eyebrow>About us</Eyebrow>
          <h1 className={styles.title}>
            Eleven volunteers. One town hall. A community that needed a neighbor.
          </h1>
          <p className={styles.lead}>
            ECLA — the Ethiopian Community of Los Angeles — is a 501(c)(3) civic nonprofit at{' '}
            {CONTACT.street}. We&apos;re inclusive, nonpolitical, and nonreligious. We work across
            four program areas, run entirely by member volunteers, and we answer to the people we
            serve.
          </p>
        </div>
        <div className={styles.statements}>
          {mission && (
            <section className={styles.statement}>
              <Eyebrow>Mission statement</Eyebrow>
              <p className={styles.statementBody}>{mission}</p>
            </section>
          )}
          {vision && (
            <section className={styles.statement}>
              <Eyebrow>Vision</Eyebrow>
              <p className={styles.statementBody}>{vision}</p>
            </section>
          )}
        </div>
      </main>
      <OriginStory timeline={TIMELINE} />
      <ValuesBlock values={values.items} eyebrow={values.eyebrow} title={values.title} />
    </>
  );
}
