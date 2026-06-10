import { useStore } from '../context/StoreContext.jsx'

export function useMenus() {
  const { menus, menusStatus, menusError, refreshMenus } = useStore()

  return {
    menus,
    status: menusStatus,
    errorMessage: menusError,
    retry: refreshMenus,
  }
}
