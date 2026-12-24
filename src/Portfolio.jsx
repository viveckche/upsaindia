import { useState, useRef } from 'react'
import { Link } from './App.jsx'
import hydramaxImg from './assets/products/hydramax-tube.webp'
import detoxImg from './assets/products/detox-tube.webp'
import lemonImg from './assets/products/lemon.webp'
import berriesImg from './assets/products/berries.webp'

/* Two UPSA effervescent tubes as a "this or that" poster section, placed under the hero:
   HydraMax Hydra Zero (rendered from its print label) and Hydra + Detox (cut out of the
   brand's pack photo). Every fact below is printed on those packs. */

function Arrow({ className }) {
  return (
    <svg className={'pm-arrow ' + className} viewBox="0 0 150 120" aria-hidden="true">
      <path d="M8 14 C 52 6, 92 18, 84 48 C 78 70, 50 66, 58 46 C 66 26, 112 40, 122 92" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      <path d="M106 80 L122 96 L134 74" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Portfolio() {
  const [note, setNote] = useState(false)
  const stage = useRef(null)
  // Cursor position over the stage, -1..1 on each axis, drives a light parallax on the packs.
  const onMove = e => {
    const el = stage.current, r = el.getBoundingClientRect()
    el.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3))
    el.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3))
  }
  const onLeave = () => { stage.current.style.setProperty('--mx', 0); stage.current.style.setProperty('--my', 0) }
  return (
    <section className="pm" aria-labelledby="pm-title">
      <div className="wrap">
        <header className="pm-head">
          <h2 id="pm-title" className="pm-title">
            <span>Pure <b className="pm-w-hyd">hydration</b></span>
            <em aria-hidden="true">or</em>
            <span className="sr"> or </span>
            <span>hydration + <b className="pm-w-detox">detox</b>?</span>
          </h2>
        </header>

        <div className="pm-stage" ref={stage} onMouseMove={onMove} onMouseLeave={onLeave}>
          {/* HydraMax: description top left, panel bottom left */}
          <div className="pm-desc pm-desc-a">
            <strong>Maximize your hydration.</strong> Sugar-free effervescent tablets with
            electrolytes and vitamin C, in a red fruits berries flavour.
          </div>
          <Arrow className="pm-arrow-a" />
          <div className="pm-panel pm-panel-a">
            <span>Effervescent tablets</span>
            <h3>HydraMax</h3>
            <span className="pm-mrp">MRP ₹750 for 16 tablets</span>
          </div>

          {/* Hydra + Detox: panel top right, description bottom right */}
          <div className="pm-panel pm-panel-b">
            <span>Effervescent tablets</span>
            <h3>Hydra + Detox</h3>
            <span className="pm-mrp">16 tablets. MRP to be confirmed</span>
          </div>
          <Arrow className="pm-arrow-b" />
          <div className="pm-desc pm-desc-b">
            <strong>Lemon taste.</strong> Effervescent tablets with electrolytes, artichoke,
            ginger and birch. A food supplement.
          </div>

          <img className="pm-pack pm-pack-b" src={detoxImg} alt="Hydra + Detox tube, lemon taste" />
          {/* Sliced lemon for the lemon taste: its own layer, like the berries. */}
          <img className="pm-lemon" src={lemonImg} alt="" />
          <div className="pm-pack pm-pack-a">
            <img className="pm-tube" src={hydramaxImg} alt="HydraMax Hydra Zero tube, red fruits berries flavour" />
          </div>
          {/* The berries are their own layer so they move independently of the tube. */}
          <img className="pm-berries" src={berriesImg} alt="" />
        </div>

        <footer className="pm-foot">
          <p className="pm-pick">Pick yours.</p>
          <div className="pm-ctas">
            <Link to="/shop" className="pm-btn">Shop HydraMax</Link>
            <button className="pm-btn pm-btn-dx" onClick={() => setNote(true)}>Shop Hydra + Detox</button>
          </div>
          {note && <p className="pm-note" role="status">The Hydra + Detox shop link will be added here.</p>}
          <p className="fine">MRP includes all taxes.</p>
        </footer>
      </div>
    </section>
  )
}
