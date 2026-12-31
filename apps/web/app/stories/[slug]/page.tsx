import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { PortableText, stegaClean } from 'next-sanity';
import { findStoryBySlug } from '@/lib/content/stories';
import { getPage } from '@/lib/content/pages';
import { urlFor } from '@/lib/sanity/image';
import styles from '../page.module.css';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const story = await findStoryBySlug((await params).slug);
  if (!story?.title) notFound();
  return stegaClean({ title: story.title, description: story.excerpt });
}

export default async function StoryPage({ params }: Props) {
  const { slug } = await params;
  const [story, page] = await Promise.all([findStoryBySlug(slug), getPage('storiesPage')]);
  if (!story?.title || !story.body?.length) notFound();
  return (
    <main className={styles.main}>
      <article className={styles.story}>
        <Link href="/stories">← {page.eyebrow}</Link>
        <h1 className={styles.title}>{story.title}</h1>
        <p>
          {story.publishedAt && (
            <time dateTime={story.publishedAt}>
              {new Date(story.publishedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}
            </time>
          )}
          {story.authorName && <> — {story.authorName}</>}
        </p>
        {story.coverImage?.asset && (
          <Image
            src={urlFor(story.coverImage).width(1440).height(810).fit('crop').url()}
            alt={story.coverImage.alt || ''}
            width={720}
            height={405}
            className={styles.cover}
          />
        )}
        <PortableText value={story.body} />
      </article>
    </main>
  );
}
