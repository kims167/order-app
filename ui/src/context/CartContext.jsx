import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { useStore } from './StoreContext.jsx'
import {
  addCartLine,
  calcCartTotal,
  calcLineTotal,
  calcUnitPrice,
  decreaseCartLine,
  getLineKey,
  removeCartLine,
} from '../utils/cart.js'
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from '../utils/storage.js'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { placeOrder, canAddToCart } = useStore()
  const [lines, setLines] = useState(() =>
    loadFromStorage(STORAGE_KEYS.cart, []),
  )
  const [orderMessage, setOrderMessage] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalAmount = useMemo(() => calcCartTotal(lines), [lines])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.cart, lines)
  }, [lines])

  const addToCart = useCallback(
    (menu, selectedOptions) => {
      const check = canAddToCart(menu.id, lines, 1)
      if (!check.ok) {
        return check
      }

      const unitPrice = calcUnitPrice(menu.basePrice, selectedOptions)
      const quantity = 1
      const lineTotal = calcLineTotal(unitPrice, quantity)

      setLines((prev) =>
        addCartLine(prev, {
          menuId: menu.id,
          menuName: menu.name,
          basePrice: menu.basePrice,
          selectedOptions,
          unitPrice,
          quantity,
          lineTotal,
        }),
      )
      setOrderMessage(null)
      return { ok: true }
    },
    [canAddToCart, lines],
  )

  const decreaseQuantity = useCallback((lineKey) => {
    setLines((prev) => decreaseCartLine(prev, lineKey))
    setOrderMessage(null)
  }, [])

  const removeItem = useCallback((lineKey) => {
    setLines((prev) => removeCartLine(prev, lineKey))
    setOrderMessage(null)
  }, [])

  const submitOrder = useCallback(async () => {
    if (lines.length === 0 || isSubmitting) return

    setIsSubmitting(true)
    setOrderMessage(null)

    try {
      await new Promise((resolve) => setTimeout(resolve, 300))
      const result = placeOrder(lines)

      if (!result.ok) {
        setOrderMessage(result.error)
        return
      }

      setLines([])
      setOrderMessage('주문이 접수되었습니다.')
    } catch {
      setOrderMessage('주문에 실패했습니다. 다시 시도해 주세요.')
    } finally {
      setIsSubmitting(false)
    }
  }, [lines, isSubmitting, placeOrder])

  const value = useMemo(
    () => ({
      lines,
      totalAmount,
      orderMessage,
      isSubmitting,
      addToCart,
      decreaseQuantity,
      removeItem,
      submitOrder,
      getLineKey,
      clearOrderMessage: () => setOrderMessage(null),
    }),
    [
      lines,
      totalAmount,
      orderMessage,
      isSubmitting,
      addToCart,
      decreaseQuantity,
      removeItem,
      submitOrder,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
