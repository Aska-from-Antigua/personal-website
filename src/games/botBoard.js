import * as React from 'react'
import { COMBO, MOST, STOCK, isFrozen, worth } from './botRules'
import { cover } from './gameFrame.module.css'
import * as styles from './botBoard.module.css'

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

/** Covers the boxes while you're frozen. */
const Tease = () => (
  <div className={`${cover} ${styles.tease}`}>
    <p className={styles.speech}>Captcha failed!</p>
    <Bot />
  </div>
)

/** The combo, and the stock that's left. */
export const BotMeters = ({ game }) => (
  <div className={styles.meters} aria-hidden="true">
    <span>Combo</span>
    <div className={styles.track}><div className={styles.streak} style={{ width: `${(worth(game) === MOST ? 1 : game.streak % COMBO / COMBO) * 100}%` }} /></div>
    <b>+{worth(game)}</b>
    <span>Stock</span>
    <div className={`${styles.track} ${styles.wide}`}><div className={styles.left} style={{ width: `${game.stock / STOCK * 100}%` }} /></div>
  </div>
)

const BotBoard = ({ game, dispatch }) => (
  <div className={styles.boxes}>
    {game.boxes.map((box, index) => (
      <button
        type="button"
        className={styles.box}
        data-kind={box.kind}
        data-up={box.up}
        data-hit={box.hit}
        aria-label={boxLabel(box, index)}
        disabled={game.phase !== 'playing'}
        // Quicker than a click, which waits for the finger to lift. The click is for keyboards.
        onPointerDown={() => dispatch({ type: 'whack', index })}
        onClick={(event) => event.detail === 0 && dispatch({ type: 'whack', index })}
        key={index}
      >
        <span className={styles.item}>{box.kind === 'bot' ? <Bot /> : <Shoe />}</span>
        <span className={styles.front} />
        {box.hit && box.up && <span className={styles.pop}>+{box.points}</span>}
      </button>
    ))}
    {game.phase === 'playing' && isFrozen(game) && <Tease />}
  </div>
)

/** A still for the list of games. */
export const BotStill = () => (
  <span className={styles.boxes}>
    {['shoe', '', 'bot', '', 'shoe', '', 'bot', '', 'shoe'].map((kind, index) => (
      <span className={styles.box} data-up={Boolean(kind)} key={index}>
        <span className={styles.item}>{kind === 'bot' ? <Bot /> : <Shoe />}</span>
        <span className={styles.front} />
      </span>
    ))}
  </span>
)

export default BotBoard
