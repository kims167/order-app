import { formatLineLabel } from './cart.js'
import { ORDER_STATUS } from '../constants/orderStatus.js'

export function formatOrderDateTime(isoString) {
  const date = new Date(isoString)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  return `${month}월 ${day}일 ${hours}:${minutes}`
}

export function formatOrderItemLine(item) {
  const label = formatLineLabel(item.menuName, item.selectedOptions ?? [])
  return `${label} x ${item.quantity}`
}

export function calcOrderSummary(orders) {
  const active = orders.filter((o) => o.status !== 'CANCELLED')
  return {
    total: active.length,
    pending: active.filter((o) => o.status === ORDER_STATUS.PENDING).length,
    inPreparation: active.filter((o) => o.status === ORDER_STATUS.IN_PREPARATION)
      .length,
    completed: active.filter((o) => o.status === ORDER_STATUS.COMPLETED).length,
  }
}
