import * as React from 'react'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/godRules'
import GodBoard from '../../games/godBoard'

const ending = (score) => (score < 100 ? 'I’m not a good god.' : 'I am a great god but only by my standards.')

const GodPage = () => (
  <Game id="god" rules={rules} isTall ending={ending}>
    {(game, dispatch) => <GodBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="god" />

export default GodPage
