import { z } from 'zod'
import { createListSchema, createManySchema } from '../../../shared/schemas/pagination'

export const locationSchema = z.object({
  id: z.number(),
  name: z.string(),
  type: z.string(),
  dimension: z.string(),
  residents: z.array(z.string()),
  url: z.string().url(),
  created: z.string(),
})

export const locationsResponseSchema = createListSchema(locationSchema)
export const locationsManySchema = createManySchema(locationSchema)

export type Location = z.infer<typeof locationSchema>
