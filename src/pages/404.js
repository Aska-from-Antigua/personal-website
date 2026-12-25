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
  // Starts at a random poem, then goes through the rest in order and around again. The start is picked in the browser,
  // since the built page is the same for everyone.
  const [index, setIndex] = React.useState(null)
  const poem = poems[index]

  React.useEffect(() => setIndex(Math.floor(Math.random() * poems.length)), [poems])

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
          {poems.length > 1 && <button type="button" className={pill} onClick={() => setIndex((index + 1) % poems.length)}>Next poem</button>}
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
