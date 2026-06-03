import { useCallback, useEffect, useState } from 'react'
import { fetchMenus } from '../api/menus.js'

export function useMenus() {
  const [menus, setMenus] = useState([])
  const [status, setStatus] = useState('loading')
  const [errorMessage, setErrorMessage] = useState(null)

  const load = useCallback(async () => {
    setStatus('loading')
    setErrorMessage(null)

    try {
      const data = await fetchMenus()
      setMenus(data)
      setStatus('success')
    } catch (error) {
      setMenus([])
      setStatus('error')
      setErrorMessage(
        error instanceof Error ? error.message : '메뉴 목록을 불러오지 못했습니다.',
      )
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { menus, status, errorMessage, retry: load }
}
