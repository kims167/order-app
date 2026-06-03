import { ORDER_NEXT_STATUS, ORDER_STATUS } from '../constants/orderStatus.js'
import { calcCartTotal } from './cart.js'

export function getCartQuantityForMenu(cartLines, menuId) {
  return cartLines
    .filter((line) => line.menuId === menuId)
    .reduce((sum, line) => sum + line.quantity, 0)
}

export function getStockForMenu(inventory, menuId) {
  return inventory.find((item) => item.menuId === menuId)?.stock ?? 0
}

export function getRemainingStock(inventory, cartLines, menuId) {
  const stock = getStockForMenu(inventory, menuId)
  return Math.max(0, stock - getCartQuantityForMenu(cartLines, menuId))
}

export function canAddMenuToCart(inventory, cartLines, menuId, quantityToAdd = 1) {
  const stock = getStockForMenu(inventory, menuId)
  const inCart = getCartQuantityForMenu(cartLines, menuId)
  const menuName =
    inventory.find((item) => item.menuId === menuId)?.name ?? '메뉴'

  if (stock <= 0) {
    return { ok: false, error: `${menuName}은(는) 품절입니다.` }
  }

  if (inCart + quantityToAdd > stock) {
    const remaining = Math.max(0, stock - inCart)
    return {
      ok: false,
      error:
        remaining > 0
          ? `${menuName}은(는) 재고가 ${remaining}개 남았습니다.`
          : `${menuName}은(는) 장바구니에 담을 수 있는 수량을 초과했습니다.`,
    }
  }

  return { ok: true }
}

export function validateOrderStock(inventory, cartLines) {
  const totalsByMenu = cartLines.reduce((acc, line) => {
    acc[line.menuId] = (acc[line.menuId] ?? 0) + line.quantity
    return acc
  }, {})

  for (const [menuId, quantity] of Object.entries(totalsByMenu)) {
    const stock = getStockForMenu(inventory, menuId)
    const menuName =
      inventory.find((item) => item.menuId === menuId)?.name ??
      cartLines.find((l) => l.menuId === menuId)?.menuName ??
      '메뉴'

    if (quantity > stock) {
      return { ok: false, error: `${menuName} 재고가 부족합니다.` }
    }
  }

  return { ok: true }
}

export function deductInventory(inventory, cartLines) {
  const totalsByMenu = cartLines.reduce((acc, line) => {
    acc[line.menuId] = (acc[line.menuId] ?? 0) + line.quantity
    return acc
  }, {})

  return inventory.map((item) => {
    const ordered = totalsByMenu[item.menuId]
    if (!ordered) return item
    return { ...item, stock: Math.max(0, item.stock - ordered) }
  })
}

export function createOrderFromCart(cartLines, createId, orderedAt) {
  return {
    id: createId(),
    orderedAt: orderedAt ?? new Date().toISOString(),
    status: ORDER_STATUS.PENDING,
    items: cartLines.map((line) => ({
      menuId: line.menuId,
      menuName: line.menuName,
      selectedOptions: line.selectedOptions,
      quantity: line.quantity,
      lineTotal: line.lineTotal,
    })),
    totalAmount: calcCartTotal(cartLines),
  }
}

export function advanceOrderStatus(orders, orderId) {
  return orders.map((order) => {
    if (order.id !== orderId) return order
    const next = ORDER_NEXT_STATUS[order.status]
    if (!next) return order
    return { ...order, status: next }
  })
}
