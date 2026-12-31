// The rules of If I were a god: a seagull flaps between columns and collects avocados. Distances are in units of the
// drawing, times in milliseconds.

export const WIDTH = 360
export const WATER = 372
export const GULL_X = 86
export const COLUMN = 46
const RADIUS = 13
const GAP = 148
const SMALLEST_GAP = 84
const GRAVITY = 950
const FLAP = -300
const SPEED = 100
const SPACING = 190
const WORTH = 2 // There are two avocados to each column, so 100 points take about 50 seconds.

/** From 50 points on, the gaps get smaller little by little. */
export const sizeFor = (score) => Math.max(SMALLEST_GAP, GAP - Math.max(0, score - 50) * 1.2)

// gap is the middle of the gap, size its height.
const column = (x, gap, size) => ({ x, gap, size })
// One avocado in the gap, one on the way to it.
const avocadosFor = (x, gap, before) => [{ x: x - SPACING / 2, y: (gap + before) / 2 }, { x, y: gap }]

export const newGame = (phase = 'ready') => ({
  phase,
  clock: 0,
  score: 0,
  y: 185,
  speed: phase === 'playing' ? FLAP : 0,
  columns: [column(300, 190, GAP)],
  avocados: avocadosFor(300, 190, 190),
  quackUntil: 0,
})

const tick = (game, { elapsed, random }) => {
  const seconds = elapsed / 1000
  const clock = game.clock + elapsed
  // It gets faster past 100.
  const moved = SPEED * (1 + Math.max(0, game.score - 100) / 200) * seconds
  const speed = game.speed + GRAVITY * seconds
  const y = Math.max(RADIUS, game.y + speed * seconds)
  const left = ({ x }) => x > -60
  const move = (thing) => ({ ...thing, x: thing.x - moved })

  let columns = game.columns.map(move).filter(left)
  let avocados = game.avocados.map(move).filter(left)
  const last = columns[columns.length - 1]
  if (last.x < WIDTH + 40) {
    // Never too far up or down from the one before.
    const gap = Math.min(280, Math.max(100, last.gap + (random[0] - 0.5) * 190))
    columns = [...columns, column(last.x + SPACING, gap, sizeFor(game.score))]
    avocados = [...avocados, ...avocadosFor(last.x + SPACING, gap, last.gap)]
  }

  const missed = avocados.filter((avocado) => Math.hypot(avocado.x - GULL_X, avocado.y - y) > 34)
  const eaten = avocados.length - missed.length
  const crashed = y > WATER - RADIUS || columns.some(({ x, gap, size }) => (
    Math.abs(x - GULL_X) < COLUMN / 2 + RADIUS && Math.abs(y - gap) > size / 2 - RADIUS
  ))
  return {
    ...game,
    phase: crashed ? 'over' : 'playing',
    clock,
    y,
    speed,
    columns,
    avocados: missed,
    score: game.score + eaten * WORTH,
    quackUntil: eaten ? clock + 600 : game.quackUntil,
  }
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  if (action.type === 'flap') return { ...game, speed: FLAP }
  return action.type === 'tick' ? tick(game, action) : game
}
