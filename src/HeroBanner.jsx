import { Link } from './App.jsx'
import tubeImg from './assets/products/hydramax-tube.webp'
import femelisImg from './assets/products/femelis-meno-straight.webp'
import berriesImg from './assets/products/berries.webp'

/* Homepage hero: content left, products right, on a soft studio gradient.
   The Femelis MENO carton and the HydraMax tube stand upright side by side,
   and the whole group is mirrored onto a glossy surface. Claims are from the packs. */

export default function HeroBanner() {
  return (
    <section className="hb" aria-labelledby="hb-title">
      <div className="wrap hb-in">
        <div className="hb-content">
          <p className="hb-eyebrow">UPSA, SINCE 1935</p>
          <h1 id="hb-title" className="hb-title">
            Two everyday supplements<sup>*</sup>, made in France
          </h1>
          <p className="hb-sub">
            Sugar-free HydraMax hydration tablets and non-hormonal Femelis MENO capsules.
          </p>
          <div className="hb-ctas">
            <Link to="/#hydramax" className="hb-btn">Discover HydraMax</Link>
            <Link to="/#femelis" className="hb-btn hb-btn-alt">Discover Femelis MENO</Link>
          </div>
          <p className="hb-note">*Health supplements, not for medicinal use. Read the label before use.</p>
        </div>

        <div className="hb-products">
          <div className="hb-group">
            <img className="hb-femelis" src={femelisImg} alt="Femelis MENO carton" />
            <img className="hb-tube" src={tubeImg} alt="HydraMax Hydra Zero tube" />
            <img className="hb-berries" src={berriesImg} alt="" />
          </div>
        </div>
      </div>
    </section>
  )
}
