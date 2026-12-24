import { useState } from 'react'
import { Link, useStore } from '../App.jsx'
import { byHandle, DIRECTIONS, faqs, label, money, products } from '../data.js'
import { Faq, Price, ProductImage, Tube } from '../ui.jsx'

export default function Product({ handle }) {
  const { add } = useStore()
  const p = byHandle(handle)
  const [img, setImg] = useState(0)
  const [pack, setPack] = useState(1)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('ingredients')

  if (!p) {
    return (
      <section className="sec">
        <div className="wrap empty">
          <h1>We couldn’t find that formula.</h1>
          <Link to="/shop" className="btn">Shop all formulas</Link>
        </div>
      </section>
    )
  }

  const unit = pack === 3 ? p.pack3 : p.price
  const related = products.filter((x) => x.handle !== p.handle).slice(0, 3)

  return (
    <div style={{ '--accent': p.accent }}>
      <section className="pdp">
        <div className="wrap pdp-in">
          <div className="gallery">
            <div className="gallery-main">
              {img < 2 ? <ProductImage p={p} idx={img} width={1200} /> : <div className="pimg"><Tube p={p} /></div>}
            </div>
            <div className="thumbs" role="group" aria-label="Product images">
              {p.images.map((s, i) => (
                <button key={s} className={i === img ? 'on' : ''} onClick={() => setImg(i)} aria-label={`Image ${i + 1}`} aria-pressed={i === img}>
                  <ProductImage p={p} idx={i} width={200} />
                </button>
              ))}
            </div>
          </div>

          <div className="buy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/shop">Shop all</Link> / <span>{p.name}</span>
            </nav>
            <p className="buy-moment">{p.moment}</p>
            <h1>HydraMax {p.name}</h1>
            <p className="lede">{p.line}</p>

            <ul className="ticks compact">
              {p.highlights.map((x) => <li key={x}>{x}</li>)}
            </ul>

            <fieldset>
              <legend>Formula{p.flavour ? `: ${p.name}, ${p.flavour}` : `: ${p.name}`}</legend>
              <div className="swatches">
                {products.map((x) => (
                  <Link key={x.handle} to={'/product/' + x.handle} className={'swatch' + (x.handle === p.handle ? ' on' : '')} style={{ '--accent': x.accent }} aria-current={x.handle === p.handle}>
                    <i />{label(x)}
                  </Link>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Pack size</legend>
              <div className="packs">
                {[[1, '1 tube', p.price], [3, '3-tube pack', p.pack3]].map(([n, t, pr]) => (
                  <label key={n} className={pack === n ? 'on' : ''}>
                    <input type="radio" name="pack" checked={pack === n} onChange={() => setPack(n)} />
                    <strong>{t}</strong>
                    <span>{money(pr)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="buy-row">
              <div className="qty">
                <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
                <span aria-live="polite">{qty}</span>
                <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">+</button>
              </div>
              <button className="btn wide" onClick={() => add(p.handle, pack, qty)}>
                Add to cart, {money(unit * qty)}
              </button>
            </div>
            <p className="fine">
              {pack === 1 && p.compare ? `Was ${money(p.compare)}. ` : ''}
              Free shipping on orders $40+. 30-day satisfaction guarantee.
            </p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div>
            <h2>What’s in the tablet.</h2>
            <p className="howto">{DIRECTIONS}</p>
          </div>
          <div>
            <div className="tabs" role="tablist">
              {[['ingredients', 'Ingredients'], ['nutrition', 'Nutritional information']].map(([k, t]) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{t}</button>
              ))}
            </div>
            {tab === 'ingredients' ? (
              <div className="panel" role="tabpanel">
                <p>{p.ingredients || 'Ingredient list to confirm from the product label.'}</p>
                {p.toConfirm && <p className="slot-note">To confirm: {p.toConfirm}</p>}
              </div>
            ) : (
              <div className="panel" role="tabpanel">
                <table className="facts">
                  <thead><tr><th>Per tablet</th><th>Amount</th></tr></thead>
                  <tbody>
                    {['Sodium', 'Potassium', 'Magnesium', 'Chloride'].map((n) => (
                      <tr key={n}><th scope="row">{n}</th><td>See label</td></tr>
                    ))}
                  </tbody>
                </table>
                <p className="slot-note">
                  To confirm: per-tablet amounts are not published on the current site. Fill this
                  table from the approved supplement facts panel.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <h2>Good to know.</h2>
          <Faq items={faqs.filter((f) => !/Which formula/.test(f.q))} />
        </div>
      </section>

      <section className="sec related">
        <div className="wrap">
          <div className="sec-head">
            <h2>For other moments.</h2>
            <Link to="/shop" className="tlink">Shop all seven</Link>
          </div>
          <div className="grid">
            {related.map((r) => (
              <article className="card" key={r.handle} style={{ '--accent': r.accent }}>
                <Link to={'/product/' + r.handle} className="card-stage" aria-label={'HydraMax ' + r.name}>
                  <ProductImage p={r} width={700} />
                </Link>
                <div className="card-body">
                  <span className="card-moment">{r.moment}</span>
                  <h3><Link to={'/product/' + r.handle}>HydraMax {r.name}</Link></h3>
                  <div className="card-foot">
                    <Price p={r} />
                    <button className="btn small" onClick={() => add(r.handle)}>Add to cart</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
