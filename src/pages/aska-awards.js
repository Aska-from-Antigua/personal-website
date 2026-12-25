import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Connect from '../components/connect'
import Icon from '../components/icon'
import MediaLinks from '../components/mediaLinks'
import Moments from '../components/moments'
import { pageTitle, lead, card } from '../components/layout.module.css'
import * as styles from '../components/story.module.css'

const TITLE = 'The Aska Awards'

// Written in Sanity like an Experience chapter, but it isn't a job or a school, so it has this page to itself.
const AskaAwardsPage = ({ data }) => {
  const page = data.contentPage
  const awards = data.contentExperience

  return (
    <Layout side="work">
      <Icon icon={awards?.icon} className={styles.crest} />
      <h1 className={pageTitle}>{page?.heading || awards?.title || TITLE}</h1>
      {(page?.lead || awards?.dateRange) && <p className={lead}>{page?.lead || awards.dateRange}</p>}

      {awards && (
        <div className={styles.chapters}>
          <article className={`${card} ${styles.chapter}`}>
            <Moments moments={awards.moments} />
            <MediaLinks items={data.allContentMedia.nodes} />
          </article>
        </div>
      )}

      <Connect side="work" title="Get in touch" />
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPage(contentId: { eq: "page-aska-awards" }) { heading lead seoTitle seoDescription }
    contentExperience(contentId: { eq: "experience-aska-awards" }) {
      icon { builtIn src }
      title
      dateRange
      moments { _key label body list }
    }
    allContentMedia(filter: { chapter: { eq: "experience-aska-awards" } }, sort: { position: ASC }) { nodes { ...MediaLink } }
  }
`

export const Head = ({ data }) => (
  <Seo
    title={data.contentPage?.seoTitle || data.contentExperience?.title || TITLE}
    description={data.contentPage?.seoDescription}
    pathname="/aska-awards/"
  />
)

export default AskaAwardsPage
