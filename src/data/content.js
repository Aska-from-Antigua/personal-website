/**
 * All of the site's editorial content comes through here, at build time only.
 *
 * It is read from Sanity when SANITY_PROJECT_ID and SANITY_READ_TOKEN are set, and from the saved copy in
 * tests/fixtures otherwise. CONTENT_SOURCE=saved forces the saved copy, which is what `npm test` uses.
 * gatsby-node.js turns the result into GraphQL nodes for the pages.
 */

const fs = require('fs')
const path = require('path')
const axios = require('axios')
const { parse } = require('node-html-parser')

/**
 * @typedef {{ src: string, alt?: string }} Asset  A file copied into public/. src is its path on the site.
 * @typedef {{ builtIn?: string, src?: string }} Icon  A key of ICONS (src/data/icons.js), or an uploaded image.
 * @typedef {object[]} RichText  Portable Text blocks, drawn by src/components/richText.js.
 *
 * @typedef {object} Profile
 * @property {string} name
 * @property {string} [tagline]
 * @property {Asset} [workPhoto]
 * @property {Asset} [funPhoto]
 * @property {{ _key: string, label: string, url: string, side?: 'work' | 'fun' }[]} [socialLinks]
 * @property {Asset} [resume]
 *
 * @typedef {object} SiteContent
 * @property {Profile} profile
 * @property {{ id: string, heading?: string, lead?: string, seoTitle?: string, seoDescription?: string }[]} pages
 * @property {{ id: string, side: 'work' | 'fun', icon: Icon, text: string, label?: string, link?: string, ctaLabel?: string, copyValue?: string, order?: number }[]} captions
 * @property {{ id: string, anchor: string, icon?: Icon, navLabel?: string, title?: string, dateRange?: string, moments?: { _key: string, label?: string, body?: RichText, list?: string[] }[], order?: number }[]} experience
 * @property {{ id: string, chapter: string, url: string, title?: string, thumbnail?: Asset, publication?: string, date?: string, type?: string, order?: number, preview?: PagePreview }[]} media
 * @property {{ id: string, title: string, note?: string, text: string, shape?: 'shirt', photos?: (Asset & { _key: string })[], widePhotos?: boolean, credit?: string, order?: number }[]} poems
 * @property {{ id: string, title: string, category: string, cover?: Asset, comment?: string, link?: string, order?: number }[]} favorites
 * @property {{ id: string, question: string, answer: RichText, order?: number }[]} questions
 * @property {{ heading?: string, story?: RichText, closing?: string, seoTitle?: string, seoDescription?: string }} [about]
 *
 * @typedef {{ title: string, description: string, image: string, siteName: string }} PagePreview
 * @typedef {{ src: string, url?: string, file?: string }} AssetSource  Where to get the file served at src.
 */

const API_VERSION = '2025-02-19'
const SAVED_DIR = path.join(__dirname, '../../tests/fixtures')
const SAVED_CONTENT = path.join(SAVED_DIR, 'content.json')
const SAVED_ASSETS = path.join(SAVED_DIR, 'assets')

// These keep the same address whatever is uploaded, so links to them never break.
const WORK_PHOTO = '/images/homepage/back.jpg'
const FUN_PHOTO = '/images/homepage/hat.jpg'
const RESUME = '/Jerry_Aska_Resume.pdf'

const IMAGE = '{ alt, crop, "asset": asset->{ _id, url, extension, "width": metadata.dimensions.width, "height": metadata.dimensions.height } }'
const ICON = `{ builtIn, "upload": upload${IMAGE} }`
const ORDER = 'order(coalesce(order, 999999) asc, _createdAt asc)'

const QUERY = `{
  "profile": *[_type == "profile" && _id == "profile"][0]{
    name, tagline,
    "workPhoto": workPhoto${IMAGE},
    "funPhoto": funPhoto${IMAGE},
    socialLinks[]{ _key, label, url, "side": homepageSide },
    "resume": resume.asset->{ url }
  },
  "pages": *[_type == "pageText"] | order(_id asc){ "id": _id, heading, lead, seoTitle, seoDescription },
  "captions": *[_type == "homepageCaption"] | order(side desc, coalesce(order, 999999) asc, _createdAt asc){
    "id": _id, side, "icon": icon${ICON}, text, label, link, ctaLabel, copyValue, order
  },
  "experience": *[_type == "experienceChapter"] | ${ORDER}{
    "id": _id, "anchor": coalesce(anchor.current, _id), "icon": icon${ICON}, navLabel, title, dateRange,
    moments[]{ _key, label, body, list }, order
  },
  "media": *[_type == "mediaItem"] | ${ORDER}{
    "id": _id, "chapter": chapter._ref, url, title, "thumbnail": thumbnail${IMAGE}, publication, date, type, order
  },
  "about": *[_type == "aboutPage" && _id == "aboutPage"][0]{
    heading, story[]{ _type == "photo" => { _type, _key, caption, "image": ${IMAGE} }, _type != "photo" => { ... } }, closing, seoTitle, seoDescription
  },
  "poems": *[_type == "poem"] | ${ORDER}{ "id": _id, title, note, text, shape, photos[]{ _key, "image": ${IMAGE} }, widePhotos, credit, order },
  "favorites": *[_type == "favorite"] | ${ORDER}{
    "id": _id, title, category, "cover": cover${IMAGE}, comment, link, order
  },
  "questions": *[_type == "interviewQuestion"] | ${ORDER}{ "id": _id, question, answer, order }
}`

