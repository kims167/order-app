import { Router } from 'express'
import { getMenus, updateMenuStock } from '../services/menuService.js'
import { asyncHandler } from '../utils/httpError.js'

const router = Router()

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const includeStock = req.query.include_stock !== 'false'
    const data = await getMenus({ includeStock })
    res.json({ data })
  }),
)

router.patch(
  '/:menuId/stock',
  asyncHandler(async (req, res) => {
    const data = await updateMenuStock(req.params.menuId, req.body ?? {})
    res.json({ data })
  }),
)

export default router
