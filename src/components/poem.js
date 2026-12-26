import * as React from 'react'
import { Link } from 'gatsby'
import { gameFor } from '../games/games'
import { card, button } from './layout.module.css'
import * as styles from './poem.module.css'

/** "I Wash the Shirt" becomes "i-wash-the-shirt", so a link to one poem says which it is. */
export const toAnchor = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

/**
 * The lines of a poem shaped like a T-shirt. Narrow screens can't fit them, so there the words flow into
 * a drawn shirt instead, and a word split across two lines is joined again. One unit of the drawing is
 * 1em of the text. The floats in poem.module.css follow its outline.
 */
const Shirt = ({ text }) => (
  <p className={styles.shirt}>
    <svg className={styles.outline} viewBox="0 0 28 43" preserveAspectRatio="none" aria-hidden="true">
      <path className={styles.cloth} d="M10.1.8 6.2 2Q5 2.3 4.2 3.2L.4 8.8 3.4 11.6 4 11V42Q4 42.7 4.7 42.7H23.3Q24 42.7 24 42V11L24.6 11.6 27.6 8.8 23.8 3.2Q23 2.3 21.8 2L17.9.8Q14 5.4 10.1.8Z" />
      <path className={styles.stitches} d="M9 1.15Q14 6.7 19 1.15M1.15 7.9 4 10.5M26.85 7.9 24 10.5M4 41.7H24" />
    </svg>
    <span className={styles.left} aria-hidden="true" />
    <span className={styles.right} aria-hidden="true" />
    {text.split('-\n').map((part, index) => (
      <React.Fragment key={index}>
        {index > 0 && <span className={styles.split}>{'-\n'}</span>}
        {part}
      </React.Fragment>
    ))}
  </p>
)

/** A poem's card. It starts open and can be closed. */
const Poem = ({ id, poem }) => {
  const game = gameFor(poem.contentId)
  return (
    <details id={id} className={`${card} ${styles.poem}`} open>
      <summary>
        <h2>{poem.title}</h2>
      </summary>
      <div className={styles.body} data-photos={poem.widePhotos ? 'wide' : Math.min(poem.photos?.length || 0, 4)}>
        <div className={styles.text}>
          {poem.shape === 'shirt'
            ? <Shirt text={poem.text} />
            : poem.text.split(/\n\s*\n/).map((stanza, index) => <p className={styles.stanza} key={index}>{stanza}</p>)}
        </div>
        {poem.photos?.length > 0 && (
          <div className={styles.photos}>
            {poem.photos.map((photo) => <img src={photo.src} alt={photo.alt || ''} width={photo.width} height={photo.height} loading="lazy" key={photo._key} />)}
            {poem.credit && <p className={styles.credit}>{poem.credit}</p>}
          </div>
        )}
      </div>
      {game && <Link to={game.path} className={`${button} ${styles.game}`}>Play the game</Link>}
      {poem.note && (
        <details className={styles.note}>
          <summary>Behind the poem</summary>
          <p>{poem.note}</p>
        </details>
      )}
    </details>
  )
}

export default Poem
