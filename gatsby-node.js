require('dotenv').config({ quiet: true })

const path = require('path')
const { loadContent, usesSanity, writeAssets } = require('./src/data/content')

// Every field that can be empty in Sanity is nullable here, so queries still work when nothing has been filled in.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type ContentImage { src: String!, alt: String }
    type ContentPhoto { _key: String!, src: String!, alt: String }
    type ContentIcon { builtIn: String, src: String }
    type ContentSocialLink { label: String!, url: String!, side: String }
    type ContentMoment { _key: String!, label: String, body: JSON, list: [String!] }
    type ContentPreview { title: String, description: String, image: String, siteName: String }

    type ContentProfile implements Node @dontInfer {
      name: String!
      tagline: String
      workPhoto: ContentImage
      funPhoto: ContentImage
      socialLinks: [ContentSocialLink!]
      resume: ContentImage
    }
    type ContentPage implements Node @dontInfer {
      contentId: String!
      heading: String
      lead: String
      seoTitle: String
      seoDescription: String
    }
    type ContentCaption implements Node @dontInfer {
      contentId: String!
      position: Int!
      side: String!
      icon: ContentIcon!
      text: String!
      label: String
      link: String
      ctaLabel: String
      copyValue: String
    }
    type ContentExperience implements Node @dontInfer {
      contentId: String!
      position: Int!
      anchor: String!
      icon: ContentIcon
      navLabel: String
      title: String
      dateRange: String
      moments: [ContentMoment!]
    }
    type ContentMedia implements Node @dontInfer {
      contentId: String!
      position: Int!
      chapter: String!
      url: String!
      title: String
      thumbnail: ContentImage
      publication: String
      preview: ContentPreview
    }
    type ContentPoem implements Node @dontInfer {
      contentId: String!
      position: Int!
      title: String!
      note: String
      text: String!
      shape: String
      photos: [ContentPhoto!]
      widePhotos: Boolean
      credit: String
    }
    type ContentFavorite implements Node @dontInfer {
      contentId: String!
      position: Int!
      title: String!
      category: String!
      cover: ContentImage
      comment: String
      link: String
    }
    type ContentQuestion implements Node @dontInfer {
      contentId: String!
      position: Int!
      question: String!
      answer: JSON!
    }
    type ContentAbout implements Node @dontInfer {
      heading: String
      story: JSON
      closing: String
      seoTitle: String
      seoDescription: String
    }
  `)
}

exports.sourceNodes = async ({ actions, createNodeId, createContentDigest, reporter }) => {
  if (usesSanity()) reporter.info('Reading content from Sanity')
  else if (process.env.NETLIFY && process.env.CONTENT_SOURCE !== 'saved') reporter.warn('No Sanity token is set, so this deploy uses the saved content in tests/fixtures')
  else reporter.info('Reading the saved content in tests/fixtures')

  const { content, assets } = await loadContent()
  await writeAssets(assets, path.join(__dirname, 'public'))

  const createNodes = (type, items) => items.forEach(({ id: contentId = type, ...item }, position) => {
    const fields = { ...item, contentId, position }
    actions.createNode({
      ...fields,
      id: createNodeId(`${type}-${contentId}`),
      internal: { type, contentDigest: createContentDigest(fields) },
    })
  })

  createNodes('ContentProfile', [content.profile])
  createNodes('ContentPage', content.pages)
  createNodes('ContentCaption', content.captions)
  createNodes('ContentExperience', content.experience)
  // An item needs a title to be worth a card: its own, or the one its page advertises.
  createNodes('ContentMedia', content.media.filter((item) => item.title || item.preview))
  createNodes('ContentPoem', content.poems)
  createNodes('ContentFavorite', content.favorites)
  createNodes('ContentQuestion', content.questions)
  if (content.about) createNodes('ContentAbout', [content.about])
}

// Pages that became part of another one. This covers links followed inside the site; netlify.toml covers the rest.
exports.createPages = ({ actions }) => {
  const moved = { '/journey': '/about/#my-story', '/media': '/experience/' }
  Object.entries(moved).forEach(([from, toPath]) => {
    [from, `${from}/`].forEach((fromPath) => {
      actions.createRedirect({ fromPath, toPath, isPermanent: true, redirectInBrowser: true })
    })
  })
}
