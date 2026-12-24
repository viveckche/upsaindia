import { useState } from 'react'
import { Link } from './App.jsx'
import flBerries from './assets/products/flavour-berries.webp'
import flStrawberry from './assets/products/flavour-strawberry.webp'
import flSport from './assets/products/flavour-sport.webp'
import flDetox from './assets/products/flavour-detox.webp'

/* "Ninety years of French self-care": an editorial story preview.
   Meta column, large headline, a short two-column note, and a strip of chapter
   slides that bleeds off the right edge with a caption card and arrows.
   Captions only repeat facts already stated elsewhere on the site. */

// One slide per HydraMax flavour. Captions repeat what each pack says.
const SLIDES = [
  { key: 'berries', title: 'Hydration Berries', text: 'Zero sugar. Electrolytes and vitamin C, in a berries flavour.', img: flBerries },
  { key: 'strawberry', title: 'Hydration Strawberry', text: 'Electrolytes and vitamin C, in a strawberry flavour.', img: flStrawberry },
  { key: 'sport', title: 'Hydration + Sport', text: 'Electrolytes with magnesium, ginseng and BCAA, in an orange flavour.', img: flSport },
  { key: 'detox', title: 'Hydration + Detox', text: 'Electrolytes with artichoke and ginger, in a lemon flavour.', img: flDetox },
]

export default function StoryTeaser() {
  const [i, setI] = useState(0)
  const go = d => setI(v => (v + d + SLIDES.length) % SLIDES.length)
  const s = SLIDES[i]
  return (
    <section className="st" aria-labelledby="st-title">
      <div className="st-rings" aria-hidden="true"><span /><span /><span /></div>
      <div className="wrap st-grid">
        <dl className="st-meta">
          <div><dt>Founded</dt><dd>1935</dd></div>
          <div><dt>Home</dt><dd>Agen, France</dd></div>
        </dl>

        <h2 id="st-title" className="st-title">Ninety years of French self-care.</h2>

        <div className="st-note">
          <h3>UPSA</h3>
          <p>A French pharmaceutical laboratory, founded in Agen.</p>
          <p>From the first effervescent medicine to today's supplements.</p>
        </div>

        <div className="st-strip-wrap">
          <div className="st-view">
          <div className="st-strip" style={{ '--i': i }}>
            {SLIDES.map((sl, k) => (
              <figure key={sl.key} className={'st-slide st-slide-' + sl.key + (k === i ? ' on' : '')}
                aria-hidden={k !== i}>
                <img src={sl.img} alt="" />
              </figure>
            ))}
          </div>
          </div>
          <div className="st-card">
            <div aria-live="polite">
              <strong>{s.title}</strong>
              <p>{s.text}</p>
            </div>
            <div className="st-arrows">
              <button onClick={() => go(-1)} aria-label="Previous chapter">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button onClick={() => go(1)} aria-label="Next chapter">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="st-foot">
          <Link to="/story" className="st-play">
            <span className="st-play-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z" /></svg>
            </span>
            Read our story
          </Link>
          <p>
            In 1935 a doctor in Agen worked out how to make a medicine effervescent. UPSA has been
            refining its craft ever since, from effervescent tablets to HydraMax, now in four
            flavours.
          </p>
        </div>

        <div className="st-count" aria-hidden="true">
          <span className="st-slash" />
          <b>90</b>
          <small>years</small>
        </div>
      </div>
    </section>
  )
}
