import { initialMediaGallery } from '@eclosangeles/content-schema';
import { getYouTubeEmbedUrl } from '@eclosangeles/ui';
import {
  EVENT_GALLERIES_QUERY,
  EVENT_GALLERY_QUERY,
  GALLERY_YEARS_QUERY,
  MEDIA_GALLERY_QUERY,
} from '../sanity/queries';
import { fetchStatic } from '../sanity/fetchStatic';
import type {
  EVENT_GALLERIES_QUERY_RESULT,
  EVENT_GALLERY_QUERY_RESULT,
  GALLERY_YEARS_QUERY_RESULT,
  MEDIA_GALLERY_QUERY_RESULT,
} from '../sanity/sanity.types';
import { sanityFetch } from '../sanity/live';

export interface GalleryImage {
  /** Sanity CDN URL */
  src: string;
  /** Describes the photo for screen readers — never leave this empty */
  alt: string;
  caption?: string;
  width: number;
  height: number;
  /** Tiny blurred placeholder shown while the full image loads */
  lqip?: string;
}

export async function getMediaGallery() {
  const { data }: { data: MEDIA_GALLERY_QUERY_RESULT } = await sanityFetch({
    query: MEDIA_GALLERY_QUERY,
  });
  return {
    title: data?.title || initialMediaGallery.title,
    intro: data ? data.intro : initialMediaGallery.intro,
    videosTitle: data?.videosTitle || initialMediaGallery.videosTitle,
    videosIntro: data?.videosIntro,
    videos: (data?.videos ?? []).flatMap(({ _key, title, url }) =>
      title && url && getYouTubeEmbedUrl(url) ? [{ _key, title, url }] : [],
    ),
  };
}

function years(albums: { year: number }[]) {
  return [...new Set(albums.map((album) => album.year))].sort((a, b) => b - a);
}

/** The navigation needs only years, never the full photo collection. */
export async function getGalleryYears() {
  const { data } = await sanityFetch({ query: GALLERY_YEARS_QUERY });
  return years(data);
}

export function groupAlbums(albums: EVENT_GALLERIES_QUERY_RESULT) {
  return years(albums).map((year) => {
    const entries = albums.filter((album) => album.year === year);
    const photos = entries.flatMap((album) => album.photos ?? []).filter(Boolean);
    const covers = entries.flatMap((album) => {
      const refs = album.photos ?? [];
      const cover = album.cover || refs[Math.floor(refs.length / 2)];
      return cover ? [cover] : [];
    });
    return {
      year,
      covers: [...new Set(covers)].slice(0, 4),
      imageCount: new Set(photos).size,
    };
  });
}

export async function getEventGalleries() {
  const { data } = await sanityFetch({ query: EVENT_GALLERIES_QUERY });
  return groupAlbums(data);
}

/** Both the combined years and previously shared album links stay routable. */
export async function getEventGallerySlugs() {
  const albums = await fetchStatic<GALLERY_YEARS_QUERY_RESULT>(GALLERY_YEARS_QUERY);
  const slugs = albums.flatMap((album) => (album.slug ? [album.slug] : []));
  return [...new Set([...years(albums).map(String), ...slugs])];
}

export function galleryImages(albums: EVENT_GALLERY_QUERY_RESULT) {
  const images = new Map<string, GalleryImage>();
  for (const album of albums) {
    for (const image of album.images ?? []) {
      if (!image.url || !image.width || !image.height || images.has(image.url)) continue;
      images.set(image.url, {
        src: image.url,
        alt: image.alt || album.title || '',
        caption: image.caption || undefined,
        width: image.width,
        height: image.height,
        lqip: image.lqip || undefined,
      });
    }
  }
  return [...images.values()];
}

export async function findGalleryBySlug(slug: string) {
  const year = /^\d{4}$/.test(slug) ? Number(slug) : null;
  const { data }: { data: EVENT_GALLERY_QUERY_RESULT } = await sanityFetch({
    query: EVENT_GALLERY_QUERY,
    params: { slug, year },
  });
  const first = data[0];
  if (!first) return undefined;

  return {
    title: year ? slug : first.title || slug,
    date: year ? null : first.date,
    description: year ? null : first.description,
    images: galleryImages(data),
  };
}
