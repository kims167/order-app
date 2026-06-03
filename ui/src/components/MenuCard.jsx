import { useState } from 'react'
import { MENU_OPTIONS } from '../data/menus.js'
import { formatPrice } from '../utils/format.js'
import { useCart } from '../context/CartContext.jsx'
import './MenuCard.css'

export default function MenuCard({ menu }) {
  const { addToCart } = useCart()
  const [selectedOptionIds, setSelectedOptionIds] = useState([])
  const [imageFailed, setImageFailed] = useState(false)

  const toggleOption = (optionId) => {
    setSelectedOptionIds((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId],
    )
  }

  const handleAdd = () => {
    if (menu.soldOut) return

    const selectedOptions = MENU_OPTIONS.filter((opt) =>
      selectedOptionIds.includes(opt.id),
    )
    addToCart(menu, selectedOptions)
  }

  return (
    <article className={`menu-card${menu.soldOut ? ' menu-card--sold-out' : ''}`}>
      <div className="menu-card-image">
        {!imageFailed ? (
          <img
            src={menu.image}
            alt={menu.name}
            className="menu-card-img"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="menu-card-fallback" aria-hidden="true">
            <span className="menu-card-fallback-icon">☕</span>
          </div>
        )}
      </div>
      <div className="menu-card-body">
        <h3 className="menu-card-name">{menu.name}</h3>
        <p className="menu-card-price">{formatPrice(menu.basePrice)}</p>
        <p className="menu-card-desc">{menu.description}</p>

        <fieldset className="menu-card-options" disabled={menu.soldOut}>
          <legend className="visually-hidden">옵션 선택</legend>
          {MENU_OPTIONS.map((option) => (
            <label key={option.id} className="menu-card-option">
              <input
                type="checkbox"
                checked={selectedOptionIds.includes(option.id)}
                onChange={() => toggleOption(option.id)}
              />
              <span>
                {option.name} (+
                {option.extraPrice.toLocaleString('ko-KR')}원)
              </span>
            </label>
          ))}
        </fieldset>

        {menu.soldOut && <p className="menu-card-badge">품절</p>}

        <button
          type="button"
          className="btn-action menu-card-add"
          onClick={handleAdd}
          disabled={menu.soldOut}
        >
          담기
        </button>
      </div>
    </article>
  )
}
