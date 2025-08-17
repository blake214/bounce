export function extractAsteroidData(feed: any, date: string): AsteroidInfo[] {
  const neos = feed?.near_earth_objects?.[date] ?? []
  return neos.map((neo: any) => {
    const minKm = neo.estimated_diameter.kilometers.estimated_diameter_min
    const maxKm = neo.estimated_diameter.kilometers.estimated_diameter_max
    const avgDiameterKm = Number(((minKm + maxKm) / 2).toFixed(3))

    const missDistanceKm = parseFloat(
      neo.close_approach_data[0].miss_distance.kilometers
    )

    return {
      name: neo.name,
      avgDiameterKm,
      missDistanceKm,
    }
  })
}
