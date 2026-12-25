import { defineArrayMember, defineField, defineType } from 'sanity'
import { linkField } from './fields.js'

const photo = (name, title) => defineField({
  name,
  title,
  type: 'image',
  options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
  fields: [
    defineField({ name: 'alt', title: 'Description', type: 'string', description: 'Read aloud by screen readers.' }),
  ],
})

export const profile = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  fields: [
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'tagline',
      title: 'Work-side tagline',
      type: 'string',
      description: 'Follows your name in the homepage title that browsers and search results show.',
    }),
    photo('workPhoto', 'Work photo'),
    photo('funPhoto', 'Fun photo'),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      description: 'Work links end the Experience page, and fun ones the About page.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'socialLink',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (rule) => rule.required() }),
            linkField({
              name: 'url',
              title: 'Link',
              description: 'A full URL, or mailto:you@example.com for email.',
            }),
            defineField({
              name: 'homepageSide',
              title: 'Side',
              type: 'string',
              description: 'Shown on this side only. Leave it empty for both.',
              options: {
                list: [
                  { value: 'work', title: 'Work side' },
                  { value: 'fun', title: 'Fun side' },
                ],
                layout: 'radio',
                direction: 'horizontal',
              },
            }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        }),
      ],
    }),
    defineField({ name: 'resume', title: 'Resume', type: 'file', options: { accept: 'application/pdf' } }),
  ],
  preview: { select: { title: 'name', subtitle: 'tagline', media: 'workPhoto' } },
})
