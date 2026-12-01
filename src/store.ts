/** Mutable, non-reactive state shared between DOM scroll choreography and the WebGL scene. */
export const store = {
  mouse: { x: 0, y: 0 },
  /** 0 at the top of the page → 1 once the hero has scrolled away */
  hero: 0,
  /** 0 → 1 as the contact section arrives */
  finale: 0,
  /** 0 → 1 on load */
  intro: 0,
  reducedMotion: typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches,
  mobile: typeof window !== 'undefined' && matchMedia('(max-width: 820px)').matches,
}
