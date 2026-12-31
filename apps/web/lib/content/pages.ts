import { cache } from 'react';
import { stegaClean } from 'next-sanity';
import { initialHistory, pageDefaults, type PageId } from '@eclosangeles/content-schema';
import { sanityFetch } from '../sanity/live';
import { PAGE_QUERY } from '../sanity/queries';
import type { PAGE_QUERY_RESULT } from '../sanity/sanity.types';

// Metadata, the layout and the page can use the same request, including in draft mode.
export const getPageRecord = cache(async (id: PageId): Promise<PAGE_QUERY_RESULT> => {
  const { data } = await sanityFetch({ query: PAGE_QUERY, params: { id } });
  return data;
});

export async function getPage<Id extends PageId>(id: Id): Promise<(typeof pageDefaults)[Id]> {
  const record = await getPageRecord(id);
  const defaults = pageDefaults[id];
  if (!record) return defaults;

  // Removing an optional section in Studio should also remove it from the site.
  const fields = new Map(Object.entries(record.page));
  return Object.fromEntries(
    Object.entries(defaults).map(([key, initial]) => {
      const value = fields.get(key);
      if (typeof value === 'string') return [key, value];
      const optional = [
        'lead',
        'note',
        'hours',
        'disclaimer',
        'documentsIntro',
        'readMoreLabel',
        'readMoreHref',
      ].includes(key);
      return [key, optional ? '' : initial];
    }),
  ) as (typeof pageDefaults)[Id];
}

export async function pageMetadata(id: PageId) {
  const page = await getPage(id);
  const description =
    'street' in page
      ? page.seoDescription.replaceAll('{street}', page.street)
      : page.seoDescription;
  return stegaClean({ title: page.seoTitle, description });
}

export function pageLink(value: string) {
  const href = stegaClean(value).trim();
  return /^(?:\/(?![/\\])|https:\/\/)/i.test(href) ? href : '';
}

export async function getHistory() {
  const record = await getPageRecord('aboutPage');
  if (record?.page._type !== 'aboutPage') return initialHistory;
  return {
    paragraphs: record.page.paragraphs ?? [],
    timeline: (record.page.timeline ?? []).flatMap(({ date, body }) =>
      date && body ? [{ date, body }] : [],
    ),
  };
}
