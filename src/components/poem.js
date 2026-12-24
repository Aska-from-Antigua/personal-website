import * as React from 'react'
import { card } from './layout.module.css'
import * as styles from './poem.module.css'

/**
 * The lines of a poem shaped like a T-shirt. Narrow screens can't fit them, so there the words flow into
 * a slimmer shirt instead, and a word split across two lines is joined again.
 */
const Shirt = ({ text }) => (
  <p className={styles.shirt}>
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
const Poem = ({ poem }) => (
  <details className={`${card} ${styles.poem}`} open>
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
          {poem.photos.map((photo) => <img src={photo.src} alt={photo.alt || ''} loading="lazy" key={photo._key} />)}
          {poem.credit && <p className={styles.credit}>{poem.credit}</p>}
        </div>
      )}
    </div>
    {poem.note && (
      <details className={styles.note}>
        <summary>Behind the poem</summary>
        <p>{poem.note}</p>
      </details>
    )}
  </details>
)

export default Poem
