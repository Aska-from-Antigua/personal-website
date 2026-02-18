import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import FlipCard from '../components/FlipCard'
import { StaticImage } from 'gatsby-plugin-image'
import {
  heroSection,
  heroText,
  heroOverlay,
  heroImage,
  scrollIndicator,
  introSection,
  highlightsSection,
  cardsGrid,
} from './index.module.css'

const IndexPage = () => {
  return (
    <Layout>
      <div className={heroSection}>
        <StaticImage
          src="../images/hero-background.png"
          alt="Hero background"
          layout="fullWidth"
          placeholder="blurred"
          className={heroImage}
        />
        <div className={heroOverlay}></div>
        <div className={heroText}>
          <h1>Jerry Aska</h1>
          <p>Backend Engineer • Reliability Mindset • Proud Antiguan</p>
          <div className={scrollIndicator}>
            <span>↓</span>
          </div>
        </div>
      </div>

      <section className={introSection}>
        <h2>Welcome</h2>
        <p>
          I'm a backend engineer focused on building reliable production services and
          improving how systems behave under real-world conditions. I care about clean
          abstractions, well-defined service boundaries, and tooling that makes teams
          more effective.
        </p>
        <p>
          In recent work, I've led backend efforts around region-aware routing and
          reliability improvements — defining API contracts, refining request flows,
          strengthening monitoring and escalation paths, and supporting production
          systems through on-call rotations.
        </p>
        <p>
          I was born and raised in Antigua, where I taught and mentored students before
          moving into engineering full-time. Outside of work, I invest in education and
          community initiatives back home, and I enjoy chess as a long-running hobby.
        </p>
      </section>

      <section className={highlightsSection}>
        <h2>Highlights</h2>
        <div className={cardsGrid}>
          <FlipCard
            icon="💼"
            title="Career"
            subtitle="Building reliable services"
            backContent={
              <>
                <h4>Backend Engineering</h4>
                <p><strong>Amazon Web Services • 2023 - Present</strong></p>
                <p>
                  I've led backend design and implementation of multi-region routing for a
                  previously single-region service, defining API contracts and request
                  flows to support region-aware traffic.
                </p>
                <p>
                  I strengthened reliability via canaries and escalation workflows,
                  reduced region expansion time through deployment improvements, and
                  supported production systems through on-call rotations.
                </p>
                <p>
                  <Link
                    to="/resume"
                    onClick={(e) => e.stopPropagation()}
                    style={{ color: '#6366f1', textDecoration: 'underline', fontWeight: '600' }}
                  >
                    → View Professional Experience
                  </Link>
                </p>
              </>
            }
          />

          <FlipCard
            icon="🎓"
            title="Education"
            subtitle="Foundation of growth"
            backContent={
              <>
                <h4>New York University</h4>
                <p><strong>BS Computer Engineering, Minor in Psychology</strong></p>
                <p>
                  I graduated from NYU Tandon in 2023. During school, I served as Lead TA
                  for Computer Architecture, supporting 160 students while coordinating a
                  team of TAs. Before NYU, I was valedictorian at St. Anthony's
                  Secondary School in Antigua and earned an AS in Mathematics.
                </p>
              </>
            }
          />

          <FlipCard
            icon="♟️"
            title="Chess"
            subtitle="Strategic thinking"
            backContent={
              <>
                <h4>National Champion</h4>
                <p><strong>Antigua and Barbuda • 2018</strong></p>
                <p>
                  I learned chess at 12 and became the national champion of Antigua and
                  Barbuda in 2018. I represented my country at the Batumi World Chess
                  Olympiad that year as a top-performing team member. These days I play
                  casually online — you can find me on{' '}
                  <a
                    href="https://www.chess.com/member/krisaska1412"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ color: '#6366f1', textDecoration: 'underline' }}
                  >
                    chess.com as KrisAska1412
                  </a>
                  .
                </p>
              </>
            }
          />

          <FlipCard
            icon="❤️"
            title="Philanthropy"
            subtitle="Giving back home"
            backContent={
              <>
                <h4>Annual Aska Award</h4>
                <p><strong>Villa Primary School • Established 2024</strong></p>
                <p>
                  I established a $1,000 annual scholarship at Villa Primary School in
                  Antigua. It's the same school where I previously volunteered as a TA,
                  teaching and mentoring students. Giving back to the community that
                  shaped me is important — it's one way I try to keep doors open for the
                  next generation.
                </p>
              </>
            }
          />
        </div>
      </section>
    </Layout>
  )
}

export const Head = () => <Seo pathname="/" />

export default IndexPage
