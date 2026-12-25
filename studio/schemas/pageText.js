import { defineField, defineType } from 'sanity'

export const seoFields = [
  defineField({
    name: 'seoTitle',
    title: 'Browser tab title',
    type: 'string',
    description: 'Your name is added after it. The homepage uses your name and tagline instead.',
    group: 'seo',
  }),
  defineField({
    name: 'seoDescription',
    title: 'Search description',
    type: 'text',
    rows: 3,
    description: 'Shown in search results and link previews. The homepage one is used for any page that has none.',
    group: 'seo',
  }),
]

export const pageGroups = [
  { name: 'content', title: 'Content', default: true },
  { name: 'seo', title: 'SEO' },
]

export const pageText = defineType({
  name: 'pageText',
  title: 'Page heading and SEO',
  type: 'document',
  groups: pageGroups,
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      group: 'content',
      hidden: ({ document }) => document?._id?.endsWith('page-home'),
    }),
    defineField({
      name: 'lead',
      title: 'Line under the heading',
      type: 'text',
      rows: 2,
      group: 'content',
      // These pages go straight from the heading to their content.
      hidden: ({ document }) => /page-(home|experience|resume)$/.test(document?._id),
    }),
    ...seoFields,
  ],
  preview: {
    select: { title: 'heading', subtitle: 'lead' },
    prepare: ({ title, subtitle }) => ({ title: title || 'Homepage', subtitle }),
  },
})
