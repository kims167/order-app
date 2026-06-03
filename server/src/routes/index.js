import { Router } from 'express'
import healthRouter from './health.js'

const router = Router()

router.use(healthRouter)

// PRD 12.4 API — 이후 단계에서 연결
// router.use('/menus', menusRouter)
// router.use('/orders', ordersRouter)

export default router
