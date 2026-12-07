'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { Eyebrow } from '../Eyebrow';
import styles from './MissionBlock.module.css';

export interface StatementSlide {
  eyebrow: string;
  /** The statement itself — reproduced verbatim, never paraphrased */
  body: string;
  /** Short line shown below the statement */
  tagline?: string;
}

export interface MissionBlockProps {
  /**
   * Statements to rotate through — ECLA's mission and vision, from the CMS.
   * Deliberately no built-in fallback text: a hardcoded copy here would be one
   * more place for the official wording to drift.
   */
  statements: ReadonlyArray<StatementSlide>;
  /** Milliseconds each slide is shown before advancing. 0 disables auto-advance. */
  interval?: number;
}

/** The four cultural motifs framing the band, placed as in the design. */
const MOTIFS = [
  { src: '/brand/home/motif-shield.svg', width: 131, height: 131, className: styles.motifShield },
  { src: '/brand/home/motif-flower.svg', width: 143, height: 143, className: styles.motifFlower },
  { src: '/brand/home/motif-house.svg', width: 139, height: 134, className: styles.motifHouse },
  { src: '/brand/home/motif-masengo.svg', width: 128, height: 143, className: styles.motifMasengo },
] as const;

export function MissionBlock({ statements: slides, interval = 9000 }: MissionBlockProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback(
    (next: number) => setIndex((next + slides.length) % slides.length),
    [slides.length],
  );

  // Auto-advance, unless there is nothing to advance to, the visitor is
  // interacting with the slider, or they have asked for reduced motion.
  useEffect(() => {
    if (slides.length < 2 || interval <= 0 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [interval, paused, slides.length]);

  const activeLabel = slides[index]?.eyebrow;

  // Nothing published in the CMS: render no section rather than an empty band.
  if (slides.length === 0) return null;

  return (
    <section
      className={styles.section}
      aria-roledescription="carousel"
      aria-label="Mission and vision"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {MOTIFS.map((motif) => (
        <Image
          key={motif.src}
          src={motif.src}
          width={motif.width}
          height={motif.height}
          alt=""
          aria-hidden="true"
          className={`${styles.motif} ${motif.className}`}
        />
      ))}
      <div className={styles.inner}>
        <div className={styles.stack}>
          {slides.map((slide, slideIndex) => (
            <div
              key={slide.eyebrow}
              className={`${styles.slide} ${slideIndex === index ? styles.slideActive : ''}`}
              aria-hidden={slideIndex === index ? undefined : true}
            >
              <Eyebrow color="var(--saffron-400)">{slide.eyebrow}</Eyebrow>
              <p className={styles.statement}>{slide.body}</p>
              {slide.tagline && <p className={styles.tagline}>{slide.tagline}</p>}
            </div>
          ))}
        </div>

        {slides.length > 1 && (
          <div className={styles.dots}>
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.eyebrow}
                type="button"
                className={`${styles.dot} ${slideIndex === index ? styles.dotActive : ''}`}
                onClick={() => goTo(slideIndex)}
                aria-label={`Show ${slide.eyebrow}`}
                aria-current={slideIndex === index ? 'true' : undefined}
              />
            ))}
          </div>
        )}
      </div>
      <div className={styles.srOnly} aria-live="polite">
        {activeLabel}
      </div>
    </section>
  );
}
