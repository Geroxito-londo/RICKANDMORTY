import {
  createStandardSchemaV1,
  parseAsInteger,
  parseAsString,
} from 'nuqs'
import type { inferParserType } from 'nuqs'

export const locationSearchParams = {
  page: parseAsInteger.withDefault(1),
  name: parseAsString.withDefault(''),
  type: parseAsString.withDefault(''),
  dimension: parseAsString.withDefault(''),
}

export const locationSearchSchema = createStandardSchemaV1(locationSearchParams, {
  partialOutput: true,
})

export type LocationFilters = inferParserType<typeof locationSearchParams>
