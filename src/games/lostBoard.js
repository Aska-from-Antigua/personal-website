import * as React from 'react'
import { CHIPS, LAYERS, LETTERS, SIZE, trace } from './lostRules'
import { Art } from './gameFrame'
import { CIRCUIT, symbol } from './art'
import * as styles from './lostBoard.module.css'

const TILE = 55
const centerX = (column) => 72 + TILE * column + TILE / 2
const centerY = (row) => 122 + TILE * row + TILE / 2
const HALF = TILE / 2
// A chip, its wires and its letter share a color.
const COLORS = ['#ffd45e', '#ff86c8', '#6ff0a0', '#5fe3ff']
const WIRES = { I: `M${-HALF} 0H${HALF}`, L: `M${-HALF} 0Q0 0 0 ${-HALF}` }

// The way of the current, from the chip through its tiles to the letter.
const wayOf = (live, layer) => {
  const centers = live.map((index) => [centerX(index % SIZE), centerY(Math.floor(index / SIZE))])
  const curves = centers.map(([x, y], place) => {
    const [nextX, nextY] = centers[place + 1] || [x, y - TILE]
    return `Q${x} ${y} ${(x + nextX) / 2} ${(y + nextY) / 2}`
  })
  return `M54 ${centers[0][1]}H72${curves.join('')}V94H${centerX(layer + 1)}`
}

// The signals follow each other through a finished wire. Four of them, evenly over the 1.2 seconds that one takes.
const PULSES = [0, 0.3, 0.6, 0.9]

const SPARKS = [...Array(10)].map((_, index) => {
  const angle = index / 10 * 2 * Math.PI
  const point = (distance) => `${(Math.cos(angle) * distance).toFixed(1)} ${(Math.sin(angle) * distance).toFixed(1)}`
  return `M${point(36)}L${point(index % 2 ? 47 : 56)}`
}).join('')

/** Something in the drawing that works like a button. */
const Tap = ({ onTap, label, children, ...props }) => (
  <g
    role="button"
    tabIndex="0"
    aria-label={label}
    className={styles.tap}
    onClick={onTap}
    // Only the keyboard needs to see what's in focus.
    onMouseDown={(event) => event.preventDefault()}
    onKeyDown={(event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      onTap()
    }}
    {...props}
  >
    {children}
  </g>
)

const Glow = ({ color }) => <rect x="-24" y="-28" width="48" height="56" rx="12" fill={color} filter="url(#lost-glow)" opacity=".8" />

const LostBoard = ({ game: { layer, lit, turns, phase }, dispatch }) => {
  const { live } = trace(turns, layer)
  // Once a letter is on, the next chip asks to be picked.
  const next = phase === 'playing' && lit[layer] ? [1, 2, 3].map((step) => (layer + step) % 4).find((index) => !lit[index]) : null
  const Part = phase === 'playing' ? Tap : 'g'
  const tap = (label, action) => (phase === 'playing' ? { label, onTap: () => dispatch(action) } : {})

  return (
    <svg viewBox="0 0 360 420">
      <Art html={CIRCUIT} />
      {LETTERS.map((letter, index) => {
        const isGoal = index === layer
        const color = COLORS[index]
        return (
          <g transform={`translate(${centerX(index + 1)} 66)`} opacity={isGoal || lit[index] ? 1 : 0.4} key={letter}>
            <path d="M0 28V56" stroke={color} strokeWidth={isGoal ? 10 : 5} />
            {isGoal && !lit[index] && <g className={styles.goal}><Glow color={color} /></g>}
            <rect x="-23" y="-27" width="46" height="55" rx="11" fill="#0a1130" stroke={color} strokeWidth={isGoal ? 4 : 2.5} />
            <text y="15" fontSize="38" fontWeight="900" textAnchor="middle" fill={color}>{letter}</text>
            {/* These play once, when the letter turns on. */}
            {lit[index] && (
              <>
                <g className={styles.lamp}>
                  <Glow color={color} />
                  <rect x="-23" y="-27" width="46" height="55" rx="11" fill={color} stroke="#fff" strokeWidth={isGoal ? 4 : 2.5} />
                  <text y="15" fontSize="38" fontWeight="900" textAnchor="middle" fill="#0a1130">{letter}</text>
                </g>
                <path className={styles.sparks} d={SPARKS} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </g>
        )
      })}
      {CHIPS.map((chip, index) => {
        const isPicked = index === layer
        const color = COLORS[index]
        return (
          <g transform={`translate(32 ${centerY(index + 1)})`} key={chip}>
            <path d="M22 0H40" stroke={color} strokeWidth={isPicked ? 10 : 5} opacity={isPicked ? 1 : 0.4} />
            <Part {...tap(`Chip ${chip} for ${LETTERS[index]}${lit[index] ? ', done' : ''}${isPicked ? ', picked' : ''}`, { type: 'layer', layer: index })}>
              <rect x="-32" y="-27" width="64" height="54" fill="transparent" />
              {index === next && <g className={styles.next}><rect x="-31" y="-27" width="62" height="54" rx="13" fill={color} /></g>}
              <path d="M-27-13h54M-27 0h54M-27 13h54" stroke="#c9d2ee" strokeWidth="4" />
              <rect x="-22" y="-21" width="44" height="42" rx="7" fill={isPicked ? color : '#070b1f'} stroke={color} strokeWidth="2.5" />
              <text y="7" fontSize="20" fontWeight="800" textAnchor="middle" fill={isPicked ? '#0a1130' : color}>{chip}</text>
            </Part>
          </g>
        )
      })}
      {LAYERS[layer].map((kind, index) => {
        const row = Math.floor(index / SIZE)
        const column = index % SIZE
        const isWire = kind !== '.'
        const isLive = live.includes(index)
        const Tile = isWire ? Part : 'g'
        return (
          <g transform={`translate(${centerX(column)} ${centerY(row)})`} key={`${layer}-${index}`}>
            <Tile {...(isWire ? tap(`Row ${row + 1}, tile ${column + 1}${isLive ? ', powered' : ''}`, { type: 'turn', index }) : {})}>
              <rect x={2 - HALF} y={2 - HALF} width={TILE - 4} height={TILE - 4} rx="9" fill={isWire ? '#1d2d6b' : '#111b46'} />
              {isWire ? (
                <g className={styles.wire} style={{ transform: `rotate(${turns[layer][index] * 90}deg)` }}>
                  {isLive && <path d={WIRES[kind]} fill="none" stroke={COLORS[layer]} strokeWidth="20" opacity=".3" />}
                  <path d={WIRES[kind]} fill="none" stroke={isLive ? COLORS[layer] : '#7286d0'} strokeWidth="10" />
                </g>
              ) : <Art html={symbol(index + layer)} />}
            </Tile>
          </g>
        )
      })}
      {LETTERS.map((letter, index) => lit[index] && (
        <g visibility={index === layer ? undefined : 'hidden'} key={letter}>
          {PULSES.map((delay) => (
            <path className={styles.current} style={{ animationDelay: `${delay}s` }} d={wayOf(trace(turns, index).live, index)} pathLength="100" key={delay} />
          ))}
        </g>
      ))}
    </svg>
  )
}

export default LostBoard
