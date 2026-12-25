import { defineField, defineType } from 'sanity'
import { pageGroups, seoFields } from './pageText.js'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  groups: pageGroups,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', group: 'content' }),
    defineField({ name: 'story', title: 'Story', type: 'story', group: 'content', description: 'An article in your own words. Use headings to break it up, and add photos between paragraphs.' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
})
