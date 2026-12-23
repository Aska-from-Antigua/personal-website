import * as React from 'react'
import { Link } from 'gatsby'
import AnalyticsBadge from './analyticsBadge'
import * as styles from './layout.module.css'

const PHOTOS = {
  work: { src: '/images/homepage/back.jpg', alt: '' },
  fun: { src: '/images/homepage/hat.jpg', alt: '' },
}

const NAV = [
  { to: '/about/', label: 'About' },
  { to: '/experience/', label: 'Experience' },
  { to: '/resume/', label: 'Resume' },
  { to: '/media/', label: 'Media' },
]

// The icon SVGs in src/data/sides.js fill their shapes with these gradients.
export const GradientDefinitions = () => (
  <svg className={styles.gradients} width="0" height="0" aria-hidden="true">
    <defs>
      <linearGradient id="home-fun-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#43303c" /><stop offset=".55" stopColor="#1b1119" /></linearGradient>
      <linearGradient id="home-work-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3a4d68" /><stop offset=".55" stopColor="#0d1420" /></linearGradient>
    </defs>
  </svg>
)

// Pages outside the homepage pick a side: "work" is the blue sky, "fun" the pink one.
const Layout = ({ side = 'work', children }) => (
  <div className={styles.shell} data-side={side}>
    <GradientDefinitions />
    <div className={styles.sky} aria-hidden="true" />

    <header className={styles.header}>
      <Link to="/" className={styles.brand}>
        <img className={styles.avatar} src={PHOTOS[side].src} alt={PHOTOS[side].alt} width="44" height="44" />
        <span>Jerry Aska</span>
      </Link>
      <nav aria-label="Main">
        <ul className={styles.nav}>
          {NAV.map((item) => (
            <li key={item.to}>
              <Link to={item.to} activeClassName={styles.active} partiallyActive>{item.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>

    <main className={styles.main}>{children}</main>

    <footer className={styles.footer}>
      <div className={styles.footerLinks}>
        <a href="mailto:jerry@jerryaska.com">Email</a>
        <a href="https://www.linkedin.com/in/jerry-aska/">LinkedIn</a>
        <a href="https://github.com/Aska-from-Antigua/">GitHub</a>
        <a href="https://www.instagram.com/challen_jerr">Instagram</a>
      </div>
      <AnalyticsBadge side={side} className={styles.badge} />
      <p className={styles.copyright}>© {new Date().getFullYear()} Jerry Aska. Based in Boston.</p>
    </footer>
  </div>
)

export default Layout