/** Removes nulls (GROQ's "missing") and objects left empty by that, so optional fields are simply absent. */
const compact = (value) => {
  if (Array.isArray(value)) return value.map(compact).filter((item) => item !== undefined)
  if (value === null) return undefined
  if (typeof value !== 'object') return value
  const entries = Object.entries(value).map(([key, item]) => [key, compact(item)]).filter(([, item]) => item !== undefined)
  return entries.length ? Object.fromEntries(entries) : undefined
}

/** Only lets through links that are safe in an href. Drops anything else, such as javascript: URLs. */
const safeLink = (link) => (/^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(link || '') ? link : undefined)

/**
 * Builds a Sanity image URL, applying the crop chosen in the Studio.
 * @param {{ crop?: object, asset: { url: string, width?: number, height?: number } }} image
 * @param {Record<string, string | number>} [params] See https://www.sanity.io/docs/image-urls
 */
const imageUrl = ({ crop, asset }, params = {}) => {
  const url = new URL(asset.url)
  if (crop && asset.width && asset.height) {
    const { left = 0, top = 0, right = 0, bottom = 0 } = crop
    const rect = [left * asset.width, top * asset.height, (1 - left - right) * asset.width, (1 - top - bottom) * asset.height]
    if (left || top || right || bottom) url.searchParams.set('rect', rect.map(Math.round).join(','))
  }
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, String(value)))
  return url.href
}

/**
 * Turns the query result into the shape the site uses, and lists the files it needs.
 * @param {object} raw
 * @returns {{ content: SiteContent, assets: AssetSource[] }}
 */
const normalize = (raw) => {
  const data = compact(raw) || {}
  if (!data.profile?.name) {
    throw new Error('Sanity returned no published Profile with a name. Check SANITY_DATASET, and that the Profile is published.')
  }

  const assets = []
  const image = (value, params, src) => {
    if (!value?.asset?.url) return undefined
    const { asset, alt } = value
    const vector = asset.extension === 'svg'
    const file = src || `/content/${asset._id}.${asset.extension}`
    assets.push({ src: file, url: vector ? asset.url : imageUrl(value, { fit: 'max', q: 85, ...params }) })
    return compact({ src: file, alt })
  }
  const icon = (value) => {
    if (value?.upload?.asset) return { src: image(value.upload, { w: 360 }).src }
    return value?.builtIn ? { builtIn: value.builtIn } : undefined
  }
  const richText = (blocks) => blocks?.map((block) => ({
    ...block,
    markDefs: (block.markDefs || []).map((mark) => ({ ...mark, href: safeLink(mark.href) })),
  }))

  const { profile } = data
  if (profile.resume?.url) assets.push({ src: RESUME, url: profile.resume.url })

  const content = compact({
    profile: {
      ...profile,
      workPhoto: image(profile.workPhoto, { w: 900, fm: 'jpg' }, WORK_PHOTO),
      funPhoto: image(profile.funPhoto, { w: 900, fm: 'jpg' }, FUN_PHOTO),
      socialLinks: profile.socialLinks?.filter((link) => link.label && safeLink(link.url)),
      resume: profile.resume?.url ? { src: RESUME } : undefined,
    },
    pages: data.pages,
    // An icon with nothing to say, or a caption with no icon to tap, can't be shown on the homepage.
    captions: data.captions
      .map((caption) => ({ ...caption, icon: icon(caption.icon), link: safeLink(caption.link) }))
      .filter((caption) => caption.side && caption.icon && caption.text),
    experience: data.experience.map((chapter) => ({
      ...chapter,
      icon: icon(chapter.icon),
      moments: chapter.moments?.map((moment) => ({ ...moment, body: richText(moment.body) })),
    })),
    // Media is shown with the Experience chapter it was put with.
    media: data.media
      .filter((item) => item.chapter)
      .map((item) => ({ ...item, thumbnail: image(item.thumbnail, { w: 800 }) }))
      .filter((item) => /^https?:\/\//i.test(item.url || '')),
    about: data.about && {
      ...data.about,
      // Photos sit between the paragraphs of the story.
      story: data.about.story?.map((block) => {
        if (block._type !== 'photo') return richText([block])[0]
        const { _type, _key, caption } = block
        return { _type, _key, caption, image: image(block.image, { w: 1600 }) }
      }).filter((block) => block._type !== 'photo' || block.image),
    },
    poems: data.poems
      .filter((item) => item.title && item.text?.trim())
      .map((item) => ({
        ...item,
        photos: item.photos?.filter((photo) => photo.image?.asset).map(({ _key, image: photo }) => ({ _key, ...image(photo, { w: 800 }) })),
      })),
    favorites: data.favorites
      .filter((item) => item.title && item.category)
      .map((item) => ({ ...item, cover: image(item.cover, { h: 480 }), link: safeLink(item.link) })),
    // A question shows once it has an answer.
    questions: data.questions
      .filter((item) => item.question && item.answer?.some((block) => block.children?.some((span) => span.text?.trim())))
      .map((item) => ({ ...item, answer: richText(item.answer) })),
  })

  return { content, assets }
}

// Titles of the pages some sites answer with instead of the article.
const BOT_CHECK = /^(one moment|just a moment|attention required|access denied)/i

/**
 * Reads the title, description and picture a page advertises for link previews.
 * @param {string} url
 * @returns {Promise<PagePreview | undefined>}
 */
const fetchPreview = async (url) => {
  try {
    const { data } = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
      },
      timeout: 10000,
    })

    const root = parse(data)
    if (BOT_CHECK.test(root.querySelector('title')?.text.trim() || '')) throw new Error('the site asked for a bot check')

    const getMetaContent = (property, name) => {
      const metaProperty = root.querySelector(`meta[property="${property}"]`)
      const metaName = root.querySelector(`meta[name="${name}"]`)
      return metaProperty?.getAttribute('content') || metaName?.getAttribute('content') || ''
    }

    return {
      title: getMetaContent('og:title', 'twitter:title') ||
             root.querySelector('title')?.text ||
             'No title',
      description: getMetaContent('og:description', 'twitter:description') ||
                   getMetaContent('description', 'description') ||
                   '',
      image: getMetaContent('og:image', 'twitter:image') || '',
      siteName: getMetaContent('og:site_name', 'og:site_name') ||
                new URL(url).hostname ||
                '',
    }
  } catch (error) {
    console.warn(`No preview for ${url}: ${error.message}. Using the saved one if there is one. Without either, it needs a title in Sanity to show.`)
    return undefined
  }
}

