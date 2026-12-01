import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId, lenis } from '../scroll'

/* ================================================================ inline icons */
const sv = (d: ReactNode, s = 20) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
)
export const Ico = {
  github: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" />
    </svg>
  ),
  linkedin: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91H10z" />
    </svg>
  ),
  instagram: sv(<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></>, 22),
  mail: sv(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>, 22),
  download: sv(<path d="M12 4v11m0 0 5-5m-5 5-5-5M5 19h14" />, 18),
  ne: sv(<path d="M7 17 17 7M9 7h8v8" />, 16),
  code: sv(<path d="m9 8-4 4 4 4M15 8l4 4-4 4" />, 26),
  copy: sv(<><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></>, 18),
  check: sv(<path d="m5 12.5 4.5 4.5L19 7.5" />, 18),
}

/* ================================================================ loader */
export function Loader({ progress, onDone }: { progress: number; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const shown = useRef({ v: 0 })
  const done = useRef(false)
  useEffect(() => {
    gsap.to(shown.current, {
      v: progress,
      duration: progress >= 1 ? 0.45 : 0.8,
      ease: 'power2.out',
      onUpdate: () => bar.current && (bar.current.style.transform = `scaleX(${shown.current.v})`),
      onComplete: () => {
        if (progress < 1 || done.current) return
        done.current = true
        gsap
          .timeline({ onComplete: () => root.current && (root.current.style.display = 'none') })
          .to('.loader-in', { opacity: 0, y: -14, duration: 0.4, ease: 'power2.in' })
          .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.05')
          .add(onDone, '-=0.6')
      },
    })
  }, [progress, onDone])
  return (
    <div className="loader" ref={root} role="status" aria-label="Loading">
      <div className="loader-in">
        <p className="loader-name">
          Prince<span>.</span>
        </p>
        <div className="loader-bar">
          <div ref={bar} />
        </div>
      </div>
    </div>
  )
}

/* ================================================================ nav (same items as the original site) */
const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export function Nav({ ready }: { ready: boolean }) {
  const header = useRef<HTMLElement>(null)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!ready) return
    const el = header.current!
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (s) => el.classList.toggle('solid', s.scroll() > 30) })
    const spy = NAV.map(({ id }) =>
      ScrollTrigger.create({ trigger: `#${id}`, start: 'top 45%', end: 'bottom 45%', onToggle: (s) => s.isActive && setActive(id) }),
    )
    return () => [st, ...spy].forEach((s) => s.kill())
  }, [ready])

  useEffect(() => {
    if (!open) return
    lenis.current?.stop()
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k)
    return () => {
      removeEventListener('keydown', k)
      lenis.current?.start()
    }
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const wasOpen = open
    setOpen(false)
    setTimeout(() => scrollToId(id), wasOpen ? 320 : 0)
  }

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header className="nav" ref={header}>
        <a href="#home" className="brand" onClick={go('home')}>
          Prince<span>’s</span> Portfolio
        </a>
        <nav aria-label="Main">
          <ul className="links">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} onClick={go(n.id)} className={active === n.id ? 'on' : ''} aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button className={`burger ${open ? 'x' : ''}`} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </header>
      <div id="menu" className={`menu ${open ? 'open' : ''}`} inert={!open}>
        <ul>
          {NAV.map((n, i) => (
            <li key={n.id} style={{ '--i': i } as React.CSSProperties}>
              <a href={`#${n.id}`} onClick={go(n.id)}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
