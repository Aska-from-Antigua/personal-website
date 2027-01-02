// Netlify previews show their own link preview images. The live site always uses its real address.
const siteUrl = 'https://jerryaska.com'
const { CONTEXT, DEPLOY_PRIME_URL } = process.env
const imageUrl = CONTEXT !== 'production' && DEPLOY_PRIME_URL ? DEPLOY_PRIME_URL : siteUrl
// Visits to Netlify previews are not counted. Builds outside Netlify have no CONTEXT and keep the script.
const hasAnalytics = !CONTEXT || CONTEXT === 'production'

module.exports = {
  siteMetadata: {
    siteUrl,
    imageUrl,
    hasAnalytics,
  },
  plugins: [
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Jerry Aska',
        short_name: 'Jerry Aska',
        start_url: '/',
        background_color: '#123c70',
        theme_color: '#2362ab',
        // The Seo component sets it, as each side has its own.
        theme_color_in_head: false,
        display: 'standalone',
        icon: 'static/favicon.svg',
      },
    },
    'gatsby-plugin-sitemap',
  ],
}
