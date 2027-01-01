// The rules of Lost: a board with four layers of wiring, each from one chip on the left to one letter at the top.

export const SIZE = 5
export const LETTERS = ['L', 'o', 's', 't']
export const CHIPS = ['4c', '6f', '73', '74'] // The letters in ASCII.
const [N, E, S, W] = [0, 1, 2, 3]
const MOVES = { [N]: [-1, 0], [E]: [0, 1], [S]: [1, 0], [W]: [0, -1] }

// The way through each layer, tile by tile, as the sides where the wire leaves. The wire comes in from the left, on the
// row of its chip, and has to go out at the top, in the column of its letter. The rest is there to confuse you:
// more wires (I and L), and tiles with nothing but decoration (the dots). None of it makes a shorter way.
const ROUTES = ['SSEENWNENWN', 'ESEENNWNN', 'SEENNWNNEEN', 'ENNESESENNWNENN']
const FILLERS = ['II..LLIILLILLL', 'IIII.ILLLILL.LIL', 'LI.LLL.LLLLLII', 'LLLILII.I.']

// How each layer's route goes: the two sides joined at each tile on the way.
export const SOLUTIONS = ROUTES.map((route, layer) => {
  const joined = {}
  let [row, column, from] = [layer + 1, 0, W]
  for (const letter of route) {
    const to = 'NESW'.indexOf(letter)
    joined[row * SIZE + column] = [from, to]
    row += MOVES[to][0]
    column += MOVES[to][1]
    from = (to + 2) % 4
  }
  return joined
})

export const LAYERS = SOLUTIONS.map((joined, layer) => {
  let next = -1
  return [...Array(SIZE * SIZE)].map((_, index) => {
    if (joined[index]) return (joined[index][0] + 2) % 4 === joined[index][1] ? 'I' : 'L'
    next += 1
    return FILLERS[layer][next]
  })
})

// The sides a tile joins after so many quarter turns.
const sides = (kind, turns) => (kind === 'I' ? [W, E] : [W, N]).map((side) => (side + turns) % 4)

/** How many more quarter turns put a tile on the way right. */
export const turnsNeeded = (layer, index, turns) => [0, 1, 2, 3].find((more) => (
  sides(LAYERS[layer][index], turns + more).every((side) => SOLUTIONS[layer][index].includes(side))
))

/** Follows the power from the chip of a layer: the tiles it reaches, and whether it gets to the letter. */
export const trace = (turns, layer) => {
  const live = []
  let [row, column, from] = [layer + 1, 0, W]
  for (;;) {
    if (row === -1) return { live, lit: column === layer + 1 }
    const index = row * SIZE + column
    const inside = row >= 0 && row < SIZE && column >= 0 && column < SIZE
    if (!inside || LAYERS[layer][index] === '.' || live.includes(index)) return { live, lit: false }
    const ends = sides(LAYERS[layer][index], turns[layer][index])
    if (!ends.includes(from)) return { live, lit: false }
    live.push(index)
    const to = ends.find((side) => side !== from)
    row += MOVES[to][0]
    column += MOVES[to][1]
    from = (to + 2) % 4
  }
}

// Small and repeatable: one random number shuffles the whole board.
const shuffle = (seed) => {
  let state = Math.floor(seed * 2 ** 31) + 1
  const next = () => {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
  const turns = LAYERS.map((tiles) => tiles.map(() => Math.floor(next() * 4)))
  // No layer starts out solved.
  return turns.map((tiles, layer) => (
    trace(turns, layer).lit ? tiles.map((turn, index) => (index === (layer + 1) * SIZE ? turn + 1 : turn)) : tiles
  ))
}

export const newGame = (phase = 'ready', seed = 0.42) => ({
  phase, score: 0, layer: 0, lit: LETTERS.map(() => false), turns: shuffle(seed),
})

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing', action.random[0])
  if (game.phase !== 'playing') return game
  if (action.type === 'layer') return { ...game, layer: action.layer }
  // A finished layer stays as it is.
  if (action.type !== 'turn' || game.lit[game.layer]) return game

  const turns = game.turns.map((tiles, layer) => (
    layer === game.layer ? tiles.map((turn, index) => (index === action.index ? turn + 1 : turn)) : tiles
  ))
  if (!trace(turns, game.layer).lit) return { ...game, turns }
  const lit = game.lit.map((on, layer) => on || layer === game.layer)
  const score = lit.filter(Boolean).length * 25
  return { ...game, turns, lit, score, phase: score === 100 ? 'over' : 'playing' }
}
