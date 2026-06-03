import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { INITIAL_INVENTORY } from '../data/inventory.js'
import { calcOrderSummary } from '../utils/order.js'
import {
  advanceOrderStatus as advanceOrderStatusPure,
  canAddMenuToCart,
  createOrderFromCart,
  deductInventory,
  getRemainingStock,
  getStockForMenu,
  validateOrderStock,
} from '../utils/storeLogic.js'
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage.js'

const StoreContext = createContext(null)

function createOrderId() {
  return `order-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function mergeInventoryWithMenus(saved) {
  if (!Array.isArray(saved)) return INITIAL_INVENTORY

  return INITIAL_INVENTORY.map((initial) => {
    const found = saved.find((item) => item.menuId === initial.menuId)
    if (!found) return initial
    return {
      ...initial,
      name: initial.name,
      stock: Math.max(0, Number(found.stock) || 0),
    }
  })
}

export function StoreProvider({ children }) {
  const [inventory, setInventory] = useState(() =>
    mergeInventoryWithMenus(loadFromStorage(STORAGE_KEYS.inventory, null)),
  )
  const [orders, setOrders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.orders, []),
  )
  const [updatingOrderId, setUpdatingOrderId] = useState(null)

  const summary = useMemo(() => calcOrderSummary(orders), [orders])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.inventory, inventory)
  }, [inventory])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.orders, orders)
  }, [orders])

  const getStock = useCallback(
    (menuId) => getStockForMenu(inventory, menuId),
    [inventory],
  )

  const isMenuAvailable = useCallback(
    (menuId, cartLines = []) => getRemainingStock(inventory, cartLines, menuId) > 0,
    [inventory],
  )

  const canAddToCart = useCallback(
    (menuId, cartLines, quantityToAdd = 1) =>
      canAddMenuToCart(inventory, cartLines, menuId, quantityToAdd),
    [inventory],
  )

  const adjustStock = useCallback((menuId, delta) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.menuId !== menuId) return item
        return { ...item, stock: Math.max(0, item.stock + delta) }
      }),
    )
  }, [])

  const placeOrder = useCallback(
    (cartLines) => {
      const validation = validateOrderStock(inventory, cartLines)
      if (!validation.ok) return validation

      setInventory((prev) => deductInventory(prev, cartLines))

      const order = createOrderFromCart(cartLines, createOrderId)

      setOrders((prev) => [order, ...prev])
      return { ok: true, order }
    },
    [inventory],
  )

  const advanceOrderStatus = useCallback(async (orderId) => {
    if (updatingOrderId) return

    setUpdatingOrderId(orderId)

    try {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setOrders((prev) => advanceOrderStatusPure(prev, orderId))
    } finally {
      setUpdatingOrderId(null)
    }
  }, [updatingOrderId])

  const displayOrders = useMemo(
    () =>
      [...orders].sort(
        (a, b) => new Date(b.orderedAt) - new Date(a.orderedAt),
      ),
    [orders],
  )

  const value = useMemo(
    () => ({
      inventory,
      orders,
      displayOrders,
      summary,
      updatingOrderId,
      getStock,
      isMenuAvailable,
      canAddToCart,
      adjustStock,
      placeOrder,
      advanceOrderStatus,
    }),
    [
      inventory,
      orders,
      displayOrders,
      summary,
      updatingOrderId,
      getStock,
      isMenuAvailable,
      canAddToCart,
      adjustStock,
      placeOrder,
      advanceOrderStatus,
    ],
  )

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  )
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return context
}