/** @returns {Promise<{ content: SiteContent, assets: AssetSource[] }>} */
const fetchFromSanity = async () => {
  const { SANITY_PROJECT_ID, SANITY_READ_TOKEN, SANITY_DATASET = 'production' } = process.env
  // The live API rather than the CDN, which can lag behind the publish that triggered this build.
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v${API_VERSION}/data/query/${SANITY_DATASET}`
  let raw
  try {
    const response = await axios.get(url, {
      params: { query: QUERY, perspective: 'published' },
      headers: { Authorization: `Bearer ${SANITY_READ_TOKEN}` },
      timeout: 30000,
    })
    raw = response.data.result
  } catch (error) {
    // The original error carries the request headers, token included, so it must not reach the build log.
    const reason = error.response?.data?.error?.description || error.response?.data?.message || error.message
    throw new Error(`Could not read content from Sanity: ${reason}`)
  }

  const { content, assets } = normalize(raw)
  const previews = await Promise.all(content.media.map((item) => fetchPreview(item.url)))
  // Some news sites block previews now and then. The last saved one keeps their cards on the page.
  const saved = new Map(readSaved().content.media.map((item) => [item.url, item.preview]))
  content.media = content.media.map((item, index) => compact({ ...item, preview: previews[index] || saved.get(item.url) }))
  return { content, assets }
}

const listFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true, recursive: true })
  .filter((entry) => entry.isFile() && !entry.name.startsWith('.'))
  .map((entry) => path.join(entry.parentPath || entry.path, entry.name))

/** @returns {{ content: SiteContent, assets: AssetSource[] }} */
const readSaved = () => ({
  content: JSON.parse(fs.readFileSync(SAVED_CONTENT, 'utf8')),
  assets: listFiles(SAVED_ASSETS).map((file) => ({
    src: `/${path.relative(SAVED_ASSETS, file).split(path.sep).join('/')}`,
    file,
  })),
})

const usesSanity = () => (
  process.env.CONTENT_SOURCE !== 'saved' && Boolean(process.env.SANITY_PROJECT_ID && process.env.SANITY_READ_TOKEN)
)

/** @returns {Promise<{ content: SiteContent, assets: AssetSource[] }>} */
const loadContent = async () => (usesSanity() ? fetchFromSanity() : readSaved())

/**
 * Copies or downloads every asset to its path under dir.
 * @param {AssetSource[]} assets
 * @param {string} dir
 */
const writeAssets = (assets, dir) => Promise.all(assets.map(async ({ src, url, file }) => {
  const target = path.join(dir, src)
  const body = file
    ? fs.readFileSync(file)
    : (await axios.get(url, { responseType: 'arraybuffer', timeout: 60000 })).data
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(target, body)
}))

module.exports = {
  QUERY, SAVED_ASSETS, SAVED_CONTENT, fetchFromSanity, imageUrl, loadContent, normalize, readSaved, usesSanity, writeAssets,
}
