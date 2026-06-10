import { pool } from '../db/index.js'
import { HttpError } from '../utils/httpError.js'

const ALLOWED_TRANSITIONS = {
  PENDING: 'IN_PREPARATION',
  IN_PREPARATION: 'COMPLETED',
}

function mapOrderItemRow(row, options) {
  return {
    menuName: row.menu_name,
    quantity: row.quantity,
    lineTotal: row.line_total,
    options: options.map((option) => ({
      id: option.option_id,
      name: option.option_name,
      extraPrice: option.extra_price,
    })),
  }
}

async function fetchOrderItems(orderIds) {
  if (orderIds.length === 0) return new Map()

  const itemsResult = await pool.query(
    `SELECT id, order_id, menu_name, quantity, line_total
     FROM order_items
     WHERE order_id = ANY($1::int[])
     ORDER BY id`,
    [orderIds],
  )

  const itemIds = itemsResult.rows.map((row) => row.id)
  const optionsByItem = new Map()

  if (itemIds.length > 0) {
    const optionsResult = await pool.query(
      `SELECT order_item_id, option_id, option_name, extra_price
       FROM order_item_options
       WHERE order_item_id = ANY($1::int[])
       ORDER BY id`,
      [itemIds],
    )

    for (const option of optionsResult.rows) {
      if (!optionsByItem.has(option.order_item_id)) {
        optionsByItem.set(option.order_item_id, [])
      }
      optionsByItem.get(option.order_item_id).push(option)
    }
  }

  const itemsByOrder = new Map()
  for (const row of itemsResult.rows) {
    if (!itemsByOrder.has(row.order_id)) {
      itemsByOrder.set(row.order_id, [])
    }
    itemsByOrder.get(row.order_id).push(
      mapOrderItemRow(row, optionsByItem.get(row.id) ?? []),
    )
  }

  return itemsByOrder
}

function mapOrderRow(row, items) {
  return {
    id: row.id,
    orderedAt: row.ordered_at,
    status: row.status,
    totalAmount: row.total_amount,
    items,
  }
}

export async function getOrderSummary() {
  const result = await pool.query(
    `SELECT
       COUNT(*)::int AS total,
       COUNT(*) FILTER (WHERE status = 'PENDING')::int AS pending,
       COUNT(*) FILTER (WHERE status = 'IN_PREPARATION')::int AS in_preparation,
       COUNT(*) FILTER (WHERE status = 'COMPLETED')::int AS completed
     FROM orders`,
  )

  const row = result.rows[0]
  return {
    total: row.total,
    pending: row.pending,
    inPreparation: row.in_preparation,
    completed: row.completed,
  }
}

export async function getOrders({ status, limit = 50, offset = 0 } = {}) {
  const values = []
  let whereClause = ''

  if (status) {
    values.push(status)
    whereClause = `WHERE status = $${values.length}`
  }

  values.push(limit, offset)

  const result = await pool.query(
    `SELECT id, ordered_at, status, total_amount
     FROM orders
     ${whereClause}
     ORDER BY ordered_at DESC
     LIMIT $${values.length - 1} OFFSET $${values.length}`,
    values,
  )

  const orderIds = result.rows.map((row) => row.id)
  const itemsByOrder = await fetchOrderItems(orderIds)

  return result.rows.map((row) =>
    mapOrderRow(row, itemsByOrder.get(row.id) ?? []),
  )
}

export async function getOrderById(orderId) {
  const id = Number(orderId)
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, '유효하지 않은 orderId입니다.')
  }

  const result = await pool.query(
    `SELECT id, ordered_at, status, total_amount
     FROM orders
     WHERE id = $1`,
    [id],
  )

  if (result.rowCount === 0) {
    throw new HttpError(404, '주문을 찾을 수 없습니다.')
  }

  const itemsByOrder = await fetchOrderItems([id])
  return mapOrderRow(result.rows[0], itemsByOrder.get(id) ?? [])
}

function normalizeItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new HttpError(400, '주문 항목(items)이 필요합니다.')
  }

  return items.map((item) => {
    const menuId = Number(item.menuId)
    const quantity = Number(item.quantity)
    const optionIds = Array.isArray(item.optionIds)
      ? item.optionIds.map((optionId) => Number(optionId))
      : []

    if (!Number.isInteger(menuId) || menuId <= 0) {
      throw new HttpError(400, '유효하지 않은 menuId입니다.')
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new HttpError(400, '수량은 1 이상이어야 합니다.')
    }

    if (optionIds.some((optionId) => !Number.isInteger(optionId) || optionId <= 0)) {
      throw new HttpError(400, '유효하지 않은 optionId입니다.')
    }

    return { menuId, quantity, optionIds }
  })
}

