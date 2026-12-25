import * as React from 'react'
import { PortableText } from '@portabletext/react'
import ContentLink from './contentLink'

const components = {
  types: {
    photo: ({ value }) => (
      <figure>
        <img src={value.image.src} alt={value.image.alt || ''} loading="lazy" />
        {value.caption && <figcaption>{value.caption}</figcaption>}
      </figure>
    ),
  },
  // Headings in the story sit right under the page's own.
  block: { h3: ({ children }) => <h2>{children}</h2> },
  marks: {
    link: ({ value, children }) => (value?.href ? <ContentLink to={value.href}>{children}</ContentLink> : <>{children}</>),
  },
}

/** Paragraphs written in Sanity, and in the About story also headings and photos. */
const RichText = ({ value }) => (value?.length ? <PortableText value={value} components={components} /> : null)

export default RichText
