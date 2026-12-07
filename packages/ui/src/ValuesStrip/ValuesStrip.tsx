import styles from './ValuesStrip.module.css';

export interface ValuesStripProps {
  /** The value names, in order */
  names: ReadonlyArray<string>;
}

/** Copies of the list in the track — enough that half of them still spans
 *  a very wide screen, which is what lets the -50% loop run without a gap. */
const COPIES = 4;

/**
 * A dark band that scrolls the value names past, dot-separated. Only the first
 * copy of the list is exposed to assistive tech; the values grid below carries
 * the same names as real content.
 */
export function ValuesStrip({ names }: ValuesStripProps) {
  if (names.length === 0) return null;

  const list = (copy: number) => (
    <ul key={copy} className={styles.list} aria-hidden={copy > 0 || undefined}>
      {names.map((name) => (
        <li key={name} className={styles.item}>
          {name}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.strip} aria-label="Our values" role="region">
      <div className={styles.track}>{Array.from({ length: COPIES }, (_, copy) => list(copy))}</div>
    </div>
  );
}
