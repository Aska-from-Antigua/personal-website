const palladium = require('../src/games/palladiumRules')
const { run, tick } = require('./players')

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
