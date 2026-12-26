// The rules of I am not a Bot, apart from the page so they can be tested. Times are in milliseconds.

export const BOXES = 9
export const STOCK = 45000 // The stock is the clock.
export const FREEZE = 3000 // How long a bot keeps you from playing. The stock still runs down.
export const COMBO = 5 // Every this many shoes in a row, each one is worth a point more, up to three.
export const MOST = 3
const BOT_CHANCE = 0.25
const REST = 200 // How long a box stays shut, so nothing changes while it's still sinking.

const emptyBox = { kind: 'shoe', up: false, hit: false, until: -REST }

export const newGame = (phase = 'ready') => ({
  phase, clock: 0, stock: STOCK, score: 0, streak: 0, frozenUntil: 0, nextAt: 400, boxes: Array(BOXES).fill(emptyBox),
})

// The last word on a game, by the lowest score that earns it.
const VERDICTS = [
  [100, 'Wow, you beat the scalpers. Now I know who to call for the next drop.'],
  [80, 'Oh, you were so close, almost had it.'],
  [60, 'I guess Wenwen will never get her shoes.'],
  [40, 'You’re not beating the scalpers with that speed.'],
  [20, 'Were you even trying, bro?'],
  [0, 'You might just be a bot.'],
]

export const verdict = (score) => VERDICTS.find(([lowest]) => score >= lowest)[1]

/** What the next shoe is worth. */
export const worth = ({ streak }) => Math.min(MOST, 1 + Math.floor(streak / COMBO))

export const isFrozen = ({ clock, frozenUntil }) => clock < frozenUntil

const replace = (boxes, index, change) => boxes.map((box, i) => (i === index ? { ...box, ...change } : box))

// Time passes. The random numbers, from 0 up to 1, pick the box and what comes out of it.
const tick = (game, { elapsed, random: [pick, roll] }) => {
  const clock = game.clock + elapsed
  const stock = Math.max(0, game.stock - elapsed)
  if (!stock) return { ...game, clock, stock, phase: 'over' }

  const isLeaving = (box) => box.up && box.until <= clock
  // A shoe that gets away ends the streak.
  const streak = game.boxes.some((box) => isLeaving(box) && box.kind === 'shoe' && !box.hit) ? 0 : game.streak
  const boxes = game.boxes.map((box) => (isLeaving(box) ? { ...box, up: false } : box))
  const free = boxes.flatMap((box, index) => (!box.up && clock - box.until >= REST ? [index] : []))
  if (clock < game.nextAt || !free.length) return { ...game, clock, stock, streak, boxes }

  // It speeds up as the stock goes down.
  const sold = 1 - stock / STOCK
  return {
    ...game,
    clock,
    stock,
    streak,
    nextAt: clock + 780 - 380 * sold,
    boxes: replace(boxes, free[Math.floor(pick * free.length)], {
      kind: roll < BOT_CHANCE ? 'bot' : 'shoe', up: true, hit: false, until: clock + 1200 - 500 * sold,
    }),
  }
}

const whack = (game, { index }) => {
  const box = game.boxes[index]
  if (isFrozen(game) || !box.up || box.hit) return game
  if (box.kind === 'shoe') {
    const points = worth(game)
    return {
      ...game,
      score: game.score + points,
      streak: game.streak + 1,
      boxes: replace(game.boxes, index, { hit: true, points, until: game.clock + 400 }),
    }
  }
  // The boxes all shut while the bot has its fun.
  const frozenUntil = game.clock + FREEZE
  return {
    ...game,
    streak: 0,
    frozenUntil,
    nextAt: frozenUntil + 300,
    boxes: game.boxes.map((other) => (other.up ? { ...other, up: false, until: game.clock } : other)),
  }
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  return action.type === 'tick' ? tick(game, action) : whack(game, action)
}
