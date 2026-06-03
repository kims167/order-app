import { formatLineLabel, getLineKey } from '../utils/cart.js'
import { formatPrice } from '../utils/format.js'
import { useCart } from '../context/CartContext.jsx'
import './Cart.css'

export default function Cart() {
  const {
    lines,
    totalAmount,
    orderMessage,
    isSubmitting,
    submitOrder,
    decreaseQuantity,
    removeItem,
  } = useCart()

  const isEmpty = lines.length === 0

  return (
    <section className="page-section cart-section" aria-labelledby="cart-title">
      <h2 id="cart-title" className="section-title">
        장바구니
      </h2>

      <div className="section-panel cart">
        {orderMessage && (
          <p className="cart-message" role="status">
            {orderMessage}
          </p>
        )}

        <div className="cart-content">
          <ul className="cart-list">
            {isEmpty ? (
              <li className="cart-empty">담은 메뉴가 없습니다.</li>
            ) : (
              lines.map((line) => {
                const lineKey = getLineKey(line)
                return (
                  <li key={lineKey} className="cart-item">
                    <span className="cart-item-label">
                      {formatLineLabel(line.menuName, line.selectedOptions)}
                    </span>
                    <div className="cart-item-controls">
                      <button
                        type="button"
                        className="cart-qty-btn"
                        onClick={() => decreaseQuantity(lineKey)}
                        aria-label={`${line.menuName} 수량 줄이기`}
                      >
                        −
                      </button>
                      <span className="cart-item-qty">X {line.quantity}</span>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeItem(lineKey)}
                        aria-label={`${line.menuName} 삭제`}
                      >
                        삭제
                      </button>
                    </div>
                    <span className="cart-item-price">
                      {formatPrice(line.lineTotal)}
                    </span>
                  </li>
                )
              })
            )}
          </ul>

          <div className="cart-summary">
            <div className="cart-total">
              <span className="cart-total-label">총 금액</span>
              <strong className="cart-total-amount">
                {formatPrice(totalAmount)}
              </strong>
            </div>
            <button
              type="button"
              className="btn-action cart-submit"
              onClick={submitOrder}
              disabled={isEmpty || isSubmitting}
            >
              {isSubmitting ? '주문 중...' : '주문하기'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
