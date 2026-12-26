import * as React from 'react'
import { Game, GameHead } from '../../games/game'
import * as rules from '../../games/palladiumRules'
import PalladiumBoard from '../../games/palladiumBoard'
import { lives } from '../../games/games.module.css'

const ending = (score) => (score < 100 ? 'Got my dessert all on my shirt.' : 'Just one more spoonful!')

const meters = (game) => <p className={lives} aria-label={`Lives: ${game.lives}`}>{'♥'.repeat(game.lives)}<s>{'♥'.repeat(3 - game.lives)}</s></p>

const PalladiumPage = () => (
  <Game id="palladium" rules={rules} ending={ending} meters={meters}>
    {(game, dispatch) => <PalladiumBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="palladium" />

export default PalladiumPage
