import { defineField, defineType } from 'sanity'
import { orderField } from './fields.js'

export const mediaItem = defineType({
  name: 'mediaItem',
  title: 'Media item',
  type: 'document',
  fields: [
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      description: 'The title and site name are read from this page. Fill in the fields below to replace them.',
      validation: (rule) => rule.required().uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'chapter',
      title: 'Show with',
      type: 'reference',
      to: [{ type: 'experienceChapter' }],
      description: 'The Experience chapter this appears in. It stays off the site while this is empty.',
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      description: 'If the page blocks previews (Facebook and some news sites do), the item only shows once this is filled in.',
    }),
    defineField({ name: 'thumbnail', title: 'Thumbnail', type: 'image', description: 'Shown beside the title. Without one the card is only text.', options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' } }),
    defineField({ name: 'publication', title: 'Publication', type: 'string' }),
    defineField({ name: 'date', title: 'Date', type: 'date', description: 'For your records. Not shown on the site yet.' }),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      description: 'For your records. Not shown on the site yet.',
      options: {
        list: [
          { value: 'article', title: 'Article' },
          { value: 'post', title: 'Post' },
          { value: 'video', title: 'Video' },
          { value: 'podcast', title: 'Podcast' },
        ],
      },
    }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title', url: 'url', media: 'thumbnail' },
    prepare: ({ title, url, media }) => ({ title: title || url, subtitle: title ? url : undefined, media }),
  },
})
