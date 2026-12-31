const god = require('../src/games/godRules')
const { run, tick } = require('./players')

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
