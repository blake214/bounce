import { AxiosError } from 'axios'
import { retry } from '../utils/retry'
import { NasaFeedResponse, NasaHttpClient } from '../types/nasa'
import logger from '../config/logger'

/**
 * Fetches the NASA NEO feed with retry logic for transient failures.
 * - Supports request cancellation via AbortSignal.
 * - Retries up to 3 times with a 200ms base delay for network errors, timeouts, and common transient status codes.
 * - Returns the parsed NASA feed response body.
 */
export const fetchNasaApi = async (
  client: NasaHttpClient,
  params: NasaFeedParams,
  opts?: { signal?: AbortSignal; requestId?: string }
) => {
  const { signal, requestId } = opts ?? {}
  return retry(
    async () => {
      const response = await client.get<NasaFeedResponse>('/feed', {
        params,
        signal,
      })
      return response.data
    },
    {
      retries: 3,
      delay: 200,
      isRetryable: (err: unknown) =>
        err instanceof AxiosError &&
        (!err.response || // network error/timeout
          [429, 500, 502, 503, 504].includes(err.response.status)), // transient statuses
      onRetry: (err, attempt) => {
        const status =
          err instanceof AxiosError ? err.response?.status : undefined
        logger.warn(
          { requestId, attempt, status },
          'Retrying NASA API request after transient error'
        )
      },
    }
  )
}
