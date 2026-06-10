import { Router } from 'express'
import healthRouter from './health.js'
import menusRouter from './menus.js'
import ordersRouter from './orders.js'

const router = Router()

router.use(healthRouter)
router.use('/menus', menusRouter)
router.use('/orders', ordersRouter)

export default router
