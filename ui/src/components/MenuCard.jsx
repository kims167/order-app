import { useState } from 'react'
import { MENU_OPTIONS } from '../data/menus.js'
import { formatPrice } from '../utils/format.js'
import { useCart } from '../context/CartContext.jsx'
import { useStore } from '../context/StoreContext.jsx'
import './MenuCard.css'

export default function MenuCard({ menu }) {
  const { addToCart, lines } = useCart()
  const { isMenuAvailable } = useStore()
  const [selectedOptionIds, setSelectedOptionIds] = useState([])
  const [imageFailed, setImageFailed] = useState(false)
  const [addError, setAddError] = useState(null)

  const unavailable = !isMenuAvailable(menu.id, lines)

  const toggleOption = (optionId) => {
    setSelectedOptionIds((prev) =>
      prev.includes(optionId)
        ? prev.filter((id) => id !== optionId)
        : [...prev, optionId],
    )
    setAddError(null)
  }

  const handleAdd = () => {
    if (unavailable) return

    const selectedOptions = MENU_OPTIONS.filter((opt) =>
      selectedOptionIds.includes(opt.id),
    )
    const result = addToCart(menu, selectedOptions)

    if (!result.ok) {
      setAddError(result.error)
      return
    }

    setAddError(null)
  }

  return (
    <article
      className={`menu-card${unavailable ? ' menu-card--sold-out' : ''}`}
    >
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

        <fieldset className="menu-card-options" disabled={unavailable}>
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

        {unavailable && <p className="menu-card-badge">품절</p>}
        {addError && (
          <p className="menu-card-error" role="alert">
            {addError}
          </p>
        )}

        <button
          type="button"
          className="btn-action menu-card-add"
          onClick={handleAdd}
          disabled={unavailable}
        >
          담기
        </button>
      </div>
    </article>
  )
}
