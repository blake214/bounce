import { fetchNasaApi } from '../../src/services/proxy.service'
import { NasaFeedResponse, NasaHttpClient } from '../../src/types/nasa'

describe('fetchNasaApi', () => {
  it('calls NASA API with correct params', async () => {
    const mockData: NasaFeedResponse = {
      element_count: 1,
      near_earth_objects: {},
    }

    const mockClient: NasaHttpClient = {
      get: jest.fn().mockResolvedValue({ data: mockData }),
    }

    const result = await fetchNasaApi(mockClient, {
      start_date: '2025-08-14',
      end_date: '2025-08-14',
    })

    expect(mockClient.get).toHaveBeenCalledWith('/feed', {
      params: {
        start_date: '2025-08-14',
        end_date: '2025-08-14',
      },
    })

    expect(result).toEqual(mockData)
  })
})
