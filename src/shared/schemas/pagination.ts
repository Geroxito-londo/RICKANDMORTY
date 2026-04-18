import { z } from 'zod'

export const pageInfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().nullable(),
  prev: z.string().nullable(),
})

export function createListSchema<Item extends z.ZodTypeAny>(itemSchema: Item) {
  return z.object({
    info: pageInfoSchema,
    results: z.array(itemSchema),
  })
}

export function createManySchema<Item extends z.ZodTypeAny>(itemSchema: Item) {
  return z.union([itemSchema, z.array(itemSchema)]).transform((value) => {
    return Array.isArray(value) ? value : [value]
  })
}
