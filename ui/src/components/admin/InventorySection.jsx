import {
  getStockStatus,
  STOCK_STATUS_LABEL,
} from '../../utils/inventory.js'
import './InventorySection.css'

export default function InventorySection({ inventory, onAdjust }) {
  return (
    <section
      className="page-section admin-inventory"
      aria-labelledby="inventory-title"
    >
      <h2 id="inventory-title" className="section-title">
        재고 현황
      </h2>
      <div className="section-panel">
        <div className="inventory-grid">
          {inventory.map((item) => {
            const status = getStockStatus(item.stock)
            return (
              <article key={item.menuId} className="inventory-card">
                <h3 className="inventory-card-name">{item.name}</h3>
                <p className="inventory-card-stock">{item.stock}개</p>
                <span
                  className={`inventory-status inventory-status--${status}`}
                >
                  {STOCK_STATUS_LABEL[status]}
                </span>
                <div className="inventory-card-actions">
                  <button
                    type="button"
                    className="inventory-btn"
                    onClick={() => onAdjust(item.menuId, -1)}
                    disabled={item.stock <= 0}
                    aria-label={`${item.name} 재고 줄이기`}
                  >
                    −
                  </button>
                  <button
                    type="button"
                    className="inventory-btn"
                    onClick={() => onAdjust(item.menuId, 1)}
                    aria-label={`${item.name} 재고 늘리기`}
                  >
                    +
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
