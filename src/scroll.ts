import type Lenis from 'lenis'
import { store } from './store'

export const lenis: { current: Lenis | null } = { current: null }

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis.current) lenis.current.scrollTo(el, { offset: id === 'top' ? 0 : -10, duration: 1.4 })
  else el.scrollIntoView({ behavior: store.reducedMotion ? 'auto' : 'smooth' })
}
