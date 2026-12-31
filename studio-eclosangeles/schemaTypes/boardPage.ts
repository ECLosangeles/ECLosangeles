import {initialBoard} from '../../packages/content-schema/src/defaults'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const boardPage = defineType({
  name: 'boardPage',
  title: 'Our Board',
  type: 'document',
  initialValue: initialBoard,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'intro', title: 'Introduction (optional)', type: 'text', rows: 2}),
    defineField({
      name: 'members',
      title: 'Board members and leadership',
      description: 'Add a member or drag to change the display order. Photos can be added later.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'member',
          title: 'Member',
          type: 'object',
          fields: [
            defineField({name: 'name', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'role', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'bio', title: 'Biography', type: 'text', rows: 4}),
            defineField({
              name: 'photo',
              type: 'image',
              description: 'Place the hotspot over the face for a square portrait.',
              options: {hotspot: true},
            }),
          ],
          preview: {select: {title: 'name', subtitle: 'role', media: 'photo'}},
        }),
      ],
    }),
  ],
})
