import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getEventGalleries, getMediaGallery } from '@/lib/content';
import { urlFor } from '@/lib/sanity/image';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Media gallery',
  description: 'Photos from ECLA book signings, picnics, marathons, and community gatherings.',
};

export default async function EventGalleryIndexPage() {
  const [galleries, media] = await Promise.all([getEventGalleries(), getMediaGallery()]);

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{media.title}</h1>
        {media.intro && <p className={styles.lead}>{media.intro}</p>}
        <ul className={styles.grid}>
          {galleries.map(({ year, covers, imageCount }) => (
            <li key={year}>
              <Link href={`/events/gallery/${year}`} className={styles.card}>
                {covers.length > 0 && (
                  <div className={styles.covers}>
                    {covers.map((ref) => (
                      <Image
                        key={ref}
                        src={urlFor(ref).width(900).url()}
                        alt=""
                        width={640}
                        height={400}
                        sizes="(max-width: 620px) 50vw, 480px"
                        className={styles.cover}
                      />
                    ))}
                  </div>
                )}
                <div className={styles.label}>
                  <h2 className={styles.cardTitle}>{year}</h2>
                  <span className={styles.cardMeta}>
                    {imageCount > 0
                      ? `${imageCount} ${imageCount === 1 ? 'photo' : 'photos'}`
                      : 'Photos coming soon'}
                    <span aria-hidden="true"> →</span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {media.videos.length > 0 && (
          <Link href="/events/videos" className={styles.videos}>
            {media.videosTitle} →
          </Link>
        )}
      </div>
    </main>
  );
}
