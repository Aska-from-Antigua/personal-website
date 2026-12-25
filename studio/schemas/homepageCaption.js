import { defineField, defineType } from 'sanity'
import { iconMedia } from '../components/icons.jsx'
import { linkField, orderField } from './fields.js'

export const homepageCaption = defineType({
  name: 'homepageCaption',
  title: 'Homepage caption',
  type: 'document',
  fields: [
    defineField({
      name: 'side',
      title: 'Side',
      type: 'string',
      options: {
        list: [
          { value: 'work', title: 'Work' },
          { value: 'fun', title: 'Fun' },
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'icon', title: 'Icon', type: 'icon', validation: (rule) => rule.required() }),
    defineField({ name: 'text', title: 'Caption', type: 'text', rows: 2, validation: (rule) => rule.required() }),
    defineField({
      name: 'label',
      title: 'Icon description',
      type: 'string',
      description: 'Read aloud by screen readers, for example "Chess knight: chess". The caption is used if this is empty.',
    }),
    linkField({
      name: 'link',
      title: 'Link',
      hidden: ({ document }) => Boolean(document?.copyValue),
    }),
    defineField({
      name: 'copyValue',
      title: 'Text to copy',
      type: 'string',
      description: 'Adds a button that copies this, such as a Pokémon GO trainer code. Replaces the link.',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button or link label',
      type: 'string',
      description: 'For example "Read my story" or "Copy trainer code". A link says "Read more" if this is empty.',
    }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'text', subtitle: 'side', builtIn: 'icon.builtIn', upload: 'icon.upload' },
    prepare: ({ title, subtitle, builtIn, upload }) => ({ title, subtitle, media: iconMedia(upload, builtIn) }),
  },
})
