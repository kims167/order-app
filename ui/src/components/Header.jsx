import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand" end>
          COZY
        </NavLink>
        <nav className="header-nav" aria-label="메인 메뉴">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-tab${isActive ? ' nav-tab--active' : ''}`
            }
            end
          >
            주문하기
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) =>
              `nav-tab${isActive ? ' nav-tab--active' : ''}`
            }
          >
            관리자
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
