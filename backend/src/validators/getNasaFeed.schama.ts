import { z } from 'zod'

/**
 * Validation schema for NASA NEO feed query parameters.
 * - start_date: YYYY-MM-DD format
 * - end_date:   YYYY-MM-DD format
 */
export const getNasaFeedSchema = z.object({
  start_date: z
    .string({ message: 'start_date is required' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'start_date must be in YYYY-MM-DD format'),
  end_date: z
    .string({ message: 'end_date is required' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'end_date must be in YYYY-MM-DD format'),
})

// Inferred TypeScript type for downstream use
export type GetNasaFeedQuery = z.infer<typeof getNasaFeedSchema>
