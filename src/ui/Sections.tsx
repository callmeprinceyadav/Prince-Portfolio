import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from 'react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { ABOUT, GITHUB_USER, LEARNING, PROFILE, PROJECTS, SKILLS, SOCIAL, TOOLS, type Project } from '../data'
import { Ico } from './Chrome'
import { scrollToId } from '../scroll'
import { store } from '../store'

const Stage = lazy(() => import('../three/Stage'))
const RM = store.reducedMotion

/** pointer tilt for cards (desktop mouse only) */
function useTilt(max = 10) {
  const ref = useRef<HTMLDivElement>(null)
  return {
    ref,
    onPointerMove: (e: RPointerEvent) => {
      const el = ref.current
      if (!el || e.pointerType !== 'mouse' || RM) return
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
      el.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
      el.style.setProperty('--gx', `${x * 100}%`)
      el.style.setProperty('--gy', `${y * 100}%`)
    },
    onPointerLeave: () => {
      ref.current?.style.setProperty('--rx', '0deg')
      ref.current?.style.setProperty('--ry', '0deg')
    },
  }
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 className="heading" id={id} data-split>
      {children}
    </h2>
  )
}

/* ================================================================ HOME */
function Typewriter({ words, run }: { words: string[]; run: boolean }) {
  const [text, setText] = useState(RM ? words[0] : '')
  useEffect(() => {
    if (!run || RM) return
    let w = 0
    let i = 0
    let del = false
    let t = 0
    const tick = () => {
      const word = words[w]
      i += del ? -1 : 1
      setText(word.slice(0, i))
      let wait = del ? 40 : 85
      if (!del && i === word.length) ((del = true), (wait = 1800))
      else if (del && i === 0) ((del = false), (w = (w + 1) % words.length), (wait = 350))
      t = window.setTimeout(tick, wait)
    }
    t = window.setTimeout(tick, 500)
    return () => clearTimeout(t)
  }, [run, words])
  return (
    <p className="typed" aria-label={words.join(', ')}>
      <span aria-hidden>{text}</span>
      <i className="caret" aria-hidden />
    </p>
  )
}

export function Home({ ready, webgl }: { ready: boolean; webgl: boolean }) {
  const root = useRef<HTMLElement>(null)
  const [active, setActive] = useState(true)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { rootMargin: '80px' })
    io.observe(root.current!)
    return () => io.disconnect()
  }, [])
  useGSAP(
    () => {
      if (!ready || RM) return
      const s = SplitText.create('.hello-name', { type: 'words,chars' })
      gsap
        .timeline()
        .from('.hello-hi', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out' }, 0)
        .from(s.chars, { yPercent: 100, rotateX: -80, opacity: 0, transformOrigin: '50% 100%', stagger: 0.04, duration: 1.2, ease: 'expo.out' }, 0.1)
        .from('.h-in', { y: 22, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'power3.out' }, 0.5)
        .from('.portrait', { scale: 0.7, opacity: 0, duration: 1.4, ease: 'expo.out' }, 0.2)
      gsap.to(store, { intro: 1, duration: 2.2, ease: 'expo.out' })
    },
    { scope: root, dependencies: [ready] },
  )
  return (
    <section id="home" className={`home ${ready ? '' : 'pre'}`} ref={root} aria-labelledby="hello">
      <div className="home-left">
        <p className="hello-hi">{PROFILE.greeting}</p>
        <h1 className="hello-name" id="hello">
          {PROFILE.name}
        </h1>
        <div className="h-in">
          <Typewriter words={PROFILE.roles} run={ready} />
        </div>
        <div className="home-cta h-in">
          <a href={PROFILE.resume} download="Prince_Kumar_Resume.pdf" className="btn" data-magnetic>
            Download Resume {Ico.download}
          </a>
          <a
            href="#projects"
            className="btn btn-ghost"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('projects')
            }}
          >
            View Projects
          </a>
        </div>
        <ul className="socials h-in" aria-label="Social links">
          {SOCIAL.map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.name} className={`soc soc-${s.icon}`}>
                {Ico[s.icon]}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="home-right">
        <div className="visual" aria-hidden>
          {webgl && (
            <Suspense fallback={null}>
              <Stage active={active} />
            </Suspense>
          )}
        </div>
        <div className="portrait">
          <img src={PROFILE.photo} alt={`${PROFILE.name}`} width={460} height={460} />
        </div>
      </div>
    </section>
  )
}

/* ================================================================ ABOUT */
export function About() {
  const t = useTilt(8)
  return (
    <section id="about" className="about" aria-labelledby="about-h">
      <Heading id="about-h">About Me</Heading>
      <div className="about-grid">
        <div className="about-pic" data-reveal>
          <div className="photo-card" ref={t.ref} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave}>
            <img src={PROFILE.photo} alt={`${PROFILE.name}`} width={460} height={460} loading="lazy" />
            <span className="shine" aria-hidden />
          </div>
        </div>
        <div className="about-text">
          <p className="about-lead" data-reveal>
            Hi, I’m <strong>{PROFILE.name}</strong>
          </p>
          {ABOUT.map((p) => (
            <p key={p.slice(0, 20)} data-reveal>
              {p}
            </p>
          ))}
          <p className="about-loc" data-reveal>
            📍 {PROFILE.location}
          </p>
        </div>
      </div>
    </section>
  )
}

