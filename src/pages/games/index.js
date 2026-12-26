import * as React from 'react'
import { Link } from 'gatsby'
import Layout from '../../components/layout'
import Seo from '../../components/seo'
import { pageTitle, lead } from '../../components/layout.module.css'
import { GAMES } from '../../games/games'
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
import * as styles from '../../games/games.module.css'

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

const GamesPage = () => (
  <Layout side="fun">
    <h1 className={pageTitle}>Games</h1>
    <p className={lead}>One for each poem.</p>
    <ul className={styles.list}>
      {GAMES.map(({ id, title, path }) => (
        <li key={id}>
          <Link to={path}>
            <span className={styles.still} aria-hidden="true">{STILLS[id]}</span>
            <span>{title}</span>
          </Link>
        </li>
      ))}
    </ul>
  </Layout>
)

export const Head = () => <Seo title="Games" description="Small games by Jerry Aska, one for each of his poems." pathname="/games/" side="fun" />

export default GamesPage
