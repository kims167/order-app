import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { fetchMenus, patchMenuStock } from '../api/menus.js'
import {
  createOrder,
  fetchOrderSummary,
  fetchOrders,
  updateOrderStatus,
} from '../api/orders.js'
import { ORDER_NEXT_STATUS } from '../constants/orderStatus.js'
import {
  canAddMenuToCart,
  getRemainingStock,
  getStockForMenu,
  validateOrderStock,
} from '../utils/storeLogic.js'

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [menus, setMenus] = useState([])
  const [menusStatus, setMenusStatus] = useState('loading')
  const [menusError, setMenusError] = useState(null)
  const [orders, setOrders] = useState([])
  const [summary, setSummary] = useState({
    total: 0,
    pending: 0,
    inPreparation: 0,
    completed: 0,
  })
  const [updatingOrderId, setUpdatingOrderId] = useState(null)

  const inventory = useMemo(
    () =>
      menus.map((menu) => ({
        menuId: menu.id,
        name: menu.name,
        stock: menu.stock ?? 0,
      })),
    [menus],
  )

  const refreshMenus = useCallback(async () => {
    setMenusStatus('loading')
    setMenusError(null)

    try {
      const data = await fetchMenus()
      setMenus(data)
      setMenusStatus('success')
    } catch (error) {
      setMenus([])
      setMenusStatus('error')
      setMenusError(
        error instanceof Error
          ? error.message
          : '메뉴 목록을 불러오지 못했습니다.',
      )
    }
  }, [])

  const refreshOrders = useCallback(async () => {
    try {
      const data = await fetchOrders()
      setOrders(data)
    } catch {
      setOrders([])
    }
  }, [])

  const refreshSummary = useCallback(async () => {
    try {
      const data = await fetchOrderSummary()
      setSummary(data)
    } catch {
      setSummary({
        total: 0,
        pending: 0,
        inPreparation: 0,
        completed: 0,
      })
    }
  }, [])

  const refreshAdminData = useCallback(async () => {
    await Promise.all([refreshOrders(), refreshSummary()])
  }, [refreshOrders, refreshSummary])

  useEffect(() => {
    refreshMenus()
    refreshOrders()
    refreshSummary()
  }, [refreshMenus, refreshOrders, refreshSummary])

  const getStock = useCallback(
    (menuId) => getStockForMenu(inventory, menuId),
    [inventory],
  )

  const isMenuAvailable = useCallback(
    (menuId, cartLines = []) =>
      getRemainingStock(inventory, cartLines, menuId) > 0,
    [inventory],
  )

  const canAddToCart = useCallback(
    (menuId, cartLines, quantityToAdd = 1) =>
      canAddMenuToCart(inventory, cartLines, menuId, quantityToAdd),
    [inventory],
  )

  const adjustStock = useCallback(
    async (menuId, delta) => {
      await patchMenuStock(menuId, { delta })
      await refreshMenus()
    },
    [refreshMenus],
  )

  const placeOrder = useCallback(
    async (cartLines) => {
      const validation = validateOrderStock(inventory, cartLines)
      if (!validation.ok) return validation

      try {
        const order = await createOrder(cartLines)
        await Promise.all([refreshMenus(), refreshOrders(), refreshSummary()])
        return { ok: true, order }
      } catch (error) {
        return {
          ok: false,
          error:
            error instanceof Error
              ? error.message
              : '주문에 실패했습니다. 다시 시도해 주세요.',
        }
      }
    },
    [inventory, refreshMenus, refreshOrders, refreshSummary],
  )

  const advanceOrderStatus = useCallback(
    async (orderId) => {
      if (updatingOrderId) return

      const order = orders.find((item) => item.id === orderId)
      const nextStatus = order ? ORDER_NEXT_STATUS[order.status] : null
      if (!nextStatus) return

      setUpdatingOrderId(orderId)

      try {
        await updateOrderStatus(orderId, nextStatus)
        await refreshAdminData()
      } finally {
        setUpdatingOrderId(null)
      }
    },
    [orders, updatingOrderId, refreshAdminData],
  )

  const displayOrders = useMemo(
    () =>
      [...orders].sort(
        (a, b) => new Date(b.orderedAt) - new Date(a.orderedAt),
      ),
    [orders],
  )

  const value = useMemo(
    () => ({
      menus,
      menusStatus,
      menusError,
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
      refreshMenus,
      refreshAdminData,
    }),
    [
      menus,
      menusStatus,
      menusError,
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
      refreshMenus,
      refreshAdminData,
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
