const shirt = require('../src/games/shirtRules')
const { tick } = require('./players')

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
