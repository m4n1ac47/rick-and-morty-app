import type { TIndicatorStatus } from '@components'

export type TCharacterStatus = 'alive' | 'dead' | 'unknown'

export type TCharacterSpecies =
  | `human`
  | `alien`
  | `humanoid`
  | `animal`
  | `robot`
  | `cronenberg`
  | `disease`
  | `unknown`

export type TCharacterGender = `female` | `male` | `genderless` | `unknown`

interface ICharacterInfo {
  count: number
  next: string | null
  pages: number
  prev: string | null
}

export interface ICharacter {
  id: string | number
  name: string
  image: string
  gender: string
  species: string
  location: { name: string }
  status: TIndicatorStatus
}

export interface ICharacterResponse {
  info: ICharacterInfo
  results: Array<ICharacter>
}
