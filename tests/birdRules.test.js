const bird = require('../src/games/birdRules')
const { run } = require('./players')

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
