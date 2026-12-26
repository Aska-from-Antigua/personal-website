import * as React from 'react'
import { Game, GameHead } from '../../games/game'
import * as rules from '../../games/lostRules'
import LostBoard from '../../games/lostBoard'

const LostPage = () => (
  <Game id="lost" rules={rules} hasBest={false} coverFrom="28%" ending={() => 'You’re not lost anymore.'}>
    {(game, dispatch) => <LostBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="lost" />

export default LostPage
