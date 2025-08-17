import pino from 'pino'
import { config } from './env'

const isDev = config.nodeEnv !== 'production'

const logger = pino(
  isDev
    ? {
        transport: {
          target: 'pino-pretty',
          options: { colorize: true },
        },
      }
    : undefined // use default in production (no transport)
)

export default logger
