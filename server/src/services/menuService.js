import { query } from '../db/index.js'
import { HttpError } from '../utils/httpError.js'

function mapMenuRow(row, options) {
  const stock = row.stock
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: row.price,
    imageUrl: row.image_url,
    stock,
    isSoldOut: stock <= 0,
    options: options.map((option) => ({
      id: option.id,
      name: option.name,
      extraPrice: option.extra_price,
    })),
  }
}

export async function getMenus({ includeStock = true } = {}) {
  const menuResult = await query(
    `SELECT id, name, description, price, image_url, stock
     FROM menus
     WHERE is_active = TRUE
     ORDER BY id`,
  )

  const optionResult = await query(
    `SELECT mo.menu_id, o.id, o.name, o.extra_price
     FROM menu_options mo
     INNER JOIN options o ON o.id = mo.option_id
     ORDER BY o.id`,
  )

  const optionsByMenu = optionResult.rows.reduce((acc, row) => {
    if (!acc[row.menu_id]) acc[row.menu_id] = []
    acc[row.menu_id].push(row)
    return acc
  }, {})

  return menuResult.rows.map((row) => {
    const menu = mapMenuRow(row, optionsByMenu[row.id] ?? [])
    if (!includeStock) {
      delete menu.stock
      delete menu.isSoldOut
    }
    return menu
  })
}

export async function updateMenuStock(menuId, { delta, stock }) {
  const id = Number(menuId)
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, '유효하지 않은 menuId입니다.')
  }

  if (delta !== undefined && stock !== undefined) {
    throw new HttpError(400, 'delta와 stock은 동시에 보낼 수 없습니다.')
  }

  if (delta !== undefined) {
    const deltaValue = Number(delta)
    if (!Number.isInteger(deltaValue)) {
      throw new HttpError(400, 'delta는 정수여야 합니다.')
    }

    const result = await query(
      `UPDATE menus
       SET stock = stock + $2, updated_at = NOW()
       WHERE id = $1 AND is_active = TRUE AND stock + $2 >= 0
       RETURNING id, name, stock`,
      [id, deltaValue],
    )

    if (result.rowCount === 0) {
      const exists = await query(
        'SELECT id FROM menus WHERE id = $1 AND is_active = TRUE',
        [id],
      )
      if (exists.rowCount === 0) {
        throw new HttpError(404, '메뉴를 찾을 수 없습니다.')
      }
      throw new HttpError(400, '재고는 0 미만이 될 수 없습니다.')
    }

    const row = result.rows[0]
    return {
      id: row.id,
      name: row.name,
      stock: row.stock,
      isSoldOut: row.stock <= 0,
    }
  }

  if (stock !== undefined) {
    const stockValue = Number(stock)
    if (!Number.isInteger(stockValue) || stockValue < 0) {
      throw new HttpError(400, 'stock은 0 이상의 정수여야 합니다.')
    }

    const result = await query(
      `UPDATE menus
       SET stock = $2, updated_at = NOW()
       WHERE id = $1 AND is_active = TRUE
       RETURNING id, name, stock`,
      [id, stockValue],
    )

    if (result.rowCount === 0) {
      throw new HttpError(404, '메뉴를 찾을 수 없습니다.')
    }

    const row = result.rows[0]
    return {
      id: row.id,
      name: row.name,
      stock: row.stock,
      isSoldOut: row.stock <= 0,
    }
  }

  throw new HttpError(400, 'delta 또는 stock이 필요합니다.')
}
