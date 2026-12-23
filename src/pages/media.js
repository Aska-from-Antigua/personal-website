import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { pageTitle, lead, card } from '../components/layout.module.css'
import { grid, mediaCard, image, content, siteName, title, description } from './media.module.css'

const MediaPage = ({ data }) => (
  <Layout side="fun">
    <h1 className={pageTitle}>Media</h1>
    <p className={lead}>Articles, posts, and mentions from around the web.</p>

    <div className={grid}>
      {data.allMediaLink.nodes.map((link) => (
        <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={`${card} ${mediaCard}`}>
          {link.image && (
            <div className={image}>
              <img src={link.image} alt="" loading="lazy" />
            </div>
          )}
          <div className={content}>
            {link.siteName && <p className={siteName}>{link.siteName}</p>}
            <h2 className={title}>{link.title}</h2>
            {link.description && <p className={description}>{link.description}</p>}
          </div>
        </a>
      ))}
    </div>
  </Layout>
)

export const query = graphql`
  query {
    allMediaLink {
      nodes {
        url
        title
        description
        image
        siteName
      }
    }
  }
`

export const Head = () => <Seo title="Media" description="Articles, posts, and features about Jerry Aska from around the web." pathname="/media/" />

export default MediaPage
