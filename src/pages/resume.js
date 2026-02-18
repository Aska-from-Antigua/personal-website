import * as React from "react";
import Layout from "../components/layout";
import Seo from "../components/seo";
import {
  resumeContainer,
  hero,
  title,
  subtitle,
  ctaRow,
  primaryButton,
  secondaryButton,
  section,
  sectionTitle,
  highlights,
  grid,
  card,
} from "./resume.module.css";

const ResumePage = () => {
  const resumePdf = "/Jerry_Aska_Resume.pdf";

  return (
    <Layout>
      <div className={resumeContainer}>
        {/* HERO */}
        <header className={hero}>
          <h1 className={title}>Professional Experience</h1>
          <p className={subtitle}>
            Backend &amp; infrastructure engineer focused on distributed systems
            and production reliability.
          </p>

          <div className={ctaRow}>
            <a
              href={resumePdf}
              className={primaryButton}
              download="Jerry_Aska_Resume.pdf"
            >
              Download Resume (PDF)
            </a>

            <a
              href={resumePdf}
              className={secondaryButton}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in new tab
            </a>
          </div>
        </header>

        {/* IMPACT HIGHLIGHTS */}
        <section className={section} aria-labelledby="impact-highlights">
          <h2 id="impact-highlights" className={sectionTitle}>
            Impact highlights
          </h2>
          <ul className={highlights}>
            <li>
              Led backend design and implementation of multi-region routing for a
              previously single-region service, defining API contracts and data
              flows to support region-aware traffic.
            </li>
            <li>
              Strengthened service reliability by extending canaries and
              designing escalation workflows, reducing customer notification
              time to ~45 minutes.
            </li>
            <li>
              Deployed microservices to AWS isolated partitions (IL6), reducing
              region expansion time by one week.
            </li>
            <li>
              Participated in on-call rotations, debugging distributed
              production systems via logs, metrics, and code-level
              investigation.
            </li>
          </ul>
        </section>

        {/* SKILLS */}
        <section className={section} aria-labelledby="core-skills">
          <h2 id="core-skills" className={sectionTitle}>
            Core skills
          </h2>

          <div className={grid}>
            <div className={card}>
              <h3>Languages</h3>
              <p>TypeScript, JavaScript, Python, Bash, C++</p>
            </div>

            <div className={card}>
              <h3>Infrastructure</h3>
              <p>AWS, Kubernetes, Docker, Linux, CI/CD</p>
            </div>

            <div className={card}>
              <h3>Focus areas</h3>
              <p>Distributed systems, reliability, backend services</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export const Head = () => (
  <Seo
    title="Resume"
    description="Professional experience and resume for Jerry Aska — backend and infrastructure engineer focused on distributed systems and reliability."
    pathname="/resume/"
  />
);

export default ResumePage;
