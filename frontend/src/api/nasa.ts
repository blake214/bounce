export type FetchAsteroidsParams = {
  start?: Date | null
  end?: Date | null
  signal?: AbortSignal
}

// const apiKey = 'https://bounce.invoicegpt.app/api/v1/nasa'
// const apiKey = 'http://localhost:3000/api/v1/nasa'

const apiKey = '/api/v1/nasa'
const REQUEST_TIMEOUT_MS = 10_000

// ---------------- Helpers

// Return YYYY-MM-DD in UTC
function toDateStringUTC(d?: Date | null): string {
  const dt = d ?? new Date()
  return dt.toISOString().slice(0, 10)
}

// Type guard for { data: AsteroidInfo[] }
function isAsteroidArray(value: unknown): value is AsteroidInfo[] {
  if (!Array.isArray(value)) return false
  const first = value[0]
  if (first == null) return true // empty array is fine
  return (
    typeof (first as any).name === 'string' &&
    typeof (first as any).avgDiameterKm === 'number' &&
    typeof (first as any).missDistanceKm === 'number'
  )
}

function isValidResponse(input: unknown): input is { data: AsteroidInfo[] } {
  return (
    typeof input === 'object' &&
    input !== null &&
    isAsteroidArray((input as any).data)
  )
}

// ------------------ Main
export async function fetchAsteroids(
  params: FetchAsteroidsParams = {}
): Promise<AsteroidInfo[]> {
  const start = toDateStringUTC(params.start)
  const end = toDateStringUTC(params.end)

  // Build URL safely
  const url = apiKey.startsWith('http')
    ? new URL(apiKey)
    : new URL(apiKey, window.location.origin)
  url.searchParams.set('start_date', start)
  url.searchParams.set('end_date', end)

  // Compose abort/timeout
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const res = await fetch(url.toString(), { signal: controller.signal })
    if (!res.ok) {
      const text = await res.text().catch(() => '')
      throw new Error(
        `Request failed ${res.status} ${res.statusText} ${text}`.trim()
      )
    }

    const json: unknown = await res.json()
    if (!isValidResponse(json)) throw new Error('Unexpected response shape')
    return json.data
  } catch (err) {
    if ((err as any)?.name === 'AbortError') {
      throw new Error('Request timed out or was cancelled')
    }
    throw err
  } finally {
    clearTimeout(timer)
  }
}
