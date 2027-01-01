import * as React from 'react'
import { Link, graphql, useStaticQuery } from 'gatsby'
import AnalyticsBadge from './analyticsBadge'
import ResumeLink from './resumeLink'
import useProfile from './useProfile'
import * as styles from './layout.module.css'

// Each side has its own links, and a switch to the first page of the other side.
const SIDES = {
  work: {
    home: '/',
    nav: [
      { to: '/experience/', label: 'Experience' },
      { to: '/resume/', label: 'Resume' },
      { to: '/aska-awards/', label: 'Aska Awards' },
      { to: '/experience/#contact', label: 'Contact' },
    ],
    other: { to: '/about/', label: 'Clock out' },
  },
  fun: {
    home: '/#fun',
    nav: [
      { to: '/about/', label: 'About' },
      { to: '/poems/', label: 'Poems' },
      { to: '/games/', label: 'Games' },
    ],
    other: { to: '/experience/', label: 'Clock in' },
  },
}

// The icon SVGs in src/data/icons.js fill their shapes with these gradients.
export const GradientDefinitions = () => (
  <svg className={styles.gradients} width="0" height="0" aria-hidden="true">
    <defs>
      <linearGradient id="home-fun-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#43303c" /><stop offset=".55" stopColor="#1b1119" /></linearGradient>
      <linearGradient id="home-work-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3a4d68" /><stop offset=".55" stopColor="#0d1420" /></linearGradient>
    </defs>
  </svg>
)

/**
 * @param {{ side: 'work' | 'fun', switchTo?: string }} props switchTo is where the switch goes, if not to the other
 * side's first page. The homepage uses it to flip in place. Anything else is passed on to the element.
 */
export const Header = ({ side, switchTo, ...props }) => {
  const { name, workPhoto, funPhoto } = useProfile()
  const [photo, otherPhoto] = side === 'fun' ? [funPhoto, workPhoto] : [workPhoto, funPhoto]
  const { home, nav, other } = SIDES[side]
  const { allContentPoem, contentExperience } = useStaticQuery(graphql`
    query {
      allContentPoem { totalCount }
      contentExperience(contentId: { eq: "experience-aska-awards" }) { contentId }
    }
  `)
  // No link to a page until there is something on it.
  const empty = { '/poems/': !allContentPoem.totalCount, '/aska-awards/': !contentExperience }
  const links = nav.filter((item) => !empty[item.to])
  const switchContent = (
    <>
      {otherPhoto && <img src={otherPhoto.src} alt="" width="30" height="30" />}
      <span>{other.label}</span>
    </>
  )

  return (
    <header className={styles.header} {...props}>
      <Link to={home} className={styles.brand}>
        {photo && <img className={styles.avatar} src={photo.src} alt="" width="44" height="44" />}
        <span>{name}</span>
      </Link>
      <nav aria-label="Main">
        <ul className={styles.nav}>
          {links.map(({ to, label }) => {
            const NavLink = to === '/resume/' ? ResumeLink : Link
            return <li key={to}><NavLink to={to} activeClassName={styles.active} partiallyActive>{label}</NavLink></li>
          })}
        </ul>
      </nav>
      {switchTo
        ? <a href={switchTo} className={styles.sideSwitch} data-from={side}>{switchContent}</a>
        : <Link to={other.to} className={styles.sideSwitch} data-from={side}>{switchContent}</Link>}
    </header>
  )
}

export const Footer = ({ side, ...props }) => (
  <footer className={styles.footer} {...props}>
    <p className={styles.copyright}>© {useProfile().name}</p>
    <AnalyticsBadge side={side} className={styles.badge} />
  </footer>
)

/** Appears for people using a keyboard, to pass the menu. The homepage uses the hash for its sides, so it stays as is. */
export const SkipLink = () => (
  <a
    href="#content"
    className={styles.skipLink}
    onClick={(event) => {
      event.preventDefault()
      document.getElementById('content').focus()
    }}
  >
    Skip to content
  </a>
)

/** Shows up once the page is scrolled, with CSS alone. */
const BackToTop = () => (
  <div className={styles.topTrack}>
    <a href="#top" className={styles.toTop} aria-label="Back to top" title="Back to top">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5m0 0-6 6m6-6 6 6" /></svg>
    </a>
  </div>
)

// Pages outside the homepage pick a side: "work" is the blue sky, "fun" the pink one.
const Layout = ({ side = 'work', children }) => (
  <div id="top" className={styles.shell} data-side={side}>
    <SkipLink />
    <GradientDefinitions />
    <div className={styles.sky} aria-hidden="true" />
    <Header side={side} />
    <main id="content" tabIndex="-1" className={styles.main}>{children}</main>
    <BackToTop />
    <Footer side={side} />
  </div>
)

export default Layout
