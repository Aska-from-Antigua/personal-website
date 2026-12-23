import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import Icon from '../components/icon'
import { pageTitle, lead, card, cardIcon, button, buttonGhost } from '../components/layout.module.css'
import { actions, viewer, viewerFallback, section, sectionTitle, timeline, stop, years } from './resume.module.css'

const RESUME_PDF = '/Jerry_Aska_Resume.pdf'

const TIMELINE = [
  { icon: 'asi', to: '/experience/#asi', years: '2026 – Present', title: 'Engineer, Air Space Intelligence', place: 'Boston' },
  { icon: 'aws', to: '/experience/#aws', years: '2023 – 2026', title: 'Software Development Engineer, AWS Wickr', place: 'Encrypted messaging' },
  { icon: 'nyu', to: '/experience/#nyu', years: '2019 – 2023', title: 'Computer Engineering, NYU', place: 'Lead TA for Computer Architecture' },
]

const ResumePage = () => (
  <Layout side="work">
    <h1 className={pageTitle}>Resume</h1>
    <p className={lead}>Backend and infrastructure engineer focused on distributed systems and production reliability.</p>

    <div className={actions}>
      <a href={RESUME_PDF} className={button} download="Jerry_Aska_Resume.pdf">Download PDF</a>
      <a href={RESUME_PDF} className={buttonGhost} target="_blank" rel="noopener noreferrer">Open in a new tab</a>
    </div>

    <object data={`${RESUME_PDF}#view=FitH&navpanes=0`} type="application/pdf" className={viewer} aria-label="Jerry Aska's resume">
      <p className={viewerFallback}>
        Your browser can't show the PDF here. <a href={RESUME_PDF} target="_blank" rel="noopener noreferrer">Open my resume</a> instead.
      </p>
    </object>

    <section className={section} aria-labelledby="timeline">
      <h2 id="timeline" className={sectionTitle}>Where I've been</h2>
      <ol className={timeline}>
        {TIMELINE.map((item) => (
          <li key={item.title}>
            <Link to={item.to} className={`${card} ${stop}`}>
              <Icon id={item.icon} className={cardIcon} />
              <div>
                <p className={years}>{item.years}</p>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
              </div>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  </Layout>
)

export const Head = () => (
  <Seo
    title="Resume"
    description="Professional experience and resume for Jerry Aska, backend and infrastructure engineer focused on distributed systems and reliability."
    pathname="/resume/"
  />
)

export default ResumePage
