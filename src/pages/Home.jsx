import { useState } from 'react'
import { Link } from '../App.jsx'
import Portfolio from '../Portfolio.jsx'
import HeroCarousel from '../HeroCarousel.jsx'
import ProductCards from '../ProductCards.jsx'
import TabletStack from '../TabletStack.jsx'
import Reviews from '../Reviews.jsx'
import StoryTeaser from '../StoryTeaser.jsx'
import ShopFlavours from '../ShopFlavours.jsx'
import tabletImg from '../assets/tablet-lying.webp'
import faceImg from '../assets/tablet-face.webp'
import hydramaxImg from '../assets/products/hydramax-tube.webp'
import femelisImg from '../assets/products/femelis-meno-straight.webp'
import berriesImg from '../assets/products/berries.webp'
import flSport from '../assets/products/flavour-sport.webp'
import flStrawberry from '../assets/products/flavour-strawberry.webp'
import flBerries from '../assets/products/flavour-berries.webp'
import flDetox from '../assets/products/flavour-detox.webp'

// HydraMax flavours, cut from the brand's range artwork.
const FLAVOURS = [
  { name: 'Hydration + Sport, orange', img: flSport },
  { name: 'Hydration Strawberry', img: flStrawberry },
  { name: 'Hydration Berries, zero sugar', img: flBerries },
  { name: 'Hydration + Detox, lemon', img: flDetox },
]

/* UPSA brand homepage. Two products, HydraMax and Femelis MENO, shown as equals.
   Product facts come from the Indian pack artwork (HydraMax Hydra Zero label,
   Femelis MENO carton); brand facts from UPSA's published history. */

const SHOW_CLOSING = false

export default function Home() {
  return (
    <>
      {/* HERO BANNER */}
      <HeroCarousel />

      {/* CLAIMS BAND (HydraMax) */}
      <section className="band" aria-label="What HydraMax is not">
        <div className="wrap">
          <p>
            Not a salt bomb. No stevia. No clumps.
            <br />
            No lingering aftertaste. Just a clean fizz.
          </p>
        </div>
      </section>

      {/* UPSA PRODUCTS: HydraMax or Femelis */}
      <Portfolio />

      {/* SHOP NOW: the four flavours */}
      <ShopFlavours />

      {/* BRAND INTRO */}
      <section className="sec intro">
        <div className="wrap split">
          <div>
            <h2>A French pharmaceutical laboratory since 1935.</h2>
            <TabletStack />
          </div>
          <div>
            <p className="big">
              UPSA began in Agen, in south-west France, when Dr Camille Bru created the first
              effervescent medicine. Ninety years on, the same laboratory makes HydraMax and
              Femelis MENO.
            </p>
            <ul className="ticks">
              <li><strong>Made in France.</strong> Both products are made by UPSA in France and imported.</li>
              <li><strong>Effervescent expertise.</strong> The craft UPSA started with is in every HydraMax tablet.</li>
              <li><strong>Clear labels.</strong> What goes into each product is printed on the pack.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PRODUCT CARDS: HydraMax and Femelis MENO */}
      <ProductCards />

      {/* WHY UPSA */}
      <section className="sec wy" aria-labelledby="wy-title">
        <div className="wrap">
          <header className="wy-head">
            <h2 id="wy-title">Why people choose UPSA</h2>
            <p>A French laboratory with ninety years of effervescent know-how, behind both of our products.</p>
          </header>
          <div className="wy-grid">
            <article className="wy-card wy-lab">
              <div className="wy-tile"><img src={tabletImg} alt="" /></div>
              <h3>The laboratory that invented the effervescent medicine, in Agen in 1935.</h3>
              <Link to="/story" className="wy-btn">Read our story<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg></i></Link>
            </article>
            <article className="wy-card wy-fr">
              <div className="wy-photo"><img className="wy-tube" src={hydramaxImg} alt="" /><img className="wy-berries" src={berriesImg} alt="" /></div>
              <p className="wy-two"><b>Made in France.</b> Both products are made by UPSA and imported.</p>
            </article>
            <article className="wy-card wy-stat">
              <div>
                <b className="wy-num">90</b>
                <p>Years since UPSA was founded in Agen, France.</p>
              </div>
              <img className="wy-coin" src={faceImg} alt="" />
            </article>
            <article className="wy-card wy-duo">
              <p className="wy-two"><b>Four flavours, one fizz.</b> Berries with zero sugar, strawberry, orange sport and lemon detox.</p>
              <ul className="wy-flav" aria-label="HydraMax flavours">
                {FLAVOURS.map(f => <li key={f.name}><img src={f.img} alt={'HydraMax ' + f.name} /></li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <Reviews />

      {/* STORY PREVIEW */}
      <StoryTeaser />

      {/* CLOSING CTA: hidden for now. Set SHOW_CLOSING to true to bring it back. */}
      {SHOW_CLOSING && <Closing />}
    </>
  )
}

/* Closing call to action: one tile per product, each opening onto its own shop.
   Copy repeats only facts printed on the packs. */
function Closing() {
  const [note, setNote] = useState(false)
  const Arrow = () => <i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6" /></svg></i>
  return (
    <section className="cl" aria-labelledby="cl-title">
      <div className="wrap">
        <header className="cl-head">
          <h2 id="cl-title">Two products. One French laboratory.</h2>
          <p>Made by UPSA in France. Pick the one that fits your day.</p>
        </header>
        <div className="cl-grid">
          <article className="cl-tile cl-hyd">
            <div className="cl-copy">
              <span className="cl-kind">Effervescent tablets</span>
              <h3>HydraMax</h3>
              <p>Sugar-free hydration with four electrolytes and vitamin C, in red fruits berries.</p>
              <span className="cl-price">MRP ₹750 for 16 tablets</span>
              <Link to="/shop" className="cl-btn">Shop HydraMax<Arrow /></Link>
            </div>
            <div className="cl-art" aria-hidden="true">
              <img className="cl-tube" src={hydramaxImg} alt="" />
              <img className="cl-berries" src={berriesImg} alt="" />
            </div>
          </article>
          <article className="cl-tile cl-fem">
            <div className="cl-copy">
              <span className="cl-kind">Capsules</span>
              <h3>Femelis MENO</h3>
              <p>A non-hormonal supplement for adult women, with PureCytonin and vitamin E.</p>
              <span className="cl-price">MRP ₹2,450 for 30 capsules</span>
              <button className="cl-btn" onClick={() => setNote(true)}>Shop Femelis MENO<Arrow /></button>
              {note && <span className="cl-note" role="status">The Femelis MENO shop link will be added here.</span>}
            </div>
            <div className="cl-art" aria-hidden="true">
              <img className="cl-box" src={femelisImg} alt="" />
            </div>
          </article>
        </div>
        <p className="cl-fine">Health supplements, not for medicinal use. MRP includes all taxes.</p>
      </div>
    </section>
  )
}
