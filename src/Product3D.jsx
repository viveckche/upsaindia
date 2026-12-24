import { useEffect, useRef, useState } from 'react'
import wrapImg from './assets/3d/hydramax-wrap.webp'
import fFront from './assets/products/femelis-front.webp'
import fBack from './assets/3d/femelis-back.webp'
import fLeft from './assets/3d/femelis-left.webp'
import fRight from './assets/3d/femelis-right.webp'

/* Drag-to-rotate packs built in CSS 3D from UPSA's own print artwork:
   the HydraMax tube is the full wrap-around label on a cylinder of strips,
   and the Femelis MENO carton is a box with its front, back and side panels
   cut from the dieline. Drag left or right (or use the arrow keys) to turn. */

const rad = d => (d * Math.PI) / 180
// Light from the front left: 1 when a surface faces the light, darker as it turns away.
const shade = deg => {
  const c = Math.cos(rad(deg + 12))
  return c > 0 ? 0.34 * Math.pow(1 - c, 1.15) : 0.34 + 0.12 * -c
}

/* Shared spin logic: pointer drag with inertia, arrow keys, and a gentle sway
   until the visitor first touches it. `apply(rot)` paints the object. */
function useSpin(start, apply) {
  const ref = useRef(null)
  const [hint, setHint] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rot = start, vel = 0, dragging = false, touched = false, lastX = 0, lastT = 0, raf = 0, t0 = performance.now()
    let visible = false
    apply(rot)
    const loop = now => {
      raf = requestAnimationFrame(loop)
      if (dragging || !visible) return
      if (Math.abs(vel) > 0.01) { rot += vel; vel *= 0.92; apply(rot) }
      else if (!touched && !reduce) { apply(rot + Math.sin((now - t0) / 1400) * 22) }
    }
    raf = requestAnimationFrame(loop)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    io.observe(el)
    const down = e => {
      dragging = true; touched = true; setHint(false); vel = 0
      lastX = e.clientX; lastT = performance.now()
      el.setPointerCapture(e.pointerId); el.classList.add('is-drag')
    }
    const move = e => {
      if (!dragging) return
      const dx = e.clientX - lastX, now = performance.now()
      rot += dx * 0.5; vel = (dx * 0.5) / Math.max(1, (now - lastT) / 16.7)
      lastX = e.clientX; lastT = now; apply(rot)
    }
    const up = e => { dragging = false; el.classList.remove('is-drag'); try { el.releasePointerCapture(e.pointerId) } catch { /* already released */ } }
    const key = e => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
      e.preventDefault(); touched = true; setHint(false)
      vel = 0; rot += e.key === 'ArrowLeft' ? -15 : 15; apply(rot)
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('keydown', key)
    return () => {
      cancelAnimationFrame(raf); io.disconnect()
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
      el.removeEventListener('keydown', key)
    }
  }, [])
  return [ref, hint]
}

