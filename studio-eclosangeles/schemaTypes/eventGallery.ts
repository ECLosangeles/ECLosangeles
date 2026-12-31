import {defineArrayMember, defineField, defineType} from 'sanity'

/** Albums keep their original links and are combined by year on the website. */
export const eventGallery = defineType({
  name: 'eventGallery',
  title: 'Event Album',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'The name of the event or album.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'year',
      title: 'Gallery year',
      type: 'number',
      description:
        'All photos for a year appear together. The original four albums belong to 2022.',
      validation: (rule) => rule.required().integer().min(1000).max(9999),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      description:
        'Optional individual album link. Keep existing links unchanged. Four-digit years are reserved for combined galleries.',
      validation: (rule) =>
        rule.custom(
          (slug) =>
            !slug?.current ||
            !/^\d{4}$/.test(slug.current) ||
            'Use the album name here. Years have their own pages.',
        ),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'string',
      description:
        'Free text, shown exactly as written — e.g. "June 2022" or "May 14, 2022". Not a date picker, because some events only have a month or a year.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      description: 'Optional paragraph shown under the title.',
    }),
    defineField({
      name: 'publishedAt',
      title: 'Sort Date',
      type: 'datetime',
      description:
        'Controls the order galleries appear in. Newest first. Unrelated to the display date above.',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'cover',
      title: 'Album cover (optional)',
      type: 'image',
      description:
        'Pick a photo from the asset library for the year preview. By default a photo from the middle of this album is used.',
    }),
    defineField({
      name: 'images',
      title: 'Photos',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt Text',
              type: 'string',
              description:
                'Describes the photo for people using a screen reader. Say what is happening, e.g. "Runners crossing the finish line together".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'caption',
              title: 'Caption',
              type: 'string',
              description: 'Optional text shown under the photo, visible to everyone.',
            }),
          ],
        }),
      ],
      options: {layout: 'grid'},
    }),
  ],
  orderings: [
    {
      title: 'Newest first',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {title: 'title', year: 'year', date: 'date', media: 'images.0'},
    prepare({title, year, date, media}) {
      return {title, subtitle: String(year || date || '2022'), media}
    },
  },
})
