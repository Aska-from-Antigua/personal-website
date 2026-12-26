const bot = require('../src/games/botRules')
const lost = require('../src/games/lostRules')
const god = require('../src/games/godRules')
const bird = require('../src/games/birdRules')
const palladium = require('../src/games/palladiumRules')
const shirt = require('../src/games/shirtRules')
const { numbers, playRound, summarize, wayTo, HEADINGS } = require('./players')

const ROUNDS = 40
const rounds = (rules, act) => summarize([...Array(ROUNDS)].map((_, seed) => playRound(rules, seed + 1, act)))

// How each game is played, and the numbers that make a steady and a sloppy player of it.
const PLAYERS = {
  // Takes a while to hit a shoe, lets some go, and falls for some bots.
  bot: {
    rules: bot,
    steady: { delay: 330, spread: 160, slips: 0.02 },
    sloppy: { delay: 480, spread: 300, slips: 0.12 },
    act: ({ delay, spread, slips }) => (game, { time, random, memory }) => {
      game.boxes.forEach((box, index) => {
        if (!box.up || box.hit || memory[index]?.until === box.until) return
        const isTempted = random() < (box.kind === 'bot' ? slips : 1 - slips)
        memory[index] = { until: box.until, at: isTempted ? time + delay + random() * spread : Infinity }
      })
      const index = game.boxes.findIndex((box, place) => box.up && !box.hit && time >= memory[place].at)
      return index < 0 ? null : { type: 'whack', index }
    },
  },
  // Flaps on falling below the next gap, more or less.
  god: {
    rules: god,
    steady: { slip: 34 },
    sloppy: { slip: 54 },
    act: ({ slip }) => (game, { time, random, memory }) => {
      const next = game.columns.find(({ x }) => x > god.GULL_X - 40)
      if (game.y < next.gap + 22 + (memory.slip || 0) || time < (memory.at || 0)) return null
      Object.assign(memory, { at: time + 180, slip: (random() - 0.5) * slip })
      return { type: 'flap' }
    },
  },
  // Looks once per step, but not always. Keeps off the path of the bird and out of dead ends.
  bird: {
    rules: bird,
    steady: { slips: 0.03 },
    sloppy: { slips: 0.2 },
    act: ({ slips }) => (game, { random, memory }) => {
      if (memory.step === game.nextStep) return null
      memory.step = game.nextStep
      if (random() < slips) return null
      const { line } = game
      const isWall = (place) => place.some((axis) => axis < 0 || axis >= bird.SIZE)
      const isBody = (place, length) => line.slice(0, Math.max(0, line.length - length)).some((other) => String(other) === String(place))
      const isSwooped = (place) => bird.isBirdComing(game) && place[game.bird.across ? 1 : 0] === game.bird.index
      const ahead = ([x, y]) => [line[0][0] + x, line[0][1] + y]
      const enough = line.length + 2
      const roomFor = (heading) => {
        const seen = new Set([String(ahead(heading))])
        const queue = [[ahead(heading), 1]]
        while (queue.length && seen.size < enough) {
          const [[column, row], length] = queue.shift()
          HEADINGS.map(([x, y]) => [column + x, row + y])
            .filter((place) => !seen.has(String(place)) && !isWall(place) && !isBody(place, length + 1))
            .forEach((place) => {
              seen.add(String(place))
              queue.push([place, length + 1])
            })
        }
        return seen.size
      }
      const isGoal = (place) => String(place) === String(game.worker)
      const way = wayTo(line[0], isGoal, (place, length) => isWall(place) || isBody(place, length) || isSwooped(place))
      if (way && roomFor(way) >= enough) return { type: 'turn', heading: way }
      const worth = (heading) => roomFor(heading) - (isSwooped(ahead(heading)) ? 6 : 0)
      const [heading] = HEADINGS.filter((option) => !isWall(ahead(option)) && !isBody(ahead(option), 1)).sort((a, b) => worth(b) - worth(a))
      return heading && { type: 'turn', heading }
    },
  },
  // Goes for the nearest food and keeps away from rats, but only looks up now and then.
  palladium: {
    rules: palladium,
    steady: { pause: 150, slips: 0.03 },
    sloppy: { pause: 400, slips: 0.2 },
    act: ({ pause, slips }) => (game, { time, random, memory }) => {
      if (time < (memory.at || 0)) return null
      memory.at = time + pause
      if (random() < slips) return null
      const rats = game.rats.filter(({ outAt }) => game.clock >= outAt - 300).map(palladium.placeOf)
      const isNear = (place, reach) => !palladium.isScared(game) && rats.some(([x, y]) => Math.abs(x - place[0]) + Math.abs(y - place[1]) < reach)
      const isWall = ([column, row]) => palladium.MAP[row][column] === '#'
      const start = palladium.placeOf(game.player).map(Math.round)
      const isGoal = ([column, row]) => game.food[row * palladium.SIZE + column] !== ' '
      const heading = [3, 2].reduce((found, reach) => found || wayTo(start, isGoal, (place) => isWall(place) || isNear(place, reach)), null)
      return heading && { type: 'turn', heading }
    },
  },
  // Follows the soap with a hand that's never quite in the right place.
  shirt: {
    rules: shirt,
    steady: { slip: 118 },
    sloppy: { slip: 160 },
    act: ({ slip }) => (game, { random, memory }) => {
      if (game.soap.down < 0 || !memory.slip) memory.slip = (random() - 0.5) * slip
      const gap = game.soap.x + memory.slip - game.paddle
      return { type: 'move', x: game.paddle + Math.max(-9, Math.min(9, gap)) }
    },
  },
}

describe('a steady player gets to 100 points most of the time, in about a minute, and a sloppy one much less often', () => {
  Object.entries(PLAYERS).forEach(([name, { rules, act, steady, sloppy }]) => {
    test(name, () => {
      const [best, worst] = [steady, sloppy].map((skill) => rounds(rules, act(skill)))
      if (process.env.BALANCE) process.stdout.write(`${name} ${JSON.stringify({ best, worst })}\n`)
      expect(best.wins).toBeGreaterThan(0.65)
      expect(worst.wins).toBeLessThan(0.45)
      expect(best.seconds).toBeGreaterThan(28)
      expect(best.seconds).toBeLessThan(60)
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
