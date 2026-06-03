import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { StoreProvider } from './context/StoreContext.jsx'
import Header from './components/Header.jsx'
import AdminPage from './pages/AdminPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <CartProvider>
          <div className="app">
            <Header />
            <main className="app-main">
              <Routes>
                <Route path="/" element={<OrderPage />} />
                <Route path="/admin" element={<AdminPage />} />
              </Routes>
            </main>
          </div>
        </CartProvider>
      </StoreProvider>
    </BrowserRouter>
  )
}

export default App
