const { BOXES, STOCK, CAPTCHA_COST, newGame, play } = require('../src/components/whackGame')

const tick = (elapsed, roll = 0.9, pick = 0) => ({ type: 'tick', elapsed, roll, pick })
const run = (...actions) => actions.reduce(play, play(newGame(), { type: 'start' }))
const upCount = (game) => game.boxes.filter((box) => box.up).length

describe('Out of Stock', () => {
  test('nothing happens before the start', () => {
    const game = newGame()
    expect(play(game, tick(500))).toBe(game)
    expect(play(game, { type: 'whack', index: 0 })).toBe(game)
  })

  test('a shoe scores once, however often it is hit', () => {
    const hit = { type: 'whack', index: 0 }
    const game = run(tick(400), hit, hit)
    expect(game.score).toBe(1)
    expect(game.stock).toBe(STOCK - 400)
  })

  test('a bot costs stock and scores nothing', () => {
    const game = run(tick(400, 0), { type: 'whack', index: 0 })
    expect(game.score).toBe(0)
    expect(game.stock).toBe(STOCK - 400 - CAPTCHA_COST)
  })

  test('an empty box does nothing', () => {
    const before = run(tick(400))
    expect(play(before, { type: 'whack', index: 5 })).toBe(before)
  })

  test('what pops up goes back down', () => {
    const game = run(tick(400))
    expect(upCount(game)).toBe(1)
    expect(play({ ...game, nextAt: Infinity }, tick(1300)).boxes.some((box) => box.up)).toBe(false)
  })

  test('it ends when the stock runs out, and starts afresh', () => {
    let game = run()
    for (let i = 0; i < STOCK / 50; i += 1) {
      expect(game.phase).toBe('playing')
      expect(upCount(game)).toBeLessThan(BOXES)
      game = play(game, tick(50, 0.9, 0.99))
    }
    expect(game.phase).toBe('over')
    expect(game.stock).toBe(0)
    expect(play(game, { type: 'start' })).toEqual(newGame('playing'))
  })
})
