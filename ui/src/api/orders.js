import { apiRequest } from './client.js'

export function mapOrderFromApi(order) {
  return {
    id: order.id,
    orderedAt: order.orderedAt,
    status: order.status,
    totalAmount: order.totalAmount,
    items: (order.items ?? []).map((item) => ({
      menuName: item.menuName,
      selectedOptions: (item.options ?? []).map((option) => ({
        id: option.id,
        name: option.name,
        extraPrice: option.extraPrice,
      })),
      quantity: item.quantity,
      lineTotal: item.lineTotal,
    })),
  }
}

export async function fetchOrders(params = {}) {
  const search = new URLSearchParams()
  if (params.status) search.set('status', params.status)
  if (params.limit) search.set('limit', String(params.limit))
  if (params.offset) search.set('offset', String(params.offset))

  const query = search.toString()
  const data = await apiRequest(`/orders${query ? `?${query}` : ''}`)
  return data.map(mapOrderFromApi)
}

export async function fetchOrderSummary() {
  return apiRequest('/orders/summary')
}

export async function createOrder(cartLines) {
  const data = await apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify({
      items: cartLines.map((line) => ({
        menuId: line.menuId,
        quantity: line.quantity,
        optionIds: line.selectedOptions.map((option) => option.id),
      })),
    }),
  })
  return mapOrderFromApi(data)
}

export async function updateOrderStatus(orderId, status) {
  const data = await apiRequest(`/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  })
  return mapOrderFromApi(data)
}
