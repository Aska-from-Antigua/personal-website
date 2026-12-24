import { defineField, defineType } from 'sanity'
import { IconPicker, iconMedia } from '../components/icons.jsx'
import { ICON_KEYS } from './iconKeys.js'

const LINK_PATTERN = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i

/** Accepts a path on this site ("/about/", "/experience/#aws") or a full URL. */
export const checkLink = (value) => (
  !value || LINK_PATTERN.test(value) || 'Use a path like /about/ or a full URL starting with https://'
)

export const linkField = (options) => defineField({
  type: 'string',
  description: 'A path on this site (/experience/#aws) or a full URL (https://…).',
  validation: (rule) => rule.custom(checkLink),
  ...options,
})

export const orderField = defineField({
  name: 'order',
  title: 'Display order',
  type: 'number',
  description: 'Lower numbers come first. Leaving gaps (10, 20, 30) makes it easy to add things in between.',
})

export const icon = defineType({
  name: 'icon',
  title: 'Icon',
  type: 'object',
  fields: [
    defineField({
      name: 'builtIn',
      title: 'Built-in icon',
      type: 'string',
      options: { list: ICON_KEYS },
      components: { input: IconPicker },
      hidden: ({ parent }) => Boolean(parent?.upload?.asset),
    }),
    defineField({
      name: 'upload',
      title: 'Or upload your own',
      type: 'image',
      description: 'A square SVG or PNG.',
      options: { accept: 'image/svg+xml,image/png' },
      hidden: ({ parent }) => Boolean(parent?.builtIn),
    }),
  ],
  preview: {
    select: { builtIn: 'builtIn', upload: 'upload' },
    prepare: ({ builtIn, upload }) => ({
      title: ICON_KEYS.find((key) => key.value === builtIn)?.title || 'Uploaded icon',
      media: iconMedia(upload, builtIn),
    }),
  },
})

const textBlock = (styles) => ({
  type: 'block',
  styles: [{ title: 'Paragraph', value: 'normal' }, ...styles],
  lists: [],
  marks: {
    decorators: [
      { title: 'Bold', value: 'strong' },
      { title: 'Italic', value: 'em' },
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [linkField({ name: 'href', title: 'Link' })],
      },
    ],
  },
})

export const richText = defineType({ name: 'richText', title: 'Text', type: 'array', of: [textBlock([])] })

export const story = defineType({
  name: 'story',
  title: 'Story',
  type: 'array',
  of: [
    textBlock([{ title: 'Heading', value: 'h3' }]),
    {
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: { hotspot: true, accept: 'image/jpeg,image/png,image/webp' },
      fields: [
        defineField({ name: 'alt', title: 'Description', type: 'string', description: 'Read aloud by screen readers.' }),
        defineField({ name: 'caption', title: 'Caption', type: 'string' }),
      ],
    },
  ],
})
