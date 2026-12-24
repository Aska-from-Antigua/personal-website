/**
 * Checks the path content takes through Sanity, without contacting it: the seed script's documents are
 * queried with the site's real GROQ query and must come out as the saved content they were made from.
 */

const groq = require('groq-js')
const { QUERY, imageUrl, normalize, readSaved } = require('../src/data/content')
const { ICONS } = require('../src/data/icons')
const { buildDocuments } = require('../studio/scripts/documents')
const { ICON_KEYS } = require('../studio/schemas/iconKeys')

const run = async (documents) => (
  await (await groq.evaluate(groq.parse(QUERY), { dataset: documents })).get()
)

const assetDocument = (src) => ({
  // Files in /content/ are named after their asset, the rest have fixed names.
  _id: src.match(/^\/content\/(.+)\.\w+$/)?.[1] || `asset-${src.replace(/\W/g, '-')}`,
  _type: src.endsWith('.pdf') ? 'sanity.fileAsset' : 'sanity.imageAsset',
  url: `https://cdn.sanity.io/files/test${src}`,
  extension: src.split('.').pop(),
  metadata: { dimensions: { width: 900, height: 900 } },
})

const seed = (content) => {
  const assets = new Map()
  const documents = buildDocuments(content, (src) => {
    assets.set(src, assetDocument(src))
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
      profile: { name: 'Test' }, pages: [], captions: [], experience: [], media: [], poems: [], favorites: [], questions: [],
    })
  })

  test('an empty dataset stops the build', async () => {
    const raw = await run([])
    expect(() => normalize(raw)).toThrow('no published Profile')
  })

  test('unsafe links are dropped', async () => {
    const link = 'javascript:alert(1)'
    const { content } = normalize(await run([
      { ...profile, socialLinks: [{ _key: 'a', label: 'Bad', url: link }] },
      { _id: 'c', _type: 'homepageCaption', side: 'fun', icon: { builtIn: 'hat' }, text: 'Hi', link },
      { _id: 'aboutPage', _type: 'aboutPage', story: [{ _type: 'block', _key: 'b', markDefs: [{ _key: 'm', _type: 'link', href: link }], children: [] }] },
      { _id: 'm', _type: 'mediaItem', url: link, chapter: { _ref: 'aboutPage' } },
      { _id: 'f', _type: 'favorite', title: 'Album', category: 'Music', link },
    ]))
    expect(JSON.stringify(content)).not.toContain('javascript:')
  })

  test('unfinished poems and favorites, and unanswered questions are left out', async () => {
    const { content } = normalize(await run([
      profile,
      { _id: 'p1', _type: 'poem', title: 'No text', text: ' ' },
      { _id: 'p2', _type: 'poem', title: 'Poem', text: 'Text' },
      { _id: 'f1', _type: 'favorite', title: 'No category' },
      { _id: 'f2', _type: 'favorite', title: 'Album', category: 'Music' },
      { _id: 'q1', _type: 'interviewQuestion', question: 'No answer?' },
      { _id: 'q2', _type: 'interviewQuestion', question: 'Blank?', answer: [{ _type: 'block', _key: 'b', children: [{ _type: 'span', _key: 's', text: ' ' }] }] },
      { _id: 'q3', _type: 'interviewQuestion', question: 'Answered?', answer: [{ _type: 'block', _key: 'b', children: [{ _type: 'span', _key: 's', text: 'Yes' }] }] },
    ]))
    expect(content.poems.map((item) => item.id)).toEqual(['p2'])
    expect(content.favorites.map((item) => item.id)).toEqual(['f2'])
    expect(content.questions.map((item) => item.id)).toEqual(['q3'])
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
