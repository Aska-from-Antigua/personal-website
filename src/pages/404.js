import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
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
        <h1 className={pageTitle}>404</h1>
        <p className={lead}>
          Sorry, looks like we sent you to a bad link.
          {poems.length > 0 && ' As an apology, here is a poem I wrote. I hope you enjoy.'}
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
