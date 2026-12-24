import * as React from 'react'
import { Link, graphql, useStaticQuery } from 'gatsby'
import AnalyticsBadge from './analyticsBadge'
import useProfile from './useProfile'
import * as styles from './layout.module.css'

// Each side has its own links, and a switch to the first page of the other side.
const SIDES = {
  work: {
    home: '/',
    nav: [
      { to: '/experience/', label: 'Experience' },
      { to: '/resume/', label: 'Resume' },
    ],
    other: { to: '/about/', label: 'Clock out' },
  },
  fun: {
    home: '/#fun',
    nav: [
      { to: '/about/', label: 'About' },
      { to: '/poems/', label: 'Poems' },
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
  const { allContentPoem } = useStaticQuery(graphql`query { allContentPoem { totalCount } }`)
  // No link to the Poems page until there is a poem on it.
  const links = nav.filter((item) => item.to !== '/poems/' || allContentPoem.totalCount > 0)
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
          {links.map((item) => (
            <li key={item.to}>
              <Link to={item.to} activeClassName={styles.active} partiallyActive>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      {switchTo
        ? <a href={switchTo} className={styles.sideSwitch} data-from={side}>{switchContent}</a>
        : <Link to={other.to} className={styles.sideSwitch} data-from={side}>{switchContent}</Link>}
    </header>
  )
}

/** Shows the social links of its side, and those that belong to neither. */
export const Footer = ({ side, ...props }) => {
  const { name, socialLinks } = useProfile()
  const links = socialLinks?.filter((link) => !link.side || link.side === side)

  return (
    <footer className={styles.footer} {...props}>
      <p className={styles.copyright}>© {new Date().getFullYear()} {name}</p>
      <div className={styles.footerLinks}>
        {links?.map((link) => <a href={link.url} key={link.url}>{link.label}</a>)}
      </div>
      <AnalyticsBadge side={side} className={styles.badge} />
    </footer>
  )
}

// Pages outside the homepage pick a side: "work" is the blue sky, "fun" the pink one.
const Layout = ({ side = 'work', children }) => (
  <div className={styles.shell} data-side={side}>
    <GradientDefinitions />
    <div className={styles.sky} aria-hidden="true" />
    <Header side={side} />
    <main className={styles.main}>{children}</main>
    <Footer side={side} />
  </div>
)

export default Layout
