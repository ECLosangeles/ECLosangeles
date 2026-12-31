import {pageLocations} from './schemaTypes/pages'
import {defineLocations} from 'sanity/presentation'
import type {PresentationPluginOptions} from 'sanity/presentation'

/**
 * Tells the Presentation tool which website pages each document appears on.
 *
 * Without this, opening a document gives the editor no way to jump to the page
 * it affects — they have to guess the URL. With it, the Studio shows a
 * "Used on" list they can click straight through to.
 */
export const locations: NonNullable<PresentationPluginOptions['resolve']>['locations'] = {
  ...Object.fromEntries(
    Object.entries(pageLocations).map(([id, location]) => [
      id,
      defineLocations({locations: [location]}),
    ]),
  ),
  homePage: defineLocations({
    locations: [
      {title: 'Home', href: '/'},
      pageLocations.aboutPage,
      pageLocations.eventsPage,
      pageLocations.membershipPage,
      pageLocations.programsPage,
    ],
  }),

  boardPage: defineLocations({
    locations: [{title: 'Our board', href: '/about/board'}],
  }),

  mediaGallery: defineLocations({
    locations: [
      {title: 'Media gallery', href: '/events/gallery'},
      {title: 'Videos', href: '/events/videos'},
    ],
  }),

  program: defineLocations({
    select: {title: 'title', slug: 'slug.current'},
    resolve: (doc) => ({
      locations: [
        {title: doc?.title || 'Program', href: `/programs/${doc?.slug}`},
        {title: 'All programs', href: '/programs'},
        {title: 'Home', href: '/'},
      ],
    }),
  }),

  eventGallery: defineLocations({
    select: {year: 'year'},
    resolve: (doc) => ({
      locations: [
        {title: String(doc?.year ?? 2022), href: `/events/gallery/${doc?.year ?? 2022}`},
        {title: 'Media gallery', href: '/events/gallery'},
      ],
    }),
  }),

  story: defineLocations({
    select: {title: 'title', slug: 'slug.current', showFullStory: 'showFullStory'},
    resolve: (doc) => ({
      locations: [
        pageLocations.storiesPage,
        ...(doc?.showFullStory && doc.slug
          ? [{title: doc.title || 'Story', href: `/stories/${doc.slug}`}]
          : []),
      ],
    }),
  }),
}
