import { Request, Response, NextFunction } from 'express'
import logger from '../config/logger'
import { ApiErrorResponse, HttpError } from '../errors/httpErrors'

export default function errorHandler(
  err: Error | HttpError,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) {
  const httpError =
    err instanceof HttpError
      ? err
      : new HttpError(500, err.message || 'Internal Server Error')
  const { statusCode, message } = httpError

  const logPayload = {
    requestId: req.requestId,
    path: req.originalUrl,
    method: req.method,
    query: req.query,
    body: req.body,
    statusCode,
    errorName: err.name,
    errorMessage: err.message,
    stack: err.stack,
  }
  if (statusCode >= 500) logger.error(logPayload, 'Internal Server Error')
  else logger.warn(logPayload, 'Client Error')

  // Send sanitized response
  res.status(statusCode).json({
    success: false,
    message,
    code: httpError.code || undefined,
    details: httpError.details || undefined,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  } satisfies ApiErrorResponse)
}
