type AsteroidInfo = {
  name: string
  avgDiameterKm: number
  missDistanceKm: number
}

type NasaFeedParams = {
  start_date: string
  end_date: string
}

type AppConfig = {
  nodeEnv: 'development' | 'test' | 'production'
  port: number
  nasa: {
    apiUrl: string
    apiKey: string
  }
  logLevel: 'error' | 'warn' | 'info' | 'debug'
}
