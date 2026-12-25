/**
 * Checks the path content takes through Sanity, without contacting it: the seed script's documents are
 * queried with the site's real GROQ query and must come out as the saved content they were made from.
 */

const groq = require('groq-js')
const { QUERY, imageUrl, loadContent, normalize, readSaved } = require('../src/data/content')
const { ICONS } = require('../src/data/icons')
const { buildDocuments } = require('../studio/scripts/documents')
const { ICON_KEYS } = require('../studio/schemas/iconKeys')

const run = async (documents) => (
  await (await groq.evaluate(groq.parse(QUERY), { dataset: documents })).get()
)

const assetDocument = (src, { width = 900, height = 900 } = {}) => ({
  // Files in /content/ are named after their asset, the rest have fixed names.
  _id: src.match(/^\/content\/(.+)\.\w+$/)?.[1] || `asset-${src.replace(/\W/g, '-')}`,
  _type: src.endsWith('.pdf') ? 'sanity.fileAsset' : 'sanity.imageAsset',
  url: `https://cdn.sanity.io/files/test${src}`,
  extension: src.split('.').pop(),
  metadata: { dimensions: { width, height } },
})

const seed = (content) => {
  const assets = new Map()
  const photos = new Map(content.poems.flatMap((poem) => poem.photos || []).map((photo) => [photo.src, photo]))
  const documents = buildDocuments(content, (src) => {
    assets.set(src, assetDocument(src, photos.get(src)))
    return assets.get(src)._id
  })
  return [...documents, ...assets.values()]
}

const profile = { _id: 'profile', _type: 'profile', name: 'Test' }

describe('Content', () => {
  test('seeded documents come back from the query as the saved content', async () => {
    const { content: saved, assets: files } = readSaved()
    const { content, assets } = normalize(await run(seed(saved)))

    const withoutPreviews = { ...saved, media: saved.media.map((item) => ({ ...item, preview: undefined })) }
    expect(content).toEqual(withoutPreviews)
    expect(assets.map((asset) => asset.src).sort()).toEqual(files.map((file) => file.src).sort())
  })

  test('seed documents have unique ids', () => {
    const ids = seed(readSaved().content).map((document) => document._id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('a profile alone is enough', async () => {
    const { content } = normalize(await run([profile]))
    expect(content).toEqual({
      profile: { name: 'Test' }, pages: [], captions: [], experience: [], media: [], poems: [],
    })
  })

  test('an empty dataset stops the build', async () => {
    const raw = await run([])
    expect(() => normalize(raw)).toThrow('no published Profile')
  })

  test('the live site is never built from the saved content', async () => {
    const env = { ...process.env }
    try {
      delete process.env.SANITY_READ_TOKEN
      delete process.env.CONTENT_SOURCE
      process.env.CONTEXT = 'production'
      await expect(loadContent()).rejects.toThrow('SANITY_READ_TOKEN')
      process.env.CONTEXT = 'deploy-preview'
      expect((await loadContent()).content).toEqual(readSaved().content)
    } finally {
      process.env = env
    }
  })

  test('unsafe links are dropped', async () => {
    const link = 'javascript:alert(1)'
    const { content } = normalize(await run([
      { ...profile, socialLinks: [{ _key: 'a', label: 'Bad', url: link }] },
      { _id: 'c', _type: 'homepageCaption', side: 'fun', icon: { builtIn: 'hat' }, text: 'Hi', link },
      { _id: 'aboutPage', _type: 'aboutPage', story: [{ _type: 'block', _key: 'b', markDefs: [{ _key: 'm', _type: 'link', href: link }], children: [] }] },
      { _id: 'm', _type: 'mediaItem', url: link, chapter: { _ref: 'aboutPage' } },
    ]))
    expect(JSON.stringify(content)).not.toContain('javascript:')
  })

  test('unfinished poems are left out', async () => {
    const { content } = normalize(await run([
      profile,
      { _id: 'p1', _type: 'poem', title: 'No text', text: ' ' },
      { _id: 'p2', _type: 'poem', title: 'Poem', text: 'Text' },
    ]))
    expect(content.poems.map((item) => item.id)).toEqual(['p2'])
  })

  test('media without a chapter is left out', async () => {
    const { content } = normalize(await run([
      profile,
      { _id: 'm1', _type: 'mediaItem', url: 'https://example.com/1' },
      { _id: 'm2', _type: 'mediaItem', url: 'https://example.com/2', chapter: { _type: 'reference', _ref: 'experience-nyu' } },
    ]))
    expect(content.media).toEqual([{ id: 'm2', url: 'https://example.com/2', chapter: 'experience-nyu' }])
  })

  test('photos in the story survive seeding and are saved as files', async () => {
    const photo = { _type: 'photo', _key: 'p', caption: 'Caption', image: { src: '/content/image-a-9x9-jpg.jpg', alt: 'Alt' } }
    const { content: saved } = readSaved()
    const { content, assets } = normalize(await run(seed({ ...saved, about: { ...saved.about, story: [photo] } })))
    expect(content.about.story).toEqual([photo])
    expect(assets.map((asset) => asset.src)).toContain(photo.image.src)
  })

  test('uploaded icons become files, not markup', async () => {
    const { content, assets } = normalize(await run([
      profile,
      { _id: 'image-abc-svg', _type: 'sanity.imageAsset', url: 'https://cdn.sanity.io/images/p/d/abc.svg', extension: 'svg' },
      { _id: 'c', _type: 'homepageCaption', side: 'work', text: 'Hi', icon: { upload: { asset: { _ref: 'image-abc-svg' } } } },
    ]))
    expect(content.captions[0].icon).toEqual({ src: '/content/image-abc-svg.svg' })
    expect(assets).toEqual([{ src: '/content/image-abc-svg.svg', url: 'https://cdn.sanity.io/images/p/d/abc.svg' }])
  })

  test('image URLs apply the crop from the Studio', () => {
    const asset = { url: 'https://cdn.sanity.io/images/p/d/a.jpg', width: 1000, height: 500 }
    expect(imageUrl({ asset, crop: { left: 0.1, right: 0.2, top: 0, bottom: 0.5 } }, { w: 900 }))
      .toBe('https://cdn.sanity.io/images/p/d/a.jpg?rect=100%2C0%2C700%2C250&w=900')
  })

  test('the Studio offers exactly the icons the site has', () => {
    expect(ICON_KEYS.map((icon) => icon.value).sort()).toEqual(Object.keys(ICONS).sort())
  })
})
