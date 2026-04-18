import {
  createStandardSchemaV1,
  parseAsInteger,
  parseAsString,
} from 'nuqs'
import type { inferParserType } from 'nuqs'

export const episodeSearchParams = {
  page: parseAsInteger.withDefault(1),
  name: parseAsString.withDefault(''),
  episode: parseAsString.withDefault(''),
}

export const episodeSearchSchema = createStandardSchemaV1(episodeSearchParams, {
  partialOutput: true,
})

export type EpisodeFilters = inferParserType<typeof episodeSearchParams>
