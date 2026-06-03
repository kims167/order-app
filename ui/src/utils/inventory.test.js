import { describe, expect, it } from 'vitest'
import { getStockStatus, STOCK_STATUS_LABEL } from './inventory.js'

describe('inventory utils', () => {
  it('returns correct stock status', () => {
    expect(getStockStatus(10)).toBe('normal')
    expect(getStockStatus(4)).toBe('caution')
    expect(getStockStatus(0)).toBe('soldout')
  })

  it('has korean labels', () => {
    expect(STOCK_STATUS_LABEL.normal).toBe('정상')
    expect(STOCK_STATUS_LABEL.caution).toBe('주의')
    expect(STOCK_STATUS_LABEL.soldout).toBe('품절')
  })
})
