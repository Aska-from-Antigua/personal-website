import * as React from 'react'
import { Link, graphql, useStaticQuery } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { toAnchor } from '../components/poem'
import { pageTitle, lead, button, pill } from '../components/layout.module.css'
import { GAMES } from './games'
import * as styles from './games.module.css'

const HEADINGS = {
  ArrowUp: [0, -1], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowRight: [1, 0], w: [0, -1], a: [-1, 0], s: [0, 1], d: [1, 0],
}
const SWIPE = 18 // How far a finger goes before it counts as a turn, in pixels.

const bestKey = (id) => `best-${id}`
// The best score is only a nicety, so a browser that blocks storage goes without.
const readBest = (id) => {
  try { return Number(localStorage.getItem(bestKey(id))) || 0 } catch { return 0 }
}
const saveBest = (id, score) => {
  try { localStorage.setItem(bestKey(id), score) } catch { /* Not kept. */ }
}

/** Listens to the keyboard during a game. onKey returns the player's move for a key, if it has one. */
export const useKeys = (game, dispatch, onKey, type = 'keydown') => {
  const isPlaying = game.phase === 'playing'
  React.useEffect(() => {
    if (!isPlaying) return undefined
    const listen = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const move = onKey(event)
      if (!move) return
      event.preventDefault()
      dispatch(move)
    }
    window.addEventListener(type, listen)
    return () => window.removeEventListener(type, listen)
  }, [isPlaying, dispatch, onKey, type])
}

const turnFor = ({ key }) => HEADINGS[key] && { type: 'turn', heading: HEADINGS[key] }

/** Steers with the arrow keys or by swiping, without lifting the finger between turns. Returns the props for the board. */
export const useSteering = (game, dispatch) => {
  const from = React.useRef(null)
  useKeys(game, dispatch, turnFor)
  return {
    className: styles.steered,
    onPointerDown: (event) => {
      event.currentTarget.setPointerCapture(event.pointerId)
      from.current = [event.clientX, event.clientY]
    },
    onPointerMove: (event) => {
      if (!from.current) return
      const x = event.clientX - from.current[0]
      const y = event.clientY - from.current[1]
      if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE) return
      dispatch({ type: 'turn', heading: Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)] })
      from.current = [event.clientX, event.clientY]
    },
    onPointerUp: () => { from.current = null },
    onPointerCancel: () => { from.current = null },
  }
}

/** A drawing that's a string of SVG, kept as is between frames. */
export const Art = React.memo(function Art({ html, ...props }) {
  return <g {...props} dangerouslySetInnerHTML={{ __html: html }} />
})

/**
 * The page of a game: its title, score, board, and the screens before and after it.
 * @param {{
 *   id: string, rules: { newGame: Function, play: Function }, ending: (score: number) => string, heading?: string,
 *   coverFrom?: string, hasBest?: boolean, meters?: (game: object) => React.ReactNode, status?: (game: object) => string,
 *   children: (game: object, dispatch: Function) => React.ReactNode,
 * }} props coverFrom keeps the top of the board in sight before the game and after a win.
 */
export const Game = ({ id, rules, ending, heading, coverFrom, hasBest = true, meters, status, children }) => {
  const { title, intro, poem: poemId } = GAMES.find((game) => game.id === id)
  const { allContentPoem } = useStaticQuery(graphql`query { allContentPoem { nodes { contentId title } } }`)
  const poem = allContentPoem.nodes.find(({ contentId }) => contentId === poemId)

  const [game, dispatch] = React.useReducer(rules.play, undefined, () => rules.newGame())
  const [best, setBest] = React.useState(0)
  const gameRef = React.useRef(null)
  const endedAt = React.useRef(0)
  const { phase, score } = game
  const isOver = phase === 'over'
  const isPartial = Boolean(coverFrom) && (!isOver || score >= 100)

  React.useEffect(() => setBest(readBest(id)), [id])

  React.useEffect(() => {
    if (phase !== 'playing') return undefined
    let last = performance.now()
    let frame
    const tick = (now) => {
      // Capped, so the game waits while its tab is in the background.
      const elapsed = Math.max(0, Math.min(now - last, 50))
      dispatch({ type: 'tick', elapsed, random: [Math.random(), Math.random(), Math.random(), Math.random()] })
      last = now
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase])

  React.useEffect(() => {
    if (!isOver) return
    endedAt.current = Date.now()
    if (score > readBest(id)) saveBest(id, score)
    setBest((current) => Math.max(current, score))
  }, [id, isOver, score])

  const start = () => {
    // A last tap on the board shouldn't land on the button that just covered it.
    if (Date.now() - endedAt.current < 700) return
    dispatch({ type: 'start', random: [Math.random()] })
    gameRef.current.scrollIntoView({ block: 'nearest' })
  }

  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{title}</h1>
      <p className={`${lead} ${styles.rules}`}>
        {intro}
        {id === 'bot' && <><br />Think you can help Wenwen out?</>}
      </p>

      <div className={styles.game} ref={gameRef}>
        <div className={styles.scores}>
          <span>Score: <b>{score}</b></span>
          {hasBest && <span>Best: <b>{best}</b></span>}
        </div>
        {meters?.(game)}
        <div className={styles.board}>
          {children(game, dispatch)}
          {phase !== 'playing' && (
            <div className={styles.cover} data-over={isOver} data-partial={isPartial} style={isPartial ? { top: coverFrom } : undefined}>
              {isOver && heading && <p className={styles.heading}>{heading}</p>}
              {isOver && <p className={heading ? undefined : styles.ending}>{ending(score)}</p>}
              <div className={styles.buttons}>
                <button type="button" className={button} onClick={start}>{isOver ? 'Play again' : 'Start'}</button>
                {isOver && poem && <Link className={pill} to={`/poems/#${toAnchor(poem.title)}`}>Read the poem</Link>}
              </div>
            </div>
          )}
        </div>
        <p className={styles.srOnly} role="status">{isOver ? `Score: ${score}. ${ending(score)}` : status?.(game)}</p>
      </div>
    </Layout>
  )
}

export const GameHead = ({ id }) => {
  const { title, intro, path } = GAMES.find((game) => game.id === id)
  return <Seo title={title} description={`A small game by Jerry Aska, named after a poem. ${intro}`} pathname={path} side="fun" />
}
