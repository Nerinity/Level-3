// All narrative copy lives here, sourced from the LEVEL III PRD.
// Search for "TODO(content)" to find lines that still need the recipient's
// private, personal detail filled in before this ships.
//
// House style: every sentence gets its own array entry / line, rendered
// centered — nothing wraps two sentences into one paragraph.

export const RECIPIENT_NAME = 'Mr. Guanting Wu'
export const BUILDER_NAME = 'Nerin W.'
export const GIFT_DATE_ROMAN = '2026 · VII · XXI'
export const GIFT_DATE_HUMAN = 'July 21, 2026'

export interface Artifact {
  id: string
  code: string // A01 etc.
  title: string
  mocElement: string
  meaning: string
  image?: string
  copy: string[] // one sentence per entry
}

export const ARTIFACTS: Artifact[] = [
  {
    id: 'totem',
    code: 'A01',
    title: 'THE TOTEM',
    mocElement: 'The spinning top, right side of the fortress',
    meaning: 'The totem does not question reality here — it marks where the dream begins.',
    image: 'totem',
    copy: [
      'Every dream needs a point of return.',
      'In Inception, the totem is used to question reality.',
      'Here, it marks the place where the dream begins.',
      'May this year give you many places like that.',
      'A place to return to.',
      'A place to feel steady.',
      'A place where the things you love can stay with you, even when the road becomes long.',
      'And whenever the world feels too loud, may you still find your own point of return.',
    ],
  },
  {
    id: 'snow-fortress',
    code: 'A02',
    title: 'THE SNOW FORTRESS',
    mocElement: 'The central mountain fortress',
    meaning: 'Not a comfortable space — a deep one. Not built to shut the world out, but to protect what is inside.',
    image: 'snow-fortress',
    copy: [
      'Level III is cold, remote, and almost impossible to reach.',
      'That is why it had to be a fortress.',
      'Because some people like you do not dream of ease.',
      'Some people like you dream of depth.',
      'May this year give you a fortress of your own.',
      'A place for focus.',
      'A place for silence.',
      'A place where the difficult things you love can become something real.',
    ],
  },
  {
    id: 'infinity-slope',
    code: 'A03',
    title: 'THE INFINITY SLOPE',
    mocElement: 'The circular, infinite snow slope',
    meaning: 'Happiness is not only a destination — it can be a path you are always welcome to re-enter.',
    image: 'infinity-slope',
    copy: [
      'The infinity slope is not a road that sends you away.',
      'It is a path that welcomes you back.',
      'Here, you can turn, return, fall, laugh, begin again, and still belong.',
      'May this year give you a place like that.',
      'A place where your heart feels at peace.',
      'A place where the things you love make room for you.',
      'A place that says, every time you return:',
      'You are welcome here.',
    ],
  },
  {
    id: 'snow-mountain',
    code: 'A04',
    title: 'THE SNOW MOUNTAIN',
    mocElement: 'The main mountain',
    meaning: 'If a life’s work is a mountain, may it be a snow one — because snow remembers every trace.',
    image: 'snow-mountain',
    copy: [
      'The snow mountain is not only here to be conquered.',
      'Snow makes nothing easier.',
      'But it remembers beautifully.',
      'Snow holds the traces.',
      'The first step.',
      'The wrong turn.',
      'The return.',
      'The line made where there was no path before.',
      'May this year give you more traces worth keeping.',
      'Not only the clean ones.',
      'Not only the successful ones.',
      'But the ones that prove you moved, tried, returned, and kept going.',
      'And may this mountain, like every dream that truly belongs to you, become less like a challenge from the outside, and more like a landscape you know by heart.',
    ],
  },
  {
    id: 'hidden-gate',
    code: 'A05',
    title: 'THE HIDDEN GATE',
    mocElement: 'The dark archway cut into the mountain',
    meaning: 'A world with real depth never puts its entrance in plain sight.',
    image: 'hidden-gate',
    copy: [
      'Every serious dream has a door that does not announce itself.',
      'The hidden gate is not for everyone.',
      'It is for the person who knows where to look.',
      'May this year bring you doors like that.',
      'May you keep finding hidden entrances inside the things you love.',
      'And may every deeper layer welcome you when you arrive.',
    ],
  },
  {
    id: 'seven-pines',
    code: 'A06',
    title: 'THE SEVEN PINES',
    mocElement: 'The seven pine trees',
    meaning: 'Seven, for the month you were born. Small trees make the mountain feel real.',
    image: 'seven-pines',
    copy: [
      'The pines stand in the snow because they are evergreen.',
      'May your mind stay young.',
      'May your curiosity stay awake.',
      'May your work stay evergreen.',
      'Not young as in careless.',
      'Young as in alive.',
    ],
  },
  {
    id: 'number-code',
    code: 'A07',
    title: 'NUMBER DECRYPTION',
    mocElement: 'The LVL3 plaque, and every count hidden around it',
    meaning: 'A title and a set of numbers, each one chosen on purpose.',
    copy: [],
  },
]

export interface NumberFact {
  number: string
  label: string
  copy: string[] // one sentence per entry
}

export const NUMBER_FACTS: NumberFact[] = [
  {
    number: 'LVL3',
    label: 'The title',
    copy: ['The plaque that names this whole build.', 'The deepest level, built only for you.'],
  },
  {
    number: '7',
    label: 'Pines',
    copy: ['The seventh month.', 'A birthday marker.'],
  },
  {
    number: '2028',
    label: 'Pieces',
    copy: ['2028 — the big year for you.', 'A world assembled from patience.'],
  },
  {
    number: '73',
    label: 'Lots',
    copy: ['Your lucky numbers.'],
  },
  {
    number: '11',
    label: 'Colors',
    copy: ['The only palindromic prime with an even number of digits.', 'Eleven colors, chosen with the same precision.'],
  },
  {
    number: '8',
    label: 'Countries and regions',
    copy: ['Parts of the dream traveled across the real world to arrive here.'],
  },
]

// The recap that unlocks once all 7 artifacts are activated — adapted from
// the PRD's "complete dream system" background (section 2), tying every
// artifact together into one worldview.
export const FULL_DESIGN_READING_LINES: string[] = [
  'Together, these pieces form one complete dream system.',
  'The totem is the entrance.',
  'The fortress is the inner world it protects.',
  'The infinity slope is the love that can be returned to, endlessly.',
  'Home is wherever the heart settles.',
  'The snow mountain is the long pursuit.',
  'The hidden gate is the deeper entrance beneath it.',
  'The seven pines mark the month you were born.',
  'And LVL3 is the plaque that names this whole world — the deepest level, built only for you.',
]

// The private, third-layer reveal. Verbatim from the PRD.
export const FINAL_HIDDEN_LAYER_LINES: string[] = [
  'This is Level III.',
  'Level I was only the beginning.',
  'Level II went further.',
  'But Level III is where the dream becomes real enough to stay.',
  'The snow level.',
  'The fortress level.',
  'The level built with patience, care, and hidden signs that know your name.',
  'And III is not only the number of the level.',
  'The third sign.',
  'The third arrival.',
  'The third guest inside your dream and your world.',
  'Not another level to pass through.',
  'The deepest one.',
  'The best one.',
]

export const README_FIRST = `README:

Install and open LEVEL III.app to activate your birthday gift.

THIS PROGRAM IS NOT A VIRUS!
THIS PROGRAM IS NOT A VIRUS!
THIS PROGRAM IS NOT A VIRUS!

Just a small sweet birthday dream that was built only for you.

Happy birthday.

With love, Nerin W.
`