function Stage({ label, spinRef, hint, objH, fill = 1, children }) {
  // fill > 0.89 lets the top of the pack rise out of the arch.
  useEffect(() => {
    const el = spinRef.current
    const ro = new ResizeObserver(() => el.style.setProperty('--k', Math.min(1.4, (el.clientHeight * fill * (window.innerWidth < 820 ? 0.9 : 1)) / objH).toFixed(3)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div className="p3" ref={spinRef} tabIndex={0} role="img" aria-label={label + '. Drag left or right, or use the arrow keys, to rotate.'}>
      {/* The floor shadow is painted first so it always sits under the pack. */}
      <span className="p3-floor" aria-hidden="true" />
      <div className="p3-scene">{children}</div>
      <span className={'p3-hint' + (hint ? '' : ' off')} aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M8 8l-4 4 4 4M16 8l4 4-4 4M4 12h16" /></svg>Drag to rotate
      </span>
    </div>
  )
}

/* ---------- HydraMax tube ---------- */
const N = 40
const TEX_W = 830, TEX_H = 1224                 // label artwork, full circumference
const C = 226                                    // circumference in px
const R = C / (2 * Math.PI)
const BODY_H = Math.round((C * TEX_H) / TEX_W)   // keeps the label's proportions
const CAP_H = Math.round(R * 2 * 0.41)
const CAP_R = R * 1.08
const SW = C / N
const AP = SW / 2 / Math.tan(Math.PI / N)        // strip distance from the axis
const CAP_SW = (2 * Math.PI * CAP_R) / N
const CAP_AP = CAP_SW / 2 / Math.tan(Math.PI / N)
const FRONT = -(435 / TEX_W) * 360               // brings the HydraMax logo to the front

/* Cylinder lighting depends only on where a point sits across the screen, not on how
   far the label has turned. So it is one fixed gradient laid over the tube, and turning
   the tube changes a single transform: no per-strip repaints while dragging. */
const LIGHT = (() => {
  const stops = []
  for (let k = 0; k <= 20; k++) {
    const u = -1 + k / 10                       // -1 left edge, 1 right edge
    const a = (Math.asin(Math.max(-1, Math.min(1, u))) * 180) / Math.PI
    const dark = shade(a)
    const spec = Math.max(0, 1 - Math.abs(u + 0.38) / 0.16) * 0.22
    const col = spec > 0.01 ? `rgb(255 255 255 / ${spec.toFixed(3)})` : `rgb(6 22 58 / ${dark.toFixed(3)})`
    stops.push(`${col} ${(k * 5).toFixed(1)}%`)
  }
  return `linear-gradient(90deg, ${stops.join(', ')})`
})()

export function Tube3D() {
  const spin = useRef(null)
  const apply = rot => {
    if (spin.current) spin.current.style.transform = `rotateY(${rot}deg)`
  }
  const [ref, hint] = useSpin(FRONT, apply)
  const total = BODY_H + CAP_H
  return (
    <Stage label="HydraMax Hydra Zero tube" spinRef={ref} hint={hint} objH={BODY_H + CAP_H} fill={1.02}>
      <div className="p3-obj p3-tube" style={{ height: total, transform: 'rotateX(-7deg)' }}>
        <div className="p3-spin" ref={spin}>
          {Array.from({ length: N }, (_, i) => (
            <div key={'b' + i} className="p3-strip"
              style={{
                width: SW + 0.8, height: BODY_H, marginLeft: -(SW + 0.8) / 2, top: CAP_H,
                transform: `rotateY(${(i * 360) / N}deg) translateZ(${AP}px)`,
                '--tex': `url(${wrapImg})`, '--tsize': `${C}px ${BODY_H}px`, '--tpos': `${-i * SW}px 0`,
              }} />
          ))}
          {Array.from({ length: N }, (_, i) => (
            <div key={'c' + i} className={'p3-strip p3-cap' + (i % 2 ? ' odd' : '')}
              style={{ width: CAP_SW + 0.8, height: CAP_H, marginLeft: -(CAP_SW + 0.8) / 2, top: 0, transform: `rotateY(${(i * 360) / N}deg) translateZ(${CAP_AP}px)` }} />
          ))}
          <div className="p3-disc p3-cap-top" style={{ width: CAP_R * 2, height: CAP_R * 2, marginLeft: -CAP_R, top: -CAP_R, transform: 'rotateX(90deg)' }} />
          <div className="p3-disc p3-tube-base" style={{ width: R * 2, height: R * 2, marginLeft: -R, top: total - R, transform: 'rotateX(-90deg)' }} />
        </div>
        {/* fixed lighting over the body and the cap */}
        <div className="p3-light" style={{ width: R * 2, height: BODY_H, marginLeft: -R, top: CAP_H, transform: `translateZ(${R + 0.6}px)`, backgroundImage: LIGHT }} />
        <div className="p3-light" style={{ width: CAP_R * 2, height: CAP_H, marginLeft: -CAP_R, top: 0, transform: `translateZ(${CAP_R + 0.6}px)`, backgroundImage: LIGHT }} />
      </div>
    </Stage>
  )
}

/* ---------- Femelis MENO carton ---------- */
const BH = 330, BW = Math.round((BH * 235.5) / 391), BD = Math.round((BW * 89) / 235.5)

export function Box3D() {
  const obj = useRef(null)
  const faces = useRef({})
  const apply = rot => {
    if (!obj.current) return
    obj.current.style.transform = `rotateX(-7deg) rotateY(${rot}deg)`
    const f = faces.current
    f.front?.style.setProperty('--s', shade(rot).toFixed(3))
    f.right?.style.setProperty('--s', shade(rot + 90).toFixed(3))
    f.back?.style.setProperty('--s', shade(rot + 180).toFixed(3))
    f.left?.style.setProperty('--s', shade(rot - 90).toFixed(3))
  }
  const [ref, hint] = useSpin(-24, apply)
  const face = (k, w, h, transform, img) => (
    <div ref={el => (faces.current[k] = el)} className={'p3-face p3-face-' + k}
      style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform, '--tex': img ? `url(${img})` : undefined }} />
  )
  return (
    <Stage label="Femelis MENO carton" spinRef={ref} hint={hint} objH={BH + 20} fill={0.98}>
      <div className="p3-obj p3-box" ref={obj} style={{ height: BH }}>
        {face('front', BW, BH, `translateZ(${BD / 2}px)`, fFront)}
        {face('back', BW, BH, `rotateY(180deg) translateZ(${BD / 2}px)`, fBack)}
        {face('right', BD, BH, `rotateY(90deg) translateZ(${BW / 2}px)`, fRight)}
        {face('left', BD, BH, `rotateY(-90deg) translateZ(${BW / 2}px)`, fLeft)}
        {face('top', BW, BD, `rotateX(90deg) translateZ(${BH / 2}px)`)}
        {face('bottom', BW, BD, `rotateX(-90deg) translateZ(${BH / 2}px)`)}
      </div>
    </Stage>
  )
}
