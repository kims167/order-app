import { MENUS } from '../data/menus.js'

const LOAD_DELAY_MS = 250

/**
 * 메뉴 목록 조회 (백엔드 연동 전 mock).
 * URL에 ?simulateMenuError=1 을 붙이면 오류 시뮬레이션.
 */
export async function fetchMenus() {
  await new Promise((resolve) => setTimeout(resolve, LOAD_DELAY_MS))

  const params = new URLSearchParams(window.location.search)
  if (params.get('simulateMenuError') === '1') {
    throw new Error('메뉴 목록을 불러오지 못했습니다.')
  }

  return MENUS
}
