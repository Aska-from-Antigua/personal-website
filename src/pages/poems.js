import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Poem from '../components/poem'
import { pageTitle, lead } from '../components/layout.module.css'
import { poems } from '../components/poem.module.css'

const PoemsPage = ({ data }) => {
  const page = data.contentPage
  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{page?.heading || 'Poems'}</h1>
      {page?.lead && <p className={lead}>{page.lead}</p>}
      <div className={poems}>
        {data.allContentPoem.nodes.map((poem) => <Poem poem={poem} key={poem.contentId} />)}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPage(contentId: { eq: "page-poems" }) { heading lead seoTitle seoDescription }
    allContentPoem(sort: { position: ASC }) {
      nodes { contentId title note text shape photos { _key src alt } widePhotos credit }
    }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentPage?.seoTitle || 'Poems'} description={data.contentPage?.seoDescription} pathname="/poems/" side="fun" />
)

export default PoemsPage
