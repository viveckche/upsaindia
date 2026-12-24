import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import lyingImg from './assets/tablet-lying.webp'
import faceImg from './assets/tablet-face.webp'

/* Effervescent tablets under the brand-intro heading.
   Most tablets sit in two stacks permanently. A few roll in on their edge from the
   left, slow down, tip over and fall flat on the floor beside the stacks: first when
   the section scrolls into view, then again every time the mouse enters the section
   (never restarting mid-roll).
   With reduced motion the finished stacks are shown and nothing moves. */

const STAGE_W = 440
const STAGE_H = 196
const W = 100                       // tablet diameter
// proportions measured from the tablet render
const SPRITE_H = W * 0.5375         // lying sprite height
const T = W * 0.198                 // on-screen height of the tablet's edge = offset between stacked tablets
const TH = W * 0.211                // real thickness of the 3D tablet
const LIE = 70                      // tilt at which the 3D tablet matches the render's viewing angle
const FLOOR = 170
const STACKS = { L: 40, R: 196 }
const JITTER = [0, 6, -5, 7, -3, 5]
// a 3D tablet: copies of the face stacked through its thickness, back to front
const LAYERS = Array.from({ length: 17 }, (_, k) => -TH + (k * TH) / 16)

const placed = [['L', 0], ['L', 1], ['L', 2], ['L', 3], ['L', 4], ['R', 0], ['R', 1], ['R', 2], ['R', 3]]
// where each rolling tablet comes to rest on the floor: x, and dy (lower = nearer the viewer)
const rolling = [
  { x: 312, dy: 0 },
  { x: 128, dy: 18 },
  { x: 252, dy: 24 },
]

const lyingTop = (level) => FLOOR - SPRITE_H - level * T
const xFor = (stack, level) => STACKS[stack] + JITTER[level]

