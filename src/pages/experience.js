import * as React from 'react'
import { graphql, navigate } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Connect from '../components/connect'
import Icon from '../components/icon'
import MediaLinks, { mediaByChapter } from '../components/mediaLinks'
import Moments from '../components/moments'
import ResumeLink from '../components/resumeLink'
import { pageTitle, card, cardIcon, pill } from '../components/layout.module.css'
import * as styles from '../components/story.module.css'

const ExperiencePage = ({ data }) => {
  const page = data.contentPage
  const chapters = data.allContentExperience.nodes
  const media = mediaByChapter(data.allContentMedia.nodes)

  // The Aska Awards used to be a chapter here. Servers never see the hash, so old links to it are sent on from the page.
  React.useEffect(() => {
    if (window.location.hash === '#aska-awards') navigate('/aska-awards/', { replace: true })
  }, [])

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
            <Moments moments={chapter.moments} />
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
    allContentExperience(filter: { contentId: { ne: "experience-aska-awards" } }, sort: { position: ASC }) {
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
