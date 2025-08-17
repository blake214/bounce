import http from 'http'
import app from './app'
import { config } from './config/env'
import logger from './config/logger'

// Create HTTP server
const server = http.createServer(app)

// Start server
server.listen(config.port, () => {
  logger.info(`Server running on port ${config.port} in ${config.nodeEnv} mode`)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: unknown) => {
  logger.error(reason, 'Unhandled Promise Rejection:')
  shutdown(1)
})

// Handle uncaught exceptions
process.on('uncaughtException', (err: Error) => {
  logger.error(err, 'Uncaught Exception:')
  shutdown(1)
})

// Graceful shutdown handler
function shutdown(exitCode: number) {
  logger.info('Shutting down gracefully...')
  server.close(() => {
    logger.info('HTTP server closed')
    process.exit(exitCode)
  })

  // Force shutdown if not closed in time
  setTimeout(() => {
    logger.error('Forcing shutdown after timeout')
    process.exit(exitCode)
  }, 10000).unref()
}

// Handle termination signals
process.on('SIGTERM', () => {
  logger.info('SIGTERM signal received')
  shutdown(0)
})
process.on('SIGINT', () => {
  logger.info('SIGINT signal received')
  shutdown(0)
})
