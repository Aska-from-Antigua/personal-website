import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Poem from '../components/poem'
import { pageTitle, lead, pill, pills } from '../components/layout.module.css'
import { list, poems } from '../components/poem.module.css'

/** "I Wash the Shirt" becomes "i-wash-the-shirt", so a link to one poem says which it is. */
const toAnchor = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const PoemsPage = ({ data }) => {
  const page = data.contentPage
  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{page?.heading || 'Poems'}</h1>
      {page?.lead && <p className={lead}>{page.lead}</p>}
      <nav className={list} aria-label="Poems">
        <ul className={pills}>
          {data.allContentPoem.nodes.map(({ contentId, title }) => (
            <li key={contentId}><a className={pill} href={`#${toAnchor(title)}`}>{title}</a></li>
          ))}
        </ul>
      </nav>
      <div className={poems}>
        {data.allContentPoem.nodes.map((poem) => <Poem id={toAnchor(poem.title)} poem={poem} key={poem.contentId} />)}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPage(contentId: { eq: "page-poems" }) { heading lead seoTitle seoDescription }
    allContentPoem(sort: { position: ASC }) {
      nodes { contentId title note text shape photos { _key src alt width height } widePhotos credit }
    }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentPage?.seoTitle || 'Poems'} description={data.contentPage?.seoDescription} pathname="/poems/" side="fun" />
)

export default PoemsPage
