import { Router } from 'express'
import { query } from '../db/index.js'

const router = Router()

router.get('/health', async (req, res, next) => {
  try {
    const result = await query('SELECT NOW() AS now')
    res.json({
      data: {
        status: 'ok',
        service: 'order-app-server',
        database: 'connected',
        timestamp: result.rows[0].now,
      },
    })
  } catch (err) {
    next(err)
  }
})

export default router
