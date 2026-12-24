import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemas/index.js'
import { SINGLETON_TYPES, structure } from './structure.js'

// Singletons can be edited and published, but not created twice, duplicated or deleted.
const SINGLETON_ACTIONS = ['publish', 'discardChanges', 'restore']

export default defineConfig({
  title: 'Personal Website',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID,
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_TYPES.includes(schemaType)),
  },
  document: {
    actions: (actions, { schemaType }) => (
      SINGLETON_TYPES.includes(schemaType)
        ? actions.filter(({ action }) => SINGLETON_ACTIONS.includes(action))
        : actions
    ),
  },
})
