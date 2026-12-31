import type { Metadata } from 'next';
import Link from 'next/link';
import { VideoEmbed } from '@eclosangeles/ui';
import { getMediaGallery } from '@/lib/content';
import styles from '../page.module.css';

export const metadata: Metadata = {
  title: 'Videos',
  description: 'Video from ECLA events and community education sessions.',
};

export default async function VideosPage() {
  const media = await getMediaGallery();
  return (
    <main className={styles.main}>
      <div className={styles.intro}>
        <Link href="/events/gallery">← {media.title}</Link>
        <h1 className={styles.title}>{media.videosTitle}</h1>
        {media.videosIntro && <p className={styles.lead}>{media.videosIntro}</p>}
        {media.videos.map((video) => (
          <VideoEmbed key={video._key} url={video.url} title={video.title} />
        ))}
        {!media.videos.length && <p>Videos are being gathered and will be posted here soon.</p>}
      </div>
    </main>
  );
}
