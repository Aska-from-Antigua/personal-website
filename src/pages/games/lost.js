import * as React from 'react'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/lostRules'
import LostBoard from '../../games/lostBoard'

const LostPage = () => (
  <Game id="lost" rules={rules} isTall hasBest={false} coverFrom="28%" coverDelay="2.1s" ending={() => 'I’m 4c6f7374.'}>
    {(game, dispatch) => <LostBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="lost" />

export default LostPage
