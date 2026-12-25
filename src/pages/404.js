import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import Poem from '../components/poem'
import { pageTitle, lead, button, pill } from '../components/layout.module.css'
import { lost, actions, found } from './404.module.css'

const NotFoundPage = ({ data }) => {
  const poems = data.allContentPoem.nodes
  // Picked in the browser, since the built page is the same for everyone.
  const [poem, setPoem] = React.useState(null)

  // Never the same poem twice in a row.
  const pickPoem = React.useCallback(() => {
    setPoem((current) => {
      const others = poems.filter((other) => other !== current)
      return others[Math.floor(Math.random() * others.length)] || current
    })
  }, [poems])

  React.useEffect(pickPoem, [pickPoem])

  return (
    <Layout side="fun">
      <div className={lost}>
        <Icon id="pokeball" />
        <h1 className={pageTitle}>404</h1>
        <p className={lead}>
          Alas! The page thou seekest hath vanished into the digital abyss.
          {poems.length > 0 && ' Pray, accept this humble verse as recompense for thy troubles.'}
        </p>

        <div className={actions}>
          <Link to="/" className={button}>Take me home</Link>
          {poems.length > 1 && <button type="button" className={pill} onClick={pickPoem}>Another poem</button>}
        </div>
      </div>

      {poem && <div className={found}><Poem poem={poem} key={poem.contentId} /></div>}
    </Layout>
  )
}

export const query = graphql`
  query {
    allContentPoem(sort: { position: ASC }) {
      nodes { contentId title note text shape photos { _key src alt width height } widePhotos credit }
    }
  }
`

export const Head = () => <Seo title="Page Not Found" pathname="/404/" side="fun" />

export default NotFoundPage
