import z from "zod"

import { searchQuerySchema } from "../../utils/list-query.js"

export const categoryIdParamsSchema = z.strictObject({
  id: z.uuid(),
})

export type CategoryIdParams = z.output<typeof categoryIdParamsSchema>

export const adminCategoryListQuerySchema = searchQuerySchema

export type AdminCategoryListQuery = z.output<typeof adminCategoryListQuerySchema>

export const createCategorySchema = z.strictObject({
  name: z.string().trim().min(2).max(50),
})

export type CreateCategoryPayload = z.output<typeof createCategorySchema>

export const updateCategorySchema = z.strictObject({
  name: z.string().trim().min(2).max(50),
})

export type UpdateCategoryPayload = z.output<typeof updateCategorySchema>
