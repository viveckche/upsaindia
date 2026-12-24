/* "What customers say": two rows of review cards drifting in opposite directions,
   pausing on hover (reference: colourful testimonial marquee).

   Add real, verified reviews to REVIEWS below. Until a slot has one, its card shows
   the layout as a labelled placeholder: no quotes, names or photos are invented. */

// SAMPLE REVIEWS FOR THE DESIGN PREVIEW ONLY. Names, cities and quotes are dummy text
// and the avatars are illustrations. Replace with real, verified reviews before launch
// and set SAMPLE to false.
const SAMPLE = true
const REVIEWS = [
  { name: 'Ananya R.', city: 'Mumbai', product: 'HydraMax', quote: 'It actually tastes like berries, not salt water. I keep a tube on my desk and have one in the afternoon.' },
  { name: 'Meera K.', city: 'Pune', product: 'Femelis MENO', quote: 'One capsule a day is easy to remember, and I liked that it is non-hormonal. The box looks lovely too.' },
  { name: 'Rohan S.', city: 'Bengaluru', product: 'HydraMax', quote: 'Dissolves in seconds with no bits at the bottom. It goes in my gym bag every morning.' },
  { name: 'Lakshmi N.', city: 'Chennai', product: 'Femelis MENO', quote: 'Ordering was simple and it arrived quickly. Small capsules, easy to take with breakfast.' },
  { name: 'Arjun M.', city: 'Delhi', product: 'HydraMax', quote: 'Zero sugar was the reason I tried it. The fizz makes plain water feel like a treat.' },
  { name: 'Sunita P.', city: 'Ahmedabad', product: 'Femelis MENO', quote: 'I wanted something made by a company I trust. Knowing it comes from UPSA in France helped.' },
  { name: 'Kavya I.', city: 'Kochi', product: 'HydraMax', quote: 'Perfect for travel days. The tube fits in my handbag and the cap closes tight.' },
  { name: 'Neha G.', city: 'Jaipur', product: 'Femelis MENO', quote: 'Clear instructions on the pack and the strips keep the capsules neat. It fits my routine.' },
  { name: 'Vikram D.', city: 'Hyderabad', product: 'HydraMax', quote: 'I drink more water now because I actually look forward to it. Nice, clean taste.' },
  { name: 'Farah A.', city: 'Lucknow', product: 'Femelis MENO', quote: 'Simple to take and no strong smell or taste. The pink box stands out on my shelf.' },
  { name: 'Siddharth B.', city: 'Kolkata', product: 'HydraMax', quote: 'After cricket on Sundays this is my go-to. Two tablets in a glass and done.' },
  { name: 'Priya T.', city: 'Chandigarh', product: 'Femelis MENO', quote: 'Bought it for my mother. She finds one capsule a day easy, and the pack is clearly labelled.' },
]

// illustrated avatar, generated from the name so each person looks different
const SKIN = ['#f1c9a5', '#e0ac85', '#c98e64', '#a86f4c', '#8a5a3c']
const HAIR = ['#1f1a17', '#3b2a20', '#5a3b28', '#2b2b2b', '#6b4a2f']
const BG = ['#7ccbf4', '#f490c4', '#8fd9b0', '#b9a7f5', '#ffc27a', '#86d3e3']
function Avatar({ name, long }) {
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0
  const skin = SKIN[h % SKIN.length], hair = HAIR[(h >>> 3) % HAIR.length], bg = BG[(h >>> 6) % BG.length]
  const shirt = BG[((h >>> 6) + 2 + ((h >>> 9) % 3)) % BG.length]
  return (
    <svg className="rv-avatar" viewBox="6 6 52 52" aria-hidden="true">
      <rect width="64" height="64" fill={bg} />
      {long && <path d="M14 34c0-14 7-22 18-22s18 8 18 22v18H14z" fill={hair} />}
      <path d="M10 64c2-12 11-18 22-18s20 6 22 18z" fill={shirt} opacity=".9" />
      <rect x="27" y="38" width="10" height="10" rx="4" fill={skin} />
      <ellipse cx="32" cy="29" rx="11" ry="13" fill={skin} />
      <path d={long ? 'M20 28c0-9 5-14 12-14s12 5 12 14c-3-5-7-7-12-7s-9 2-12 7z' : 'M21 27c0-8 5-12 11-12s11 4 11 12c-2-4-6-6-11-6s-9 2-11 6z'} fill={hair} />
    </svg>
  )
}
const LONG_HAIR = new Set(['Ananya R.', 'Meera K.', 'Lakshmi N.', 'Sunita P.', 'Kavya I.', 'Neha G.', 'Farah A.', 'Priya T.'])

const TINTS = ['#e5f4fd', '#fde9f2', '#e9f7ee', '#f0ebfd', '#fff1df', '#e9f6f9']
const PRODUCTS = ['HydraMax', 'Femelis MENO']
const SLOTS = 12

const slots = Array.from({ length: SLOTS }, (_, i) => REVIEWS[i] || { product: PRODUCTS[i % 2], placeholder: true })

function Card({ r, i }) {
  return (
    <figure className="rv-card" style={{ '--tint': TINTS[i % TINTS.length] }}>
      {r.placeholder ? (
        <blockquote className="rv-quote rv-skel" aria-label="Review to come">
          <i /><i /><i className="short" />
        </blockquote>
      ) : (
        <blockquote className="rv-quote">“{r.quote}”</blockquote>
      )}
      <figcaption className="rv-who">
        {r.photo ? <img className="rv-avatar" src={r.photo} alt="" /> : r.placeholder ? <span className="rv-avatar rv-avatar-empty" aria-hidden="true" /> : <Avatar name={r.name} long={LONG_HAIR.has(r.name)} />}
        <span>
          <strong>{r.placeholder ? 'Verified buyer' : r.name}</strong>
          <small>{r.placeholder ? `${r.product} review to come` : `${r.city}, ${r.product}`}</small>
        </span>
      </figcaption>
    </figure>
  )
}

function Row({ items, offset, reverse }) {
  // the row is rendered twice so the drift can loop without a seam
  const loop = [...items, ...items]
  return (
    <div className={'rv-row' + (reverse ? ' rv-reverse' : '')}>
      <div className="rv-track">
        {loop.map((r, i) => <Card key={i} r={r} i={i + offset} />)}
      </div>
    </div>
  )
}

export default function Reviews() {
  const half = Math.ceil(slots.length / 2)
  return (
    <section className="rv" aria-labelledby="rv-title">
      <div className="wrap rv-head">
        <h2 id="rv-title">What customers say</h2>
        <p>
          {REVIEWS.length
            ? 'Reviews from people who use HydraMax and Femelis MENO.'
            : 'Reviews from verified buyers of HydraMax and Femelis MENO will appear here at launch.'}
        </p>
        {SAMPLE && <p className="rv-sample">Sample reviews for the design preview. Real customer reviews will replace these.</p>}
      </div>
      <Row items={slots.slice(0, half)} offset={0} />
      <Row items={slots.slice(half)} offset={3} reverse />
    </section>
  )
}
