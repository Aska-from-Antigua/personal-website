/** The games, each named after the poem it goes with. */
export const GAMES = [
  { id: 'lost', poem: 'poem-lost', title: 'Lost', path: '/games/lost/', intro: 'Pick a chip and turn the tiles to light up the letter in its color.' },
  { id: 'god', poem: 'poem-god', title: 'If I were a god', path: '/games/if-i-were-a-god/', intro: 'Tap to flap. Eat the avocados and miss the columns.' },
  { id: 'bird', poem: 'poem-bird', title: 'Big Bad Bird', path: '/games/big-bad-bird/', intro: 'Swipe to lead the strike. Pick up workers and stay clear of the bird.' },
  { id: 'palladium', poem: 'poem-palladium', title: 'Palladium Punch', path: '/games/palladium-punch/', intro: 'Swipe to eat brunch and dodge the rats. Maybe bring some cats.' },
  { id: 'shirt', poem: 'poem-shirt', title: 'I Wash the Shirt', path: '/games/i-wash-the-shirt/', intro: 'Slide the washboard and knock off all the dirt.' },
  { id: 'bot', poem: 'poem-bot', title: 'I am not a Bot', path: '/games/i-am-not-a-bot/', intro: 'Prove It! Collect the shoes and avoid the robots.' },
]

export const gameFor = (poemId) => GAMES.find(({ poem }) => poem === poemId)
