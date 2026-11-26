import type { Flavor } from './types'

export const original = {
  id: 'original',
  index: 'IV',
  slug: 'original',
  name: 'ORIGINAL',
  tagline: 'The original composition. The reference point.',
  notes: ['Citrus peel', 'Gentian', 'Mineral finish'],
  character: 'Pure / Core',
  story:
    'The house composition: citrus peel, a bitter mineral spine, a dry finish. Designed to be the reference point for the other four.',
  themeId: 'original',
  status: 'published',
} as const satisfies Flavor
