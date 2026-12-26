import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { toAnchor } from '../components/poem'
import { STOCK, newGame, play } from '../components/whackGame'
import { pageTitle, lead, button, pill } from '../components/layout.module.css'
import * as styles from './game.module.css'

const TICK = 50
const BEST_KEY = 'out-of-stock-best'

// The best score is only a nicety, so a browser that blocks storage goes without.
const readBest = () => {
  try { return Number(localStorage.getItem(BEST_KEY)) || 0 } catch { return 0 }
}
const saveBest = (score) => {
  try { localStorage.setItem(BEST_KEY, score) } catch { /* Not kept. */ }
}

const Shoe = () => (
  <svg viewBox="0 0 64 42" aria-hidden="true">
    <path d="M5 8q0-4 4-4l10 1q2 0 3 2l2 4 9-5q2-1 4 1l9 10q3 3 8 4 7 1 7 8v3H4q-1-13 1-24z" fill="#fff" stroke="#1b1119" strokeWidth="2" strokeLinejoin="round" />
    <path d="M4.500 19q8-2 12 4t-1 9H4q-.6-7 .5-13zM45 19q3 2 7 2.500 8 1 8 10.500H46q-5-5-1-13z" fill="#f0782a" />
    <path d="M22 13l6 15h12L30 9" fill="#f7d9c0" />
    <path d="M31 9l5-2.500M34 13l5-3M37 17l6-3" fill="none" stroke="#1b1119" strokeWidth="1.800" strokeLinecap="round" />
    <path d="M3 31h58q2 0 2 2.500 0 5.500-6 5.500H8q-6 0-6-6 0-2 1-2z" fill="#fff6e6" stroke="#1b1119" strokeWidth="2" />
    <path d="M9 35h46" stroke="#f0782a" strokeWidth="2" strokeDasharray="4 3" />
  </svg>
)

const Bot = () => (
  <svg viewBox="0 0 64 42" aria-hidden="true">
    <path d="M32 9V4" stroke="#1b1119" strokeWidth="2.500" />
    <circle cx="32" cy="4" r="3" fill="#ff4d5e" stroke="#1b1119" strokeWidth="1.500" />
    <path d="M10 19v11M54 19v11" stroke="#1b1119" strokeWidth="5" strokeLinecap="round" />
    <rect x="13" y="9" width="38" height="31" rx="7" fill="#8fb4d9" stroke="#1b1119" strokeWidth="2" />
    <rect x="18" y="15" width="28" height="12" rx="5" fill="#14202f" />
    <circle cx="25.500" cy="21" r="3" fill="#ff4d5e" />
    <circle cx="38.500" cy="21" r="3" fill="#ff4d5e" />
    <path d="M23 33h18" stroke="#14202f" strokeWidth="3" strokeDasharray="3 2" />
  </svg>
)

const boxLabel = ({ kind, up }, index) => `Box ${index + 1}: ${up ? kind : 'empty'}`

const result = (score) => {
  if (!score) return 'Not one pair. The bots got them all.'
  return `You got ${score} ${score === 1 ? 'pair' : 'pairs'} before the bots got the rest.`
}

const GamePage = ({ data }) => {
  const poem = data.contentPoem
  const [game, dispatch] = React.useReducer(play, undefined, () => newGame())
  const [best, setBest] = React.useState(0)
  const boardRef = React.useRef(null)
  const endedAt = React.useRef(0)
  const { phase, score, stock, boxes } = game

  React.useEffect(() => setBest(readBest()), [])

  React.useEffect(() => {
    if (phase !== 'playing') return undefined
    let last = performance.now()
    const timer = setInterval(() => {
      const now = performance.now()
      // Capped, so the game waits while its tab is in the background.
      dispatch({ type: 'tick', elapsed: Math.min(now - last, TICK * 2), pick: Math.random(), roll: Math.random() })
      last = now
    }, TICK)
    // The boxes are laid out like the number row reads: 1 is the first, 9 the last.
    const onKeyDown = (event) => {
      if (/^[1-9]$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
        dispatch({ type: 'whack', index: event.key - 1 })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      clearInterval(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [phase])

  React.useEffect(() => {
    if (phase !== 'over') return
    endedAt.current = Date.now()
    if (score > readBest()) saveBest(score)
    setBest((current) => Math.max(current, score))
  }, [phase, score])

  const start = () => {
    // A last whack at the boxes shouldn't land on the button that just covered them.
    if (Date.now() - endedAt.current < 700) return
    dispatch({ type: 'start' })
    boardRef.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <Layout side="fun">
      <h1 className={pageTitle}>Out of Stock</h1>
      <p className={`${lead} ${styles.rules}`}>
        Whack the New Balances before they sell out. Hit a bot and you fail the captcha, which costs you stock.
      </p>

      <div className={styles.game} ref={boardRef}>
        <div className={styles.scores}>
          <span>Pairs: <b>{score}</b></span>
          <span>Best: <b>{best}</b></span>
        </div>
        <div className={styles.stock} aria-hidden="true">
          <span>Stock</span>
          <div className={styles.track}><div className={styles.left} style={{ width: `${stock / STOCK * 100}%` }} /></div>
        </div>

        <div className={styles.board}>
          {boxes.map((box, index) => (
            <button
              type="button"
              className={styles.box}
              data-kind={box.kind}
              data-up={box.up}
              data-hit={box.hit}
              aria-label={boxLabel(box, index)}
              disabled={phase !== 'playing'}
              // Quicker than a click, which waits for the finger to lift. The click is for keyboards.
              onPointerDown={() => dispatch({ type: 'whack', index })}
              onClick={(event) => event.detail === 0 && dispatch({ type: 'whack', index })}
              key={index}
            >
              <span className={styles.item}>{box.kind === 'bot' ? <Bot /> : <Shoe />}</span>
              <span className={styles.front}>{index + 1}</span>
              {box.hit && box.up && <span className={styles.pop}>{box.kind === 'bot' ? 'Bot!' : '+1'}</span>}
            </button>
          ))}
          {phase !== 'playing' && (
            <div className={styles.cover}>
              {phase === 'over' && <p className={styles.soldOut}>Out of stock!</p>}
              {phase === 'over' && <p>{result(score)}</p>}
              <button type="button" className={button} onClick={start}>{phase === 'over' ? 'Play again' : 'Start'}</button>
              {phase === 'over' && poem && (
                <Link className={pill} to={`/poems/#${toAnchor(poem.title)}`}>Read the poem behind it</Link>
              )}
            </div>
          )}
        </div>
        <p className={styles.keys}>On a keyboard, keys 1 to 9 whack the boxes.</p>
        <p className={styles.srOnly} role="status">{phase === 'over' ? `Out of stock! ${result(score)}` : ''}</p>
        <p className={styles.small}>Just a joke between me and my cart. New Balance has nothing to do with this game.</p>
      </div>
    </Layout>
  )
}

export const query = graphql`
  query {
    contentPoem(contentId: { eq: "poem-bot" }) { title }
  }
`

export const Head = () => (
  <Seo title="Out of Stock" description="A small game by Jerry Aska: whack the New Balances before they sell out, and don't hit the bots." pathname="/game/" side="fun" />
)

export default GamePage
