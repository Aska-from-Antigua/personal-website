// The rules of the game, apart from the page so they can be tested. Times are in milliseconds.

export const BOXES = 9
export const STOCK = 30000 // The stock is the clock: it runs out by itself, and faster when a bot is hit.
export const CAPTCHA_COST = 3000
const BOT_CHANCE = 0.25
const REST = 200 // How long a box stays shut, so nothing changes while it's still sinking.

const emptyBox = { kind: 'shoe', up: false, hit: false, until: -REST }

export const newGame = (phase = 'ready') => ({
  phase, clock: 0, stock: STOCK, score: 0, nextAt: 400, boxes: Array(BOXES).fill(emptyBox),
})

const replace = (boxes, index, change) => boxes.map((box, i) => (i === index ? { ...box, ...change } : box))

// Time passes. The two random numbers, from 0 up to 1, pick the box and what comes out of it.
const tick = (game, { elapsed, pick, roll }) => {
  const clock = game.clock + elapsed
  const stock = Math.max(0, game.stock - elapsed)
  if (!stock) return { ...game, clock, stock, phase: 'over' }

  const boxes = game.boxes.map((box) => (box.up && box.until <= clock ? { ...box, up: false } : box))
  const free = boxes.flatMap((box, index) => (!box.up && clock - box.until >= REST ? [index] : []))
  if (clock < game.nextAt || !free.length) return { ...game, clock, stock, boxes }

  // It speeds up as the stock goes down.
  const sold = 1 - stock / STOCK
  return {
    ...game,
    clock,
    stock,
    nextAt: clock + 650 - 300 * sold,
    boxes: replace(boxes, free[Math.floor(pick * free.length)], {
      kind: roll < BOT_CHANCE ? 'bot' : 'shoe', up: true, hit: false, until: clock + 1200 - 500 * sold,
    }),
  }
}

const whack = (game, { index }) => {
  const box = game.boxes[index]
  if (!box.up || box.hit) return game
  const boxes = replace(game.boxes, index, { hit: true, until: game.clock + 400 })
  return box.kind === 'shoe'
    ? { ...game, boxes, score: game.score + 1 }
    : { ...game, boxes, stock: Math.max(0, game.stock - CAPTCHA_COST) }
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  return action.type === 'tick' ? tick(game, action) : whack(game, action)
}
