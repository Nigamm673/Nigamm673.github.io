import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../lib/sections'

/** Go to a homepage section from anywhere, including from a project page. */
export function useSectionNav() {
  const location = useLocation()
  const navigate = useNavigate()
  return useCallback(
    (id: string) => {
      if (location.pathname !== '/') navigate('/', { state: { scrollTo: id } })
      else scrollToSection(id)
    },
    [location.pathname, navigate],
  )
}
