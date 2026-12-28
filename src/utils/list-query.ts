import z from "zod"

// The page of results every list endpoint takes
export const pageQuerySchema = z.strictObject({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
})

export const searchQuerySchema = pageQuerySchema.extend({
  search: z.string().trim().min(1).max(100).optional(),
})
