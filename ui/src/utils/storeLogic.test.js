import { describe, expect, it } from 'vitest'
import { ORDER_STATUS } from '../constants/orderStatus.js'
import {
  advanceOrderStatus,
  canAddMenuToCart,
  deductInventory,
  getRemainingStock,
  validateOrderStock,
} from './storeLogic.js'

const inventory = [
  { menuId: 'americano-ice', name: '아메리카노(ICE)', stock: 2 },
  { menuId: 'cafe-latte', name: '카페라떼', stock: 5 },
]

describe('storeLogic', () => {
  it('blocks add when stock exceeded in cart', () => {
    const cartLines = [
      {
        menuId: 'americano-ice',
        menuName: '아메리카노(ICE)',
        quantity: 2,
      },
    ]

    expect(canAddMenuToCart(inventory, cartLines, 'americano-ice', 1).ok).toBe(
      false,
    )
    expect(getRemainingStock(inventory, cartLines, 'americano-ice')).toBe(0)
  })

  it('allows add when stock remains', () => {
    const result = canAddMenuToCart(inventory, [], 'cafe-latte', 1)
    expect(result.ok).toBe(true)
  })

  it('validates order stock with numeric menu ids', () => {
    const numericInventory = [{ menuId: 1, name: '아메리카노(ICE)', stock: 5 }]
    const cartLines = [{ menuId: 1, menuName: '아메리카노(ICE)', quantity: 1 }]

    expect(validateOrderStock(numericInventory, cartLines).ok).toBe(true)
  })

  it('validates order stock totals by menu', () => {
    const cartLines = [
      { menuId: 'americano-ice', menuName: '아메리카노(ICE)', quantity: 1 },
      { menuId: 'americano-ice', menuName: '아메리카노(ICE)', quantity: 2 },
    ]

    expect(validateOrderStock(inventory, cartLines).ok).toBe(false)
  })

  it('deducts inventory on order', () => {
    const cartLines = [
      { menuId: 'cafe-latte', menuName: '카페라떼', quantity: 3 },
    ]
    const next = deductInventory(inventory, cartLines)
    expect(next.find((i) => i.menuId === 'cafe-latte').stock).toBe(2)
  })

  it('advances order status', () => {
    const orders = [{ id: '1', status: ORDER_STATUS.PENDING }]
    const next = advanceOrderStatus(orders, '1')
    expect(next[0].status).toBe(ORDER_STATUS.IN_PREPARATION)
  })
})
