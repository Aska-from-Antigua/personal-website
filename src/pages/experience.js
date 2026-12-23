import * as React from 'react'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { CHAPTERS } from '../data/experience'
import { pageTitle, lead, card, cardIcon } from '../components/layout.module.css'
import * as styles from '../components/story.module.css'

const Moment = ({ moment }) => (
  <li className={styles.moment}>
    <p className={styles.when}>{moment.when}</p>
    {moment.text.map((text) => <p key={text}>{text}</p>)}
    {moment.list && (
      <ul className={styles.list}>
        {moment.list.map((text) => <li key={text}>{text}</li>)}
      </ul>
    )}
  </li>
)

const ExperiencePage = () => (
  <Layout side="work">
    <h1 className={pageTitle}>Experience</h1>
    <p className={lead}>From teaching at my old high school in Antigua to engineering in Boston, in order.</p>

    <nav className={styles.chapterNav} aria-label="Chapters">
      {CHAPTERS.map((chapter) => (
        <a href={`#${chapter.id}`} key={chapter.id}>
          <Icon id={chapter.icon} />
          <span>{chapter.label}</span>
        </a>
      ))}
    </nav>

    <div className={styles.chapters}>
      {CHAPTERS.map((chapter) => (
        <section id={chapter.id} className={`${card} ${styles.chapter}`} aria-labelledby={`${chapter.id}-title`} key={chapter.id}>
          <header className={styles.chapterHead}>
            <Icon id={chapter.icon} className={cardIcon} />
            <div>
              <p className={styles.when}>{chapter.when}</p>
              <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
            </div>
          </header>
          <ol className={styles.moments}>
            {chapter.moments.map((moment) => <Moment moment={moment} key={moment.when} />)}
          </ol>
        </section>
      ))}
    </div>
  </Layout>
)

export const Head = () => (
  <Seo
    title="Experience"
    description="Jerry Aska's story so far: St. Anthony's Secondary School in Antigua, NYU, AWS Wickr, Air Space Intelligence in Boston, and the Aska Awards."
    pathname="/experience/"
  />
)

export default ExperiencePage
