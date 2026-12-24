import { Link } from '../App.jsx'
import { DIRECTIONS, electrolytes, faqs, label, products } from '../data.js'
import { Faq, Glass } from '../ui.jsx'

function Transport() {
  return (
    <svg className="transport" viewBox="0 0 560 300" role="img" aria-labelledby="tr-t tr-d">
      <title id="tr-t">Sodium and glucose crossing the gut wall together</title>
      <desc id="tr-d">
        On the gut side, sodium and glucose enter a shared transporter in the cell wall. Water
        follows them through to the body side.
      </desc>
      <text x="20" y="34" className="t-lab">Inside the gut</text>
      <text x="20" y="282" className="t-lab">Into the body</text>
      <rect x="0" y="120" width="560" height="60" fill="#7CCBF4" opacity=".12" />
      <rect x="0" y="120" width="230" height="60" rx="8" fill="#7CCBF4" />
      <rect x="330" y="120" width="230" height="60" rx="8" fill="#7CCBF4" />
      <text x="115" y="156" textAnchor="middle" className="t-wall">Cell wall</text>
      <text x="445" y="156" textAnchor="middle" className="t-wall">Cell wall</text>
      <text x="280" y="156" textAnchor="middle" className="t-gate">Transporter</text>
      <g className="t-move">
        <circle cx="255" cy="70" r="20" fill="#12C8E8" />
        <text x="255" y="76" textAnchor="middle" className="t-ion">Na⁺</text>
        <polygon points="305,50 324,61 324,83 305,94 286,83 286,61" fill="#06163A" />
        <text x="305" y="77" textAnchor="middle" className="t-glu">Glu</text>
      </g>
      <g className="t-water">
        {[[190, 60], [370, 76], [150, 92], [410, 52]].map(([x, y], i) => (
          <path key={i} d={`M${x} ${y - 12} q9 12 0 20 q-9 -8 0 -20z`} fill="#8DEBFA" stroke="#12C8E8" />
        ))}
      </g>
      <text x="380" y="34" className="t-lab">Water follows</text>
    </svg>
  )
}

export default function Science() {
  return (
    <>
      <section className="page-hero sci">
        <div className="wrap">
          <h1>Water is the vehicle. Electrolytes do the steering.</h1>
          <p className="lede">
            What follows is plain physiology and a clear account of what goes into each tablet. No
            miracle claims.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <h2>Why hydration matters.</h2>
          <div className="prose">
            <p className="big">
              Around 60% of an adult body is water. It carries nutrients, cools you down as sweat and
              keeps blood moving.
            </p>
            <p>
              You lose water all day through breathing, sweat and urine, and more of it when you
              train, travel or sit in dry air. Sweat is not just water. It takes minerals with it,
              mostly sodium and chloride, with smaller amounts of potassium and magnesium.
            </p>
            <p>
              Those minerals are electrolytes: they carry an electrical charge when dissolved, and
              your body uses that charge to decide where water goes.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sci-teaser full">
        <div className="wrap">
          <h2>The four electrolytes in every tablet.</h2>
          <div className="el-grid">
            {electrolytes.map((e) => (
              <article className="el-card" key={e.sym}>
                <b>{e.sym}</b>
                <h3>{e.name}</h3>
                <p>{e.role}</p>
              </article>
            ))}
          </div>
          <p className="slot-note on-dark">
            Per-tablet amounts are not published on the current site. Add them here from the approved
            label.
          </p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2>How HydraMax works.</h2>
            <ol className="steps">
              <li><strong>Drop.</strong> {DIRECTIONS}</li>
              <li><strong>Fizz.</strong> The tablet breaks up by itself in about twenty seconds. No stirring, no clumps.</li>
              <li><strong>Drink.</strong> The electrolytes are already dissolved, which is the form your gut absorbs.</li>
            </ol>
          </div>
          <Glass timed />
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div className="prose">
            <h2>Why some formulas pair sodium with sugar.</h2>
            <p>
              The wall of your small intestine has a transporter that moves sodium and glucose
              across together. Water follows them. It is the principle behind oral rehydration
              solutions, and it is why the formulas with sugar carry both carbohydrate and
              electrolytes.
            </p>
            <p>
              If you would rather skip sugar, Zero Sugar and Zero Sugar Lemon deliver the
              electrolytes without it, sweetened with isomalt.
            </p>
          </div>
          <Transport />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2>What goes into each formula.</h2>
          <div className="table-scroll">
            <table className="formulas">
              <thead>
                <tr><th>Formula</th><th>Made for</th><th>What’s in it, beyond the electrolytes</th></tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.handle} style={{ '--accent': p.accent }}>
                    <th scope="row"><i /><Link to={'/product/' + p.handle}>{label(p)}</Link></th>
                    <td>{p.moment}</td>
                    <td>
                      {p.highlights.filter((x) => !/electrolyte|sodium/i.test(x)).join(', ') || 'To confirm from label'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <h2>Questions, answered.</h2>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  )
}
