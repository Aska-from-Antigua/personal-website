import * as React from 'react'
import { Link } from 'gatsby'

/** A link from Sanity, to a page of this site or anywhere else. */
const ContentLink = ({ to, children, ...props }) => (
  to.startsWith('/')
    ? <Link to={to} {...props}>{children}</Link>
    : <a href={to} {...props}>{children}</a>
)

export default ContentLink
