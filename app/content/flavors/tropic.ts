import type { Flavor } from './types'

export const tropic = {
  id: 'tropic',
  index: 'III',
  slug: 'tropic-volt',
  name: 'TROPIC VOLT',
  tagline: 'Mango, passion fruit, yuzu — solar, not sweet.',
  notes: ['Mango', 'Passion Fruit', 'Yuzu'],
  character: 'Solar / Warm',
  story:
    'Mango at the front, passion fruit through the middle, yuzu at the edge. Solar and dense, but never syrupy.',
  themeId: 'tropic',
  status: 'published',
} as const satisfies Flavor
