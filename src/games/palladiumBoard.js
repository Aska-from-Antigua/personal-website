import * as React from 'react'
import { MAP, SIZE, isScared, placeOf } from './palladiumRules'
import { Art, useSteering } from './gameFrame'
import { BOXER, CAT, FOODS, rat } from './art'

const SQUARE = 26
const center = (place) => 11 + place * SQUARE + SQUARE / 2
const at = ([column, row]) => `translate(${center(column)} ${center(row)})`
const isWall = (column, row) => MAP[row]?.[column] === '#'

// Every wall is a thick line through its squares, drawn twice for the outline.
const WALLS = MAP.flatMap((line, row) => [...line].map((_, column) => (isWall(column, row)
  ? `M${center(column)} ${center(row)}h.01${isWall(column + 1, row) ? `h${SQUARE}` : ''}${isWall(column, row + 1) ? `M${center(column)} ${center(row)}v${SQUARE}` : ''}`
  : ''))).join('')
const HALL = `<rect width="360" height="360" fill="#1c0d2b"/><g fill="none" stroke-linecap="round"><path d="${WALLS}" stroke="#8f4fd1" stroke-width="19"/><path d="${WALLS}" stroke="#3b1a5c" stroke-width="13"/></g>`

const RATS = ['#a9a3b3', '#8d7f72', '#c9c4d2'].map(rat)
const SCARED_RAT = rat('#5b8def')

// Only drawn again when something was eaten.
const Food = React.memo(function Food({ food }) {
  return food.map((item, index) => {
    if (item === ' ') return null
    const column = index % SIZE
    const row = Math.floor(index / SIZE)
    return item === 'C'
      ? <Art html={CAT} transform={at([column, row])} key={index} />
      : <Art html={FOODS[(row * 3 + column) % 3]} transform={`${at([column, row])} scale(.85)`} key={index} />
  })
})

const PalladiumBoard = ({ game, dispatch }) => {
  const { player, rats, food, clock, scaredUntil } = game
  const steering = useSteering(game, dispatch)
  const [across, down] = player.heading || player.wanted || [1, 0]
  // Turned around, it would be upside down.
  const facing = across < 0 ? 'scale(-1 1)' : `rotate(${down * 90})`
  // The rats blink before they're themselves again.
  const looksScared = isScared(game) && (scaredUntil - clock > 1500 || clock % 300 < 150)

  return (
    <svg viewBox="0 0 360 360" {...steering}>
      <Art html={HALL} />
      <Food food={food} />
      {rats.map((one, index) => !one.caught && (
        <Art html={looksScared ? SCARED_RAT : RATS[index]} transform={`${at(placeOf(one))} scale(.9)`} key={index} />
      ))}
      <Art html={BOXER} transform={`${at(placeOf(player))} ${facing} scale(.85)`} />
    </svg>
  )
}

export default PalladiumBoard
