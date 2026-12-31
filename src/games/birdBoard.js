import * as React from 'react'
import { SIZE, birdAt, isBirdComing, stepFor } from './birdRules'
import { Art, useSteering } from './gameFrame'
import { BIRD, worker } from './art'
import * as styles from './birdBoard.module.css'

const SQUARE = 40
const center = (place) => place * SQUARE + SQUARE / 2
const move = ([column, row]) => ({ transform: `translate(${center(column)}px, ${center(row)}px)` })

const FIELD = [...Array(SIZE * SIZE)].map((_, index) => (
  `<rect x="${index % SIZE * SQUARE}" y="${Math.floor(index / SIZE) * SQUARE}" width="${SQUARE}" height="${SQUARE}" fill="${index % 2 ? '#d9b36c' : '#e2bf7c'}"/>`
)).join('')

const BirdBoard = ({ game, dispatch }) => {
  const { line, worker: next, bird, phase } = game
  const steering = useSteering(game, dispatch)
  const place = phase === 'ready' ? [6, 2.2] : birdAt(game)
  const middle = center(bird.index)

  return (
    <svg viewBox="0 0 360 360" {...steering}>
      <Art html={FIELD} />
      {phase !== 'ready' && isBirdComing(game) && (
        <g className={styles.warning}>
          <rect {...(bird.across ? { y: middle - 20, width: 360, height: 40 } : { x: middle - 20, width: 40, height: 360 })} fill="#c4262e" opacity=".22" />
          <path d={bird.across ? `M0 ${middle}H360` : `M${middle} 0V360`} stroke="#fff" strokeWidth="4" strokeDasharray="3 11" strokeLinecap="round" />
        </g>
      )}
      <circle r="21" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="6 5" style={move(next)} />
      <g style={move(next)}><Art html={worker(line.length)} /></g>
      {/* From the back, so that the signs show in front of whoever is behind them. */}
      {line.map((spot, index) => <g className={styles.marcher} style={{ ...move(spot), transitionDuration: `${stepFor(game.score)}ms` }} key={index}><Art html={worker(index)} /></g>)}
      {place && (
        <g style={move(place)}>
          <ellipse cy="32" rx="26" ry="6" opacity=".28" />
          <Art html={BIRD} transform="translate(0 -8)" />
        </g>
      )}
    </svg>
  )
}

export default BirdBoard
