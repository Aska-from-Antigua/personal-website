import { defineField, defineType } from 'sanity'
import { linkField, orderField } from './fields.js'

// Each category is a row on the About page, titled with the name here.
const CATEGORIES = ['Music', 'Anime', 'TV shows', 'Movies', 'Books', 'Games', 'Food', 'Places']

export const favorite = defineType({
  name: 'favorite',
  title: 'Favorite',
  type: 'document',
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Rows appear in the order of their first favorite.',
      options: { list: CATEGORIES },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Cover image',
      type: 'image',
      description: 'An album cover, poster, book cover or photo. The title is shown in its place if this is empty.',
      options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
    }),
    defineField({ name: 'comment', title: 'Comment', type: 'text', rows: 2, description: 'Optional. A few words on why.' }),
    linkField({ name: 'link', title: 'Link' }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title', subtitle: 'category', media: 'cover' } },
})
