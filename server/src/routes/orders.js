import { Router } from 'express'
import {
  createOrder,
  getOrderById,
  getOrders,
  getOrderSummary,
  updateOrderStatus,
} from '../services/orderService.js'
import { asyncHandler } from '../utils/httpError.js'

const router = Router()

router.get(
  '/summary',
  asyncHandler(async (req, res) => {
    const data = await getOrderSummary()
    res.json({ data })
  }),
)

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { status, limit, offset } = req.query
    const data = await getOrders({
      status,
      limit: limit ? Number(limit) : undefined,
      offset: offset ? Number(offset) : undefined,
    })
    res.json({ data })
  }),
)

router.post(
  '/',
  asyncHandler(async (req, res) => {
    const data = await createOrder(req.body?.items)
    res.status(201).json({ data })
  }),
)

router.get(
  '/:orderId',
  asyncHandler(async (req, res) => {
    const data = await getOrderById(req.params.orderId)
    res.json({ data })
  }),
)

router.patch(
  '/:orderId/status',
  asyncHandler(async (req, res) => {
    const data = await updateOrderStatus(req.params.orderId, req.body?.status)
    res.json({ data })
  }),
)

export default router
