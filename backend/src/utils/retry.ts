import logger from '../config/logger'

interface RetryOptions {
  retries: number
  delay: number
  factor?: number
  jitter?: boolean
  isRetryable?: (err: unknown) => boolean
  onRetry?: (err: unknown, attempt: number) => void
}

export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions
): Promise<T> {
  const {
    retries,
    delay,
    factor = 2,
    jitter = true,
    isRetryable,
    onRetry,
  } = options
  let attempt = 0
  let currentDelay = delay

  while (attempt < retries) {
    try {
      attempt++
      return await fn()
    } catch (error) {
      const canRetry = !isRetryable || isRetryable(error)

      if (!canRetry || attempt >= retries) {
        throw error // fail
      }

      const finalDelay = jitter
        ? currentDelay + Math.random() * 100
        : currentDelay

      if (onRetry) onRetry(error, attempt)

      await new Promise((res) => setTimeout(res, finalDelay))
      currentDelay *= factor // exponential backoff
    }
  }

  throw new Error('Retry attempts exhausted')
}