export default function TabletStack() {
  const outer = useRef(null)
  const stage = useRef(null)
  const [scale, setScale] = useState(1)
  const scaleRef = useRef(1)
  scaleRef.current = scale
  const [play, setPlay] = useState(0)
  const running = useRef(false)
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useLayoutEffect(() => {
    const el = outer.current
    if (!el) return
    const fit = () => setScale(Math.min(1.3, el.clientWidth / STAGE_W))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) return
    const el = outer.current
    const section = el.closest('section') || el
    const replay = () => { if (!running.current) setPlay((n) => n + 1) }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { replay(); io.disconnect() }
    }, { threshold: 0.45 })
    io.observe(el)
    section.addEventListener('mouseenter', replay)
    return () => { io.disconnect(); section.removeEventListener('mouseenter', replay) }
  }, [reduce])

  useEffect(() => {
    if (!play || !stage.current) return
    running.current = true
    const st = stage.current
    const left = st.getBoundingClientRect().left / scaleRef.current
    const startX = -left - W - 20           // just off the left edge of the window
    const R = W / 2
    const RAD = Math.PI / 180

    // Motion follows the reference film, in five stages:
    // roll in (slowing) -> turn towards edge-on -> topple sideways onto its face ->
    // wobble with the raised edge circling round, faster and smaller (like a coin) -> rest.
    const ROLL = 2.1, TURN0 = 1.35, TURN1 = 2.45, FALL0 = 2.25, FALL1 = 2.85, WOB = 2.7
    const DRIFT = 16
    const A0 = 15                            // tilt (deg) left when the wobble begins

    const sims = [...st.querySelectorAll('.tab-roller')].map((node, i) => ({
      node, tip: node.querySelector('.tab-tip'), spin: node.querySelector('.tab-spin'),
      shadow: st.querySelectorAll('.tab-rshadow')[i],
      endX: rolling[i].x + W / 2, floorY: FLOOR + rolling[i].dy,
      yawEnd: 78 + i * 7, side: i % 2 ? -1 : 1, delay: 0.25 + i * 0.8, done: false,
    }))

    // rotate a vector: yaw about Y, lean about Z, then the two wobble tilts (X, Z)
    const orient = (yaw, lean, wx, wz) => {
      let x = Math.sin(yaw * RAD), y = 0, z = Math.cos(yaw * RAD)              // face normal after the turn
      const cl = Math.cos(lean * RAD), sl = Math.sin(lean * RAD);
      [x, y] = [x * cl - y * sl, x * sl + y * cl]
      const cx = Math.cos(wx * RAD), sx = Math.sin(wx * RAD);
      [y, z] = [y * cx - z * sx, y * sx + z * cx]
      const cz = Math.cos(wz * RAD), sz = Math.sin(wz * RAD);
      [x, y] = [x * cz - y * sz, x * sz + y * cz]
      return Math.abs(y)                                                     // how flat it is (0 upright, 1 flat)
    }
    const ease = (t) => t * t * (3 - 2 * t)

    const frame = (s, lt) => {
      const u = Math.min(1, lt / ROLL)
      const dist = s.endX - DRIFT - startX
      // rolling in: friction slows it, it still drifts a little while it goes over
      let x = startX + dist * (0.84 * (1 - (1 - u) ** 2) + 0.16 * u)
      if (lt > ROLL) x = s.endX - DRIFT * Math.exp(-(lt - ROLL) * 3.2)
      const spin = ((Math.min(x, s.endX - DRIFT) - startX) / R) / RAD

      // the turn: it veers until it is almost edge-on
      // (turning against the fall direction makes it land face-up, as in the reference)
      const yaw = -s.side * s.yawEnd * ease(Math.min(1, Math.max(0, (lt - TURN0) / (TURN1 - TURN0))))

      // the topple: slow to start, quicker as it goes (gravity), sideways onto its face
      let lean = 0, wx = 0, wz = 0
      if (lt > FALL0) {
        const f = Math.min(1, (lt - FALL0) / (FALL1 - FALL0))
        lean = s.side * (90 - A0) * f * f
      }
      // the wobble: tilt dies away while the raised edge circles faster and faster
      if (lt > FALL1) {
        const w = Math.min(1, (lt - FALL1) / WOB)
        const a = A0 * (1 - w) ** 1.7
        const psi = (lt - FALL1) * (5 + 22 * w * w)                         // precession angle (rad), speeding up
        lean = s.side * 90
        wx = a * Math.sin(psi)
        wz = -s.side * a * Math.cos(psi)
        if (w >= 1) s.done = true
      }
      const flat = orient(yaw, lean, wx, wz)
      // keep the lowest point of the tablet on the floor
      const low = R * Math.sqrt(Math.max(0, 1 - flat * flat)) + (TH / 2) * flat
      const cy = s.floorY - low
      s.node.style.transform = `translate(${x - W / 2}px, ${cy - W / 2}px)`
      s.spin.style.transform = `rotateZ(${spin}deg)`
      s.tip.style.transform = `rotateZ(${wz}deg) rotateX(${wx}deg) rotateZ(${lean}deg) rotateY(${yaw}deg)`
      // contact shadow: a thin line when upright, a full oval when flat
      s.shadow.style.transform = `translate(${x - W * 0.6}px, ${s.floorY - 10}px) scaleX(${0.3 + 0.7 * flat})`
      s.shadow.style.opacity = String(0.5 + 0.5 * flat)
    }
    sims.forEach((s) => frame(s, 0))

    let raf, last = performance.now(), t = 0
    const step = (now) => {
      const dt = Math.min(0.033, (now - last) / 1000); last = now; t += dt
      let alive = false
      for (const s of sims) {
        if (s.done) continue
        const lt = t - s.delay
        if (lt >= 0) frame(s, lt)
        alive = true
      }
      if (alive) raf = requestAnimationFrame(step)
      else running.current = false
    }
    raf = requestAnimationFrame(step)
    return () => { cancelAnimationFrame(raf); running.current = false }
  }, [play])

  const flat = (stack, level, key) => (
    <img key={key} className="tab-sprite" src={lyingImg} alt="" style={{ left: xFor(stack, level), top: lyingTop(level), width: W, zIndex: 10 + level }} />
  )

  return (
    <div className="tab-outer" ref={outer} style={{ height: STAGE_H * scale }} aria-hidden="true">
      <div className="tab-stage" ref={stage} style={{ width: STAGE_W, height: STAGE_H, transform: `scale(${scale})` }}>
        {Object.entries(STACKS).map(([k, x]) => (
          <span key={k} className="tab-shadow" style={{ left: x - 10, top: FLOOR - 16, width: W + 34 }} />
        ))}
        {placed.map(([s, l], i) => flat(s, l, 'p' + i))}
        {reduce
          ? rolling.map((r, i) => (
              <img key={'r' + i} className="tab-sprite" src={lyingImg} alt="" style={{ left: r.x, top: FLOOR + r.dy - SPRITE_H, width: W, zIndex: 30 + r.dy }} />
            ))
          : play > 0 && rolling.map((r, i) => <span key={'s' + play + i} className="tab-rshadow" style={{ width: W * 1.2 }} />)}
        {!reduce && play > 0 && rolling.map((r, i) => (
              <div key={play + '-' + i} className="tab-roller" style={{ width: W, height: W, zIndex: 30 + r.dy }}>
                <div className="tab-tip" style={{ transformOrigin: `50% 50% ${-TH / 2}px` }}>
                  <div className="tab-spin">
                    {LAYERS.map((z, k) => (
                      <img key={k} className="tab-layer" src={faceImg} alt="" style={{ transform: `translateZ(${z}px)`, filter: k === LAYERS.length - 1 ? 'none' : `brightness(${0.82 + 0.15 * (k / (LAYERS.length - 1))})` }} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
  )
}
