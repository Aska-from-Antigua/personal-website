import { defineField, defineType } from 'sanity'
import { orderField } from './fields.js'

export const interviewQuestion = defineType({
  name: 'interviewQuestion',
  title: 'Interview question',
  type: 'document',
  fields: [
    defineField({ name: 'question', title: 'Question', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'answer', title: 'Answer', type: 'richText', description: 'The question shows on the site once this is filled in.' }),
    orderField,
  ],
  orderings: [{ title: 'Display order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'question', answer: 'answer' },
    prepare: ({ title, answer }) => ({
      title,
      subtitle: answer?.[0]?.children?.map((span) => span.text).join('') || 'No answer yet',
    }),
  },
})