/* ================================================================ SKILLS + TOOLS */
function Tile({ item, i }: { item: { name: string; slug: string; color: string }; i: number }) {
  const t = useTilt(16)
  const [failed, setFailed] = useState(false)
  return (
    <li className="tile-wrap" style={{ '--d': `${i * 45}ms`, '--c': `#${item.color}` } as CSSProperties}>
      <div className="tile" ref={t.ref} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave} title={item.name}>
        <span className="tile-face">
          {failed ? (
            <span className="tile-mono">{item.name.split(' ')[0].slice(0, 3)}</span>
          ) : (
            <img src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`} alt="" width={40} height={40} loading="lazy" onError={() => setFailed(true)} />
          )}
        </span>
        <span className="tile-name">{item.name}</span>
      </div>
    </li>
  )
}

export function Skills() {
  return (
    <section id="skills" className="skills" aria-labelledby="skills-h">
      <Heading id="skills-h">Skills</Heading>
      <ul className="tiles" data-reveal-group>
        {SKILLS.map((s, i) => (
          <Tile key={s.name} item={s} i={i} />
        ))}
      </ul>
      <div className="learning" data-reveal>
        <p className="learning-k">
          <span className="pulse" aria-hidden /> Currently learning
        </p>
        <ul className="tiles small">
          {LEARNING.map((s, i) => (
            <Tile key={s.name} item={s} i={i} />
          ))}
        </ul>
      </div>

      <h2 className="heading sub" id="tools" data-split>
        Tools
      </h2>
      <ul className="tiles" data-reveal-group>
        {TOOLS.map((s, i) =>
          s.name === 'VS Code' ? (
            <li key={s.name} className="tile-wrap" style={{ '--d': `${i * 45}ms`, '--c': '#2F80ED' } as CSSProperties}>
              <div className="tile" title="VS Code">
                <span className="tile-face vsc">{Ico.code}</span>
                <span className="tile-name">VS Code</span>
              </div>
            </li>
          ) : (
            <Tile key={s.name} item={s} i={i} />
          ),
        )}
      </ul>
    </section>
  )
}

/* ================================================================ GITHUB STATS */
export function GithubStats() {
  const cards = [
    { src: `https://github-readme-stats.vercel.app/api?username=${GITHUB_USER}&show_icons=true&hide_border=true&bg_color=00000000&title_color=c33fd6&icon_color=6d5dfc&text_color=3d3946`, alt: 'GitHub stats' },
    { src: `https://streak-stats.demolab.com?user=${GITHUB_USER}&hide_border=true&background=00000000&ring=c33fd6&fire=f2a33a&currStreakLabel=6d5dfc&sideLabels=3d3946&currStreakNum=24212b&sideNums=24212b&dates=7a7484`, alt: 'GitHub streak' },
  ]
  return (
    <section id="github" className="gh" aria-labelledby="gh-h">
      <Heading id="gh-h">GitHub Stats</Heading>
      <div className="gh-grid">
        {cards.map((c) => (
          <StatCard key={c.alt} {...c} />
        ))}
      </div>
      <a className="gh-link" href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noreferrer" data-reveal>
        {Ico.github} github.com/{GITHUB_USER} {Ico.ne}
      </a>
    </section>
  )
}
function StatCard({ src, alt }: { src: string; alt: string }) {
  const [ok, setOk] = useState(true)
  const t = useTilt(6)
  if (!ok) return null // third-party widget down → simply hide it
  return (
    <div className="gh-card" ref={t.ref} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave} data-reveal>
      <img src={src} alt={alt} loading="lazy" onError={() => setOk(false)} />
    </div>
  )
}

/* ================================================================ PROJECTS */
function ProjectCard({ p }: { p: Project }) {
  const t = useTilt(8)
  return (
    <article className="project" data-reveal>
      <div className="project-in" ref={t.ref} onPointerMove={t.onPointerMove} onPointerLeave={t.onPointerLeave}>
        <div className="project-media">
          {p.img ? (
            <img src={p.img} alt={`${p.name} screenshot`} loading="lazy" width={1200} height={520} />
          ) : (
            <div className="cover" style={{ '--a': p.cover!.from, '--b': p.cover!.to } as CSSProperties} aria-hidden>
              <span className="cover-glyph">{p.cover!.glyph}</span>
              <span className="cover-name">{p.name}</span>
            </div>
          )}
          <span className="shine" aria-hidden />
        </div>
        <div className="status">
          <div>
            <h3>{p.name}</h3>
            <p>{p.blurb}</p>
            <ul className="chips" aria-label="Built with">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="project-links">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="live">
                Live {Ico.ne}
              </a>
            )}
            <a href={p.code} target="_blank" rel="noreferrer" className="code" aria-label={`${p.name} source code on GitHub`}>
              {Ico.github}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" className="projects" aria-labelledby="projects-h">
      <Heading id="projects-h">Projects</Heading>
      <div className="project-grid">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  )
}

/* ================================================================ CONTACT */
export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      location.href = `mailto:${PROFILE.email}`
    }
  }
  return (
    <section id="contact" className="contact" aria-labelledby="contact-h">
      <Heading id="contact-h">Contact</Heading>
      <p className="contact-p" data-reveal>
        Feel free to reach out to me through the following channels:
      </p>
      <ul className="contact-icons" data-reveal>
        {SOCIAL.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noreferrer" className={`orb soc-${s.icon}`}>
              {Ico[s.icon]}
              <span>{s.name}</span>
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${PROFILE.email}`} className="orb soc-mail">
            {Ico.mail}
            <span>Email</span>
          </a>
        </li>
      </ul>
      <div className="mail-row" data-reveal>
        <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <button onClick={copy} aria-label={copied ? 'Email copied' : 'Copy email address'} className={copied ? 'done' : ''}>
          {copied ? Ico.check : Ico.copy}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Prince Kumar · Full Stack Developer. All rights reserved.</p>
    </footer>
  )
}
