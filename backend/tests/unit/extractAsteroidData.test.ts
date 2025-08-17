// tests/unit/extractAsteroidData.test.ts
import { extractAsteroidData } from '../../src/utils/extractAsteroidData'

describe('extractAsteroidData', () => {
  const mockFeed = {
    near_earth_objects: {
      '2025-08-14': [
        {
          name: 'Test NEO',
          estimated_diameter: {
            kilometers: {
              estimated_diameter_min: 0.1,
              estimated_diameter_max: 0.2,
            },
          },
          close_approach_data: [{ miss_distance: { kilometers: '12345.67' } }],
        },
      ],
    },
  }

  it('should extract asteroid name, avg diameter, and miss distance', () => {
    const result = extractAsteroidData(mockFeed, '2025-08-14')
    expect(result).toHaveLength(1)
    expect(result[0]).toEqual({
      name: 'Test NEO',
      avgDiameterKm: 0.15,
      missDistanceKm: 12345.67,
    })
  })

  it('should return empty array if date has no asteroids', () => {
    const result = extractAsteroidData(mockFeed, '2025-08-15')
    expect(result).toEqual([])
  })
})
