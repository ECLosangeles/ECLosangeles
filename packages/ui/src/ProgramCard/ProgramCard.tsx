import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import type { Program } from '@eclosangeles/content-schema';
import styles from './ProgramCard.module.css';

const TONE_VAR: Record<Program['tone'], string> = {
  'green-500': 'var(--green-500)',
  'green-600': 'var(--green-600)',
  'green-700': 'var(--green-700)',
  'saffron-400': 'var(--saffron-400)',
  'saffron-500': 'var(--saffron-500)',
  'red-500': 'var(--red-500)',
  'earth-700': 'var(--earth-700)',
};

export interface ProgramCardProps {
  program: Pick<Program, 'slug' | 'title' | 'tone' | 'summary' | 'imageSrc' | 'imageAlt'>;
  linkPrefix?: string;
  cardLabel?: string;
}

/**
 * Program card: a photo across the top, then the title, summary and link. A
 * program without a photo gets a band in its tone colour in the photo's place,
 * so every card in a row keeps the same shape.
 */
export function ProgramCard({
  program,
  linkPrefix = '',
  cardLabel = 'Learn More',
}: ProgramCardProps) {
  return (
    <Link
      href={`${linkPrefix}/programs/${program.slug}`}
      className={styles.card}
      style={{ '--tone': TONE_VAR[program.tone] } as CSSProperties}
    >
      <div className={styles.media}>
        {program.imageSrc && (
          <Image
            src={program.imageSrc}
            alt={program.imageAlt ?? ''}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 340px"
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.title}>{program.title}</h3>
        <p className={styles.summary}>{program.summary}</p>
        <span className={styles.cta}>
          {cardLabel} <span aria-hidden="true">›</span>
        </span>
      </div>
    </Link>
  );
}
