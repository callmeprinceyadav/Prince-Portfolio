import { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { store } from './store'
import { lenis } from './scroll'
import { Loader, Nav } from './ui/Chrome'
import { About, Contact, Footer, GithubStats, Home, Projects, Skills } from './ui/Sections'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

export default function App() {
  const [ready, setReady] = useState(false)
  const [progress, setProgress] = useState(0.15)
  const [webgl] = useState(hasWebGL)

  // loader: fonts → 3D chunk, with a short minimum so the intro can play
  useEffect(() => {
    const t0 = performance.now()
    ;(async () => {
      await Promise.race([document.fonts.load('700 60px Poppins'), new Promise((r) => setTimeout(r, 2000))])
      setProgress(0.5)
      if (webgl) await import('./three/Stage').catch(() => {})
      setProgress(0.9)
      setTimeout(() => setProgress(1), Math.max(0, 900 - (performance.now() - t0)))
    })()
  }, [webgl])

  // smooth scrolling
  useEffect(() => {
    if (store.reducedMotion) return
    const l = new Lenis({ lerp: 0.1 })
    lenis.current = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    l.stop()
    return () => {
      gsap.ticker.remove(tick)
      l.destroy()
      lenis.current = null
    }
  }, [])

  // pointer → 3D parallax, cursor glow, magnetic buttons
  useEffect(() => {
    let mag: HTMLElement | null = null
    const move = (e: PointerEvent) => {
      store.mouse.x = (e.clientX / innerWidth) * 2 - 1
      store.mouse.y = -(e.clientY / innerHeight) * 2 + 1
      document.documentElement.style.setProperty('--cx', e.clientX + 'px')
      document.documentElement.style.setProperty('--cy', e.clientY + 'px')
      if (e.pointerType !== 'mouse' || store.reducedMotion) return
      const el = (e.target as HTMLElement).closest?.<HTMLElement>('[data-magnetic]') ?? null
      if (mag && mag !== el) gsap.to(mag, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1,0.4)' })
      mag = el
      if (el) {
        const r = el.getBoundingClientRect()
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4, ease: 'power3.out' })
      }
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])

  // scroll reveals
  useGSAP(
    () => {
      if (!ready) return
      lenis.current?.start()
      if (store.reducedMotion) return
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const s = SplitText.create(el, { type: 'words,chars' })
        gsap.from(s.chars, { yPercent: 60, opacity: 0, rotateX: -60, duration: 0.9, ease: 'expo.out', stagger: 0.03, scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      gsap.set('[data-reveal]', { opacity: 0, y: 34 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((g) => {
        gsap.from(g.children, { opacity: 0, y: 30, scale: 0.9, duration: 0.7, ease: 'back.out(1.6)', stagger: 0.04, scrollTrigger: { trigger: g, start: 'top 88%' } })
      })
      ScrollTrigger.refresh()
    },
    { dependencies: [ready] },
  )

  const onDone = useCallback(() => setReady(true), [])

  return (
    <>
      <div className="bg" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <div className="cursor-glow" aria-hidden />
      <div className="grain" aria-hidden />
      <Loader progress={progress} onDone={onDone} />
      <Nav ready={ready} />
      <main id="main" tabIndex={-1}>
        <Home ready={ready} webgl={webgl} />
        <About />
        <Skills />
        <GithubStats />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
