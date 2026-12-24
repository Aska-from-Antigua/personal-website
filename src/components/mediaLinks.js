import * as React from 'react'
import { graphql } from 'gatsby'
import * as styles from './mediaLinks.module.css'

export const query = graphql`
  fragment MediaLink on ContentMedia {
    contentId
    chapter
    url
    title
    thumbnail { src }
    publication
    preview { title description image siteName }
  }
`

/** @returns {Map<string, object[]>} The media of each chapter, by the chapter's id. */
export const mediaByChapter = (items) => items.reduce((chapters, item) => (
  chapters.set(item.chapter, [...(chapters.get(item.chapter) || []), item])
), new Map())

/** The title a page gives itself, without its site's name. LinkedIn's are only hashtags, so the post's text is used. */
const previewTitle = ({ title = '', description, siteName }) => {
  if (title.startsWith('#') && description) return description
  const ending = ` - ${siteName}`
  return title.endsWith(ending) ? title.slice(0, -ending.length) : title
}

/** Articles and posts about a chapter. What was typed in Sanity wins over what the linked page says about itself. */
const MediaLinks = ({ items }) => {
  if (!items?.length) return null

  return (
    <aside className={styles.media} aria-label="In the media">
      <p className={styles.heading} aria-hidden="true">In the media</p>
      <ul>
        {items.map(({ contentId, url, title, thumbnail, publication, preview }) => {
          const image = thumbnail?.src || preview?.image
          const source = publication || preview?.siteName
          return (
            <li key={contentId}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {image && <img src={image} alt="" loading="lazy" />}
                <span className={styles.text}>
                  {source && <span className={styles.source}>{source}</span>}
                  <span className={styles.title}>{title || previewTitle(preview)}</span>
                </span>
              </a>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}

export default MediaLinks
