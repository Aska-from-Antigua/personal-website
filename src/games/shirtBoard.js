import * as React from 'react'
import { BRICKS, PADDLE, WIDTH } from './shirtRules'
import { Art, useKeys } from './gameFrame'
import { SHIRT, SOAP, SUDS, WASHBOARD, bucket, dirt } from './art'
import { steered } from './gameFrame.module.css'

const PUSHES = { ArrowLeft: -1, ArrowRight: 1, a: -1, d: 1 }
const pushFor = ({ key }) => PUSHES[key] && { type: 'push', push: PUSHES[key] }
const stopFor = ({ key }) => PUSHES[key] && { type: 'push', push: 0 }

// Each brick of dirt hides its own words of the poem.
const Bricks = React.memo(function Bricks({ broken, words }) {
  return BRICKS.map(({ x, y, width }, index) => {
    if (!broken[index]) return <Art html={dirt(width, index)} transform={`translate(${x} ${y})`} key={index} />
    const text = words?.[index]
    return text && (
      <text x={x + width / 2} y={y + 12.5} fontSize="7" fontWeight="500" fill="#ffe9b0" textAnchor="middle" textLength={Math.min(width - 6, text.length * 3.6)} lengthAdjust="spacingAndGlyphs" key={index}>
        {text}
      </text>
    )
  })
})

const ShirtBoard = ({ game, dispatch, words }) => {
  const { soap, paddle, broken, spare, clock } = game
  useKeys(game, dispatch, pushFor)
  useKeys(game, dispatch, stopFor, 'keyup')
  // A key that's let go in another window never says so.
  React.useEffect(() => {
    const stop = () => dispatch({ type: 'push', push: 0 })
    window.addEventListener('blur', stop)
    return () => window.removeEventListener('blur', stop)
  }, [dispatch])
  const slide = (event) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    dispatch({ type: 'move', x: (event.clientX - left) / width * WIDTH })
  }

  return (
    <svg viewBox="0 0 360 420" className={steered} onPointerDown={slide} onPointerMove={slide}>
      <Art html={SUDS} />
      <Art html={bucket(spare)} transform="translate(322 372) scale(.85)" />
      <Art html={SHIRT} />
      <Bricks broken={broken} words={words} />
      <Art html={WASHBOARD} transform={`translate(${paddle} ${PADDLE.y})`} />
      {game.phase !== 'over' && <Art html={SOAP} transform={`translate(${soap.x} ${soap.y}) rotate(${soap.until ? 0 : clock / 4 % 360})`} />}
    </svg>
  )
}

export default ShirtBoard
