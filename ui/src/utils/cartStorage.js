import { loadFromStorage, STORAGE_KEYS } from './storage.js'

function isLegacyCartLine(line) {
  if (!line || line.menuId == null) return true
  if (typeof line.menuId === 'number') return false
  if (typeof line.menuId === 'string' && /^\d+$/.test(line.menuId)) {
    return false
  }
  return true
}

export function loadCartFromStorage() {
  const lines = loadFromStorage(STORAGE_KEYS.cart, [])
  if (!Array.isArray(lines)) return []

  if (lines.some(isLegacyCartLine)) {
    return []
  }

  return lines
}
