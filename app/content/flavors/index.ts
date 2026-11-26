import { berry } from './berry'
import { bubble } from './bubble'
import { citrus } from './citrus'
import { original } from './original'
import { tropic } from './tropic'

export type { Flavor, FlavorId, FlavorIndex } from './types'

/**
 * Ordered registry. All five flavors share the same contract.
 * Components consume this registry; they never import an individual flavor.
 */
export const flavors = [citrus, berry, tropic, original, bubble] as const

export function getFlavor(slug: string) {
  return flavors.find((flavor) => flavor.slug === slug)
}

export function getNextFlavor(slug: string) {
  const index = flavors.findIndex((flavor) => flavor.slug === slug)
  if (index === -1) return flavors[0]
  return flavors[(index + 1) % flavors.length]
}
