import {defineArrayMember, defineField} from 'sanity'

export const videoList = defineField({
  name: 'videos',
  title: 'YouTube Videos',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'object',
      fields: [
        defineField({
          name: 'title',
          title: 'Video Title',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'url',
          title: 'YouTube URL',
          type: 'url',
          validation: (rule) =>
            rule
              .required()
              .custom((url) =>
                !url ||
                /^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/(?:watch\?.*v=|embed\/|shorts\/)|(?:www\.)?youtu\.be\/)\S+/i.test(
                  url,
                )
                  ? true
                  : 'Use a YouTube watch, share, embed or Shorts link.',
              ),
        }),
      ],
      preview: {select: {title: 'title', subtitle: 'url'}},
    }),
  ],
})
