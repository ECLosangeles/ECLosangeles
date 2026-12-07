import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { LOGO_HEIGHT, LOGO_SRC, LOGO_WIDTH } from '../brand';
import styles from './Footer.module.css';

interface FooterColumn {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

const DEFAULT_COLUMNS: ReadonlyArray<FooterColumn> = [
  {
    title: 'About',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Meet our board', href: '/about/board' },
      { label: 'Volunteers', href: '/volunteer' },
      { label: 'Our stories', href: '/stories' },
      { label: 'Annual reports', href: '/about/annual-reports' },
      { label: 'Bylaws', href: '/about/bylaws' },
      { label: 'Financials', href: '/about/financials' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Donate', href: '/donate' },
      { label: 'Become a member', href: '/membership' },
      { label: 'Volunteer', href: '/volunteer' },
      { label: 'Current events', href: '/events' },
      { label: 'Gallery of events', href: '/events/gallery' },
      { label: 'Videos', href: '/events/videos' },
    ],
  },
];

export interface FooterContact {
  organization: string;
  street: string;
  cityStateZip: string;
  phone: string;
  email: string;
}

export interface FooterProps {
  /** Address, phone and email — passed in so the site keeps one copy. */
  contact: FooterContact;
  /**
   * Links for the Programs column, inserted after About. Passed in from the
   * CMS program list, so a new program shows up here without a code change.
   */
  programLinks?: ReadonlyArray<{ label: string; href: string }>;
  /**
   * Optional path prefix prepended to every internal link — e.g. to mount the
   * whole site under a sub-path. Defaults to empty (links work as-is), which is
   * what the site uses now that routes are unprefixed.
   */
  linkPrefix?: string;
  columns?: ReadonlyArray<FooterColumn>;
  /** Bilingual welcome text shown bottom-right */
  welcomeText?: string;
  /** Tagline appended to the copyright line — defaults to '501(c)(3) nonprofit · Founded 2019' */
  rightsTagline?: string;
  /**
   * Slot in the bottom bar, between the copyright and the welcome — used for
   * the visit counter, which needs app-level data this package doesn't fetch.
   */
  meta?: ReactNode;
}

function withPrefix(prefix: string, href: string): string {
  if (!prefix || !href.startsWith('/')) return href;
  return `${prefix}${href}`;
}

export function Footer({
  contact,
  programLinks,
  linkPrefix = '',
  columns: baseColumns = DEFAULT_COLUMNS,
  welcomeText = 'እንኳን ደና መጣችሁ · Welcome',
  rightsTagline = '501(c)(3) nonprofit · Founded 2019',
  meta,
}: FooterProps) {
  const year = new Date().getFullYear();
  const [firstColumn, ...otherColumns] = baseColumns;
  const columns: ReadonlyArray<FooterColumn> =
    firstColumn && programLinks && programLinks.length > 0
      ? [firstColumn, { title: 'Programs', links: programLinks }, ...otherColumns]
      : baseColumns;
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.brandHead}>
              {/* The same logotype as the header — its orange holds up on
                  Eerie Black, so there is no separate negative treatment. */}
              <Image
                src={LOGO_SRC}
                width={LOGO_WIDTH}
                height={LOGO_HEIGHT}
                alt=""
                aria-hidden="true"
                className={styles.logo}
              />
            </div>
            <p className={styles.address}>
              {contact.organization}
              <br />
              {contact.street}
              <br />
              {contact.cityStateZip}
              <br />
              <span className={styles.contact}>
                {contact.phone}
                <br />
                {contact.email}
              </span>
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title} className={styles.column}>
              <div className={styles.columnTitle}>{col.title}</div>
              <ul className={styles.list}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={withPrefix(linkPrefix, link.href)} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={styles.bottom}>
          <div>
            © {year} Ethiopian Community Los Angeles · {rightsTagline}
          </div>
          {meta}
          <div lang="am" className={styles.welcome}>
            {welcomeText}
          </div>
        </div>
      </div>
    </footer>
  );
}
