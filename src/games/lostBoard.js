import * as React from 'react'
import { CHIPS, LAYERS, LETTERS, SIZE, trace } from './lostRules'
import { Art } from './game'
import { CIRCUIT, GOLD, symbol } from './art'
import * as styles from './games.module.css'

const TILE = 55
const centerX = (column) => 72 + TILE * column + TILE / 2
const centerY = (row) => 122 + TILE * row + TILE / 2
const HALF = TILE / 2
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

const Glow = () => <rect x="-24" y="-28" width="48" height="56" rx="12" fill={GOLD} filter="url(#lost-glow)" opacity=".8" />

const LostBoard = ({ game: { layer, lit, turns, phase }, dispatch }) => {
  const { live, lit: isLit } = trace(turns, layer)
  const Part = phase === 'playing' ? Tap : 'g'
  const tap = (label, action) => (phase === 'playing' ? { label, onTap: () => dispatch(action) } : {})

  return (
    <svg viewBox="0 0 360 420">
      <Art html={CIRCUIT} />
      {LETTERS.map((letter, index) => (
        <g transform={`translate(${centerX(index + 1)} 66)`} key={letter}>
          <path d="M0 28V56" stroke={isLit && index === layer ? GOLD : '#4a62b5'} strokeWidth="7" />
          {lit[index] && <Glow />}
          <rect x="-23" y="-27" width="46" height="55" rx="11" fill={lit[index] ? GOLD : '#0a1130'} stroke={lit[index] ? '#fff3c4' : '#4a62b5'} strokeWidth="2.5" />
          <text y="15" fontSize="38" fontWeight="900" textAnchor="middle" fill={lit[index] ? '#3a2600' : '#5b74c9'}>{letter}</text>
        </g>
      ))}
      {CHIPS.map((chip, index) => {
        const isPicked = index === layer
        const color = isPicked ? '#3a2600' : lit[index] ? GOLD : '#c9d2ee'
        return (
          <g transform={`translate(32 ${centerY(index + 1)})`} key={chip}>
            <path d="M22 0H40" stroke={isPicked ? GOLD : '#4a62b5'} strokeWidth="7" />
            <Part {...tap(`Chip ${chip}${lit[index] ? ', done' : ''}${isPicked ? ', picked' : ''}`, { type: 'layer', layer: index })}>
              <rect x="-32" y="-27" width="64" height="54" fill="transparent" />
              <path d="M-27-13h54M-27 0h54M-27 13h54" stroke="#c9d2ee" strokeWidth="4" />
              <rect x="-22" y="-21" width="44" height="42" rx="7" fill={isPicked ? GOLD : '#070b1f'} stroke={isPicked || lit[index] ? GOLD : '#8296d8'} strokeWidth="2" />
              <text y="7" fontSize="20" fontWeight="800" textAnchor="middle" fill={color}>{chip}</text>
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
                  {isLive && <path d={WIRES[kind]} fill="none" stroke={GOLD} strokeWidth="20" opacity=".3" />}
                  <path d={WIRES[kind]} fill="none" stroke={isLive ? GOLD : '#8ea3e6'} strokeWidth="10" />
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
