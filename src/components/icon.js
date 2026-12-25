import * as React from 'react'
import { ICONS } from '../data/icons'

/**
 * A built-in icon, or one uploaded in Sanity. Built-in icons need GradientDefinitions on the page (Layout has it).
 * Uploads are always an <img>: inlining an uploaded SVG would let it run scripts.
 * @param {{ id?: string, icon?: import('../data/content').Icon, className?: string }} props
 */
const Icon = ({ id, icon, className }) => {
  if (icon?.src) return <img className={className} src={icon.src} alt="" draggable="false" />
  const builtIn = ICONS[id || icon?.builtIn]
  if (!builtIn) return null

  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: builtIn.svg }}
    />
  )
}

export default Icon
