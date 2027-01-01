import * as React from 'react'
import { Link, graphql } from 'gatsby'
import Layout from '../../components/layout'
import Seo from '../../components/seo'
import { pageTitle, lead, pill, pills } from '../../components/layout.module.css'
import { list } from '../../components/poem.module.css'
import { gameFor } from '../../games/gameList'
import * as lostRules from '../../games/lostRules'
import * as godRules from '../../games/godRules'
import * as birdRules from '../../games/birdRules'
import * as palladiumRules from '../../games/palladiumRules'
import * as shirtRules from '../../games/shirtRules'
import LostBoard from '../../games/lostBoard'
import GodBoard from '../../games/godBoard'
import BirdBoard from '../../games/birdBoard'
import PalladiumBoard from '../../games/palladiumBoard'
import ShirtBoard from '../../games/shirtBoard'
import { BotStill } from '../../games/botBoard'
import { board } from '../../games/gameFrame.module.css'
import * as styles from './index.module.css'

const ignore = () => {}
const still = (Board, rules) => <Board game={rules.newGame()} dispatch={ignore} />
const STILLS = {
  lost: still(LostBoard, lostRules),
  god: still(GodBoard, godRules),
  bird: still(BirdBoard, birdRules),
  palladium: still(PalladiumBoard, palladiumRules),
  shirt: still(ShirtBoard, shirtRules),
  bot: <BotStill />,
}

// In the order of the poems.
const inOrder = (poems) => poems.map(({ contentId }) => gameFor(contentId)).filter(Boolean)

const GamesPage = ({ data }) => {
  const games = inOrder(data.allContentPoem.nodes)
  return (
    <Layout side="fun">
      <h1 className={pageTitle}>Games</h1>
      <p className={lead}>Inspired by the poems I’ve written over the years.</p>
      <nav className={list} aria-label="Games">
        <ul className={pills}>
          {games.map(({ id, title, path }) => <li key={id}><Link className={pill} to={path}>{title}</Link></li>)}
        </ul>
      </nav>
      <ul className={styles.list}>
        {games.map(({ id, title, path }) => (
          <li key={id}>
            <Link to={path}>
              <span className={`${board} ${styles.still}`} aria-hidden="true">{STILLS[id]}</span>
              <span>{title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Layout>
  )
}

export const query = graphql`
  query {
    allContentPoem(sort: { position: ASC }) { nodes { contentId } }
  }
`

export const Head = () => <Seo title="Games" description="Small games by Jerry Aska, inspired by poems written over the years." pathname="/games/" side="fun" />

export default GamesPage
