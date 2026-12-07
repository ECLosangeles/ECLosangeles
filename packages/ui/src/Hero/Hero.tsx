import Image from 'next/image';
import Link from 'next/link';
import { Button, type ButtonVariant } from '../Button';
import styles from './Hero.module.css';

export interface HeroProps {
  /** The photo in the stamp-edged frame */
  imageSrc?: string;
  imageAlt?: string;
  linkPrefix?: string;
  tagline?: string;
  title?: string;
  /** The end of the headline. Set in the same style — kept separate only
   *  because the CMS stores the headline in two fields. */
  titleEmphasis?: string;
  lead?: string;
  ctas?: ReadonlyArray<{
    label: string;
    href: string;
  }>;
}

const DEFAULT_TITLE = 'A trusted neighbor for Ethiopian families across';
const DEFAULT_TITLE_EMPHASIS = 'Greater Los Angeles';
const DEFAULT_CTAS: ReadonlyArray<{ label: string; href: string }> = [
  { label: 'Donate', href: '/donate' },
  { label: 'Become a member', href: '/membership' },
  { label: 'Volunteer', href: '/about' },
  { label: 'Get services →', href: '/programs' },
];

/** One colour per call to action, in the order the design sets them. */
const CTA_VARIANTS: ReadonlyArray<ButtonVariant> = ['dark', 'primary', 'orange', 'lion'];

function resolveHref(linkPrefix: string, href: string) {
  if (href.startsWith('http') || href.startsWith('#') || href.startsWith(linkPrefix)) {
    return href;
  }

  return `${linkPrefix}${href.startsWith('/') ? href : `/${href}`}`;
}

export function Hero({
  imageSrc = '/brand/home/hero-photo.jpg',
  imageAlt = 'A mother holding her young son in a park',
  linkPrefix = '',
  tagline = 'Serving Greater LA since 2019',
  title = DEFAULT_TITLE,
  titleEmphasis = DEFAULT_TITLE_EMPHASIS,
  lead = "An inclusive, nonpolitical, nonreligious civic organization — supporting our community's social, economic, educational, health, and cultural needs.",
  ctas = DEFAULT_CTAS,
}: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.tagline}>{tagline}</p>
          <h1 className={styles.title}>
            {title} {titleEmphasis}
          </h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.ctas}>
            {ctas.slice(0, CTA_VARIANTS.length).map((cta, index) => (
              <Link
                key={`${cta.href}-${cta.label}`}
                href={resolveHref(linkPrefix, cta.href)}
                className={styles.linkReset}
              >
                <Button variant={CTA_VARIANTS[index]} size="lg">
                  {cta.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className={styles.collage}>
          {/* The photo is clipped to the stamp-edged outline from the design. */}
          <div className={styles.photo}>
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="(max-width: 980px) 100vw, 640px"
              className={styles.photoImage}
            />
          </div>
          {/* The lion and stacked-cups tiles — decorative brand artwork. */}
          <Image
            src="/brand/home/hero-tiles.svg"
            alt=""
            aria-hidden="true"
            width={633}
            height={391}
            priority
            className={styles.tiles}
          />
        </div>
      </div>
    </section>
  );
}
