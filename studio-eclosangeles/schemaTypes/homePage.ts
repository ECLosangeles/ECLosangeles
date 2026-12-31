import {videoList} from './videoList'
import {defineArrayMember, defineField, defineType} from 'sanity'

const linkField = defineField({
  name: 'href',
  title: 'Link',
  type: 'string',
  validation: (rule) => rule.required(),
})

const textArrayField = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({type: 'string'})],
  })

const programToneOptions = [
  {title: 'Green 500', value: 'green-500'},
  {title: 'Green 600', value: 'green-600'},
  {title: 'Green 700', value: 'green-700'},
  {title: 'Saffron 400', value: 'saffron-400'},
  {title: 'Saffron 500', value: 'saffron-500'},
  {title: 'Red 500', value: 'red-500'},
  {title: 'Earth 700', value: 'earth-700'},
]

export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Internal Title',
      type: 'string',
      initialValue: 'Home Page',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      fields: [
        defineField({name: 'tagline', title: 'Tagline', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'text', rows: 2}),
        defineField({
          name: 'titleEmphasis',
          title: 'Title Emphasis',
          type: 'string',
          description: 'Optional phrase highlighted at the end of the hero title.',
        }),
        defineField({name: 'lead', title: 'Lead', type: 'text', rows: 3}),
        // Keep retired fields in the schema so existing documents remain editable.
        defineField({name: 'welcomeChip', hidden: true, type: 'string'}),
        defineField({
          name: 'photo',
          title: 'Featured photo',
          type: 'image',
          description:
            'Leave empty to use the current framed photo. Adjust the hotspot to position a new photo.',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              title: 'Alt text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
        defineField({
          name: 'image',
          hidden: true,
          title: 'Image',
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: 'Alt Text', type: 'string'})],
        }),
        defineField({
          name: 'ctas',
          title: 'Calls to Action',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [defineField({name: 'label', title: 'Label', type: 'string'}), linkField],
              preview: {
                select: {title: 'label', subtitle: 'href'},
              },
            }),
          ],
          validation: (rule) => rule.max(4),
        }),
        defineField({
          name: 'notes',
          hidden: true,
          title: 'Highlight Notes',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'label', title: 'Label', type: 'string'}),
                defineField({name: 'body', title: 'Body', type: 'string'}),
              ],
              preview: {
                select: {title: 'label', subtitle: 'body'},
              },
            }),
          ],
          validation: (rule) => rule.max(2),
        }),
      ],
    }),
    defineField({
      name: 'mission',
      title: 'Mission',
      description:
        'Shown in the rotating statement block near the top of the home page, alongside the vision.',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'statement', title: 'Mission Statement', type: 'text', rows: 4}),
        defineField({
          name: 'tagline',
          title: 'Tagline',
          type: 'string',
          description: 'Short summary shown under the statement, e.g. "Inclusive · Nonpolitical".',
        }),
      ],
    }),
    defineField({
      name: 'visionStatement',
      title: 'Vision',
      description: 'Shown in the rotating statement block next to the mission.',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'statement', title: 'Vision Statement', type: 'text', rows: 4}),
        defineField({
          name: 'tagline',
          title: 'Tagline',
          type: 'string',
          description: 'Short summary shown under the statement, e.g. "Integrated · United".',
        }),
      ],
    }),
    defineField({
      name: 'programs',
      title: 'Programs Section',
      description:
        'Edit the individual cards, summaries, photos and display order under Programs in the main menu.',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Label above the heading on What we do',
          type: 'string',
        }),
        defineField({
          name: 'showEyebrow',
          title: 'Also show this label on the home page',
          type: 'boolean',
        }),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({
          name: 'allLabel',
          placeholder: 'All Programs',
          title: 'All programs link text',
          type: 'string',
        }),
        defineField({
          name: 'cardLabel',
          placeholder: 'Learn More',
          title: 'Card link text',
          type: 'string',
        }),
        defineField({
          name: 'items',
          title: 'Program Cards',
          hidden: true,
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              title: 'Program Card',
              fields: [
                defineField({
                  name: 'title',
                  title: 'Title',
                  type: 'string',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'slug',
                  title: 'Slug',
                  type: 'slug',
                  options: {source: 'title'},
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'summary',
                  title: 'Summary',
                  type: 'text',
                  rows: 2,
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'glyph',
                  title: 'Fallback Glyph',
                  type: 'string',
                  description: 'Shown only when no icon image is set.',
                }),
                defineField({
                  name: 'icon',
                  title: 'Icon',
                  type: 'image',
                  options: {hotspot: true},
                  fields: [defineField({name: 'alt', title: 'Alt Text', type: 'string'})],
                }),
                defineField({
                  name: 'tone',
                  title: 'Color Tone',
                  type: 'string',
                  options: {list: programToneOptions, layout: 'dropdown'},
                  initialValue: 'green-500',
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: {title: 'title', subtitle: 'summary', media: 'icon'},
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'values',
      title: 'Values Section',
      type: 'object',
      fields: [
        defineField({
          name: 'eyebrow',
          title: 'Label above the heading on About us',
          type: 'string',
        }),
        defineField({
          name: 'showEyebrow',
          title: 'Also show this label on the home page',
          type: 'boolean',
        }),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({
          name: 'items',
          title: 'Values',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'order',
                  title: 'Default icon number',
                  type: 'number',
                  description: 'Use 1 to 8 for a built-in icon. Drag the cards to set their order.',
                }),
                defineField({name: 'name', title: 'Name', type: 'string'}),
                defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
                defineField({
                  name: 'icon',
                  title: 'Custom icon (optional)',
                  type: 'image',
                  options: {hotspot: true},
                }),
                defineField({
                  name: 'image',
                  hidden: true,
                  title: 'Image',
                  type: 'image',
                  options: {hotspot: true},
                  fields: [defineField({name: 'alt', title: 'Alt Text', type: 'string'})],
                }),
              ],
              preview: {
                select: {title: 'name', subtitle: 'description', media: 'icon'},
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'originStory',
      hidden: true,
      title: 'Origin Story',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        textArrayField('paragraphs', 'Paragraphs'),
        defineField({name: 'readMoreLabel', title: 'Read More Label', type: 'string'}),
        linkField,
        defineField({
          name: 'timeline',
          title: 'Timeline',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'date', title: 'Date', type: 'string'}),
                defineField({name: 'body', title: 'Body', type: 'text', rows: 2}),
              ],
              preview: {
                select: {title: 'date', subtitle: 'body'},
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'events',
      title: 'Events Section',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
        defineField({name: 'allEventsLabel', title: 'All Events Label', type: 'string'}),
        linkField,
        defineField({
          name: 'flyers',
          title: 'Flyers',
          description: 'Upload event flyers. Event details can live directly on the image.',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'image',
                  title: 'Flyer Image',
                  type: 'image',
                  options: {hotspot: true},
                  fields: [defineField({name: 'alt', title: 'Alt Text', type: 'string'})],
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'href',
                  title: 'Optional Link',
                  type: 'string',
                  description: 'Optional detail page, RSVP URL, or social post URL.',
                }),
              ],
              preview: {
                select: {title: 'image.alt', subtitle: 'href', media: 'image'},
                prepare({title, subtitle, media}) {
                  return {
                    title: title || 'Event flyer',
                    subtitle,
                    media,
                  }
                },
              },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'knowYourRights',
      title: 'Know Your Rights',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
        videoList,
      ],
    }),
    defineField({
      name: 'vision',
      hidden: true,
      title: 'Vision Section',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
        defineField({name: 'ctaLabel', title: 'CTA Label', type: 'string'}),
        linkField,
        textArrayField('items', 'Vision Items'),
      ],
    }),
    defineField({
      name: 'membership',
      title: 'Membership Section',
      type: 'object',
      fields: [
        defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
        defineField({name: 'title', title: 'Title', type: 'string'}),
        defineField({name: 'description', title: 'Description', type: 'text', rows: 2}),
        linkField,
        defineField({
          name: 'joinLabel',
          placeholder: 'Join Now',
          title: 'Join button text',
          type: 'string',
        }),
        defineField({
          name: 'badge',
          placeholder: 'Most popular',
          title: 'First card badge',
          type: 'string',
        }),
        defineField({
          name: 'cadence',
          placeholder: '/ per year',
          title: 'Price suffix',
          type: 'string',
        }),
        defineField({
          name: 'tiers',
          title: 'Annual membership dues',
          type: 'array',
          description:
            'Displayed on the home and membership pages. Keep amounts in sync with the separate Bloomerang payment form. Leave empty for Regular ($120) and Retired ($60).',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({name: 'label', type: 'string', validation: (rule) => rule.required()}),
                defineField({
                  name: 'annualDues',
                  title: 'Annual dues in dollars',
                  type: 'number',
                  validation: (rule) => rule.required().positive(),
                }),
              ],
              preview: {select: {title: 'label', subtitle: 'annualDues'}},
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare({title}) {
      return {
        title: title || 'Home Page',
      }
    },
  },
})
