export type FlavorId = 'citrus' | 'berry' | 'tropic' | 'original' | 'bubble'

export type FlavorIndex = 'I' | 'II' | 'III' | 'IV' | 'V'

export type Flavor = {
  readonly id: FlavorId
  readonly index: FlavorIndex
  readonly slug: string
  readonly name: string
  readonly tagline: string
  readonly notes: readonly [string, string, string]
  readonly character: string
  readonly story: string
  readonly themeId: FlavorId
  readonly status: 'published' | 'draft'
}
