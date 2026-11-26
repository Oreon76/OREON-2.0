/**
 * Science / composition data.
 *
 * Placeholder policy: no dosage or property is asserted until the final
 * formula is supplied. Replace `amount` with a verified value and update the
 * note key (or replace the note copy in the dictionary) when the data arrives.
 */
export type ScienceId = 'caffeine' | 'taurine' | 'vitamins'

export type ScienceNoteKey = 'amountPending' | 'compositionPending'

export type ScienceEntry = {
  readonly id: ScienceId
  readonly amount: string | null
  readonly noteKey: ScienceNoteKey
  readonly featured?: boolean
}

export const scienceEntries: readonly ScienceEntry[] = [
  {
    id: 'caffeine',
    amount: null,
    noteKey: 'amountPending',
    featured: true,
  },
  {
    id: 'taurine',
    amount: null,
    noteKey: 'amountPending',
  },
  {
    id: 'vitamins',
    amount: null,
    noteKey: 'compositionPending',
  },
]
