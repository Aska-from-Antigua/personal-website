import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID,
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
  // The deployed Studio (jerryaska.sanity.studio). Remove this when copying the Studio for another site.
  deployment: { appId: 'h1o1ebrtvve6d1xz04yoe9ep' },
})
