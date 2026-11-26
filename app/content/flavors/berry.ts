import type { Flavor } from './types'

export const berry = {
  id: 'berry',
  index: 'II',
  slug: 'berry-impact',
  name: 'BERRY IMPACT',
  tagline: 'Blackcurrant, mint, elderflower — cold and dark.',
  notes: ['Blackcurrant', 'Mint', 'Elderflower'],
  character: 'Cold / Dark',
  story:
    'Blackcurrant skin, cold mint, elderflower underneath. Dark and structured, with the acidity of a wine rather than a candy.',
  themeId: 'berry',
  status: 'published',
} as const satisfies Flavor
