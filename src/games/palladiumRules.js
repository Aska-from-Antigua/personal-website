// The rules of Palladium Punch: Pac-Man in a dining hall. Eat, keep away from the rats, and let a cat turn it around.
// Speeds are in squares per second, times in milliseconds.

export const MAP = [
  '#############',
  '#C...#.#...C#',
  '#.##.#.#.##.#',
  '#...........#',
  '#.##.###.##.#',
  '#.....#.....#',
  '###.#...#.###',
  '#...#   #...#',
  '#.#.#####.#.#',
  '#.#.......#.#',
  '#.#.##.##.#.#',
  '#C.... ....C#',
  '#############',
]
export const SIZE = MAP.length
const SPEED = 3.5
const RAT_SPEED = 2.7
const SCARED_SPEED = 2
const SCARED = 6000
const RAT_WORTH = 2
const HEADINGS = [[0, -1], [-1, 0], [0, 1], [1, 0]]
const HOMES = [[6, 7], [5, 7], [7, 7]]

const FOOD = MAP.join('').replace(/#/g, ' ').split('')
const isOpen = (column, row) => MAP[row][column] !== '#'
const isReverse = (a, b) => Boolean(a && b) && a[0] === -b[0] && a[1] === -b[1]

const places = (clock) => ({
  player: { column: 6, row: 11, heading: null, moved: 0, wanted: null },
  // They leave one after the other.
  rats: HOMES.map(([column, row], index) => ({ column, row, heading: null, moved: 0, outAt: clock + 800 + index * 1800, caught: false })),
})

export const newGame = (phase = 'ready') => ({
  phase, clock: 0, score: 0, lives: 3, food: FOOD, scaredUntil: 0, pausedUntil: 0, ...places(0),
})

/** Where something is, between two squares while it moves. */
export const placeOf = ({ column, row, heading, moved }) => (
  heading ? [column + heading[0] * moved, row + heading[1] * moved] : [column, row]
)

export const isScared = ({ clock, scaredUntil }) => clock < scaredUntil

// Moves along the squares, choosing a heading at each one.
const advance = (thing, distance, choose) => {
  let { column, row, heading, moved } = thing
  let left = distance
  if (!moved) heading = choose(column, row, heading)
  while (heading && left > 0) {
    if (left < 1 - moved) {
      moved += left
      left = 0
    } else {
      left -= 1 - moved
      column += heading[0]
      row += heading[1]
      moved = 0
      heading = choose(column, row, heading)
    }
  }
  return { ...thing, column, row, heading, moved }
}

const canGo = (column, row, heading) => Boolean(heading) && isOpen(column + heading[0], row + heading[1])

const movePlayer = (player, seconds) => advance(player, SPEED * seconds, (column, row, heading) => (
  [player.wanted, heading].find((option) => canGo(column, row, option)) || null
))

// The first rat goes straight for you, the second for where you're heading, and the third wanders.
const moveRat = (rat, index, game, seconds, random) => {
  const scared = isScared(game)
  const { player } = game
  const ahead = index === 1 && player.heading ? 3 : 0
  const target = [player.column + ahead * (player.heading?.[0] || 0), player.row + ahead * (player.heading?.[1] || 0)]
  return advance(rat, (scared ? SCARED_SPEED : RAT_SPEED) * seconds, (column, row, heading) => {
    const open = HEADINGS.filter((option) => canGo(column, row, option))
    const onward = open.filter((option) => !isReverse(option, heading))
    const options = onward.length ? onward : open
    if (index === 2 || random < 0.2) return options[Math.floor(random * 997) % options.length]
    const distance = (option) => Math.hypot(column + option[0] - target[0], row + option[1] - target[1]) * (scared ? -1 : 1)
    return options.reduce((best, option) => (distance(option) < distance(best) ? option : best))
  })
}

const tick = (game, { elapsed, random }) => {
  const clock = game.clock + elapsed
  if (clock < game.pausedUntil) return { ...game, clock }
  const seconds = elapsed / 1000
  const player = movePlayer(game.player, seconds)
  let next = { ...game, clock, player }

  const [x, y] = placeOf(player)
  const square = Math.round(y) * SIZE + Math.round(x)
  const found = game.food[square]
  if (found !== ' ') {
    const food = game.food.map((item, index) => (index === square ? ' ' : item))
    next = {
      ...next,
      score: game.score + 1,
      // An empty hall gets a new brunch.
      food: food.some((item) => item !== ' ') ? food : FOOD,
      scaredUntil: found === 'C' ? clock + SCARED : game.scaredUntil,
    }
  }

  const rats = game.rats.map((rat, index) => (clock < rat.outAt ? rat : moveRat({ ...rat, caught: false }, index, next, seconds, random[index])))
  const isTouching = (rat) => {
    const [ratX, ratY] = placeOf(rat)
    return clock >= rat.outAt && Math.hypot(ratX - x, ratY - y) < 0.65
  }
  if (!rats.some(isTouching)) return { ...next, rats }
  if (isScared(next)) {
    return {
      ...next,
      score: next.score + rats.filter(isTouching).length * RAT_WORTH,
      rats: rats.map((rat, index) => (
        isTouching(rat) ? { column: HOMES[index][0], row: HOMES[index][1], heading: null, moved: 0, outAt: clock + 3000, caught: true } : rat
      )),
    }
  }
  const lives = game.lives - 1
  if (!lives) return { ...next, rats, lives, phase: 'over' }
  return { ...next, lives, pausedUntil: clock + 900, ...places(clock + 900) }
}

const turn = (game, wanted) => {
  const { player } = game
  // Turning back works between squares too.
  if (!isReverse(player.heading, wanted) || !player.moved) return { ...game, player: { ...player, wanted } }
  return {
    ...game,
    player: {
      column: player.column + player.heading[0], row: player.row + player.heading[1], heading: wanted, moved: 1 - player.moved, wanted,
    },
  }
}

export const play = (game, action) => {
  if (action.type === 'start') return newGame('playing')
  if (game.phase !== 'playing') return game
  if (action.type === 'turn') return turn(game, action.heading)
  return action.type === 'tick' ? tick(game, action) : game
}
