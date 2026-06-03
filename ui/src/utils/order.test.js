import { describe, expect, it } from 'vitest'
import { ORDER_STATUS } from '../constants/orderStatus.js'
import { calcOrderSummary } from './order.js'

describe('order utils', () => {
  it('summarizes order counts by status', () => {
    const summary = calcOrderSummary([
      { status: ORDER_STATUS.PENDING },
      { status: ORDER_STATUS.PENDING },
      { status: ORDER_STATUS.IN_PREPARATION },
      { status: ORDER_STATUS.COMPLETED },
    ])

    expect(summary).toEqual({
      total: 4,
      pending: 2,
      inPreparation: 1,
      completed: 1,
    })
  })
})
