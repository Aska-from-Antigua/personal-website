import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { pageTitle, lead, card, button } from '../components/layout.module.css'
import { lost, cat, catButton, catHint } from './404.module.css'

const NotFoundPage = () => {
  const [catKey, setCatKey] = React.useState(0)

  return (
    <Layout side="fun">
      <div className={lost}>
        <Icon id="pokeball" />
        <h1 className={pageTitle}>404</h1>
        <p className={lead}>
          Alas! The page thou seekest hath vanished into the digital abyss. Pray, accept this feline offering as recompense for thy troubles.
        </p>

        <button type="button" className={`${card} ${catButton}`} onClick={() => setCatKey((key) => key + 1)}>
          <img className={cat} src={`https://cataas.com/cat?width=340&height=340&t=${catKey}`} alt="A random cat" width="340" height="340" />
          <span className={catHint}>Tap for a new cat</span>
        </button>

        <Link to="/" className={button}>Take me home</Link>
      </div>
    </Layout>
  )
}

export const Head = () => <Seo title="Page Not Found" pathname="/404/" side="fun" />

export default NotFoundPage
