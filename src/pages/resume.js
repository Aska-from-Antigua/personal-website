import * as React from 'react'
import { graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { frame, strip, title, action, viewer, viewerFallback, phoneLink } from './resume.module.css'

const ICONS = {
  download: 'M12 4v11m0 0 5-5m-5 5-5-5M4 20h16',
  open: 'M14 4h6v6m0-6-9 9M18 14v6H4V6h6',
}

const Action = ({ icon, label, ...props }) => (
  <a className={action} aria-label={label} title={label} {...props}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[icon]} /></svg>
  </a>
)

const ResumePage = ({ data }) => {
  const { name, resume } = data.contentProfile
  const pdf = resume?.src

  return (
    <Layout side="work">
      <div className={frame}>
        <div className={strip}>
          <h1 className={title}>{data.contentPage?.heading || 'Resume'}</h1>
          {pdf && (
            <>
              <Action icon="open" label="Open in a new tab" href={pdf} target="_blank" rel="noopener noreferrer" />
              <Action icon="download" label="Download PDF" href={pdf} download={pdf.split('/').pop()} />
            </>
          )}
        </div>

        {pdf && (
          <>
            <div className={viewer}>
              <object data={`${pdf}#view=Fit&toolbar=0&navpanes=0`} type="application/pdf" aria-label={`${name}'s resume`}>
                <p className={viewerFallback}>
                  Your browser can't show the PDF here. <a href={pdf} target="_blank" rel="noopener noreferrer">Open my resume</a> instead.
                </p>
              </object>
            </div>
            {/* Phones can't show a PDF inside a page. */}
            <a className={phoneLink} href={pdf}>Read my resume <span aria-hidden="true">→</span></a>
          </>
        )}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPage(contentId: { eq: "page-resume" }) { heading seoTitle seoDescription }
    contentProfile { name resume { src } }
  }
`

export const Head = ({ data }) => (
  <Seo title={data.contentPage?.seoTitle || 'Resume'} description={data.contentPage?.seoDescription} pathname="/resume/" />
)

export default ResumePage
