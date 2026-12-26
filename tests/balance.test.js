const bot = require('../src/games/botRules')
const lost = require('../src/games/lostRules')
const god = require('../src/games/godRules')
const bird = require('../src/games/birdRules')
const palladium = require('../src/games/palladiumRules')
const shirt = require('../src/games/shirtRules')
const { numbers, playRound, summarize, wayTo, HEADINGS } = require('./players')

const ROUNDS = 40
const rounds = (rules, act) => summarize([...Array(ROUNDS)].map((_, seed) => playRound(rules, seed + 1, act)))

const PLAYERS = {
  // Takes about half a second to hit a shoe, lets some go, and falls for a bot now and then.
  bot: () => rounds(bot, (game, { time, random, memory }) => {
    game.boxes.forEach((box, index) => {
      if (!box.up || box.hit || memory[index]?.until === box.until) return
      const isTempted = random() < (box.kind === 'bot' ? 0.05 : 0.96)
      memory[index] = { until: box.until, at: isTempted ? time + 380 + random() * 220 : Infinity }
    })
    const index = game.boxes.findIndex((box, place) => box.up && !box.hit && time >= memory[place].at)
    return index < 0 ? null : { type: 'whack', index }
  }),
  // Flaps on falling below the next gap, a bit unevenly.
  god: () => rounds(god, (game, { time, random, memory }) => {
    const next = game.columns.find(({ x }) => x > god.GULL_X - 40)
    if (game.y < next.gap + 22 + (memory.slip || 0) || time < (memory.at || 0)) return null
    Object.assign(memory, { at: time + 180, slip: (random() - 0.5) * 34 })
    return { type: 'flap' }
  }),
  // Thinks once per step, and keeps off the path of the bird.
  bird: () => rounds(bird, (game, { memory }) => {
    if (memory.step === game.nextStep) return null
    memory.step = game.nextStep
    const isBody = (place, length) => game.line.slice(0, Math.max(0, game.line.length - length)).some((other) => String(other) === String(place))
    const isWall = (place) => place.some((axis) => axis < 0 || axis >= bird.SIZE)
    const isSwooped = (place) => bird.isBirdComing(game) && place[game.bird.across ? 1 : 0] === game.bird.index
    const goal = (place) => String(place) === String(game.worker)
    const heading = wayTo(game.line[0], goal, (place, length) => isWall(place) || isBody(place, length) || isSwooped(place))
      || HEADINGS.find(([x, y]) => {
        const place = [game.line[0][0] + x, game.line[0][1] + y]
        return !isWall(place) && !isBody(place, 1) && !isSwooped(place)
      })
      || HEADINGS.find(([x, y]) => {
        const place = [game.line[0][0] + x, game.line[0][1] + y]
        return !isWall(place) && !isBody(place, 1)
      })
    return heading && { type: 'turn', heading }
  }),
  // Goes for the nearest food, keeping its distance from rats, and looks up five times a second.
  palladium: () => rounds(palladium, (game, { time, memory }) => {
    if (time < (memory.at || 0)) return null
    memory.at = time + 200
    const rats = game.rats.filter(({ outAt }) => game.clock >= outAt - 300).map(palladium.placeOf)
    const near = (place, reach) => !palladium.isScared(game) && rats.some(([x, y]) => Math.abs(x - place[0]) + Math.abs(y - place[1]) < reach)
    const isWall = ([column, row]) => palladium.MAP[row][column] === '#'
    const start = palladium.placeOf(game.player).map(Math.round)
    const goal = ([column, row]) => game.food[row * palladium.SIZE + column] !== ' '
    const heading = [3, 2].reduce((found, reach) => found || wayTo(start, goal, (place) => isWall(place) || near(place, reach)), null)
    return heading && { type: 'turn', heading }
  }),
  // Follows the soap with a hand that's never quite in the right place.
  shirt: () => rounds(shirt, (game, { random, memory }) => {
    if (game.soap.down < 0 || !memory.slip) memory.slip = (random() - 0.5) * 100
    const gap = game.soap.x + memory.slip - game.paddle
    return { type: 'move', x: game.paddle + Math.max(-9, Math.min(9, gap)) }
  }),
}

describe('100 points take a steady player about 35 to 60 seconds', () => {
  Object.entries(PLAYERS).forEach(([name, simulate]) => {
    test(name, () => {
      const result = simulate()
      if (process.env.BALANCE) process.stdout.write(`${name} ${JSON.stringify(result)}\n`)
      expect(result.wins).toBeGreaterThan(0.25)
      expect(result.seconds).toBeGreaterThan(35)
      expect(result.seconds).toBeLessThan(60)
    })
  })

  test('lost', () => {
    // Every wire on the way takes the quarter turns it needs, at a second and a bit each with the thinking.
    const taps = [...Array(ROUNDS)].map((_, seed) => {
      const random = numbers(seed + 1)()
      const game = lost.newGame('playing', random)
      return game.turns.flatMap((tiles, layer) => tiles.map((turn, index) => (lost.SOLUTIONS[layer][index] === undefined
        ? 0
        : lost.turnsNeeded(layer, index, turn)))).reduce((sum, count) => sum + count, 0)
    }).sort((a, b) => a - b)[ROUNDS / 2]
    if (process.env.BALANCE) process.stdout.write(`lost ${taps} taps\n`)
    expect(taps).toBeGreaterThan(35)
    expect(taps).toBeLessThan(60)
  })
})
