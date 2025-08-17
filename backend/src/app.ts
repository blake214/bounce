import express, { Application, Request, Response } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import routes from './routes'
import { config } from './config/env'
import errorHandler from './middleware/errorHandler'
import requestLogger from './middleware/requestLogger'
import { requestId } from './middleware/requestId'
import { ApiErrorResponse } from './errors/httpErrors'
import path from 'path'

const app: Application = express()

// Security HTTP headers
app.use(helmet({ contentSecurityPolicy: false }))

// CORS
app.use(cors({ origin: '*', credentials: true }))

// Body parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Telemetry
app.use(requestId)
app.use(requestLogger)

// API routes
app.use('/api/v1', routes)

// Serve static frontend
const frontendPath =
  config.nodeEnv === 'production'
    ? path.join(__dirname, '../frontend-dist')
    : path.join(__dirname, '../../frontend/dist')
app.use(express.static(frontendPath))

// For any non-API routes, serve index.html
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'))
})

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Not Found',
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  } satisfies ApiErrorResponse)
})

// Global error handler
app.use(errorHandler)

export default app
