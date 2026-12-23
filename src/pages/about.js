import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { pageTitle, lead, card, cardIcon } from '../components/layout.module.css'
import { chapters, chapter, chapterBody, more, closing } from './about.module.css'

const CHAPTERS = [
  {
    icon: 'suitcase',
    to: '/journey/',
    title: 'Where it started',
    body: [
      'My story starts in Point Antigua, where I taught students, mentored kids, and spent afternoons helping people understand math, computers, or whatever they were struggling with. Those early moments shaped how I communicate, how I lead, and how I view responsibility.',
    ],
  },
  {
    icon: 'nyu',
    to: '/experience/#nyu',
    title: 'Brooklyn and NYU',
    body: [
      'When I moved to New York to study Computer Engineering at NYU, that mindset came with me. I eventually served as Lead TA for Computer Architecture, guiding 160 students while coordinating a team of TAs.',
    ],
  },
  {
    icon: 'asi',
    to: '/experience/#asi',
    title: 'Engineering now',
    body: [
      "Now I'm a software engineer at Air Space Intelligence in Boston, working on backend and infrastructure problems. I like systems that require clarity, reliability, and long-term thinking, whether that's distributed services or the tools that keep teams aligned.",
    ],
  },
  {
    icon: 'vps',
    to: '/experience/#aska-awards',
    title: 'Giving back',
    body: [
      'In 2023, I started the Aska Awards for the top student in each subject at Villa Primary School, where I first volunteered as a student in 2016. Other people have since joined in, and the awards now have individual and corporate sponsors.',
    ],
  },
  {
    icon: 'knight',
    to: '/experience/#st-anthonys',
    title: 'Chess',
    body: [
      'In 2018 I became the national chess champion of Antigua and Barbuda and represented my country at the Batumi World Chess Olympiad.',
    ],
  },
]

const AboutPage = () => (
  <Layout side="work">
    <h1 className={pageTitle}>About me</h1>
    <p className={lead}>Engineer, chess player, teacher, line dancer, and proud Antiguan.</p>

    <div className={chapters}>
      {CHAPTERS.map((item) => (
        <section className={`${card} ${chapter}`} key={item.title}>
          <Icon id={item.icon} className={cardIcon} />
          <div className={chapterBody}>
            <h2>{item.title}</h2>
            {item.body.map((text) => <p key={text}>{text}</p>)}
            <Link to={item.to} className={more}>Read more</Link>
          </div>
        </section>
      ))}
    </div>

    <p className={closing}>
      I'm building a career and a future that stay true to where I'm from, mixing engineering, community, and long-term thinking in everything I do.
    </p>
  </Layout>
)

export const Head = () => <Seo title="About" description="Learn about Jerry Aska's journey from teaching in Antigua to engineering at Air Space Intelligence in Boston, including his passion for education, chess, and community impact." pathname="/about/" />

export default AboutPage
