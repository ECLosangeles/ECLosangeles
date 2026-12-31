import {defineArrayMember, defineField, defineType} from 'sanity'
import {
  initialDocuments,
  initialPage,
  pageDefaults,
  type PageId,
} from '../../packages/content-schema/src/pages'

export const pageLocations = {
  aboutPage: {title: 'About Us', href: '/about'},
  annualReportsPage: {title: 'Annual Reports', href: '/about/annual-reports'},
  bylawsPage: {title: 'Bylaws', href: '/about/bylaws'},
  financialsPage: {title: 'Financials', href: '/about/financials'},
  programsPage: {title: 'What We Do', href: '/programs'},
  eventsPage: {title: 'Current Events', href: '/events'},
  donatePage: {title: 'Donate', href: '/donate'},
  membershipPage: {title: 'Membership', href: '/membership'},
  volunteerPage: {title: 'Volunteer', href: '/volunteer'},
  contactPage: {title: 'Contact', href: '/contact'},
  storiesPage: {title: 'Our Stories', href: '/stories'},
} satisfies Record<PageId, {title: string; href: string}>

const history = [
  defineField({
    name: 'paragraphs',
    title: 'History paragraphs',
    type: 'array',
    of: [defineArrayMember({type: 'text', rows: 4})],
  }),
  defineField({
    name: 'timeline',
    type: 'array',
    description: 'Drag milestones to arrange them in chronological order.',
    of: [
      defineArrayMember({
        name: 'milestone',
        type: 'object',
        title: 'Milestone',
        fields: [
          defineField({name: 'date', type: 'string', validation: (rule) => rule.required()}),
          defineField({
            name: 'body',
            title: 'Description',
            type: 'text',
            rows: 2,
            validation: (rule) => rule.required(),
          }),
        ],
        preview: {select: {title: 'date', subtitle: 'body'}},
      }),
    ],
  }),
]

const documents = defineField({
  name: 'documents',
  title: 'PDFs',
  type: 'array',
  description:
    'Upload a PDF for a new entry, or replace an existing PDF. Drag to reorder. Removing an entry removes it from the page.',
  of: [
    defineArrayMember({
      name: 'documentLink',
      type: 'object',
      title: 'PDF',
      fields: [
        defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
        defineField({
          name: 'file',
          type: 'file',
          title: 'Upload PDF',
          options: {accept: 'application/pdf'},
          validation: (rule) =>
            rule.custom((file, context) => {
              if (file?.asset?._ref) return file.asset._ref.endsWith('-pdf') || 'Choose a PDF file.'
              const existing = (context.parent as {href?: string} | undefined)?.href
              return Boolean(existing) || 'Upload a PDF to add this entry.'
            }),
        }),
        defineField({
          name: 'href',
          title: 'Original website file',
          type: 'string',
          readOnly: true,
          hidden: ({value}) => !value,
          description: 'Used only when no replacement PDF has been uploaded.',
        }),
      ],
      preview: {
        select: {title: 'title', file: 'file.asset.originalFilename', href: 'href'},
        prepare: ({title, file, href}) => ({title, subtitle: file || href || 'Upload a PDF'}),
      },
    }),
  ],
})

const headings: Record<string, string> = {
  eyebrow: 'Label above heading',
  lead: 'Introduction',
  seoTitle: 'Browser title',
  seoDescription: 'Search description',
  readMoreHref: 'History button link',
  readMoreLabel: 'History button text',
  actionLabel: 'Optional sign-up button text',
  actionHref: 'Sign-up link',
  fallbackLabel: 'Form unavailable message',
  cityStateZip: 'City, state and ZIP code',
  openLabel: 'Open PDF link text',
  emptyMessage: 'Message when the list is empty',
  cardLabel: 'Program card link text',
}
const help: Record<string, string> = {
  aboutPage:
    'Use {street} for the shared address. Edit the mission, vision and values under Home Page.',
  programsPage:
    'Leave the heading and card link text empty to use Home Page → Programs. Edit services and photos in Programs.',
  eventsPage:
    'Empty fields use Home Page → Events. Add, remove or reorder the shared flyers there.',
  membershipPage:
    'The dues and card section are shared with Home Page → Membership. The payment form is managed in Bloomerang.',
  donatePage: 'The payment form and amounts are managed in Bloomerang.',
  volunteerPage: 'Use {email} and {phone} to insert the current contact details.',
  contactPage:
    'Contact details are also used in the footer, About Us, Volunteer and the payment form fallback messages.',
  storiesPage:
    'Add individual articles under Stories. Enable each full story when its text is ready.',
}

function pageField(id: PageId, name: string, initial: string) {
  const title = headings[name]
  const description = name === 'lead' ? help[id] : undefined
  const fieldset = name.startsWith('seo') ? 'search' : undefined
  if (name.endsWith('Href'))
    return defineField({
      name,
      title,
      type: 'url',
      description:
        'Enter a site path starting with / or an HTTPS URL. Clear the link to hide the button.',
      validation: (rule) =>
        rule
          .uri({allowRelative: true, scheme: ['https']})
          .custom(
            (value) =>
              !value ||
              /^(?:\/(?![/\\])|https:\/\/)/i.test(value) ||
              'Use a site path or an HTTPS URL.',
          ),
    })
  if (name === 'email')
    return defineField({name, type: 'email', validation: (rule) => rule.required()})
  if (name === 'phone')
    return defineField({
      name,
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^(?:\+?1[ .-]?)?\(?\d{3}\)?[ .-]?\d{3}[ .-]?\d{4}$/, {name: 'US phone number'}),
    })
  if (['lead', 'note', 'hours', 'disclaimer', 'documentsIntro', 'seoDescription'].includes(name)) {
    return defineField({
      name,
      title,
      fieldset,
      type: 'text',
      rows: 3,
      description,
      validation: (rule) => (name === 'seoDescription' ? rule.required() : rule),
    })
  }
  return defineField({
    name,
    title,
    fieldset,
    type: 'string',
    validation: (rule) =>
      ['actionLabel', 'readMoreLabel'].includes(name) || !initial ? rule : rule.required(),
  })
}

export const pageTypes = (Object.keys(pageLocations) as PageId[]).map((id) => {
  const {title} = pageLocations[id]
  return defineType({
    name: id,
    title,
    type: 'document',
    initialValue: initialPage(id),
    fieldsets: [
      {name: 'search', title: 'Search and sharing', options: {collapsible: true, collapsed: true}},
    ],
    fields: [
      ...Object.entries(pageDefaults[id]).map(([name, initial]) => pageField(id, name, initial)),
      ...(id === 'aboutPage' ? history : []),
      ...(id in initialDocuments ? [documents] : []),
    ],
    preview: {select: {subtitle: 'title'}, prepare: ({subtitle}) => ({title, subtitle})},
  })
})
