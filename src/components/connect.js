import * as React from 'react'
import useProfile from './useProfile'
import { connect, pill, pills, primary } from './layout.module.css'

/**
 * Ends a page with the social links of its side, and those that belong to neither. Email stands out.
 * @param {{ side: 'work' | 'fun', title: string, children?: React.ReactNode }} props children is one more link.
 */
const Connect = ({ side, title, children }) => {
  const links = useProfile().socialLinks?.filter((link) => !link.side || link.side === side)
  if (!links?.length && !children) return null

  return (
    <section id="contact" className={connect} aria-labelledby="contact-title">
      <h2 id="contact-title">{title}</h2>
      <ul className={pills}>
        {links?.map((link) => (
          <li key={link.url}>
            <a className={link.url.startsWith('mailto:') ? `${pill} ${primary}` : pill} href={link.url}>{link.label}</a>
          </li>
        ))}
        {children && <li>{children}</li>}
      </ul>
    </section>
  )
}

export default Connect
