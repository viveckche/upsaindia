import { useEffect, useRef, useState } from 'react'
import { label } from './data.js'

/* Drawn stand-in for a tube. Shown until the real pack shot loads,
   and kept if the image host is unreachable. */
export function Tube({ p }) {
  return (
    <svg className="tube" viewBox="0 0 120 320" role="img" aria-label={`HydraMax ${label(p)} tube`}>
      <defs>
        <linearGradient id={'g-' + p.handle} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <rect x="22" y="6" width="76" height="46" rx="10" fill="#fff" />
      <rect x="22" y="6" width="76" height="46" rx="10" fill={'url(#g-' + p.handle + ')'} />
      <rect x="18" y="48" width="84" height="10" rx="4" fill="#dfe8f5" />
      <rect x="24" y="56" width="72" height="256" rx="12" fill="var(--accent)" />
      <rect x="24" y="118" width="72" height="120" fill="#fff" />
      <rect x="24" y="56" width="72" height="256" rx="12" fill={'url(#g-' + p.handle + ')'} />
      <text x="60" y="150" textAnchor="middle" fontSize="9" fontWeight="700" fill="#06163A" letterSpacing="1.5">UPSA</text>
      <text x="60" y="170" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0077C2">HydraMax</text>
      <text x="60" y="196" textAnchor="middle" fontSize={label(p).length > 8 ? 9 : 12} fontWeight="800" fill="#06163A">
        {label(p)}
      </text>
      <circle cx="60" cy="216" r="6" fill="var(--accent)" />
    </svg>
  )
}

export function ProductImage({ p, idx = 0, className = '', width = 900 }) {
  const src = p.images?.[idx]
  const [state, setState] = useState('loading')
  useEffect(() => setState('loading'), [src])
  return (
    <div className={'pimg ' + className}>
      {state !== 'ok' && <Tube p={p} />}
      {src && state !== 'err' && (
        <img
          key={src}
          src={`${src}&width=${width}`}
          alt={`HydraMax ${label(p)} pack`}
          loading="lazy"
          className={state === 'ok' ? 'ok' : ''}
          onLoad={() => setState('ok')}
          onError={() => setState('err')}
        />
      )}
    </div>
  )
}

const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 4 + ((i * 7) % 10),
  delay: ((i * 13) % 40) / 10,
  dur: 2.4 + ((i * 5) % 20) / 10,
}))

/* The fizzing glass. `timed` runs the real ~20 second dissolve on demand. */
export function Glass({ timed = false, dropKey = 0 }) {
  const [t, setT] = useState(timed ? null : 0)
  const timer = useRef()
  const run = () => {
    clearInterval(timer.current)
    setT(0)
    timer.current = setInterval(() => {
      setT((v) => {
        if (v >= 20) {
          clearInterval(timer.current)
          return 20
        }
        return +(v + 0.1).toFixed(1)
      })
    }, 100)
  }
  useEffect(() => () => clearInterval(timer.current), [])

  const k = timed ? (t ?? 0) / 20 : 1
  const fizzing = timed ? t !== null && t < 20 : true

  return (
    <div className={'glass-wrap' + (timed ? ' timed' : '')}>
      <div className="glass" key={dropKey}>
        <div className="water" style={{ '--tint': timed ? 0.12 + k * 0.5 : 0.55 }}>
          {fizzing &&
            BUBBLES.map((b, i) => (
              <i
                key={i}
                style={{
                  left: b.left + '%',
                  width: b.size,
                  height: b.size,
                  animationDelay: b.delay + 's',
                  animationDuration: b.dur + 's',
                }}
              />
            ))}
          {(!timed || (t !== null && t < 20)) && (
            <b className={'tablet' + (timed ? '' : ' loop')} style={timed ? { transform: `translateX(-50%) scale(${1 - k})` } : undefined} />
          )}
          {timed && t === null && <b className="tablet waiting" />}
        </div>
      </div>
      {timed && (
        <div className="glass-ui">
          <div className="clock" aria-live="polite">
            <strong>{(t ?? 0).toFixed(1)}</strong> sec
          </div>
          <button className="btn" onClick={run}>
            {t === null ? 'Drop the tablet' : t >= 20 ? 'Drop another' : 'Fizzing'}
          </button>
          <p className="fine">
            {t !== null && t >= 20
              ? 'Gone. No clumps, nothing left to stir.'
              : 'A HydraMax tablet dissolves in about twenty seconds.'}
          </p>
        </div>
      )}
    </div>
  )
}

export function Faq({ items }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Price({ p, pack = 1 }) {
  const now = pack === 3 ? p.pack3 : p.price
  return (
    <span className="price">
      ${now.toFixed(2)}
      {pack === 1 && p.compare && <s>${p.compare.toFixed(2)}</s>}
    </span>
  )
}
