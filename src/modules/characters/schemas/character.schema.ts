import { z } from 'zod'
import { createListSchema, createManySchema } from '../../../shared/schemas/pagination'

const placeSchema = z.object({
  name: z.string(),
  url: z.string(),
})

export const characterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.string(),
  species: z.string(),
  type: z.string(),
  gender: z.string(),
  origin: placeSchema,
  location: placeSchema,
  image: z.string().url(),
  episode: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
})

export const charactersResponseSchema = createListSchema(characterSchema)
export const charactersManySchema = createManySchema(characterSchema)

export type Character = z.infer<typeof characterSchema>
export type CharactersResponse = z.infer<typeof charactersResponseSchema>
