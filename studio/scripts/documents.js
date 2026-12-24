/**
 * Turns the site's saved content (tests/fixtures/content.json) back into Sanity documents.
 *
 * @param {import('../../src/data/content').SiteContent} content
 * @param {(src: string) => string} assetId Gives the Sanity asset id of a file, from its path on the site.
 * @returns {object[]} Documents with fixed ids, ready for createOrReplace.
 */
export const buildDocuments = (content, assetId) => {
  const asset = (type, value) => value && {
    _type: type,
    ...(value.alt && { alt: value.alt }),
    asset: { _type: 'reference', _ref: assetId(value.src) },
  }
  const icon = (value) => value && {
    _type: 'icon',
    ...(value.src ? { upload: asset('image', value) } : { builtIn: value.builtIn }),
  }
  const document = (_type, { id, ...fields }) => ({ _type, _id: id, ...fields })
  const { profile, about } = content

  const documents = [
    document('profile', {
      ...profile,
      id: 'profile',
      workPhoto: asset('image', profile.workPhoto),
      funPhoto: asset('image', profile.funPhoto),
      socialLinks: profile.socialLinks?.map(({ side, ...link }) => ({ _type: 'socialLink', ...link, homepageSide: side })),
      resume: asset('file', profile.resume),
    }),
    ...content.pages.map((page) => document('pageText', page)),
    ...content.captions.map((caption) => document('homepageCaption', { ...caption, icon: icon(caption.icon) })),
    ...content.experience.map(({ anchor, ...chapter }) => document('experienceChapter', {
      ...chapter,
      anchor: { _type: 'slug', current: anchor },
      icon: icon(chapter.icon),
      moments: chapter.moments?.map((moment) => ({ _type: 'moment', ...moment })),
    })),
    // preview is read from the linked page on every build, so it isn't stored in Sanity.
    ...content.media.map(({ preview, ...item }) => document('mediaItem', { // eslint-disable-line no-unused-vars
      ...item,
      chapter: { _type: 'reference', _ref: item.chapter },
      thumbnail: asset('image', item.thumbnail),
    })),
    ...content.poems.map((item) => document('poem', {
      ...item,
      photos: item.photos?.map(({ _key, ...photo }) => ({ _key, ...asset('image', photo) })),
    })),
    ...content.favorites.map((item) => document('favorite', { ...item, cover: asset('image', item.cover) })),
    ...content.questions.map((item) => document('interviewQuestion', item)),
    about && document('aboutPage', {
      ...about,
      id: 'aboutPage',
      story: about.story?.map(({ image, ...block }) => (image ? { ...block, ...asset('image', image), _type: 'photo' } : block)),
    }),
  ].filter(Boolean)

  // Drops the undefined fields.
  return JSON.parse(JSON.stringify(documents))
}
