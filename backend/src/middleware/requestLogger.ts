import { Request, Response, NextFunction } from 'express'
import logger from '../config/logger'

export default function requestLogger(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const start = process.hrtime.bigint()

  let logged = false

  const logRequest = (event: 'finish' | 'close') => {
    if (logged) return
    logged = true

    const durationMs = Number(process.hrtime.bigint() - start) / 1_000_000
    logger.info(
      {
        event,
        requestId: req.requestId,
        method: req.method,
        url: req.originalUrl,
        statusCode: res.statusCode,
        duration: `${durationMs.toFixed(2)}ms`,
        userAgent: req.get('user-agent'),
        ip: req.ip,
      },
      'HTTP request log'
    )
  }

  res.on('finish', () => logRequest('finish'))
  res.on('close', () => logRequest('close'))

  next()
}
