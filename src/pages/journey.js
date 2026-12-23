import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { pageTitle, lead, card, cardIcon, buttonGhost } from '../components/layout.module.css'
import * as styles from '../components/story.module.css'

const STOPS = [
  {
    icon: 'knight',
    when: '2011',
    text: "Started at St. Anthony's Secondary School in Antigua and got into chess there.",
  },
  {
    icon: 'trophy',
    when: '2018',
    text: 'Became the national chess champion of Antigua and Barbuda and played for my country at the Batumi Chess Olympiad.',
    href: 'https://2700chess.com/players/23800038-jerry-aska',
    cta: 'See my Olympiad games',
  },
  {
    icon: 'knight',
    when: '2018',
    text: 'Started helping organize chess tournaments in Antigua, from designing flyers to figuring out tournament rules.',
  },
  {
    icon: 'suitcase',
    when: '2019',
    text: 'Packed up and moved from Antigua to Brooklyn to study at NYU.',
  },
  {
    icon: 'note',
    when: '2019',
    text: "Had Chance the Rapper on repeat. Seven years later, I'd finally see him live.",
  },
  {
    icon: 'suitcase',
    when: '2024',
    text: 'Traded Brooklyn for Jersey City. Different skyline, same commute into Manhattan.',
  },
  {
    icon: 'hold',
    when: '2025',
    text: 'Got into rock climbing at Central Rock Gym in Manhattan.',
  },
  {
    icon: 'suitcase',
    when: '2026',
    text: 'Moved to Boston.',
  },
  {
    icon: 'hat',
    when: '2026',
    text: "Started line dancing at McCarthy's Pub. Now it's most of my week.",
    href: 'https://walls.dance/@challen_jerr',
    cta: 'Add me on Walls',
  },
  {
    icon: 'note',
    when: '2026',
    text: 'Finally saw Chance the Rapper live.',
    href: 'https://music.apple.com/profile/krisaska1412',
    cta: 'Follow me on Apple Music',
  },
]

const Stop = ({ stop }) => {
  const body = (
    <>
      <Icon id={stop.icon} className={cardIcon} />
      <div>
        <p className={styles.when}>{stop.when}</p>
        <p>{stop.text}</p>
        {stop.cta && <p className={styles.cta}>{stop.cta} <span aria-hidden="true">→</span></p>}
      </div>
    </>
  )
  return stop.href
    ? <a href={stop.href} className={`${card} ${styles.stop}`}>{body}</a>
    : <div className={`${card} ${styles.stop}`}>{body}</div>
}

const JourneyPage = () => (
  <Layout side="fun">
    <header className={styles.hero}>
      <Icon id="suitcase" className={styles.heroIcon} />
      <h1 className={pageTitle}>My journey</h1>
      <p className={lead}>Born in Antigua. Made in Brooklyn. Based in Boston.</p>
    </header>

    <ol className={styles.stops}>
      {STOPS.map((stop) => (
        <li key={stop.text}>
          <Stop stop={stop} />
        </li>
      ))}
    </ol>

    <p className={styles.next}>
      <Link to="/experience/" className={buttonGhost}>Looking for the work version? Read my experience</Link>
    </p>
  </Layout>
)

export const Head = () => <Seo title="My journey" description="Chess, climbing, line dancing and the rest of how Jerry Aska got from Antigua to Boston." pathname="/journey/" />

export default JourneyPage
