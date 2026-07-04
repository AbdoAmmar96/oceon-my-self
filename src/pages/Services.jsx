import { Link } from 'react-router-dom'
import { Reveal } from '../components/Shared.jsx'
import { CTABand } from '../components/ProductCard.jsx'
import DrillBit from '../components/DrillBit.jsx'
import { services } from '../data/site.js'

const IMGS = { drilling: '/images/products/p2.jpg', trading: '/images/products/p11.jpg', rental: '/images/products/p7.jpg' }

export default function Services() {
  return (
    <>
      <section className="on-dark" style={{ paddingBlock: 'calc(var(--nav-h) + var(--s-12)) var(--s-10)', position: 'relative', overflow: 'hidden' }}>
        <div className="strata" />
        <DrillBit size={420} stroke="rgba(63,198,242,.06)" accent="rgba(13,122,184,.06)"
          style={{ position: 'absolute', left: -140, bottom: -160, animation: 'spin 70s linear infinite', pointerEvents: 'none' }} />
        <div className="wrap" style={{ position: 'relative', display: 'grid', gap: 'var(--s-3)' }}>
          <Reveal><span className="eyebrow">Services</span></Reveal>
          <Reveal delay={0.08}>
            <h1 className="h-display" style={{ color: '#fff', fontSize: 'clamp(40px,6.4vw,88px)' }}>
              Three services, <span style={{ color: 'var(--aqua)' }}>one supplier.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="lead" style={{ color: 'var(--txt-dm)', maxWidth: 640 }}>
              Drilling crews, equipment trading and a rental fleet — scoped, priced and delivered from one desk in Larnaca.
            </p>
          </Reveal>
        </div>
      </section>

      {/* alternating deep-dive blocks */}
      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? 'on-dark section' : 'on-light section'} style={{ position: 'relative', overflow: 'hidden' }}>
          {i % 2 === 1 && <div className="strata" />}
          <div className="wrap svc-block" style={{ position: 'relative', direction: i % 2 ? 'rtl' : 'ltr' }}>
            <div style={{ direction: 'ltr', display: 'grid', gap: 'var(--s-3)' }}>
              <Reveal>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--s-2)' }}>
                  <span className="mono" style={{
                    fontSize: 56, fontWeight: 600, color: 'transparent',
                    WebkitTextStroke: `1.2px ${i % 2 ? 'var(--aqua)' : 'var(--brand)'}`,
                  }}>{s.no}</span>
                  <span className="mono" style={{ fontSize: 12, letterSpacing: '.2em', color: 'var(--steel)' }}>{s.depth}</span>
                </div>
              </Reveal>
              <Reveal delay={0.06}><h2 className="h-1" style={{ color: i % 2 ? '#fff' : 'var(--ink)' }}>{s.name}</h2></Reveal>
              <Reveal delay={0.12}><p className="lead" style={{ color: i % 2 ? 'var(--mist)' : 'var(--brand)', fontWeight: 500 }}>{s.lead}</p></Reveal>
              <Reveal delay={0.18}><p className="muted">{s.body}</p></Reveal>
              <Reveal delay={0.24}>
                <ul className="svc-points">
                  {s.points.map((p) => (
                    <li key={p}>
                      <span className="mono" style={{ color: i % 2 ? 'var(--aqua)' : 'var(--brand)' }}>▸</span> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.3}>
                <Link to="/contact" className={`btn ${i % 2 ? 'btn--fill' : 'btn--ghost'}`} style={{ justifySelf: 'start' }}>
                  Get a {s.id === 'rental' ? 'rental rate' : 'quote'} <span className="arr">→</span>
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="svc-img" style={{ direction: 'ltr' }}>
                <img src={IMGS[s.id]} alt={s.name} loading="lazy" />
                <span className="svc-img__depth mono">{s.depth}</span>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <style>{`
        .svc-block { display: grid; grid-template-columns: 1.05fr .95fr; gap: var(--s-10); align-items: center; }
        @media (max-width: 900px) { .svc-block { grid-template-columns: 1fr; gap: var(--s-6); } }
        .svc-points { display: grid; gap: 12px; }
        .svc-points li { display: flex; gap: 12px; align-items: baseline; font-size: 15.5px; }
        .svc-img { position: relative; border-radius: var(--r-l); overflow: hidden; box-shadow: 0 32px 64px rgba(4,22,35,.35); }
        .svc-img img { width: 100%; height: clamp(300px, 36vw, 460px); object-fit: cover; transition: transform 1s var(--ease); }
        .svc-img:hover img { transform: scale(1.05); }
        .svc-img__depth {
          position: absolute; top: 14px; right: 14px;
          background: rgba(4,22,35,.82); color: var(--aqua);
          border: 1px solid var(--line-d); backdrop-filter: blur(8px);
          padding: 8px 14px; border-radius: 8px;
          font-size: 12px; letter-spacing: .14em;
        }
      `}</style>

      <CTABand
        title="Rig for a season, not a lifetime."
        sub="Rental units are load-tested before dispatch and backed by our parts stock throughout the hire. Ask for this month's availability."
        cta="Check rental availability"
      />
    </>
  )
}
