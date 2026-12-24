import { useEffect, useRef, useState } from 'react'
import { Link } from './App.jsx'
import b1 from './assets/hero/banner-1.webp'
import b2 from './assets/hero/banner-2.webp'
import b3 from './assets/hero/banner-3.webp'
import b4 from './assets/hero/banner-4.webp'
import b5 from './assets/hero/banner-5.webp'

/* Hero carousel of UPSA's HydraMax campaign banners, in the order numbered by the brand team.
   The banners carry their own headline and button artwork, so each slide is one
   link with the banner's words as its accessible name. */

const SLIDES = [
  { img: b1, to: '/shop', label: 'Introducing Chief Fizz Officer. Hydration that fits my everyday. My days sorted with HydraMax.' },
  { img: b2, to: '/shop', label: 'Introducing Chief Fizz Officer. Hydration that fits my everyday. My days sorted with HydraMax.' },
  { img: b3, to: '/shop', label: 'Introductory offer. Two’s company, three’s hydration: 2 packs of HydraMax Electrolytes plus a HydraFlask free. Grab your two.' },
  { img: b4, to: '/shop', label: 'Made in France. Now in India. Oui, it fizzes. French electrolytes, now making Indian water interesting. My day’s sorted with HydraMax.' },
  { img: b5, to: '/shop', label: 'Meet the HydraMax range. Your water called, it’s bored. Electrolytes in, boring out. No powder, no shaker, no drama. 16 happier glasses in every tube. Cheer it up.' },
]
const DELAY = 6000

export default function HeroCarousel() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduce = useRef(false)
  const touch = useRef(null)
  const n = SLIDES.length
  const go = k => setI(((k % n) + n) % n)

  useEffect(() => { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches }, [])
  useEffect(() => {
    if (paused || reduce.current) return
    const t = setTimeout(() => go(i + 1), DELAY)
    return () => clearTimeout(t)
  }, [i, paused])

  const onKey = e => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1) }
  }

  return (
    <section className="hc" aria-roledescription="carousel" aria-label="HydraMax campaigns"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onKeyDown={onKey}
      onTouchStart={e => (touch.current = e.touches[0].clientX)}
      onTouchEnd={e => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1))
        touch.current = null
      }}>
      <div className="hc-track" style={{ '--i': i }}>
        {SLIDES.map((s, k) => (
          <Link key={k} to={s.to} className="hc-slide" aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}: ${s.label}`} aria-hidden={k !== i} tabIndex={k === i ? 0 : -1}>
            <img src={s.img} alt="" width="1920" height="900" draggable="false" />
          </Link>
        ))}
      </div>

      <button className="hc-arrow hc-prev" onClick={() => go(i - 1)} aria-label="Previous banner">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button className="hc-arrow hc-next" onClick={() => go(i + 1)} aria-label="Next banner">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="hc-dots">
        {SLIDES.map((_, k) => (
          <button key={k} className={k === i ? 'on' : ''} onClick={() => go(k)}
            aria-label={`Show banner ${k + 1}`} aria-current={k === i}>
            {k === i && !paused && <span className="hc-fill" key={i} style={{ animationDuration: DELAY + 'ms' }} />}
          </button>
        ))}
      </div>
    </section>
  )
}
