const lost = require('../src/games/lostRules')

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
