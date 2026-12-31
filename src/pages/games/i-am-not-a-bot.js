import * as React from 'react'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/botRules'
import BotBoard, { BotMeters } from '../../games/botBoard'

const status = (game) => game.phase === 'playing' && rules.isFrozen(game) && 'Captcha failed!'

const BotPage = () => (
  <Game id="bot" rules={rules} ending={rules.verdict} heading="Out of stock!" status={status} meters={(game) => <BotMeters game={game} />}>
    {(game, dispatch) => <BotBoard game={game} dispatch={dispatch} />}
  </Game>
)

export const Head = () => <GameHead id="bot" />

export default BotPage
