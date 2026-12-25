import * as React from 'react'
import RichText from './richText'
import * as styles from './story.module.css'

const Moment = ({ moment }) => (
  <li className={styles.moment}>
    {moment.label && <p className={styles.when}>{moment.label}</p>}
    <RichText value={moment.body} />
    {moment.list?.length > 0 && (
      <ul className={styles.list}>
        {moment.list.map((text) => <li key={text}>{text}</li>)}
      </ul>
    )}
  </li>
)

/** What happened in a chapter, in order, joined by a line. */
const Moments = ({ moments }) => {
  if (!moments?.length) return null

  return (
    <ol className={styles.moments}>
      {moments.map((moment) => <Moment moment={moment} key={moment._key} />)}
    </ol>
  )
}

export default Moments
