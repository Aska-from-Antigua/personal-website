import * as React from 'react'
import { Link } from 'gatsby'
import useProfile from './useProfile'

/** A link to the Resume page. Phones can't show a PDF inside a page, so there it opens the PDF itself. */
const ResumeLink = (props) => {
  const { resume } = useProfile()

  const openPdf = (event) => {
    if (!resume || event.metaKey || event.ctrlKey || event.shiftKey) return
    if (!window.matchMedia('(max-width: 600px)').matches) return
    event.preventDefault()
    window.location.assign(resume.src)
  }

  return <Link to="/resume/" onClick={openPdf} {...props} />
}

export default ResumeLink
