const lost = require('../src/games/lostRules')
const god = require('../src/games/godRules')
const bird = require('../src/games/birdRules')
const palladium = require('../src/games/palladiumRules')
const shirt = require('../src/games/shirtRules')

const tick = (elapsed = 16, random = [0.5, 0.5, 0.5, 0.5]) => ({ type: 'tick', elapsed, random })
const run = (rules, game, time, random) => {
  let next = game
  for (let passed = 0; passed < time; passed += 16) next = rules.play(next, tick(16, random))
  return next
}

describe('Lost', () => {
  const start = lost.newGame('playing', 0.3)
  const solve = (game, layer) => Object.keys(lost.SOLUTIONS[layer]).map(Number).reduce((next, index) => {
    let turned = next
    for (let more = lost.turnsNeeded(layer, index, next.turns[layer][index]); more > 0; more -= 1) turned = lost.play(turned, { type: 'turn', index })
    return turned
  }, lost.play(game, { type: 'layer', layer }))

  test('every layer can be solved, and none starts out that way', () => {
    for (let seed = 0; seed < 1; seed += 0.01) {
      const { turns } = lost.newGame('playing', seed)
      lost.LETTERS.forEach((_, layer) => expect(lost.trace(turns, layer).lit).toBe(false))
    }
    expect(solve(start, 2)).toMatchObject({ score: 25, lit: [false, false, true, false], phase: 'playing' })
  })

  test('there are no shortcuts', () => {
    const moves = [[-1, 0], [0, 1], [1, 0], [0, -1]]
    lost.LAYERS.forEach((tiles, layer) => {
      const shortest = (row, column, from, seen) => {
        if (row === -1) return column === layer + 1 ? seen.length : Infinity
        const index = row * lost.SIZE + column
        const isOff = Math.min(row, column) < 0 || Math.max(row, column) >= lost.SIZE
        if (isOff || tiles[index] === '.' || seen.includes(index)) return Infinity
        const exits = tiles[index] === 'I' ? [(from + 2) % 4] : [(from + 1) % 4, (from + 3) % 4]
        return Math.min(...exits.map((to) => shortest(row + moves[to][0], column + moves[to][1], (to + 2) % 4, [...seen, index])))
      }
      expect(shortest(layer + 1, 0, 3, [])).toBe(Object.keys(lost.SOLUTIONS[layer]).length)
    })
  })

  test('the letters light up in any order, and all four win', () => {
    expect([3, 0, 2, 1].reduce(solve, start)).toMatchObject({ score: 100, phase: 'over' })
  })

  test('a layer keeps its state while another one shows, and a finished one stays finished', () => {
    const turned = lost.play(start, { type: 'turn', index: 5 })
    const away = lost.play(turned, { type: 'layer', layer: 3 })
    expect(lost.play(away, { type: 'layer', layer: 0 }).turns).toEqual(turned.turns)
    const solved = solve(start, 0)
    expect(lost.play(solved, { type: 'turn', index: 5 })).toBe(solved)
  })
})

describe('If I were a god', () => {
  test('without flapping it ends in the water', () => {
    expect(run(god, god.newGame('playing'), 3000).phase).toBe('over')
  })

  test('avocados score, columns end it', () => {
    const near = { ...god.newGame('playing'), avocados: [{ x: god.GULL_X, y: 185 }], speed: 0 }
    expect(god.play(near, tick())).toMatchObject({ score: 2, phase: 'playing' })
    expect(god.play({ ...near, columns: [{ x: god.GULL_X, gap: 300, size: 148 }] }, tick()).phase).toBe('over')
  })

  test('the gaps get smaller from 50 points on, down to a limit', () => {
    expect([0, 50, 75, 100, 500].map(god.sizeFor)).toEqual([148, 148, 118, 88, 84])
  })
})

describe('Big Bad Bird', () => {
  const start = bird.newGame('playing')
  const step = bird.stepFor(0)

  test('a worker joins the line', () => {
    const joined = run(bird, start, step * 3 + 20)
    expect(joined).toMatchObject({ score: 5, phase: 'playing' })
    expect(joined.line).toHaveLength(4)
  })

  test('the line starts slowly and speeds up, down to a limit', () => {
    expect([0, 50, 100, 200].map(bird.stepFor)).toEqual([320, 250, 180, 180])
  })

  test('there is one step to still turn away from the edge', () => {
    const waiting = run(bird, { ...start, line: [[8, 6], [7, 6], [6, 6]] }, step + 20)
    expect(waiting).toMatchObject({ phase: 'playing', waited: true })
    expect(run(bird, waiting, step + 20).phase).toBe('over')
    const turned = run(bird, bird.play(waiting, { type: 'turn', heading: [0, -1] }), step + 20)
    expect(turned).toMatchObject({ phase: 'playing', waited: false })
    expect(turned.line[0]).toEqual([8, 5])
  })

  test('the edge ends it, and turning back is ignored', () => {
    expect(run(bird, start, 3200).phase).toBe('over')
    expect(bird.play(start, { type: 'turn', heading: [-1, 0] })).toBe(start)
  })

  test('the bird warns first, then catches the front of the line', () => {
    const swoop = { ...start, nextStep: Infinity, bird: { across: true, index: 6, forwards: true, start: 0 } }
    const warned = run(bird, swoop, 1200)
    expect(bird.isBirdComing(warned)).toBe(true)
    expect(bird.birdAt(warned)).toBeNull()
    expect(run(bird, warned, 1700).phase).toBe('over')
  })
})

describe('Palladium Punch', () => {
  const start = palladium.newGame('playing')
  const ratHere = { column: 6, row: 11, heading: null, moved: 0, outAt: 0, caught: false }

  test('eats on the way, and stops at a wall', () => {
    const left = run(palladium, palladium.play(start, { type: 'turn', heading: [-1, 0] }), 700)
    expect(left.score).toBeGreaterThan(1)
    expect(palladium.play(palladium.play(start, { type: 'turn', heading: [0, 1] }), tick()).player.heading).toBeNull()
  })

  test('a rat ends it', () => {
    expect(palladium.play({ ...start, rats: [ratHere] }, tick()).phase).toBe('over')
  })

  test('with a cat, the rats are the ones that get caught', () => {
    expect(palladium.play({ ...start, scaredUntil: 5000, rats: [ratHere] }, tick())).toMatchObject({ score: 2, phase: 'playing' })
  })
})

describe('I Wash the Shirt', () => {
  const start = shirt.newGame('playing')
  const falling = { ...start, soap: { x: 20, y: shirt.HEIGHT + 15, across: 0, down: 345, until: 0 } }

  test('shares out all the words, in order', () => {
    const text = [...Array(200)].map((_, index) => `word${index}`).join(' ')
    expect(shirt.wordsFor(text).join(' ')).toBe(text)
    expect(shirt.wordsFor(text).every((words) => [3, 4, 5].includes(words.split(' ').length))).toBe(true)
  })

  test('lost soap comes out of the bucket until there is none', () => {
    expect(shirt.play(falling, tick(50))).toMatchObject({ spare: 1, phase: 'playing' })
    expect(shirt.play({ ...falling, spare: 0 }, tick(50)).phase).toBe('over')
  })

  test('the last bit of dirt wins', () => {
    const last = shirt.BRICKS[48]
    const almost = { ...start, broken: shirt.BRICKS.map((_, index) => index !== 48), soap: { x: last.x + 30, y: last.y + 30, across: 0, down: -345, until: 0 } }
    expect(shirt.play(almost, tick(50))).toMatchObject({ score: 100, phase: 'over' })
  })
})
