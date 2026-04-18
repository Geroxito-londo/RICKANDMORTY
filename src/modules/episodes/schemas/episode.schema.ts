import { z } from 'zod'
import { createListSchema, createManySchema } from '../../../shared/schemas/pagination'

export const episodeSchema = z.object({
  id: z.number(),
  name: z.string(),
  air_date: z.string(),
  episode: z.string(),
  characters: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
})

export const episodesResponseSchema = createListSchema(episodeSchema)
export const episodesManySchema = createManySchema(episodeSchema)

export type Episode = z.infer<typeof episodeSchema>
