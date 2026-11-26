import type { Flavor } from './types'

export const citrus = {
  id: 'citrus',
  index: 'I',
  slug: 'citrus-strike',
  name: 'CITRUS STRIKE',
  tagline: 'Lime, ginger, white pepper — in that order.',
  notes: ['Lime', 'Ginger', 'White Pepper'],
  character: 'Acid / Bright',
  story:
    'Lime oil first, then a clean ginger heat. White pepper stays on the finish, so the current never turns sweet.',
  themeId: 'citrus',
  status: 'published',
} as const satisfies Flavor
