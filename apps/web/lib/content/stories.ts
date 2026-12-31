import { STORIES_QUERY, STORY_QUERY } from '../sanity/queries';
import type { STORIES_QUERY_RESULT, STORY_QUERY_RESULT } from '../sanity/sanity.types';
import { sanityFetch } from '../sanity/live';

/** Public teasers can be published before the full story is ready. */
export interface StorySummary {
  slug: string;
  title: string;
  excerpt: string;
  hasBody: boolean;
  /** ISO date string */
  publishedAt: string;
  authorName?: string;
}

export async function getStories(): Promise<ReadonlyArray<StorySummary>> {
  const { data } = await sanityFetch({ query: STORIES_QUERY });

  return ((data ?? []) as STORIES_QUERY_RESULT)
    .filter((story) => story.slug && story.title && story.publishedAt)
    .map((story) => ({
      slug: story.slug!,
      title: story.title!,
      excerpt: story.excerpt ?? '',
      hasBody: Boolean(story.hasBody),
      publishedAt: story.publishedAt!,
      ...(story.authorName ? { authorName: story.authorName } : {}),
    }));
}

export async function findStoryBySlug(slug: string): Promise<STORY_QUERY_RESULT> {
  const { data } = await sanityFetch({ query: STORY_QUERY, params: { slug } });
  return data;
}
