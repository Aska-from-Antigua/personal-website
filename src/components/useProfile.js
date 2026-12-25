import { useStaticQuery, graphql } from 'gatsby'

/** The Profile from Sanity, for components on every page. */
const useProfile = () => useStaticQuery(graphql`
  query {
    contentProfile {
      name
      tagline
      workPhoto { src alt }
      funPhoto { src alt }
      socialLinks { label url side }
      resume { src }
    }
  }
`).contentProfile

export default useProfile
