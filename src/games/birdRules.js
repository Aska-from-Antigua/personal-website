// The rules of Big Bad Bird: snake, with a line of striking workers and a bird that swoops across the board.
// Places are [column, row], times are in milliseconds.

export const SIZE = 9
const SLOWEST = 320
const FASTEST = 180
const WORTH = 5
const WARNING = 1300 // How long the bird's path shows before it comes.
const FLIGHT = 1700
const REST = 1600

/** How long a step takes: the line sets off slowly, and gets faster with each worker, up to 100 points. */
export const stepFor = (score) => Math.max(FASTEST, SLOWEST - score * 1.4)

const same = (a, b) => a[0] === b[0] && a[1] === b[1]
const add = (a, b) => [a[0] + b[0], a[1] + b[1]]

export const newGame = (phase = 'ready') => ({
  phase,
  clock: 0,
  score: 0,
  line: [[3, 6], [2, 6], [1, 6]],
  heading: [1, 0],
  turns: [],
  waited: false,
  nextStep: SLOWEST,
  worker: [6, 6],
  // It flies along a row or a column, forwards or backwards.
  bird: { across: true, index: 2, forwards: true, start: 3000 },
})

/** Whether the bird's path shows: from the warning until it has gone. */
export const isBirdComing = ({ clock, bird }) => clock >= bird.start && clock < bird.start + WARNING + FLIGHT

/** Where the bird is, or null while it's away. */
export const birdAt = ({ clock, bird }) => {
  const flown = (clock - bird.start - WARNING) / FLIGHT
  if (flown < 0 || flown >= 1) return null
  const along = -1.5 + (SIZE + 2) * (bird.forwards ? flown : 1 - flown)
  return bird.across ? [along, bird.index] : [bird.index, along]
}

const step = (game, pick) => {
  const [turn, ...turns] = game.turns
  const heading = turn || game.heading
  const head = add(game.line[0], heading)
  const joined = same(head, game.worker)
  const rest = joined ? game.line : game.line.slice(0, -1)
  const stuck = head.some((place) => place < 0 || place >= SIZE) || rest.some((place) => same(place, head))
  // There's one step to still turn away before it counts.
  if (stuck && game.waited) return { ...game, phase: 'over' }
  if (stuck) return { ...game, heading, turns, waited: true, nextStep: game.nextStep + stepFor(game.score) }

  const line = [head, ...rest]
  const next = { ...game, line, heading, turns, waited: false, nextStep: game.nextStep + stepFor(game.score) }
  if (!joined) return next
  const free = [...Array(SIZE * SIZE)].map((_, index) => [index % SIZE, Math.floor(index / SIZE)])
    .filter((place) => !line.some((other) => same(other, place)))
  return { ...next, score: game.score + WORTH, worker: free[Math.floor(pick * free.length)] || game.worker }
}

const tick = (game, { elapsed, random }) => {
  let next = { ...game, clock: game.clock + elapsed }
  if (next.clock >= next.nextStep) next = step(next, random[0])
  if (next.phase === 'over') return next

  if (next.clock >= next.bird.start + WARNING + FLIGHT) {
    // It goes for the front of the line more often than not.
    const across = random[1] < 0.5
    const index = random[2] < 0.6 ? next.line[0][across ? 1 : 0] : Math.floor(random[2] * SIZE)
    next = { ...next, bird: { across, index, forwards: random[3] < 0.5, start: next.clock + REST } }
  }
  const bird = birdAt(next)
  const caught = bird && bird.every((place, axis) => Math.abs(place - next.line[0][axis]) < 0.6)
  return caught ? { ...next, phase: 'over' } : next
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  if (action.type === 'tick') return tick(game, action)
  if (action.type !== 'turn' || game.turns.length > 1) return game
  // Up to two turns wait for their step. Only turns to the side count.
  const last = game.turns[game.turns.length - 1] || game.heading
  return last[0] * action.heading[0] + last[1] * action.heading[1] ? game : { ...game, turns: [...game.turns, action.heading] }
}
