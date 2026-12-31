import * as React from 'react'
import { Link, graphql, useStaticQuery } from 'gatsby'
import Layout from '../components/layout'
import Seo from '../components/seo'
import { toAnchor } from '../components/poem'
import { pageTitle, lead, button, pill } from '../components/layout.module.css'
import { GAMES } from './gameList'
import * as styles from './gameFrame.module.css'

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
  const { phase } = game
  React.useEffect(() => {
    if (phase === 'ready') return undefined
    const since = Date.now()
    const listen = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const move = onKey(event)
      if (!move) return
      if (phase === 'playing') {
        event.preventDefault()
        dispatch(move)
      } else if (event.target === document.body && (event.repeat || Date.now() - since < 700)) {
        // The keys of the last moment of the game shouldn't scroll the page.
        event.preventDefault()
      }
    }
    window.addEventListener(type, listen)
    return () => window.removeEventListener(type, listen)
  }, [phase, dispatch, onKey, type])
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

/**
 * Lets the game fill the screen. Where the browser can't do that for a page, as on iPhones, it fills the window.
 * @returns {[boolean, () => void]}
 */
const useFullScreen = (ref) => {
  const [isFull, setIsFull] = React.useState(false)

  React.useEffect(() => {
    if (!isFull) return undefined
    const leave = () => { if (!document.fullscreenElement) setIsFull(false) }
    const onKey = ({ key }) => { if (key === 'Escape') leave() }
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    document.addEventListener('fullscreenchange', leave)
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = overflow
      document.removeEventListener('fullscreenchange', leave)
      window.removeEventListener('keydown', onKey)
    }
  }, [isFull])

  const toggle = () => {
    if (isFull && document.fullscreenElement) document.exitFullscreen()
    else if (!isFull) ref.current.requestFullscreen?.().catch(() => {})
    setIsFull(!isFull)
  }
  return [isFull, toggle]
}

const ICONS = {
  reset: 'M4 12a8 8 0 1 0 2.6-5.9M4 3v5h5',
  open: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  close: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
}

const IconButton = ({ icon, label, onClick, disabled }) => (
  <button
    type="button"
    className={styles.icon}
    aria-label={label}
    title={label}
    disabled={disabled}
    onClick={(event) => {
      // After a click or tap, the space bar is for the game again.
      if (event.detail) event.currentTarget.blur()
      onClick()
    }}
  >
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={ICONS[icon]} /></svg>
  </button>
)

/** A drawing that's a string of SVG, kept as is between frames. */
export const Art = React.memo(function Art({ html, ...props }) {
  return <g {...props} dangerouslySetInnerHTML={{ __html: html }} />
})

/**
 * The page of a game: its title, score, board, and the screens before and after it.
 * @param {{
 *   id: string, rules: { newGame: Function, play: Function }, ending: (score: number) => string, heading?: string,
 *   coverFrom?: string, coverDelay?: string, isTall?: boolean, hasBest?: boolean, meters?: (game: object) => React.ReactNode, status?: (game: object) => string,
 *   children: (game: object, dispatch: Function) => React.ReactNode,
 * }} props coverFrom keeps the top of the board in sight before the game and after a win.
 * coverDelay is for boards that take a moment to show the end.
 * isTall is for boards that aren't square.
 */
export const Game = ({ id, rules, ending, heading, coverFrom, coverDelay, isTall, hasBest = true, meters, status, children }) => {
  const { title, intro, poem: poemId } = GAMES.find((game) => game.id === id)
  const { allContentPoem } = useStaticQuery(graphql`query { allContentPoem { nodes { contentId title } } }`)
  const poem = allContentPoem.nodes.find(({ contentId }) => contentId === poemId)

  const [game, dispatch] = React.useReducer(rules.play, undefined, () => rules.newGame())
  const [best, setBest] = React.useState(0)
  const gameRef = React.useRef(null)
  const endedAt = React.useRef(0)
  const [isFull, toggleFull] = useFullScreen(gameRef)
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

  const keepBest = React.useCallback(() => {
    if (score > readBest(id)) saveBest(id, score)
    setBest((current) => Math.max(current, score))
  }, [id, score])

  React.useEffect(() => {
    if (!isOver) return
    endedAt.current = Date.now()
    keepBest()
  }, [isOver, keepBest])

  const start = () => {
    // A last tap on the board shouldn't land on the button that just covered it.
    if (Date.now() - endedAt.current < 700) return
    dispatch({ type: 'start', random: [Math.random()] })
    gameRef.current.scrollIntoView({ block: 'nearest' })
  }

  const reset = () => {
    keepBest()
    dispatch({ type: 'start', random: [Math.random()] })
  }

  return (
    <Layout side="fun">
      <h1 className={pageTitle}>{title}</h1>
      <p className={`${lead} ${styles.rules}`}>
        {intro}
        {id === 'bot' && <><br />Think you can help Wenwen out?</>}
      </p>

      <div className={styles.game} data-full={isFull} data-tall={isTall} ref={gameRef}>
        <div className={styles.scores}>
          <span>Score: <b>{score}</b></span>
          {hasBest && <span>Best: <b>{best}</b></span>}
          <span className={styles.icons}>
            <IconButton icon="reset" label="Start over" onClick={reset} disabled={phase !== 'playing'} />
            <IconButton icon={isFull ? 'close' : 'open'} label={isFull ? 'Leave full screen' : 'Full screen'} onClick={toggleFull} />
          </span>
        </div>
        {meters?.(game)}
        <div className={styles.board}>
          {children(game, dispatch)}
          {phase !== 'playing' && (
            <div className={styles.cover} data-over={isOver} data-partial={isPartial} style={{ top: isPartial ? coverFrom : undefined, animationDelay: coverDelay }}>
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
