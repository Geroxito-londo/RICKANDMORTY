import {
  createStandardSchemaV1,
  parseAsInteger,
  parseAsString,
  parseAsStringLiteral,
} from 'nuqs'
import type { inferParserType } from 'nuqs'
import { characterGenderValues, characterStatusValues } from './constants'

export const characterSearchParams = {
  page: parseAsInteger.withDefault(1),
  name: parseAsString.withDefault(''),
  status: parseAsStringLiteral(characterStatusValues).withDefault(''),
  species: parseAsString.withDefault(''),
  type: parseAsString.withDefault(''),
  gender: parseAsStringLiteral(characterGenderValues).withDefault(''),
}

export const characterSearchSchema = createStandardSchemaV1(
  characterSearchParams,
  { partialOutput: true },
)

export type CharacterFilters = inferParserType<typeof characterSearchParams>
