import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import ContentLink from '../components/contentLink'
import RichText from '../components/richText'
import { pageTitle, card } from '../components/layout.module.css'
import * as styles from './about.module.css'

/** Splits items into [key, items] groups, in the order each key first appears. */
const groupBy = (items, key) => [...items.reduce((groups, item) => (
  groups.set(item[key], [...(groups.get(item[key]) || []), item])
), new Map())]

const Section = ({ id, title, children }) => (
  <section id={id} className={styles.section} aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className={styles.sectionTitle}>{title}</h2>
    {children}
  </section>
)

const Favorite = ({ item }) => {
  const content = (
    <>
      {item.cover
        ? <img className={styles.cover} src={item.cover.src} alt="" loading="lazy" />
        : <span className={`${styles.cover} ${styles.noCover}`} aria-hidden="true">{item.title}</span>}
      <strong>{item.title}</strong>
      {item.comment && <span className={styles.comment}>{item.comment}</span>}
    </>
  )
  return (
    <li className={styles.favorite}>
      {item.link ? <ContentLink to={item.link}>{content}</ContentLink> : content}
    </li>
  )
}

const AboutPage = ({ data }) => {
  const about = data.contentAbout
  const favorites = data.allContentFavorite.nodes
  const questions = data.allContentQuestion.nodes

  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{about?.heading || 'About'}</h1>

      {about?.story?.length > 0 && (
        <article id="my-story" className={`${card} ${styles.story}`}>
          <RichText value={about.story} />
        </article>
      )}

      {favorites.length > 0 && (
        <Section id="favorites" title="A Few of My Favorite Things">
          {groupBy(favorites, 'category').map(([category, items]) => (
            <div className={styles.row} key={category}>
              <h3>{category}</h3>
              {/* Focusable, so the row can be scrolled with the keyboard. */}
              <div className={styles.scroller} role="region" aria-label={category} tabIndex={0}>
                <ul>
                  {items.map((item) => <Favorite item={item} key={item.contentId} />)}
                </ul>
              </div>
            </div>
          ))}
        </Section>
      )}

      {questions.length > 0 && (
        <Section id="rapid-fire" title="Rapid Fire">
          <dl className={`${card} ${styles.interview}`}>
            {questions.map((item) => (
              <div key={item.contentId}>
                <dt>{item.question}</dt>
                <dd><RichText value={item.answer} /></dd>
              </div>
            ))}
          </dl>
        </Section>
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
    allContentFavorite(sort: { position: ASC }) {
      nodes { contentId title category cover { src } comment link }
    }
    allContentQuestion(sort: { position: ASC }) {
      nodes { contentId question answer }
    }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentAbout?.seoTitle || 'About'} description={data.contentAbout?.seoDescription} pathname="/about/" side="fun" />
)

export default AboutPage
