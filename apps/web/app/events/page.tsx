import { EventsRail, Eyebrow } from '@eclosangeles/ui';
import { getHomePageContent, getPage, pageMetadata } from '@/lib/content';
import styles from './page.module.css';

export const generateMetadata = () => pageMetadata('eventsPage');

export default async function EventsPage() {
  const [{ events }, page] = await Promise.all([getHomePageContent(), getPage('eventsPage')]);

  return (
    <>
      <main className={styles.main}>
        <div className={styles.intro}>
          <Eyebrow>{page.eyebrow || events.eyebrow}</Eyebrow>
          <h1 className={styles.title}>{page.title || events.title}</h1>
          <p className={styles.lead}>{page.lead || events.description}</p>
        </div>
      </main>
      <EventsRail flyers={events.flyers} showHeader={false} />
    </>
  );
}
