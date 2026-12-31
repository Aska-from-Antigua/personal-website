import * as React from 'react'
import { Link } from 'gatsby'
import { gameFor } from '../games/gameList'
import { card, button } from './layout.module.css'
import * as styles from './poem.module.css'

/** "I Wash the Shirt" becomes "i-wash-the-shirt", so a link to one poem says which it is. */
export const toAnchor = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// About how wide the longest line is, in em.
const widthOf = (text) => Math.ceil(Math.max(...text.split('\n').map((line) => line.trimEnd().length)) * 0.455)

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
          {/* The Studio calls this "Keep the shape". */}
          {poem.shape === 'shirt'
            ? <p className={styles.shaped} style={{ '--widest': widthOf(poem.text) }}>{poem.text}</p>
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
