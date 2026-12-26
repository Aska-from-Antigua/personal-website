import * as React from 'react'
import { CHIPS, LAYERS, LETTERS, SIZE, trace } from './lostRules'
import { Art } from './game'
import { CIRCUIT, symbol } from './art'
import * as styles from './games.module.css'

const TILE = 55
const centerX = (column) => 72 + TILE * column + TILE / 2
const centerY = (row) => 122 + TILE * row + TILE / 2
const HALF = TILE / 2
// A chip, its wires and its letter share a color.
const COLORS = ['#ffd45e', '#ff86c8', '#6ff0a0', '#5fe3ff']
const WIRES = { I: `M${-HALF} 0H${HALF}`, L: `M${-HALF} 0Q0 0 0 ${-HALF}` }

/** Something in the drawing that works like a button. */
const Tap = ({ onTap, label, children, ...props }) => (
  <g
    role="button"
    tabIndex="0"
    aria-label={label}
    className={styles.tap}
    onClick={onTap}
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
            {lit[index] && <Glow color={color} />}
            {isGoal && !lit[index] && <g className={styles.goal}><Glow color={color} /></g>}
            <rect x="-23" y="-27" width="46" height="55" rx="11" fill={lit[index] ? color : '#0a1130'} stroke={lit[index] ? '#fff' : color} strokeWidth={isGoal ? 4 : 2.5} />
            <text y="15" fontSize="38" fontWeight="900" textAnchor="middle" fill={lit[index] ? '#0a1130' : color}>{letter}</text>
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
    </svg>
  )
}

export default LostBoard
