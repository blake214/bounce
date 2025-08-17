import { Request, Response, NextFunction } from 'express'
import * as proxyService from '../services/proxy.service'
import { getNasaFeedSchema } from '../validators/getNasaFeed.schama'
import { extractAsteroidData } from '../utils/extractAsteroidData'
import { nasaClient } from '../config/nasaClient'
import { isValidDateRange } from '../utils/validDateRange'
import { BadRequestError } from '../errors/httpErrors'

// Express no signal? but its there
declare module 'express-serve-static-core' {
  interface Request {
    signal?: AbortSignal
    requestId?: string
  }
}

/**
 * GET /nasa
 *
 * Proxies validated date range queries to the NASA NEO feed API and returns simplified asteroid data.
 * - Validates query params with Zod, returning a 400 error on failure.
 * - Enforces NASA's max 7-day date range limit.
 * - Passes request-scoped signal and requestId to support cancellation and log correlation.
 * - Formats and returns the extracted asteroid data as JSON.
 */
export const getProxiedData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = getNasaFeedSchema.safeParse(req.query)
    if (!result.success) {
      throw new BadRequestError('Invalid query params', result.error.format())
    }
    const { start_date, end_date } = result.data

    if (!isValidDateRange(new Date(start_date), new Date(end_date)))
      throw new BadRequestError('Date range must be between 0 and 7 days')

    const data = await proxyService.fetchNasaApi(
      nasaClient,
      { start_date, end_date },
      { signal: req.signal, requestId: req.requestId }
    )
    const asteroids = extractAsteroidData(data, start_date)
    res.json({ success: true, data: asteroids })
  } catch (error) {
    next(error) // service logs details; global error handler formats response
  }
}
