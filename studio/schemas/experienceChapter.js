import { defineArrayMember, defineField, defineType } from 'sanity'
import { iconMedia } from '../components/icons.jsx'
import { orderField } from './fields.js'

export const experienceChapter = defineType({
  name: 'experienceChapter',
  title: 'Experience chapter',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'anchor',
      title: 'Anchor',
      type: 'slug',
      description: 'The end of the link to this chapter: "aws" makes /experience/#aws. Changing it breaks links that use it.',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'icon', title: 'Icon', type: 'icon' }),
    defineField({ name: 'navLabel', title: 'Navigation label', type: 'string', description: 'A short name. The title is used if this is empty.' }),
    defineField({ name: 'dateRange', title: 'Dates', type: 'string', description: 'For example "2023 – 2026".' }),
    defineField({
      name: 'moments',
      title: 'Moments',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'moment',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', description: 'For example "2018" or "Junior year".' }),
            defineField({ name: 'body', title: 'Text', type: 'richText' }),
            defineField({ name: 'list', title: 'Bullet list', type: 'array', of: [{ type: 'text', rows: 2 }] }),
          ],
          preview: { select: { title: 'label' } },
        }),
      ],
    }),
    // No longer shown on the site. Kept so documents that still have them don't show a warning.
    defineField({ name: 'resumeTitle', type: 'string', hidden: true }),
    defineField({ name: 'resumeNote', type: 'string', hidden: true }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title', subtitle: 'dateRange', builtIn: 'icon.builtIn', upload: 'icon.upload' },
    prepare: ({ title, subtitle, builtIn, upload }) => ({ title, subtitle, media: iconMedia(upload, builtIn) }),
  },
})
