import type { FlavorId } from '@/content/flavors/types'
import { assetUrl } from '@/lib/assetUrl'

const bases: Record<FlavorId, string> = {
  citrus: assetUrl('/media/flavors/citrus'),
  berry: assetUrl('/media/flavors/berry'),
  tropic: assetUrl('/media/flavors/tropic'),
  original: assetUrl('/media/flavors/original'),
  bubble: assetUrl('/media/flavors/bubble'),
}

const widths = [1280, 1920, 2560] as const

export function getFlavorImage(id: FlavorId, width: (typeof widths)[number] = 1920) {
  return `${bases[id]}-${width}.webp`
}

export function getFlavorSrcSet(id: FlavorId) {
  return widths.map((width) => `${bases[id]}-${width}.webp ${width}w`).join(', ')
}

export function getFlavorMedia(id: FlavorId) {
  return {
    src: getFlavorImage(id, 1920),
    srcSet: getFlavorSrcSet(id),
  }
}
