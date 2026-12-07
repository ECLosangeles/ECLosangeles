import { Eyebrow } from '../Eyebrow';
import { getYouTubeEmbedUrl } from '../VideoEmbed';
import styles from './KnowYourRights.module.css';

export interface KnowYourRightsVideo {
  title: string;
  url: string;
}

export interface KnowYourRightsProps {
  videos: ReadonlyArray<KnowYourRightsVideo>;
  title?: string;
  eyebrow?: string;
  description?: string;
}

export function KnowYourRights({
  videos,
  title = 'Know your rights',
  eyebrow = 'Community resources',
  description = 'Watch practical explainers and community education videos from ECLA and trusted partners.',
}: KnowYourRightsProps) {
  const embeddableVideos = videos
    .map((video) => ({ ...video, embedUrl: getYouTubeEmbedUrl(video.url) }))
    .filter((video): video is KnowYourRightsVideo & { embedUrl: string } =>
      Boolean(video.embedUrl),
    );

  if (embeddableVideos.length === 0) {
    return null;
  }

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <Eyebrow color="var(--saffron-400)">{eyebrow}</Eyebrow>
          <h2 className={styles.title}>{title}</h2>
          {description && <p className={styles.description}>{description}</p>}
        </header>
        <div className={styles.grid}>
          {embeddableVideos.map((video) => (
            <article key={`${video.title}-${video.url}`} className={styles.card}>
              <iframe
                src={video.embedUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={styles.frame}
              />
              <div className={styles.caption}>
                <h3 className={styles.videoTitle}>{video.title}</h3>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.watch}
                  aria-label={`Watch “${video.title}” on YouTube (opens in a new tab)`}
                >
                  <svg aria-hidden="true" width="16" height="14" viewBox="0 0 16 14" fill="none">
                    <path
                      d="M1 7h13M8.5 1.5 14 7l-5.5 5.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
