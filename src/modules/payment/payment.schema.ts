import z from "zod"

import { pageQuerySchema } from "../../utils/list-query.js"

const paymentStatusSchema = z.enum(["PENDING", "COMPLETED", "FAILED"])

export const createPaymentSchema = z.strictObject({
  requestId: z.uuid(),
})

export type CreatePaymentPayload = z.output<typeof createPaymentSchema>

export const paymentListQuerySchema = pageQuerySchema.extend({
  status: paymentStatusSchema.optional(),
  // The Stripe Checkout session id, as the success redirect's session_id gives it
  sessionId: z.string().trim().min(1).max(255).optional(),
})

export type PaymentListQuery = z.output<typeof paymentListQuerySchema>
