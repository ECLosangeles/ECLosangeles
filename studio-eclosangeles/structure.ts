import type {StructureResolver} from 'sanity/structure'
import {pageLocations} from './schemaTypes/pages'

/**
 * Document types that are singletons. They are managed through explicit list
 * items below and hidden from the generic "create new document" list so editors
 * can't spawn duplicates that the website's fixed-id queries would then miss.
 */
export const SINGLETON_TYPES = new Set<string>([
  ...Object.keys(pageLocations),
  'homePage',
  'boardPage',
  'mediaGallery',
  'siteStats',
])

// Types that get their own list item below, so they shouldn't also appear in
// the auto-generated document type list at the bottom.
const HIDDEN_TYPES = new Set<string>([...SINGLETON_TYPES, 'program', 'eventGallery', 'story'])

/**
 * The Home Page is a single entry the editor opens directly.
 *
 * The document id is plain `homePage`. It used to be `homePage-en`, a suffix the
 * Document Internationalization plugin required; the site is English-only now
 * and that plugin is gone. Any existing `homePage-en` document in the dataset
 * needs migrating to the new id — see the seed script.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Content')
    .items([
      ...Object.entries({
        homePage: {title: 'Home Page'},
        boardPage: {title: 'Our Board'},
        mediaGallery: {title: 'Media Gallery'},
        ...pageLocations,
      }).map(([id, {title}]) =>
        S.listItem()
          .title(title)
          .id(id)
          .child(S.document().schemaType(id).documentId(id).title(title)),
      ),

      S.divider(),

      S.listItem()
        .title('Programs')
        .schemaType('program')
        .child(
          S.documentTypeList('program')
            .title('Programs')
            .defaultOrdering([{field: 'order', direction: 'asc'}]),
        ),

      S.listItem()
        .title('Event Albums')
        .schemaType('eventGallery')
        .child(
          S.documentTypeList('eventGallery')
            .title('Event Albums')
            .defaultOrdering([
              {field: 'year', direction: 'desc'},
              {field: 'publishedAt', direction: 'desc'},
            ]),
        ),

      S.listItem()
        .title('Stories')
        .schemaType('story')
        .child(
          S.documentTypeList('story')
            .title('Stories')
            .defaultOrdering([{field: 'publishedAt', direction: 'desc'}]),
        ),

      S.divider(),

      S.listItem()
        .title('Site Stats')
        .id('siteStats')
        .child(S.document().schemaType('siteStats').documentId('siteStats').title('Site Stats')),

      S.divider(),

      // Any future type appears here automatically until it gets its own entry.
      ...S.documentTypeListItems().filter((listItem) => !HIDDEN_TYPES.has(listItem.getId() ?? '')),
    ])