export async function createOrder(itemsInput) {
  const items = normalizeItems(itemsInput)
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const quantitiesByMenu = items.reduce((acc, item) => {
      acc[item.menuId] = (acc[item.menuId] ?? 0) + item.quantity
      return acc
    }, {})

    const menuIds = Object.keys(quantitiesByMenu).map(Number)
    const menuResult = await client.query(
      `SELECT id, name, price, stock
       FROM menus
       WHERE id = ANY($1::int[]) AND is_active = TRUE
       FOR UPDATE`,
      [menuIds],
    )

    if (menuResult.rowCount !== menuIds.length) {
      throw new HttpError(404, '존재하지 않는 메뉴가 포함되어 있습니다.')
    }

    const menusById = new Map(menuResult.rows.map((row) => [row.id, row]))

    for (const [menuId, quantity] of Object.entries(quantitiesByMenu)) {
      const menu = menusById.get(Number(menuId))
      if (quantity > menu.stock) {
        throw new HttpError(409, `${menu.name} 재고가 부족합니다.`)
      }
    }

    const optionResult = await client.query(
      `SELECT mo.menu_id, o.id, o.name, o.extra_price
       FROM menu_options mo
       INNER JOIN options o ON o.id = mo.option_id
       WHERE mo.menu_id = ANY($1::int[])`,
      [menuIds],
    )

    const optionsByMenu = optionResult.rows.reduce((acc, row) => {
      if (!acc[row.menu_id]) acc[row.menu_id] = new Map()
      acc[row.menu_id].set(row.id, row)
      return acc
    }, {})

    const preparedItems = []
    let totalAmount = 0

    for (const item of items) {
      const menu = menusById.get(item.menuId)
      const menuOptions = optionsByMenu[item.menuId] ?? new Map()

      const selectedOptions = []
      for (const optionId of item.optionIds) {
        const option = menuOptions.get(optionId)
        if (!option) {
          throw new HttpError(404, '메뉴에 연결되지 않은 옵션이 포함되어 있습니다.')
        }
        selectedOptions.push(option)
      }

      const unitPrice =
        menu.price +
        selectedOptions.reduce((sum, option) => sum + option.extra_price, 0)
      const lineTotal = unitPrice * item.quantity
      totalAmount += lineTotal

      preparedItems.push({
        menuId: menu.id,
        menuName: menu.name,
        quantity: item.quantity,
        unitPrice,
        lineTotal,
        selectedOptions,
      })
    }

    const orderResult = await client.query(
      `INSERT INTO orders (status, total_amount)
       VALUES ('PENDING', $1)
       RETURNING id, ordered_at, status, total_amount`,
      [totalAmount],
    )

    const order = orderResult.rows[0]
    const responseItems = []

    for (const item of preparedItems) {
      const itemResult = await client.query(
        `INSERT INTO order_items (order_id, menu_id, menu_name, quantity, unit_price, line_total)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id`,
        [
          order.id,
          item.menuId,
          item.menuName,
          item.quantity,
          item.unitPrice,
          item.lineTotal,
        ],
      )

      const orderItemId = itemResult.rows[0].id
      const responseOptions = []

      for (const option of item.selectedOptions) {
        await client.query(
          `INSERT INTO order_item_options (order_item_id, option_id, option_name, extra_price)
           VALUES ($1, $2, $3, $4)`,
          [orderItemId, option.id, option.name, option.extra_price],
        )
        responseOptions.push({
          id: option.id,
          name: option.name,
          extraPrice: option.extra_price,
        })
      }

      responseItems.push({
        menuName: item.menuName,
        quantity: item.quantity,
        lineTotal: item.lineTotal,
        options: responseOptions,
      })
    }

    for (const [menuId, quantity] of Object.entries(quantitiesByMenu)) {
      await client.query(
        `UPDATE menus
         SET stock = stock - $2, updated_at = NOW()
         WHERE id = $1`,
        [Number(menuId), quantity],
      )
    }

    await client.query('COMMIT')

    return {
      id: order.id,
      orderedAt: order.ordered_at,
      status: order.status,
      totalAmount: order.total_amount,
      items: responseItems,
    }
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

export async function updateOrderStatus(orderId, status) {
  const id = Number(orderId)
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, '유효하지 않은 orderId입니다.')
  }

  if (!status || typeof status !== 'string') {
    throw new HttpError(400, 'status가 필요합니다.')
  }

  const currentResult = await pool.query(
    `SELECT id, status FROM orders WHERE id = $1`,
    [id],
  )

  if (currentResult.rowCount === 0) {
    throw new HttpError(404, '주문을 찾을 수 없습니다.')
  }

  const currentStatus = currentResult.rows[0].status
  const expectedNext = ALLOWED_TRANSITIONS[currentStatus]

  if (expectedNext !== status) {
    throw new HttpError(400, '허용되지 않는 상태 변경입니다.')
  }

  await pool.query(
    `UPDATE orders SET status = $2, updated_at = NOW() WHERE id = $1`,
    [id, status],
  )

  return getOrderById(id)
}
