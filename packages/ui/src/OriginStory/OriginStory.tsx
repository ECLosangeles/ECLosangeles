import type { TimelineEntry } from '@eclosangeles/content-schema';
import Link from 'next/link';
import { Button } from '../Button';
import { Eyebrow } from '../Eyebrow';
import styles from './OriginStory.module.css';

export interface OriginStoryProps {
  timeline: ReadonlyArray<TimelineEntry>;
  title?: string;
  eyebrow?: string;
  paragraphs?: ReadonlyArray<string>;
  /** Where the "Read the full history" button links */
  readMoreHref?: string;
  readMoreLabel?: string;
}

export function OriginStory({
  timeline,
  title = 'Built by neighbors, in a town hall.',
  eyebrow = 'Our story',
  paragraphs = [],
  readMoreHref = '/about',
  readMoreLabel = 'Read the full history',
}: OriginStoryProps) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className={styles.title}>{title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} className={styles.paragraph}>
              {p}
            </p>
          ))}
          {readMoreHref && readMoreLabel && (
            <Link href={readMoreHref} className={styles.linkReset}>
              <Button variant="secondary">{readMoreLabel}</Button>
            </Link>
          )}
        </div>
        {timeline.length > 0 && (
          <ol className={styles.timeline}>
            <div className={styles.line} aria-hidden="true" />
            {timeline.map((entry, i) => {
              const isLast = i === timeline.length - 1;
              return (
                <li key={i} className={styles.entry}>
                  <span
                    className={`${styles.dot} ${isLast ? styles.dotLast : ''}`}
                    aria-hidden="true"
                  />
                  <div className={styles.entryBody}>
                    <div className={styles.entryDate}>{entry.date}</div>
                    <p className={styles.entryText}>{entry.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </section>
  );
}
