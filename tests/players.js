/**
 * Simulated players, to keep the games balanced: 100 points should take a person about 45 to 60 seconds.
 * They are steadier than people, so a bit quicker, but see late and slip now and then.
 */

// The same numbers on every run.
const numbers = (seed) => {
  let state = seed
  return () => {
    state = (state * 48271) % 2147483647
    return state / 2147483647
  }
}

const tick = (elapsed = 16, random = [0.5, 0.5, 0.5, 0.5]) => ({ type: 'tick', elapsed, random })

/** Lets a game run on its own for a while. */
const run = (rules, game, time, random) => {
  let next = game
  for (let passed = 0; passed < time; passed += 16) next = rules.play(next, tick(16, random))
  return next
}

const FRAME = 1000 / 60

/** Plays a game until 100 points, the end, or three minutes. act returns the player's move, or nothing. */
const playRound = (rules, seed, act) => {
  const random = numbers(seed * 7919 + 1)
  const four = () => [random(), random(), random(), random()]
  let game = rules.play(rules.newGame(), { type: 'start', random: four() })
  let time = 0
  const memory = {}
  while (game.phase === 'playing' && game.score < 100 && time < 180000) {
    const move = act(game, { time, random, memory })
    if (move) game = rules.play(game, move)
    game = rules.play(game, { type: 'tick', elapsed: FRAME, random: four() })
    time += FRAME
  }
  return { score: game.score, seconds: time / 1000 }
}

const median = (list) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)]

const summarize = (rounds) => {
  const wins = rounds.filter(({ score }) => score >= 100)
  return {
    wins: wins.length / rounds.length,
    seconds: median(wins.map(({ seconds }) => seconds)),
    score: median(rounds.map(({ score }) => score)),
  }
}

const HEADINGS = [[0, -1], [-1, 0], [0, 1], [1, 0]]

/** The first step of the shortest way to a goal, around whatever is blocked. */
const wayTo = (start, isGoal, isBlocked) => {
  const seen = new Set([String(start)])
  let edge = HEADINGS.map((heading) => ({ place: [start[0] + heading[0], start[1] + heading[1]], heading, length: 1 }))
  while (edge.length) {
    const next = []
    for (const step of edge) {
      if (seen.has(String(step.place)) || isBlocked(step.place, step.length)) continue
      seen.add(String(step.place))
      if (isGoal(step.place)) return step.heading
      HEADINGS.forEach(([x, y]) => next.push({ ...step, place: [step.place[0] + x, step.place[1] + y], length: step.length + 1 }))
    }
    edge = next
  }
  return null
}

module.exports = { tick, run, numbers, playRound, summarize, wayTo, HEADINGS }
