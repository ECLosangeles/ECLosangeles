import { Eyebrow, OriginStory, ValuesBlock } from '@eclosangeles/ui';
import {
  getContact,
  getPage,
  pageMetadata,
  getHistory,
  insertContact,
  pageLink,
  getAboutContent,
} from '@/lib/content';
import styles from './page.module.css';

export const generateMetadata = () => pageMetadata('aboutPage');

export default async function AboutPage() {
  // Same CMS fields the home page shows, so the official statements and the
  // values can only ever be edited in one place.
  const [page, { mission, vision, values }, contact, history] = await Promise.all([
    getPage('aboutPage'),
    getAboutContent(),
    getContact(),
    getHistory(),
  ]);

  return (
    <>
      <main className={styles.main}>
        <div className={styles.intro}>
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className={styles.title}>{page.title}</h1>
          {page.lead && <p className={styles.lead}>{insertContact(page.lead, contact)}</p>}
        </div>
        <div className={styles.statements}>
          {mission && (
            <section className={styles.statement}>
              <Eyebrow>{page.missionLabel}</Eyebrow>
              <p className={styles.statementBody}>{mission}</p>
            </section>
          )}
          {vision && (
            <section className={styles.statement}>
              <Eyebrow>{page.visionLabel}</Eyebrow>
              <p className={styles.statementBody}>{vision}</p>
            </section>
          )}
        </div>
      </main>
      <OriginStory
        {...history}
        title={page.historyTitle}
        eyebrow={page.historyLabel}
        readMoreLabel={page.readMoreLabel}
        readMoreHref={pageLink(page.readMoreHref)}
      />
      <ValuesBlock values={values.items} eyebrow={values.eyebrow} title={values.title} />
    </>
  );
}
