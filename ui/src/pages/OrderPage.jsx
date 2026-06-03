import Cart from '../components/Cart.jsx'
import MenuCard from '../components/MenuCard.jsx'
import { useMenus } from '../hooks/useMenus.js'
import './OrderPage.css'

export default function OrderPage() {
  const { menus, status, errorMessage, retry } = useMenus()

  return (
    <div className="order-page">
      <section className="menu-section" aria-label="메뉴 목록">
        {status === 'loading' && (
          <div className="menu-state menu-state--loading">
            <p>메뉴를 불러오는 중입니다...</p>
            <div className="menu-skeleton-grid" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <div key={n} className="menu-skeleton-card" />
              ))}
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="menu-state menu-state--error" role="alert">
            <p>{errorMessage}</p>
            <button type="button" className="btn-action" onClick={retry}>
              다시 시도
            </button>
          </div>
        )}

        {status === 'success' && (
          <div className="menu-grid">
            {menus.map((menu) => (
              <MenuCard key={menu.id} menu={menu} />
            ))}
          </div>
        )}
      </section>
      <Cart />
    </div>
  )
}
