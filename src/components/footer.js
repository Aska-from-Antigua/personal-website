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
          <a href="https://www.google.com/maps/place/New+York+Metropolitan+Area/@40.8212916,-74.6759369,8.3z/data=!4m6!3m5!1s0x89c286d6e07696fb:0xca34053f4678c888!8m2!3d40.7127761!4d-74.0059544!16s%2Fg%2F11cn6k49x1?entry=ttu&g_ep=EgoyMDI1MTExMi4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" className={`${footerLink} ${footerIconLink}`} aria-label="New York Metropolitan Area on Google Maps">
            <MdLocationOn aria-hidden="true" className={footerIcon} />
          </a>
        </div>
        <p><a href="https://github.com/Aska-from-Antigua/personal-website" target="_blank" rel="noopener noreferrer" style={{color: '#9fa8da', textDecoration: 'underline'}}>View Source</a></p>
      </div>
    </footer>
  )
}

export default Footer
