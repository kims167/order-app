const KEYS = {
  inventory: 'cozy-inventory',
  orders: 'cozy-orders',
  cart: 'cozy-cart',
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full or unavailable
  }
}

export const STORAGE_KEYS = KEYS
