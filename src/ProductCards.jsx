import { useState } from 'react'
import { Link } from './App.jsx'
import { Tube3D, Box3D } from './Product3D.jsx'
import tubeImg from './assets/products/hydramax-tube.webp'
import boxImg from './assets/products/femelis-meno-straight.webp'

/* Product showcases for the UPSA homepage (reference: dark product stage).
   Headline with a hand-drawn ring, the pack standing in an arch, fact chips and
   an accordion. Every figure is copied from the Indian pack artwork. The reference's
   "someone just bought this" chips are left out: they would be invented activity. */

const showcases = [
  {
    id: 'hydramax',
    next: 'femelis',
    nextName: 'Femelis MENO',
    lines: ['HydraMax', 'zero sugar', 'hydration'],
    badge: 'drop',
    price: '₹750',
    per: '16 effervescent tablets, MRP incl. of all taxes',
    blurb: 'Red fruits berries effervescent tablets with four electrolytes and vitamin C.',
    accent: '#2b8fd6',
    arch: 'linear-gradient(180deg, #a9cfe8 0%, #5e93c2 100%)',
    img: tubeImg,
    imgCls: 'tube',
    chips: [
      { icon: 'Na', text: <><b>4 electrolytes</b> with vitamin C</> , tag: '+' },
      { icon: '16', text: <><b>Effervescent</b> tablets per tube</>, tag: '✓' },
    ],
    cta: { to: '/shop', label: 'Shop HydraMax' },
    panels: [
      ['Description', <p key="d">Maximize your hydration. Dissolve 2 tablets in 200 ml of water once a day, or 1 tablet in 100 ml twice a day. Not for medicinal use.</p>],
      ['Nutrition', (
        <table key="n" className="ps-table">
          <caption>Per serving of 2 tablets</caption>
          <tbody>
            <tr><th>Energy</th><td>19 kcal</td></tr>
            <tr><th>Carbohydrate</th><td>7.0 g</td></tr>
            <tr><th>Sodium</th><td>230 mg</td></tr>
            <tr><th>Potassium</th><td>300 mg</td></tr>
            <tr><th>Chloride</th><td>270 mg</td></tr>
            <tr><th>Magnesium</th><td>60 mg</td></tr>
            <tr><th>Vitamin C</th><td>24 mg</td></tr>
          </tbody>
        </table>
      )],
      ['Ingredients', <p key="i">Bulking agent (INS 953), acidity regulator (citric acid), sodium bicarbonate, potassium chloride, magnesium citrate, natural flavour (red fruits berries), anti-caking agent (INS 1521), vitamin C (L-ascorbic acid), sweetener (INS 955).</p>],
    ],
  },
  {
    id: 'femelis',
    next: 'hydramax',
    nextName: 'HydraMax',
    lines: ['Femelis', 'MENO', 'capsules'],
    badge: 'leaf',
    price: '₹2,450',
    per: '30 capsules, MRP incl. of all taxes',
    blurb: 'A non-hormonal nutraceutical for adult women, with purified pollen extract and vitamin E.',
    accent: '#d6337f',
    arch: 'linear-gradient(180deg, #f3bfd7 0%, #c05a8c 100%)',
    img: boxImg,
    imgCls: 'box',
    chips: [
      { icon: '320', text: <><b>mg PureCytonin</b> per capsule</>, tag: '+' },
      { icon: '1×', text: <><b>One capsule</b> a day</>, tag: '✓' },
    ],
    cta: { label: 'Shop Meno', pending: 'The Femelis MENO shop link will be added here.' },
    panels: [
      ['Description', <p key="d">A non-hormonal supplement for adult women: PureCytonin, a purified cytoplasmic pollen extract, with vitamin E. 1 capsule a day. Not for medicinal use.</p>],
      ['Nutrition', (
        <table key="n" className="ps-table">
          <caption>Per capsule (495 mg)</caption>
          <tbody>
            <tr><th>Energy</th><td>2.0 kcal</td></tr>
            <tr><th>Carbohydrate</th><td>0.38 g</td></tr>
            <tr><th>Protein</th><td>0.03 g</td></tr>
            <tr><th>Vitamin E</th><td>10 mg</td></tr>
            <tr><th>PureCytonin</th><td>320 mg</td></tr>
          </tbody>
        </table>
      )],
      ['Ingredients', <p key="i">PureCytonin purified cytoplasmic pollen extract with vitamin E, in a capsule. The full ingredient list is printed on the pack.</p>],
    ],
  },
]

function Badge({ kind }) {
  return (
    <span className="ps-badge" aria-hidden="true">
      {kind === 'drop' ? (
        <svg viewBox="0 0 24 24"><path d="M12 3c3 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.8 6-11z" fill="#fff" /></svg>
      ) : (
        <svg viewBox="0 0 24 24"><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zm0 0 7-7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      )}
    </span>
  )
}

const Check = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

function Showcase({ s }) {
  const [open, setOpen] = useState(0)
  const [note, setNote] = useState(false)
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <article className="ps" id={s.id} style={{ '--acc': s.accent, '--arch': s.arch }} aria-labelledby={s.id + '-t'}>
      <div className="ps-left">
        <h2 id={s.id + '-t'} className="ps-title">
          <span className="ps-l1">{s.lines[0]}</span>
          <span className="ps-l2">{s.lines[1]}
            <svg className="ps-arrow" viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h52M42 3l12 9-12 9" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="ps-l3">{s.lines[2]}<Badge kind={s.badge} /></span>
        </h2>
        <p className="ps-price">{s.price}</p>
        <p className="ps-per">{s.per}</p>
        <p className="ps-blurb">{s.blurb}</p>
        <div className="ps-actions">
          {s.cta.to ? (
            <Link to={s.cta.to} className="ps-btn"><Check />{s.cta.label}</Link>
          ) : (
            <button className="ps-btn" onClick={() => setNote(true)}><Check />{s.cta.label}</button>
          )}
        </div>
        {note && <p className="ps-note" role="status">{s.cta.pending}</p>}
      </div>

      <div className="ps-mid">
        <div className="ps-arch" aria-hidden="true">
        </div>
        {s.imgCls === 'tube' ? <Tube3D /> : <Box3D />}
        {s.extra && <img className="ps-extra" src={s.extra} alt="" />}
        {s.chips.map((c, i) => (
          <div key={i} className={'ps-chip ps-chip-' + i}>
            <span className="ps-chip-icon">{c.icon}</span>
            <span className="ps-chip-text">{c.text}</span>
            <span className="ps-chip-tag" aria-hidden="true">{c.tag}</span>
          </div>
        ))}
      </div>

      <div className="ps-right">
        <div className="ps-nav">
          <button onClick={() => go(s.next)} aria-label={'Previous product: ' + s.nextName}>←</button>
          <button onClick={() => go(s.next)} aria-label={'Next product: ' + s.nextName}>→</button>
        </div>
        <div className="ps-acc">
          {s.panels.map(([title, body], i) => (
            <div key={title} className={'ps-acc-item' + (open === i ? ' open' : '')}>
              <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {title}<span aria-hidden="true">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <div className="ps-acc-body">{body}</div>}
            </div>
          ))}
        </div>
      </div>
    </article>
  )
}

// Showcases hidden for now. Remove an id to show it again.
export const HIDDEN = ['femelis']

export default function ProductCards() {
  return (
    <section className="pss" aria-label="Our products">
      <div className="wrap pss-in">
        {showcases.filter(s => !HIDDEN.includes(s.id)).map((s) => <Showcase key={s.id} s={s} />)}
      </div>
    </section>
  )
}
