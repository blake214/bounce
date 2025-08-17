import axios, { AxiosInstance } from 'axios'
import { config } from './env'

export const nasaClient: AxiosInstance = axios.create({
  baseURL: config.nasa.apiUrl,
  timeout: 5000,
  params: {
    api_key: config.nasa.apiKey,
  },
})
