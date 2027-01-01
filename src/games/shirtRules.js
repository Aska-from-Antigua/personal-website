// The rules of I Wash the Shirt: breakout, with soap for a ball and dirt for bricks. Distances are in units of the
// drawing, times in milliseconds.

export const WIDTH = 360
export const HEIGHT = 420
export const PADDLE = { y: 390, width: 96, height: 20 }
export const SOAP = 9 // Its radius.
const SPEED = 345
const PADDLE_SPEED = 480
const SLICE = 6 // Moves in slices this long, so the soap can't jump over anything.

export const BRICK_HEIGHT = 19
const ROWS = [
  [[76, 58], [226, 58]],
  [[48, 46], [94, 52], [146, 68], [214, 52], [266, 46]],
  ...Array(3).fill([[24, 54], [78, 68], [146, 68], [214, 68], [282, 54]]),
  ...Array(9).fill([[78, 68], [146, 68], [214, 68]]),
]
/** The dirt, in the shape of the shirt. */
export const BRICKS = ROWS.flatMap((row, index) => row.map(([x, width]) => ({ x, y: 22 + index * BRICK_HEIGHT, width })))

/** Shares out the words of the poem, a few to each brick. */
export const wordsFor = (text) => {
  const words = text.replace(/-\n/g, '').split(/\s+/).filter(Boolean)
  const share = words.length / BRICKS.length
  return BRICKS.map((_, index) => words.slice(Math.round(index * share), Math.round((index + 1) * share)).join(' '))
}

const held = (until) => ({ x: WIDTH / 2, y: PADDLE.y - SOAP, across: 0, down: 0, until })

export const newGame = (phase = 'ready') => ({
  phase, clock: 0, score: 0, spare: 2, paddle: WIDTH / 2, push: 0, soap: held(700), broken: BRICKS.map(() => false),
})

const clampPaddle = (x) => Math.min(WIDTH - PADDLE.width / 2, Math.max(PADDLE.width / 2, x))

// Leaves the washboard at an angle: the further from its middle, the flatter.
const launch = (soap, offset) => {
  const angle = Math.max(-1, Math.min(1, offset)) * 1.05
  return { ...soap, across: Math.sin(angle) * SPEED, down: -Math.cos(angle) * SPEED, until: 0 }
}

const slide = (state, paddle, seconds) => {
  const { broken } = state
  let soap = { ...state.soap, x: state.soap.x + state.soap.across * seconds, y: state.soap.y + state.soap.down * seconds }
  if (soap.x < SOAP) soap = { ...soap, x: SOAP, across: Math.abs(soap.across) }
  if (soap.x > WIDTH - SOAP) soap = { ...soap, x: WIDTH - SOAP, across: -Math.abs(soap.across) }
  if (soap.y < SOAP) soap = { ...soap, y: SOAP, down: Math.abs(soap.down) }

  const reach = PADDLE.width / 2 + SOAP
  if (soap.down > 0 && soap.y > PADDLE.y - SOAP && soap.y < PADDLE.y + PADDLE.height && Math.abs(soap.x - paddle) < reach) {
    return { soap: launch({ ...soap, y: PADDLE.y - SOAP }, (soap.x - paddle) / reach), broken }
  }

  const hit = BRICKS.findIndex(({ x, y, width }, index) => !broken[index] && Math.hypot(
    soap.x - Math.max(x, Math.min(x + width, soap.x)),
    soap.y - Math.max(y, Math.min(y + BRICK_HEIGHT, soap.y)),
  ) < SOAP)
  if (hit < 0) return { soap, broken }
  // Bounces off the side it came in from.
  const { x, y, width } = BRICKS[hit]
  const sideways = Math.min(Math.abs(soap.x - x), Math.abs(soap.x - x - width)) < Math.min(Math.abs(soap.y - y), Math.abs(soap.y - y - BRICK_HEIGHT))
    && (soap.x < x || soap.x > x + width)
  const away = sideways
    ? { across: Math.sign(soap.x - x - width / 2) * Math.abs(soap.across) }
    : { down: Math.sign(soap.y - y - BRICK_HEIGHT / 2 || 1) * Math.abs(soap.down) }
  return { soap: { ...soap, ...away }, broken: broken.map((gone, index) => gone || index === hit) }
}

const tick = (game, { elapsed, random }) => {
  const clock = game.clock + elapsed
  const paddle = clampPaddle(game.paddle + game.push * PADDLE_SPEED * elapsed / 1000)
  if (game.soap.until) {
    const soap = { ...game.soap, x: paddle }
    return { ...game, clock, paddle, soap: clock < soap.until ? soap : launch(soap, (random[0] - 0.5) * 0.8) }
  }

  let state = { soap: game.soap, broken: game.broken }
  for (let time = 0; time < elapsed; time += SLICE) state = slide(state, paddle, Math.min(SLICE, elapsed - time) / 1000)
  const score = Math.round(state.broken.filter(Boolean).length / BRICKS.length * 100)
  const next = { ...game, ...state, clock, paddle, score }
  if (score === 100) return { ...next, phase: 'over' }
  if (state.soap.y < HEIGHT + 20) return next
  if (!game.spare) return { ...next, phase: 'over' }
  return { ...next, spare: game.spare - 1, soap: { ...held(clock + 700), x: paddle } }
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  if (action.type === 'move') return { ...game, paddle: clampPaddle(action.x) }
  if (action.type === 'push') return { ...game, push: action.push }
  return action.type === 'tick' ? tick(game, action) : game
}
