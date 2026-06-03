export function getStockStatus(stock) {
  if (stock <= 0) return 'soldout'
  if (stock < 5) return 'caution'
  return 'normal'
}

export const STOCK_STATUS_LABEL = {
  soldout: '품절',
  caution: '주의',
  normal: '정상',
}
