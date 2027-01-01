import * as React from 'react'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/palladiumRules'
import PalladiumBoard from '../../games/palladiumBoard'

const ending = (score) => (score < 100 ? 'Got my dessert all on my shirt.' : 'Just one more spoonful!')

const PalladiumPage = () => (
  <Game id="palladium" rules={rules} ending={ending}>
    {(game, dispatch) => <PalladiumBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="palladium" />

export default PalladiumPage
