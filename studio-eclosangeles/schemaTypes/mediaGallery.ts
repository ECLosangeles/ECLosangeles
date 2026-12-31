import {initialMediaGallery} from '../../packages/content-schema/src/defaults'
import {defineField, defineType} from 'sanity'
import {videoList} from './videoList'

export const mediaGallery = defineType({
  name: 'mediaGallery',
  title: 'Media Gallery',
  type: 'document',
  initialValue: initialMediaGallery,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'intro',
      title: 'Introduction',
      type: 'text',
      rows: 3,
      description: 'Manage photos in Event Albums. All albums with the same year appear together.',
    }),
    defineField({name: 'videosTitle', title: 'Videos page title', type: 'string'}),
    defineField({name: 'videosIntro', title: 'Videos introduction', type: 'text', rows: 2}),
    videoList,
  ],
})
