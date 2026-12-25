import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import RichText from '../components/richText'
import { pageTitle, card } from '../components/layout.module.css'
import * as styles from './about.module.css'

const AboutPage = ({ data }) => {
  const about = data.contentAbout

  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{about?.heading || 'About'}</h1>

      {about?.story?.length > 0 && (
        <article id="my-story" className={`${card} ${styles.story}`}>
          <RichText value={about.story} />
        </article>
      )}

      {data.allContentPoem.totalCount > 0 && (
        <p className={styles.closing}><Link to="/poems/">Sometimes I write poems <span aria-hidden="true">→</span></Link></p>
      )}

      {about?.closing && <p className={styles.closing}>{about.closing}</p>}
    </Layout>
  )
}

export const query = graphql`
  query {
    contentAbout { heading story closing seoTitle seoDescription }
    allContentPoem { totalCount }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentAbout?.seoTitle || 'About'} description={data.contentAbout?.seoDescription} pathname="/about/" side="fun" />
)

export default AboutPage
