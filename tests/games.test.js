const { BOXES, STOCK, FREEZE, isFrozen, newGame, play, verdict } = require('../src/games/botRules')

const tick = (elapsed, roll = 0.9, pick = 0) => ({ type: 'tick', elapsed, random: [pick, roll] })
const run = (...actions) => actions.reduce(play, play(newGame(), { type: 'start' }))
const upCount = (game) => game.boxes.filter((box) => box.up).length

describe('I am not a Bot, the game', () => {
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

  // Whacks each shoe as it comes up.
  const streakOf = (count, game = run()) => {
    let next = game
    for (let i = 0; i < count; i += 1) {
      next = play({ ...next, nextAt: 0 }, tick(1))
      next = play(next, { type: 'whack', index: next.boxes.findIndex((box) => box.up && !box.hit) })
      next = play({ ...next, nextAt: Infinity }, tick(700)) // Shut again, and free for the next one.
    }
    return next
  }

  test('every five in a row, a shoe is worth a point more, up to three', () => {
    expect(streakOf(5).score).toBe(5)
    expect(streakOf(6).score).toBe(7)
    expect(streakOf(11).score).toBe(5 + 10 + 3)
    expect(streakOf(17).score).toBe(5 + 10 + 21)
  })

  test('a shoe that gets away resets the streak, a bot that leaves does not', () => {
    const game = { ...streakOf(6), nextAt: 0 }
    const wait = (roll) => play({ ...play(game, tick(1, roll)), nextAt: Infinity }, tick(1300))
    expect(wait(0).streak).toBe(6)
    expect(wait(0.9).streak).toBe(0)
    expect(streakOf(1, wait(0.9)).score).toBe(8)
  })

  test('a bot freezes the game and resets the streak, while the stock runs down as usual', () => {
    const before = play({ ...streakOf(6), nextAt: 0 }, tick(1, 0))
    const index = before.boxes.findIndex((box) => box.up)
    const hit = play(before, { type: 'whack', index })
    expect(hit).toMatchObject({ score: before.score, stock: before.stock, streak: 0 })
    expect(upCount(hit)).toBe(0)

    const late = play(hit, tick(FREEZE - 1))
    expect(isFrozen(late)).toBe(true)
    expect(upCount(late)).toBe(0)
    expect(late.stock).toBe(before.stock - FREEZE + 1)
    expect(isFrozen(play(late, tick(1)))).toBe(false)
    expect(upCount(play(late, tick(400)))).toBe(1)
  })

  test('the verdict changes every 20 points, up to 100', () => {
    const verdicts = [0, 20, 40, 60, 80, 100].map(verdict)
    expect(new Set(verdicts).size).toBe(6)
    expect([19, 39, 59, 79, 99, 180].map(verdict)).toEqual(verdicts)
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
