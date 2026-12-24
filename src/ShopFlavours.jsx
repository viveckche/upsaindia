import { Link } from './App.jsx'
import flSport from './assets/products/flavour-sport.webp'
import flStrawberry from './assets/products/flavour-strawberry.webp'
import flBerries from './assets/products/flavour-berries.webp'
import flDetox from './assets/products/flavour-detox.webp'

/* Shop now: one card per HydraMax flavour, the Berries card raised as the lead.
   Badges and lines repeat what each pack says. Only Berries (Hydra Zero) has a
   confirmed MRP so far; the others say so rather than show a made-up price. */

const FLAVOURS = [
  { key: 'berries', badge: 'Zero sugar', name: 'Hydration Berries', taste: 'Berries', img: flBerries, price: 'MRP ₹750 for 16 tablets', lead: true },
  { key: 'detox', badge: 'With artichoke', name: 'Hydration + Detox', taste: 'Lemon', img: flDetox, price: null },
  { key: 'strawberry', badge: 'Vitamin C', name: 'Hydration Strawberry', taste: 'Strawberry', img: flStrawberry, price: null },
  { key: 'sport', badge: 'With BCAA', name: 'Hydration + Sport', taste: 'Orange', img: flSport, price: null },
]

export default function ShopFlavours() {
  return (
    <section className="sf" aria-labelledby="sf-title">
      <div className="wrap">
        <header className="sf-head">
          <h2 id="sf-title">Four flavours.<br />One clean fizz.</h2>
          <p>Effervescent electrolyte tablets made by UPSA in France. Drop one in water and pick your flavour.</p>
          <Link to="/shop" className="sf-all">Shop all <span aria-hidden="true">→</span></Link>
        </header>
        <ul className="sf-grid">
          {FLAVOURS.map(f => (
            <li key={f.key} className={'sf-card sf-' + f.key + (f.lead ? ' lead' : '')}>
              <span className="sf-badge">{f.badge}</span>
              <span className="sf-pill">{f.taste} flavour</span>
              <h3>{f.name}</h3>
              <div className="sf-img"><img src={f.img} alt={'HydraMax ' + f.name} /></div>
              <Link to="/shop" className="sf-btn">Shop now{f.lead && <span aria-hidden="true"> →</span>}</Link>
              <span className="sf-price">{f.price || '16 tablets. MRP to be confirmed'}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
