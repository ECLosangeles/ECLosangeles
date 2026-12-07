import Image from 'next/image';
import type { Value } from '@eclosangeles/content-schema';
import { Eyebrow } from '../Eyebrow';
import styles from './ValuesBlock.module.css';

export interface ValuesBlockProps {
  values: ReadonlyArray<Value>;
  title?: string;
  /** Optional label above the title — the home page design runs without one */
  eyebrow?: string;
}

export function ValuesBlock({
  values,
  title = 'We stand for our values',
  eyebrow,
}: ValuesBlockProps) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h2 className={styles.title}>{title}</h2>
        </header>
        <div className={styles.grid}>
          {values.map((v) => (
            <article key={v.order} className={styles.card}>
              {v.iconSrc && (
                // 250 × 262: a 250px disc, with headroom for artwork that
                // breaks out over its top edge.
                <Image
                  src={v.iconSrc}
                  alt=""
                  aria-hidden="true"
                  width={250}
                  height={262}
                  className={styles.icon}
                />
              )}
              <h3 className={styles.name}>{v.name}</h3>
              <p className={styles.description}>{v.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
