import * as React from 'react'
import { GULL_X } from './godRules'
import { Art, useKeys } from './gameFrame'
import { AVOCADO, FROG, GULL, SKY, WATER, column } from './art'
import { steered } from './gameFrame.module.css'

const TOP = column(true)
const BOTTOM = column(false)
const FROGS = [70, 246]

// Holding the key is one flap.
const flapFor = ({ key, repeat }) => (key === ' ' || key === 'ArrowUp') && { type: repeat ? 'hold' : 'flap' }

const GodBoard = ({ game, dispatch }) => {
  const { y, speed, columns, avocados, clock, quackUntil, score } = game
  useKeys(game, dispatch, flapFor)
  // The frogs take turns.
  const quacker = FROGS[score / 2 % 2]

  return (
    <svg viewBox="0 0 360 420" className={steered} onPointerDown={() => dispatch({ type: 'flap' })}>
      <Art html={SKY} />
      {columns.map(({ x, gap, size }, index) => (
        <React.Fragment key={index}>
          <Art html={TOP} transform={`translate(${x} ${gap - size / 2})`} />
          <Art html={BOTTOM} transform={`translate(${x} ${gap + size / 2})`} />
        </React.Fragment>
      ))}
      {avocados.map((avocado, index) => <Art html={AVOCADO} transform={`translate(${avocado.x} ${avocado.y}) scale(.8)`} key={index} />)}
      <Art html={GULL} transform={`translate(${GULL_X} ${y}) scale(.62) rotate(${Math.max(-25, Math.min(40, speed / 9))})`} />
      <Art html={WATER} />
      {FROGS.map((x) => <Art html={FROG} transform={`translate(${x} 390)`} key={x} />)}
      {clock < quackUntil && (
        <g transform={`translate(${quacker} 0)`}>
          <path d="M16 340h62a10 10 0 0 1 10 10v6a10 10 0 0 1-10 10H30l-12 8 2-8h-4a10 10 0 0 1-10-10v-6a10 10 0 0 1 10-10z" fill="#fff" />
          <text x="47" y="358" fontSize="15" fontWeight="700" textAnchor="middle" fill="#1b1119">Quack!</text>
        </g>
      )}
    </svg>
  )
}

export default GodBoard
