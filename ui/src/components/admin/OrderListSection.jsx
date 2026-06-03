import {
  ORDER_ACTION_LABELS,
  ORDER_STATUS,
  ORDER_STATUS_LABEL,
} from '../../constants/orderStatus.js'
import { formatPrice } from '../../utils/format.js'
import {
  formatOrderDateTime,
  formatOrderItemLine,
} from '../../utils/order.js'
import './OrderListSection.css'

export default function OrderListSection({
  orders,
  updatingOrderId,
  onAdvanceStatus,
}) {
  return (
    <section className="page-section admin-orders" aria-labelledby="orders-title">
      <h2 id="orders-title" className="section-title">
        주문 현황
      </h2>

      <div className="section-panel">
        {orders.length === 0 ? (
          <p className="admin-orders-empty">접수된 주문이 없습니다.</p>
        ) : (
          <ul className="admin-order-list">
            {orders.map((order) => {
              const actionLabel = ORDER_ACTION_LABELS[order.status]
              const isUpdating = updatingOrderId === order.id

              return (
                <li key={order.id} className="admin-order-row">
                  <time className="admin-order-time" dateTime={order.orderedAt}>
                    {formatOrderDateTime(order.orderedAt)}
                  </time>
                  <div className="admin-order-details">
                    {order.items.map((item, index) => (
                      <p
                        key={`${order.id}-${index}`}
                        className="admin-order-menu"
                      >
                        {formatOrderItemLine(item)}
                      </p>
                    ))}
                  </div>
                  <span className="admin-order-price">
                    {formatPrice(order.totalAmount)}
                  </span>
                  {actionLabel ? (
                    <button
                      type="button"
                      className="btn-action admin-order-action"
                      onClick={() => onAdvanceStatus(order.id)}
                      disabled={Boolean(updatingOrderId)}
                    >
                      {isUpdating ? '처리 중...' : actionLabel}
                    </button>
                  ) : (
                    <span
                      className={`admin-order-status admin-order-status--${order.status}`}
                    >
                      {ORDER_STATUS_LABEL[order.status] ??
                        ORDER_STATUS_LABEL[ORDER_STATUS.COMPLETED]}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}
