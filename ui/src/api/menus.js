import { apiRequest } from './client.js'
import { resolveMenuImage } from '../data/menuImages.js'

export function normalizeMenu(menu) {
  return {
    id: menu.id,
    name: menu.name,
    basePrice: menu.price,
    description: menu.description,
    image: resolveMenuImage(menu.imageUrl),
    stock: menu.stock,
    isSoldOut: menu.isSoldOut,
    options: (menu.options ?? []).map((option) => ({
      id: option.id,
      name: option.name,
      extraPrice: option.extraPrice,
    })),
  }
}

/**
 * 메뉴 목록 조회 (GET /api/menus)
 * URL에 ?simulateMenuError=1 을 붙이면 오류 시뮬레이션.
 */
export async function fetchMenus() {
  const params = new URLSearchParams(window.location.search)
  if (params.get('simulateMenuError') === '1') {
    throw new Error('메뉴 목록을 불러오지 못했습니다.')
  }

  const data = await apiRequest('/menus')
  return data.map(normalizeMenu)
}

export async function patchMenuStock(menuId, body) {
  const data = await apiRequest(`/menus/${menuId}/stock`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
  return data
}
