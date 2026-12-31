import { defineField, defineType } from 'sanity'
import { orderField } from './fields.js'

export const poem = defineType({
  name: 'poem',
  title: 'Poem',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'text',
      title: 'Poem',
      type: 'text',
      rows: 24,
      description: 'Shown with the same line breaks. Leave an empty line between stanzas.',
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'note', title: 'Behind the poem', type: 'text', rows: 5, description: 'Optional. Closed under the poem until someone clicks it.' }),
    defineField({
      name: 'shape',
      title: 'Layout',
      type: 'string',
      description: 'Leave empty for a normal poem. "Keep the shape" is for poems whose lines draw something: lines never wrap, your spaces stay, every line is centered, and the text gets smaller on small screens to fit.',
      // The value is from when the T-shirt was the only shape. Changing it would mean changing the published poems.
      options: { list: [{ title: 'Keep the shape', value: 'shirt' }] },
    }),
    defineField({
      name: 'photos',
      title: 'Photos',
      type: 'array',
      description: 'Optional. Shown beside the poem, or under it on phones.',
      of: [{
        type: 'image',
        options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
        fields: [defineField({ name: 'alt', title: 'Description', type: 'string', description: 'Read aloud by screen readers.' })],
      }],
    }),
    defineField({ name: 'widePhotos', title: 'Show the photos at full width, under the poem', type: 'boolean' }),
    defineField({ name: 'credit', title: 'Photo credit', type: 'string', description: 'For pictures that are not yours, for example "Photos: New Balance".' }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'note', media: 'photos.0' } },
})
