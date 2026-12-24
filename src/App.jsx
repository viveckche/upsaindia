import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { byHandle, label, money, products } from './data.js'
import { ProductImage } from './ui.jsx'
import logoUrl from './assets/upsa-logo.svg'
import Home from './pages/Home.jsx'
import Science from './pages/Science.jsx'
import Story from './pages/Story.jsx'
import Shop from './pages/Shop.jsx'
import Product from './pages/Product.jsx'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

const FREE_SHIPPING = 40

const readHash = () => {
  try {
    return window.location.hash.slice(1) || '/'
  } catch {
    return '/'
  }
}

export function Link({ to, className, children, ...rest }) {
  const { navigate } = useStore()
  return (
    <a
      href={'#' + to}
      className={className}
      onClick={(e) => {
        e.preventDefault()
        navigate(to)
      }}
      {...rest}
    >
      {children}
    </a>
  )
}

export default function App() {
  const [path, setPath] = useState(readHash)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const navigate = (to) => {
    const [route, anchor] = to.split('#')
    const target = route || '/'
    setPath(target)
    setMenuOpen(false)
    try {
      window.history.pushState(null, '', '#' + target)
    } catch {
      /* sandboxed previews may block history; state routing still works */
    }
    if (anchor) {
      setTimeout(() => document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
    } else {
      window.scrollTo(0, 0)
    }
  }

  useEffect(() => {
    const sync = () => setPath(readHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const add = (handle, pack = 1, qty = 1) => {
    setCart((c) => {
      const id = handle + ':' + pack
      const hit = c.find((i) => i.id === id)
      return hit
        ? c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i))
        : [...c, { id, handle, pack, qty }]
    })
    setCartOpen(true)
  }
  const setQty = (id, qty) =>
    setCart((c) => (qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))))

  const count = cart.reduce((n, i) => n + i.qty, 0)
  const store = useMemo(() => ({ navigate, add, path }), [path])

  let page
  if (path.startsWith('/product/')) page = <Product handle={path.split('/')[2]} key={path} />
  else if (path === '/science') page = <Science />
  else if (path === '/story') page = <Story />
  else if (path === '/shop') page = <Shop />
  else page = <Home />

  return (
    <Ctx.Provider value={store}>
      <a className="skip" href="#main">Skip to content</a>
      <div className="announce" role="region" aria-label="Current offers">
        <div className="announce-track">
          {[0, 1].map((k) => (
            <div className="announce-set" key={k} aria-hidden={k === 1}>
              <span>UPSA, a French laboratory since 1935</span>
              <span>HydraMax: sugar-free effervescent hydration</span>
              <span>Femelis MENO: non-hormonal supplement for adult women</span>
              <span>Imported from France</span>
            </div>
          ))}
        </div>
      </div>

      <header className="nav">
        <div className="wrap nav-in">
          <Link to="/" className="logo" aria-label="UPSA home">
            <span className="brand-logo logo-img" style={{ "--logo": `url("${logoUrl}")` }} aria-hidden="true" />
          </Link>
          <nav className={'nav-links' + (menuOpen ? ' open' : '')} aria-label="Main">
            {[
              ['/#hydramax', 'HydraMax'],
              // ['/#femelis', 'Femelis MENO'],  hidden while its showcase is hidden
              ['/science', 'Science'],
              ['/story', 'Our story'],
              ['/#contact', 'Contact us'],
            ].map(([to, t]) => (
              <Link key={to} to={to} className={path === to ? 'on' : ''}>
                {t}
              </Link>
            ))}
          </nav>
          <div className="nav-right">
            <form className={'nav-search' + (searchOpen ? ' open' : '')} role="search"
              onSubmit={e => { e.preventDefault(); setSearchOpen(false); navigate('/shop') }}>
              <button type="button" className="nav-search-btn" aria-label="Search"
                onClick={() => { setSearchOpen(o => !o); setTimeout(() => document.getElementById('nav-q')?.focus(), 0) }}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
              </button>
              <label htmlFor="nav-q" className="sr">Search products</label>
              <input id="nav-q" type="search" placeholder="Search" autoComplete="off" />
            </form>
            <button className="cart-icon" onClick={() => setCartOpen(true)} aria-label={`Cart, ${count} item${count === 1 ? '' : 's'}`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
            <button
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-label="Menu"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <i /><i />
            </button>
          </div>
        </div>
      </header>

      <main id="main">{page}</main>

      <Footer />
      <Cart
        open={cartOpen}
        close={() => setCartOpen(false)}
        cart={cart}
        setQty={setQty}
        goShop={() => {
          setCartOpen(false)
          navigate('/shop')
        }}
      />
    </Ctx.Provider>
  )
}

function Cart({ open, close, cart, setQty, goShop }) {
  const [note, setNote] = useState(false)
  const lines = cart.map((i) => {
    const p = byHandle(i.handle)
    const unit = i.pack === 3 ? p.pack3 : p.price
    return { ...i, p, unit }
  })
  const total = lines.reduce((s, l) => s + l.unit * l.qty, 0)
  const left = Math.max(0, FREE_SHIPPING - total)

  useEffect(() => {
    if (!open) return
    const esc = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <div className={'drawer-shell' + (open ? ' open' : '')} aria-hidden={!open}>
      <div className="scrim" onClick={close} />
      <aside className="drawer" role="dialog" aria-label="Cart">
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button className="x" onClick={close} aria-label="Close cart">Close</button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty. Pick a formula for the moment you need it.</p>
            <button className="btn" onClick={goShop}>Shop all formulas</button>
          </div>
        ) : (
          <>
            <div className="ship">
              <p>
                {left > 0
                  ? `Add ${money(left)} more for free shipping.`
                  : 'You have free shipping on this order.'}
              </p>
              <div className="ship-bar"><i style={{ width: Math.min(100, (total / FREE_SHIPPING) * 100) + '%' }} /></div>
            </div>
            <ul className="lines">
              {lines.map((l) => (
                <li key={l.id} style={{ '--accent': l.p.accent }}>
                  <ProductImage p={l.p} className="line-img" width={200} />
                  <div className="line-body">
                    <strong>HydraMax {label(l.p)}</strong>
                    <span>{l.pack === 3 ? '3-tube pack' : '1 tube'}</span>
                    <div className="qty small">
                      <button onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease quantity">−</button>
                      <span>{l.qty}</span>
                      <button onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>
                  <span className="line-price">{money(l.unit * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="total"><span>Subtotal</span><strong>{money(total)}</strong></div>
              <button className="btn wide" onClick={() => setNote(true)}>Check out</button>
              {note && (
                <p className="fine">
                  This is a design concept. In production this button hands the cart to the store’s
                  Shopify checkout.
                </p>
              )}
              <p className="fine">Shipping is calculated at checkout.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function Footer() {
  const [sent, setSent] = useState(false)
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-sign">
            <span className="brand-logo footer-logo" style={{ "--logo": `url("${logoUrl}")` }} aria-hidden="true" />
            <h2>News from UPSA.</h2>
            <p>Product news on HydraMax and Femelis MENO, by email.</p>
            {sent ? (
              <p className="sent">Thanks. Sign-up will be connected when the site goes live.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSent(true)
                }}
              >
                <label className="sr" htmlFor="email">Email address</label>
                <input id="email" type="email" required placeholder="you@example.com" />
                <button className="btn light">Sign up</button>
              </form>
            )}
          </div>
          <div className="footer-cols">
            <div>
              <h3>Products</h3>
              <Link to="/#hydramax">HydraMax</Link>
              {/* <Link to="/#femelis">Femelis MENO</Link>  hidden while its showcase is hidden */}
              <Link to="/shop">Shop HydraMax</Link>
              <Link to="/science">How HydraMax works</Link>
            </div>
            <div>
              <h3>UPSA</h3>
              <Link to="/story">Our story</Link>
              <span>Contact us</span>
            </div>
            <div>
              <h3>Help</h3>
              <span>Orders</span>
              <span>Shipping policy</span>
              <span>Refund policy</span>
              <span>Subscription policy</span>
              <span>Privacy policy</span>
              <span>Terms &amp; conditions</span>
            </div>
          </div>
        </div>
        <div className="footer-base">
          <span>© 2026 UPSA</span>
          <span>
            Redesign concept, not the live store. Product details follow the HydraMax and Femelis MENO
            pack artwork; anything marked “to confirm” is waiting on approved label data.
          </span>
        </div>
      </div>
    </footer>
  )
}
