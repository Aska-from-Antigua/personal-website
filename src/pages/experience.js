import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Connect from '../components/connect'
import Icon from '../components/icon'
import MediaLinks, { mediaByChapter } from '../components/mediaLinks'
import ResumeLink from '../components/resumeLink'
import RichText from '../components/richText'
import { pageTitle, card, cardIcon, pill } from '../components/layout.module.css'
import * as styles from '../components/story.module.css'

const Moment = ({ moment }) => (
  <li className={styles.moment}>
    {moment.label && <p className={styles.when}>{moment.label}</p>}
    <RichText value={moment.body} />
    {moment.list?.length > 0 && (
      <ul className={styles.list}>
        {moment.list.map((text) => <li key={text}>{text}</li>)}
      </ul>
    )}
  </li>
)

const ExperiencePage = ({ data }) => {
  const page = data.contentPage
  const chapters = data.allContentExperience.nodes
  const media = mediaByChapter(data.allContentMedia.nodes)

  return (
    <Layout side="work">
      {page?.heading && <h1 className={pageTitle}>{page.heading}</h1>}

      {chapters.length > 0 && (
        <nav className={styles.chapterNav} aria-label="Chapters">
          {chapters.map((chapter) => (
            <a href={`#${chapter.anchor}`} aria-label={chapter.navLabel || chapter.title} key={chapter.anchor}>
              <Icon icon={chapter.icon} />
              <span>{chapter.navLabel || chapter.title}</span>
            </a>
          ))}
        </nav>
      )}

      <div className={styles.chapters}>
        {chapters.map((chapter) => (
          <section id={chapter.anchor} className={`${card} ${styles.chapter}`} aria-labelledby={`${chapter.anchor}-title`} key={chapter.anchor}>
            <header className={styles.chapterHead}>
              <Icon icon={chapter.icon} className={cardIcon} />
              <div>
                {chapter.dateRange && <p className={styles.when}>{chapter.dateRange}</p>}
                <h2 id={`${chapter.anchor}-title`}>{chapter.title}</h2>
              </div>
            </header>
            {chapter.moments?.length > 0 && (
              <ol className={styles.moments}>
                {chapter.moments.map((moment) => <Moment moment={moment} key={moment._key} />)}
              </ol>
            )}
            <MediaLinks items={media.get(chapter.contentId)} />
          </section>
        ))}
      </div>

      <Connect side="work" title="Get in touch">
        <ResumeLink className={pill}>Read my resume</ResumeLink>
      </Connect>
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPage(contentId: { eq: "page-experience" }) { heading seoTitle seoDescription }
    allContentExperience(sort: { position: ASC }) {
      nodes {
        contentId
        anchor
        icon { builtIn src }
        navLabel
        title
        dateRange
        moments { _key label body list }
      }
    }
    allContentMedia(sort: { position: ASC }) { nodes { ...MediaLink } }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentPage?.seoTitle || 'Experience'} description={data.contentPage?.seoDescription} pathname="/experience/" />
)

export default ExperiencePage
