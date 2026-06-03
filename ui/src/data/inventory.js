import { MENUS } from './menus.js'

export const INVENTORY_MENU_IDS = MENUS.map((menu) => menu.id)

export const INITIAL_INVENTORY = MENUS.map((menu) => ({
  menuId: menu.id,
  name: menu.name,
  stock: 10,
}))
