import Link from 'next/link';
import type { Program } from '@eclosangeles/content-schema';
import { Eyebrow } from '../Eyebrow';
import { ProgramCard } from '../ProgramCard';
import styles from './ProgramGrid.module.css';

export interface ProgramGridProps {
  programs: ReadonlyArray<Program>;
  title?: string;
  /** Optional label above the title — the home page design runs without one */
  eyebrow?: string;
  /** Show the "All Programs" link in the header */
  showSeeAll?: boolean;
  allLabel?: string;
  cardLabel?: string;
  linkPrefix?: string;
}

export function ProgramGrid({
  programs,
  title = 'Programs',
  eyebrow,
  showSeeAll = true,
  allLabel = 'All Programs',
  cardLabel,
  linkPrefix = '',
}: ProgramGridProps) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <div>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h2 className={styles.title}>{title}</h2>
          </div>
          {showSeeAll && (
            <Link href={`${linkPrefix}/programs`} className={styles.seeAll}>
              {allLabel} <span aria-hidden="true">›</span>
            </Link>
          )}
        </header>
        <div className={styles.grid}>
          {programs.map((p) => (
            <ProgramCard key={p.slug} program={p} cardLabel={cardLabel} linkPrefix={linkPrefix} />
          ))}
        </div>
      </div>
    </section>
  );
}
