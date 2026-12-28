import z from "zod"

import { RequestStatus } from "../../generated/prisma/enums.js"
import { pageQuerySchema } from "../../utils/list-query.js"

const requestStatusSchema = z.enum(RequestStatus)

export const requestIdParamsSchema = z.strictObject({
  id: z.uuid(),
})

export type RequestIdParams = z.output<typeof requestIdParamsSchema>

export const createRequestSchema = z.strictObject({
  propertyId: z.uuid(),
  message: z.string().trim().min(10).max(1000),
})

export type CreateRequestPayload = z.output<typeof createRequestSchema>

export const requestListQuerySchema = pageQuerySchema.extend({
  status: requestStatusSchema.optional(),
})

export type RequestListQuery = z.output<typeof requestListQuerySchema>

export const landlordRequestListQuerySchema = requestListQuerySchema.extend({
  propertyId: z.uuid().optional(),
})

export type LandlordRequestListQuery = z.output<typeof landlordRequestListQuerySchema>

export const updateTenantRequestStatusSchema = z.strictObject({
  status: z.literal("CANCELLED"),
})

export type UpdateTenantRequestStatusPayload = z.output<typeof updateTenantRequestStatusSchema>

// ACTIVE is set by the payment webhook only
export const updateLandlordRequestStatusSchema = z.strictObject({
  status: z.enum(["APPROVED", "COMPLETED", "REJECTED"]),
})

export type UpdateLandlordRequestStatusPayload = z.output<typeof updateLandlordRequestStatusSchema>

export const adminRequestListQuerySchema = requestListQuerySchema.extend({
  tenantId: z.uuid().optional(),
  propertyId: z.uuid().optional(),
})

export type AdminRequestListQuery = z.output<typeof adminRequestListQuerySchema>
