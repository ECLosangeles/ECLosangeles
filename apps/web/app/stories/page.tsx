import Link from 'next/link';
import { Eyebrow } from '@eclosangeles/ui';
import { getStories, getPage, pageMetadata } from '@/lib/content';
import styles from './page.module.css';

export const generateMetadata = () => pageMetadata('storiesPage');

export default async function StoriesPage() {
  const [stories, page] = await Promise.all([getStories(), getPage('storiesPage')]);

  return (
    <main className={styles.main}>
      <div className={styles.intro}>
        <Eyebrow>{page.eyebrow}</Eyebrow>
        <h1 className={styles.title}>{page.title}</h1>
        {page.lead && <p className={styles.lead}>{page.lead}</p>}
      </div>
      <div className={styles.list}>
        {stories.map((story) => (
          <article key={story.slug} className={styles.card}>
            <time className={styles.date} dateTime={story.publishedAt}>
              {new Date(story.publishedAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
            <h2 className={styles.cardTitle}>
              {story.hasBody ? (
                <Link href={`/stories/${story.slug}`} className={styles.cardLink}>
                  {story.title}
                </Link>
              ) : (
                story.title
              )}
            </h2>
            <p className={styles.excerpt}>{story.excerpt}</p>
            {story.authorName && <p className={styles.author}>— {story.authorName}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}
