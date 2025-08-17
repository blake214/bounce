// src/errors/HttpError.ts
export interface IHttpError extends Error {
  statusCode: number
  code?: string
  details?: unknown
}

export class HttpError extends Error implements IHttpError {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
    public details?: unknown
  ) {
    super(message)
    this.name = this.constructor.name
    Error.captureStackTrace?.(this, this.constructor)
  }
}

// Common subclasses
export class BadRequestError extends HttpError {
  constructor(message = 'Bad Request', details?: unknown) {
    super(400, message, 'BAD_REQUEST', details)
  }
}

export class NotFoundError extends HttpError {
  constructor(message = 'Not Found', details?: unknown) {
    super(404, message, 'NOT_FOUND', details)
  }
}

export class InternalServerError extends HttpError {
  constructor(message = 'Internal Server Error', details?: unknown) {
    super(500, message, 'INTERNAL_ERROR', details)
  }
}

export interface ApiErrorResponse {
  success: false
  message: string
  code?: string // short machine-readable code, e.g. "BAD_REQUEST"
  details?: unknown // extra context (validation errors, etc.)
  path: string // request path
  requestId?: string // correlates with logs
  timestamp: string // ISO date
}
