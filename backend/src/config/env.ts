import dotenv from 'dotenv'
import { cleanEnv, str, num } from 'envalid'

dotenv.config()

const env = cleanEnv(process.env, {
  NODE_ENV: str({
    choices: ['development', 'test', 'production'],
    default: 'development',
  }),
  PORT: num({ default: 3000 }),

  // NASA API
  NASA_API_URL: str({ default: 'https://api.nasa.gov/neo/rest/v1' }),
  NASA_API_KEY: str({
    default: process.env.NODE_ENV === 'production' ? undefined : 'DEMO_KEY',
  }),

  // Logging
  LOG_LEVEL: str({
    choices: ['error', 'warn', 'info', 'debug'],
    default: 'info',
  }),
})

export const config: AppConfig = {
  nodeEnv: env.NODE_ENV,
  port: env.PORT,
  nasa: {
    apiUrl: env.NASA_API_URL,
    apiKey: env.NASA_API_KEY,
  },
  logLevel: env.LOG_LEVEL,
}
