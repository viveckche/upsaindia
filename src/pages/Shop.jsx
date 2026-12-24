import { useMemo, useState } from 'react'
import { Link, useStore } from '../App.jsx'
import { label, money, needs, products } from '../data.js'
import { Price, ProductImage } from '../ui.jsx'

const sorts = {
  featured: ['Featured', null],
  low: ['Price, low to high', (a, b) => a.price - b.price],
  high: ['Price, high to low', (a, b) => b.price - a.price],
  az: ['Name, A to Z', (a, b) => label(a).localeCompare(label(b))],
}

export default function Shop() {
  const { add } = useStore()
  const [need, setNeed] = useState('all')
  const [sale, setSale] = useState(false)
  const [sort, setSort] = useState('featured')
  const [bundle, setBundle] = useState('daily')

  const list = useMemo(() => {
    let l = products.filter((p) => (need === 'all' || p.needs.includes(need)) && (!sale || p.compare))
    if (sorts[sort][1]) l = [...l].sort(sorts[sort][1])
    return l
  }, [need, sale, sort])

  const bp = products.find((p) => p.handle === bundle)

  return (
    <>
      <section className="page-hero shop">
        <div className="wrap">
          <h1>Shop all formulas.</h1>
          <p className="lede">Seven effervescent formulas. One tablet, one 16 fl oz glass.</p>
        </div>
      </section>

      <section className="sec shop-sec">
        <div className="wrap">
          <div className="toolbar">
            <div className="chips" role="group" aria-label="Filter by need">
              {needs.map((n) => (
                <button key={n.id} className={'chip plain' + (need === n.id ? ' on' : '')} aria-pressed={need === n.id} onClick={() => setNeed(n.id)}>
                  {n.label}
                </button>
              ))}
            </div>
            <div className="toolbar-right">
              <label className="check">
                <input type="checkbox" checked={sale} onChange={(e) => setSale(e.target.checked)} /> On sale
              </label>
              <label className="select">
                <span className="sr">Sort by</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}
                </select>
              </label>
            </div>
          </div>

          <p className="count" aria-live="polite">
            {list.length} {list.length === 1 ? 'formula' : 'formulas'}
          </p>

          {list.length === 0 ? (
            <div className="empty">
              <p>No formulas match those filters.</p>
              <button className="btn" onClick={() => { setNeed('all'); setSale(false) }}>Clear filters</button>
            </div>
          ) : (
            <div className="grid">
              {list.map((p, i) => (
                <article className={'card' + (i === 0 && sort === 'featured' && need === 'all' && !sale ? ' lead' : '')} key={p.handle} style={{ '--accent': p.accent }}>
                  <Link to={'/product/' + p.handle} className="card-stage" aria-label={'HydraMax ' + p.name}>
                    {p.compare && <span className="badge">Save {Math.round((1 - p.price / p.compare) * 100)}%</span>}
                    <ProductImage p={p} width={700} />
                  </Link>
                  <div className="card-body">
                    <span className="card-moment">{p.moment}</span>
                    <h2><Link to={'/product/' + p.handle}>HydraMax {p.name}</Link></h2>
                    <p>{p.line}</p>
                    <div className="card-foot">
                      <Price p={p} />
                      <button className="btn small" onClick={() => add(p.handle)} aria-label={`Add HydraMax ${p.name} to cart`}>
                        Add to cart
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="bundle" style={{ '--accent': bp.accent }}>
            <div className="bundle-art">
              <ProductImage p={bp} key={bp.handle} width={500} />
              <ProductImage p={bp} key={bp.handle + 'b'} width={500} />
              <ProductImage p={bp} key={bp.handle + 'c'} width={500} />
            </div>
            <div className="bundle-body">
              <h2>The 3-tube pack.</h2>
              <p>Three tubes of one formula, from {money(27.99)}.</p>
              <label className="select">
                <span>Formula</span>
                <select value={bundle} onChange={(e) => setBundle(e.target.value)}>
                  {products.map((p) => <option key={p.handle} value={p.handle}>{p.name}</option>)}
                </select>
              </label>
              <div className="row">
                <Price p={bp} pack={3} />
                <button className="btn" onClick={() => add(bp.handle, 3)}>Add 3-tube pack</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
