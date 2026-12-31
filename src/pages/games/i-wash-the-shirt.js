import * as React from 'react'
import { graphql } from 'gatsby'
import { Game, GameHead } from '../../games/gameFrame'
import * as rules from '../../games/shirtRules'
import ShirtBoard from '../../games/shirtBoard'

const ending = (score) => (score < 100 ? 'Grandma would no like see this.' : 'I go, I wash the shirt.')

const ShirtPage = ({ data }) => {
  const text = data.contentPoem?.text
  const words = React.useMemo(() => text && rules.wordsFor(text), [text])
  return (
    <Game id="shirt" rules={rules} isTall ending={ending} coverFrom="71%">
      {(game, dispatch) => <ShirtBoard game={game} dispatch={dispatch} words={words} />}
    </Game>
  )
}

export const query = graphql`
  query {
    contentPoem(contentId: { eq: "poem-shirt" }) { text }
  }
`

export const Head = () => <GameHead id="shirt" />

export default ShirtPage
