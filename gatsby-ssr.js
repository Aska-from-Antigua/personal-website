const { renderToString } = require('react-dom/server')

/**
 * Renders each page as one string. Gatsby's default streams it in blocks of bytes, and React 18 leaves
 * null characters in the HTML when a character such as ’ falls across two of them.
 */
exports.replaceRenderer = ({ bodyComponent, replaceBodyHTMLString }) => replaceBodyHTMLString(renderToString(bodyComponent))
