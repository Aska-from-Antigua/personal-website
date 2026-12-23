import * as React from 'react'
import { ICONS } from '../data/sides'

// One of the homepage icons, drawn standalone. Needs GradientDefinitions on the page (Layout has it).
const Icon = ({ id, className }) => (
  <svg
    className={className}
    viewBox="0 0 120 120"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: ICONS[id].svg }}
  />
)

export default Icon
