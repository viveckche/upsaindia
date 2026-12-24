import { Link } from '../App.jsx'
import { products, timeline } from '../data.js'
import { ProductImage } from '../ui.jsx'

export default function Story() {
  return (
    <>
      <section className="page-hero story">
        <div className="wrap">
          <p className="kicker">Agen, France, since 1935</p>
          <h1>We have been making tablets fizz for ninety years.</h1>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <h2>A pharmaceutical laboratory, before a drinks brand.</h2>
          <div className="prose">
            <p className="big">
              UPSA began with a country doctor. Dr Camille Bru noticed that fizzy drinks changed how
              the stomach behaved, and in 1935 he turned that observation into the first
              effervescent medicine.
            </p>
            <p>
              He founded UPSA the same year to make it. The laboratory stayed in Agen, grew under
              his son Dr Jean Bru, and made effervescence its signature: aspirin in 1960,
              paracetamol in 1972.
            </p>
            <p>
              HydraMax comes from that bench. It is an everyday drink made with a pharmaceutical
              habit of mind: decide exactly what goes into the tablet, and make it dissolve
              properly.
            </p>
          </div>
        </div>
      </section>

      <section className="photo-slot">
        <div className="wrap">
          <div className="slot-frame">
            <span>Editorial photograph: the Agen laboratory</span>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <h2>The vision: hydration for your daily marathon.</h2>
          <div className="prose">
            <p className="big">
              Most people are not running a race. They are getting through a day: a commute, a
              session, an afternoon of meetings, a flight.
            </p>
            <p>
              HydraMax was built around those moments. That is why there are seven formulas and not
              one, and why each is named for when you would reach for it.
            </p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <h2>Ninety years, briefly.</h2>
          <ol className="timeline">
            {timeline.map((t) => (
              <li key={t.year}>
                <b>{t.year}</b>
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>How a formula gets made.</h2>
            <div className="lineup">
              {products.map((p) => (
                <Link key={p.handle} to={'/product/' + p.handle} style={{ '--accent': p.accent }} aria-label={'HydraMax ' + p.name}>
                  <ProductImage p={p} width={300} />
                </Link>
              ))}
            </div>
          </div>
          <div className="prose">
            <p className="big">
              Every formula starts with the same base of four electrolytes. What changes is what the
              moment calls for.
            </p>
            <p>
              Ginseng extract for Sport. Guarana for Boost. Zinc for Detox. Isomalt in place of
              sugar for Zero Sugar. Then the work that UPSA knows best: pressing it into a tablet
              that breaks up cleanly in about twenty seconds and leaves nothing at the bottom of
              the glass.
            </p>
          </div>
        </div>
      </section>

      <section className="sec quality">
        <div className="wrap">
          <h2>What we hold ourselves to.</h2>
          <div className="q-grid">
            <article>
              <h3>Ingredient first.</h3>
              <p>High-purity ingredients, each one in the tablet for a reason you can read on the tube.</p>
            </article>
            <article>
              <h3>Every step, in our hands.</h3>
              <p>From the recipe to the packaging, we control how HydraMax is made.</p>
            </article>
            <article>
              <h3>European standards.</h3>
              <p>Formulated to European food safety standards and made in certified facilities.</p>
            </article>
          </div>
          <Link to="/shop" className="btn">Shop all formulas</Link>
        </div>
      </section>
    </>
  )
}
