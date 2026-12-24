import * as React from 'react'
import { useStaticQuery, graphql } from 'gatsby'

// side picks the link preview image: the work photo on blue sky, or the fun one on pink.
const Seo = ({ title, description, side = 'work', pathname }) => {
  const themeColor = '#0a0e27'

  const data = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          siteUrl
          imageUrl
        }
      }
      contentProfile {
        name
        tagline
      }
      contentPage(contentId: { eq: "page-home" }) {
        seoDescription
      }
    }
  `)

  const { name: siteTitle, tagline } = data.contentProfile
  const { siteUrl, imageUrl } = data.site.siteMetadata

  const metaDescription = description || data.contentPage?.seoDescription
  const metaImage = `${imageUrl}/${side === 'fun' ? 'og-image-fun' : 'og-image-work'}.jpg`
  // Construct full URL from siteUrl + pathname (defaults to homepage)
  const metaUrl = pathname ? `${siteUrl}${pathname}` : siteUrl
  const pageTitle = title ? `${title} | ${siteTitle}` : [siteTitle, tagline].filter(Boolean).join(' - ')

  return (
    <>
      <html lang="en" />
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="theme-color" content={themeColor} />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`Photo of ${siteTitle}`} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      <link rel="canonical" href={metaUrl} />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />

      {/* Preload the body and title weights of Rubik for faster rendering */}
      <link rel="preload" href="/fonts/rubik-500.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/fonts/rubik-900.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />

      {/* Simple Analytics - 100% privacy-first analytics */}
      <script defer src="https://scripts.simpleanalyticscdn.com/latest.js"></script>
    </>
  )
}

export default Seo
