import type { Flavor } from './types'

export const bubble = {
  id: 'bubble',
  index: 'V',
  slug: 'bubble-rush',
  name: 'BUBBLE RUSH',
  tagline: 'Strawberry, banana, bubble gum — not a guilty pleasure.',
  notes: ['Strawberry', 'Banana', 'Bubble Gum'],
  character: 'Play / Sweet',
  story:
    'Strawberry and banana first, bubble gum on the exhale. Playful by design, precise by construction.',
  themeId: 'bubble',
  status: 'published',
} as const satisfies Flavor
