export interface NasaHttpClient {
  get<T = unknown>(
    url: string,
    config?: { params?: Record<string, unknown>; signal?: AbortSignal }
  ): Promise<{ data: T }>
}

export interface NasaAsteroid {
  name: string
  estimated_diameter: {
    kilometers: {
      estimated_diameter_min: number
      estimated_diameter_max: number
    }
  }
  close_approach_data: Array<{
    miss_distance: { kilometers: string }
  }>
}

export interface NasaFeedResponse {
  element_count: number
  near_earth_objects: Record<string, NasaAsteroid[]>
}
