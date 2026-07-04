import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Reveal } from '../components/Shared.jsx'
import { ProductCard, CTABand } from '../components/ProductCard.jsx'
import DrillBit from '../components/DrillBit.jsx'
import { categories, products, company } from '../data/site.js'

const FILTERS = [
  { id: 'all', name: 'All equipment' },
  ...categories.filter((c) => products.some((p) => p.cat === c.id)),
  { id: 'rent', name: 'Available for rent' },
]

export default function Equipment() {
  const [active, setActive] = useState('all')

  const shown = useMemo(() => {
    if (active === 'all') return products
    if (active === 'rent') return products.filter((p) => p.forRent)
    return products.filter((p) => p.cat === active)
  }, [active])

  return (
    <>
      <section className="on-dark" style={{ paddingBlock: 'calc(var(--nav-h) + var(--s-12)) var(--s-10)', position: 'relative', overflow: 'hidden' }}>
        <div className="strata" />
        <DrillBit size={420} stroke="rgba(63,198,242,.06)" accent="rgba(13,122,184,.06)"
          style={{ position: 'absolute', right: -140, top: -110, animation: 'spin 70s linear infinite', pointerEvents: 'none' }} />
        <div className="wrap" style={{ position: 'relative', display: 'grid', gap: 'var(--s-3)' }}>
          <Reveal><span className="eyebrow">The catalogue</span></Reveal>
          <Reveal delay={0.08}>
            <h1 className="h-display" style={{ color: '#fff', fontSize: 'clamp(40px,6.4vw,88px)' }}>
              Equipment, <span style={{ color: 'var(--aqua)' }}>ready to move.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead" style={{ color: 'var(--txt-dm)', maxWidth: 640 }}>
              A live selection from the yard — every unit inspected and documented. Rigs marked
              <span className="mono" style={{ color: 'var(--aqua)' }}> “For rent” </span>
              are also available on short or long-term hire.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="on-light section" style={{ paddingTop: 'var(--s-8)' }}>
        <div className="wrap" style={{ display: 'grid', gap: 'var(--s-6)' }}>
          {/* filter rail */}
          <Reveal>
            <div className="filters" role="tablist" aria-label="Filter equipment">
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active === f.id}
                  className={`filter mono${active === f.id ? ' is-on' : ''}`}
                  onClick={() => setActive(f.id)}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </Reveal>

          {/* results meta */}
          <p className="mono muted" style={{ fontSize: 13, letterSpacing: '.1em' }}>
            SHOWING {String(shown.length).padStart(2, '0')} / {String(products.length).padStart(2, '0')} UNITS
          </p>

          <motion.div layout className="grid-4" style={{ gap: 'var(--s-4) var(--s-3)' }}>
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => (
                <motion.div
                  key={p.img + p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.22, 0.61, 0.36, 1] }}
                >
                  <ProductCard p={p} i={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <Reveal>
            <div className="cat-note">
              <DrillBit size={40} stroke="var(--brand)" accent="var(--cyan)" style={{ flexShrink: 0, animation: 'spin 14s linear infinite' }} />
              <p className="muted" style={{ fontSize: 15 }}>
                The full inventory runs to <strong style={{ color: 'var(--ink)' }}>190+ machines and parts</strong> across
                all 13 categories — Ingersoll Rand, Atlas Copco, DrilTech, Schramm, Gardner Denver, Epiroc and more.
                Tell us what you're drilling and we'll shortlist matching units with photos and inspection notes:
                {' '}<a href={`mailto:${company.email}`} style={{ color: 'var(--brand)', fontWeight: 600 }}>{company.email}</a>
              </p>
            </div>
          </Reveal>
        </div>
        <style>{`
          .filters { display: flex; flex-wrap: wrap; gap: var(--s-1); }
          .filter {
            padding: 12px 18px; border-radius: 999px;
            border: 1px solid var(--line-l);
            font-size: 12.5px; letter-spacing: .08em; text-transform: uppercase;
            color: var(--ink-2); background: #fff;
            transition: all .3s var(--ease);
          }
          .filter:hover { border-color: var(--brand); color: var(--brand); transform: translateY(-2px); }
          .filter.is-on { background: var(--grad-cta); color: #fff; border-color: transparent; box-shadow: 0 8px 20px rgba(13,122,184,.35); }
          .cat-note {
            display: flex; gap: var(--s-3); align-items: center;
            padding: var(--s-4); border: 1px dashed rgba(13,122,184,.45);
            border-radius: var(--r-m); background: rgba(35,169,222,.06);
          }
          @media (max-width: 600px) { .cat-note { flex-direction: column; text-align: center; } }
        `}</style>
      </section>

      <CTABand
        title="Don't see your machine? We'll find it."
        sub="Locating the hard-to-find unit is the job. Send the model or part number and we'll come back with options, photos and prices."
        cta="Send an enquiry"
      />
    </>
  )
}
