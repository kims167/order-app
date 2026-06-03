import { describe, expect, it } from 'vitest'
import {
  addCartLine,
  calcCartTotal,
  decreaseCartLine,
  getLineKey,
} from './cart.js'

const baseLine = {
  menuId: 'americano-ice',
  menuName: '아메리카노(ICE)',
  basePrice: 4000,
  selectedOptions: [{ id: 'shot', name: '샷 추가', extraPrice: 500 }],
  unitPrice: 4500,
  quantity: 1,
  lineTotal: 4500,
}

describe('cart utils', () => {
  it('merges identical menu and options', () => {
    const lines = addCartLine([], baseLine)
    const merged = addCartLine(lines, { ...baseLine, quantity: 1, lineTotal: 4500 })
    expect(merged).toHaveLength(1)
    expect(merged[0].quantity).toBe(2)
    expect(merged[0].lineTotal).toBe(9000)
  })

  it('decreases quantity and removes at zero', () => {
    const lines = addCartLine([], baseLine)
    const doubled = addCartLine(lines, { ...baseLine, quantity: 1, lineTotal: 4500 })
    const key = getLineKey(baseLine)

    const once = decreaseCartLine(doubled, key)
    expect(once[0].quantity).toBe(1)

    const removed = decreaseCartLine(once, key)
    expect(removed).toHaveLength(0)
  })

  it('calculates cart total', () => {
    const total = calcCartTotal([
      { ...baseLine, lineTotal: 4500 },
      {
        ...baseLine,
        menuId: 'cafe-latte',
        unitPrice: 5000,
        lineTotal: 5000,
      },
    ])
    expect(total).toBe(9500)
  })
})
