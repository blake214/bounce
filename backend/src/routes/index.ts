import { Router } from 'express'
import proxyRoutes from './proxy.routes'

const router = Router()

router.get('/health', (_req, res) => res.json({ ok: true }))
router.get('/ready', (_req, res) => res.json({ ready: true }))
router.use(proxyRoutes)

export default router
