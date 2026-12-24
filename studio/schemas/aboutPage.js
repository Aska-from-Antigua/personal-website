import { defineArrayMember, defineField, defineType } from 'sanity'
import { iconMedia } from '../components/icons.jsx'
import { linkField } from './fields.js'
import { pageGroups, seoFields } from './pageText.js'

export const aboutPage = defineType({
  name: 'aboutPage',
  title: 'About page',
  type: 'document',
  groups: pageGroups,
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', group: 'content' }),
    // No longer shown on the site. Kept so a page that still has it doesn't show a warning.
    defineField({ name: 'lead', type: 'text', hidden: true }),
    defineField({ name: 'story', title: 'Story', type: 'story', group: 'content', description: 'An article in your own words. Use headings to break it up, and add photos between paragraphs.' }),
    defineField({
      name: 'sections',
      title: 'Chapter cards (no longer shown)',
      type: 'array',
      description: 'The old About page. Reuse anything you want to keep, then clear it.',
      hidden: ({ value }) => !value?.length,
      group: 'content',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'aboutSection',
          fields: [
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'icon', title: 'Icon', type: 'icon' }),
            defineField({ name: 'body', title: 'Text', type: 'richText' }),
            linkField({ name: 'link', title: 'Link' }),
            defineField({ name: 'linkLabel', title: 'Link label', type: 'string', description: '"Read more" is used if this is empty.' }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'link', builtIn: 'icon.builtIn', upload: 'icon.upload' },
            prepare: ({ title, subtitle, builtIn, upload }) => ({ title, subtitle, media: iconMedia(upload, builtIn) }),
          },
        }),
      ],
    }),
    defineField({ name: 'closing', title: 'Closing line', type: 'text', rows: 3, group: 'content' }),
    ...seoFields,
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
})
