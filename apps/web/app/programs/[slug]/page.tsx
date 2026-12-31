import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocumentEmbed, Eyebrow, VideoEmbed } from '@eclosangeles/ui';
import {
  findProgramBySlug,
  getHomePageContent,
  getProgramSlugs,
  getPage,
  pageLink,
} from '@/lib/content';
import styles from './page.module.css';

export async function generateStaticParams() {
  const slugs = await getProgramSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = await findProgramBySlug(slug);
  if (!program) return { title: 'Program not found' };
  return {
    title: program.title,
    description: program.summary,
  };
}

export default async function ProgramDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const program = await findProgramBySlug(slug);
  if (!program) notFound();

  const [page, videos] = await Promise.all([
    getPage('programsPage'),
    program.useHomeVideos
      ? getHomePageContent().then(({ knowYourRights }) => knowYourRights.videos)
      : (program.videos ?? []),
  ]);
  const bookingUrl = pageLink(program.walkInClinic?.bookingUrl ?? '');

  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <Link href="/programs" className={styles.back}>
          ← {page.backLabel}
        </Link>
        <Eyebrow>{page.programLabel}</Eyebrow>
        <h1 className={styles.title}>{program.title}</h1>
        <p className={styles.lead}>{program.body ?? program.summary}</p>

        {videos.length > 0 && (
          <section className={styles.videos} aria-labelledby="program-videos">
            <h2 id="program-videos" className={styles.sectionTitle}>
              {page.videosTitle}
            </h2>
            {videos.map((video) => (
              <VideoEmbed key={video.url} url={video.url} title={video.title} />
            ))}
          </section>
        )}

        {/* Some programs publish documents that must appear exactly as
            supplied — shown in full rather than summarised or rewritten. */}
        {program.documents && program.documents.length > 0 && (
          <section className={styles.documents} aria-labelledby="program-documents">
            <h2 id="program-documents" className={styles.sectionTitle}>
              {page.documentsTitle}
            </h2>
            {page.documentsIntro && <p className={styles.documentsLead}>{page.documentsIntro}</p>}
            {program.documents.map((doc) => (
              <DocumentEmbed
                key={doc.src}
                src={doc.src}
                title={doc.title}
                description={doc.description}
                source={doc.source}
                pages={doc.pages}
                size={doc.size}
              />
            ))}
          </section>
        )}

        <div className={styles.layout}>
          <div className={styles.body}>
            {program.helpsWith && program.helpsWith.length > 0 && (
              <>
                <h3 className={styles.h3}>{page.helpsTitle}</h3>
                <ul className={styles.list}>
                  {program.helpsWith.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}
            {program.whatToBring && (
              <>
                <h3 className={`${styles.h3} ${styles.h3Spaced}`}>{page.bringTitle}</h3>
                <p className={styles.bodyText}>{program.whatToBring}</p>
              </>
            )}
          </div>

          {program.walkInClinic && (
            <aside className={styles.aside}>
              <Eyebrow color="var(--fg-cta)">{page.clinicLabel}</Eyebrow>
              <h3 className={styles.asideTitle}>{program.walkInClinic.schedule}</h3>
              <p className={styles.asideAddress}>
                {program.walkInClinic.address.split('\n').map((line, i, arr) => (
                  <span key={i}>
                    {line}
                    {i < arr.length - 1 && <br />}
                  </span>
                ))}
              </p>
              {bookingUrl && <Link href={bookingUrl}>{page.bookingLabel} →</Link>}
              <p className={styles.asideNote}>{page.clinicNote}</p>
            </aside>
          )}
        </div>
      </div>
    </main>
  );
}
