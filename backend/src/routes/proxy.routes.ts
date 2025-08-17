import { Router } from 'express'
import * as proxyController from '../controllers/proxy.controller'

const router = Router()

// /api/v1/nasa?start_date=2015-09-07&end_date=2015-09-08

/**
 * @openapi
 * /api/v1/nasa:
 *   get:
 *     summary: Get NASA asteroid feed
 *     description: Fetches near-Earth object data from NASA's API within a 7-day window.
 *     parameters:
 *       - in: query
 *         name: start_date
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: Start date in YYYY-MM-DD format
 *       - in: query
 *         name: end_date
 *         schema:
 *           type: string
 *           format: date
 *         required: true
 *         description: End date in YYYY-MM-DD format (must be within 7 days of start)
 *     responses:
 *       200:
 *         description: Successfully retrieved asteroid data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       diameterKm:
 *                         type: number
 *       400:
 *         description: Invalid date range
 *       500:
 *         description: Internal server error
 */
router.get('/nasa', proxyController.getProxiedData)

export default router
