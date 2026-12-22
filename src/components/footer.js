import * as React from 'react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'
import {
  footer,
  footerContent,
  footerLinks,
  footerLink,
  footerIconLink,
  footerIcon,
  footerBadge,
} from './layout.module.css'

const Footer = ({ isHidden }) => {
  return (
    <footer className={`${footer} ${isHidden ? 'footerHidden' : ''}`}>
      <div className={footerContent}>
        <p>© {new Date().getFullYear()} Jerry Aska</p>
        <div className={footerLinks}>
          <a href="mailto:jerry@jerryaska.com" className={`${footerLink} ${footerIconLink}`} aria-label="Email Jerry">
            <MdEmail aria-hidden="true" className={footerIcon} />
          </a>
          <a href="https://www.linkedin.com/in/jerry-aska/" target="_blank" rel="noopener noreferrer" className={`${footerLink} ${footerIconLink}`} aria-label="LinkedIn profile">
            <FaLinkedinIn aria-hidden="true" className={footerIcon} />
          </a>
          <a href="https://github.com/Aska-from-Antigua/" target="_blank" rel="noopener noreferrer" className={`${footerLink} ${footerIconLink}`} aria-label="GitHub profile">
            <FaGithub aria-hidden="true" className={footerIcon} />
          </a>
          <a href="https://www.google.com/maps/place/Boston,+MA/" target="_blank" rel="noopener noreferrer" className={`${footerLink} ${footerIconLink}`} aria-label="Boston, Massachusetts on Google Maps">
            <MdLocationOn aria-hidden="true" className={footerIcon} />
          </a>
        </div>
        {/* Required on the Simple Analytics free plan. They detect the badge by this link, so keep the href as is */}
        {/* eslint-disable-next-line react/jsx-no-target-blank -- noreferrer would override referrerPolicy="origin" */}
        <a href="https://www.simpleanalytics.com?utm_source=jerryaska.com&utm_content=badge" referrerPolicy="origin" target="_blank" rel="noopener" className={footerBadge}>
          <img
            src="https://simpleanalyticsbadges.com/jerryaska.com?background=0a0e27&text=9fa8da&logo=ff4f64&radius=3&counter=false"
            width="210"
            height="50"
            alt="Simple Analytics"
            loading="lazy"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
          />
        </a>
      </div>
    </footer>
  )
}

export default Footer
