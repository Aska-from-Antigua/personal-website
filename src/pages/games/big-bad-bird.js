import * as React from 'react'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/birdRules'
import BirdBoard from '../../games/birdBoard'

const ending = (score) => (score < 100 ? '“Get out of my home!”' : 'The strike was well over.')

const BirdPage = () => (
  <Game id="bird" rules={rules} ending={ending}>
    {(game, dispatch) => <BirdBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="bird" />

export default BirdPage
