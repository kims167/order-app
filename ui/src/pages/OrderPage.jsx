import Cart from '../components/Cart.jsx'
import MenuCard from '../components/MenuCard.jsx'
import { MENUS } from '../data/menus.js'
import './OrderPage.css'

export default function OrderPage() {
  return (
    <div className="order-page">
      <section className="menu-section" aria-label="메뉴 목록">
        <div className="menu-grid">
          {MENUS.map((menu) => (
            <MenuCard key={menu.id} menu={menu} />
          ))}
        </div>
      </section>
      <Cart />
    </div>
  )
}
