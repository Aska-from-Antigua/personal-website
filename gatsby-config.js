// Netlify previews show their own link preview images. The live site always uses its real address.
const siteUrl = 'https://jerryaska.com'
const { CONTEXT, DEPLOY_PRIME_URL } = process.env
const imageUrl = CONTEXT !== 'production' && DEPLOY_PRIME_URL ? DEPLOY_PRIME_URL : siteUrl

module.exports = {
  siteMetadata: {
    title: 'Jerry Aska',
    siteUrl,
    imageUrl,
    description: 'Backend & infrastructure engineer focused on distributed systems, secure messaging, and reliability. Proud Antiguan. Based in Boston.',
  },
  plugins: [
    'gatsby-plugin-image',
    'gatsby-plugin-sharp',
    'gatsby-transformer-sharp',
    {
      resolve: 'gatsby-plugin-manifest',
      options: {
        name: 'Jerry Aska',
        short_name: 'Jerry Aska',
        start_url: '/',
        background_color: '#0a0e27',
        theme_color: '#6366f1',
        display: 'standalone',
        icon: 'static/favicon.svg',
      },
    },
    {
      resolve: 'gatsby-plugin-sitemap',
      options: {
        serialize: ({ path }) => {
          // Homepage gets highest priority
          if (path === '/') {
            return {
              url: path,
              changefreq: 'weekly',
              priority: 1.0,
            }
          }
          // Media page changes when you add new links
          if (path === '/media/') {
            return {
              url: path,
              changefreq: 'monthly',
              priority: 0.8,
            }
          }
          // About and Resume change less frequently
          return {
            url: path,
            changefreq: 'monthly',
            priority: 0.7,
          }
        },
      },
    },
    {
      resolve: 'gatsby-source-filesystem',
      options: {
        name: 'images',
        path: `${__dirname}/src/images`,
      },
    },
  ],
}
