import { Link } from 'react-router-dom'
import { Reveal, SectionHead, Counter } from '../components/Shared.jsx'
import { CTABand } from '../components/ProductCard.jsx'
import DrillBit from '../components/DrillBit.jsx'
import { values, timeline, stats } from '../data/site.js'

function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="on-dark" style={{ paddingBlock: 'calc(var(--nav-h) + var(--s-12)) var(--s-12)', position: 'relative', overflow: 'hidden' }}>
      <div className="strata" />
      <DrillBit size={420} stroke="rgba(63,198,242,.06)" accent="rgba(13,122,184,.06)"
        style={{ position: 'absolute', right: -140, top: -100, animation: 'spin 70s linear infinite', pointerEvents: 'none' }} />
      <div className="wrap" style={{ position: 'relative', display: 'grid', gap: 'var(--s-3)' }}>
        <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
        <Reveal delay={0.08}><h1 className="h-display" style={{ color: '#fff', fontSize: 'clamp(40px,6.4vw,88px)' }}>{title}</h1></Reveal>
        {lead && <Reveal delay={0.16}><p className="lead" style={{ color: 'var(--txt-dm)', maxWidth: 680 }}>{lead}</p></Reveal>}
      </div>
    </section>
  )
}

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Ocean Drilling & Trading"
        title={<>Built for the <span style={{ color: 'var(--aqua)' }}>hard-to-find.</span></>}
        lead="A Cyprus-based trading and drilling house serving water-well and oilfield crews across the Middle East, Africa and beyond."
      />

      {/* story */}
      <section className="on-light section">
        <div className="wrap grid-2" style={{ gap: 'var(--s-10)', alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
            <Reveal><span className="eyebrow" style={{ color: 'var(--brand)' }}>Who we are</span></Reveal>
            <Reveal delay={0.08}><h2 className="h-1">One call covers the whole supply line.</h2></Reveal>
            <Reveal delay={0.14}>
              <p className="lead muted">
                Ocean Drilling & Trading specialises in supplying land and water-well rigs — and everything
                that keeps them turning. Crews on three continents call us for machines, spares and consumables
                because one order here replaces five suppliers, three freight forwarders and a customs headache.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="muted">
                From our Larnaca base we ship drilling equipment, tools, mud-pump accessories, drill pipe,
                hammers and bits, pipe fittings, electrical and marine cables, welding equipment, chemicals,
                lubricants, hoses, valves and consumables. Behind the trading desk sits a full joinery,
                electrical and fabrication workshop — so a machine can be refitted, repaired or customised
                before it ever leaves the yard. We are a factory-authorised distributor for international
                brands, with a first-hand global network for locating the items nobody else stocks.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div style={{ display: 'grid', gap: 'var(--s-2)' }}>
              {timeline.map((t, i) => (
                <div key={t.y} className="tl-row">
                  <span className="mono tl-row__y">{t.y}</span>
                  <div>
                    <h3 className="h-2" style={{ fontSize: 18 }}>{t.t}</h3>
                    <p className="muted" style={{ fontSize: 14.5 }}>{t.d}</p>
                  </div>
                  <span className="tl-row__dot" style={{ animationDelay: `${i * 0.4}s` }} />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <style>{`
          .tl-row {
            display: grid; grid-template-columns: 112px 1fr auto;
            gap: var(--s-3); align-items: start;
            padding: var(--s-3); border: 1px solid var(--line-l);
            border-radius: var(--r-m); background: #fff;
            transition: transform .35s var(--ease), box-shadow .35s;
          }
          .tl-row:hover { transform: translateX(8px); box-shadow: 0 16px 32px rgba(6,42,68,.1); }
          .tl-row__y { font-size: 12px; letter-spacing: .14em; color: var(--brand); text-transform: uppercase; padding-top: 4px; }
          .tl-row__dot { width: 10px; height: 10px; border-radius: 50%; background: var(--aqua); box-shadow: 0 0 12px var(--aqua); animation: drillPulse 2.4s ease-in-out infinite; }
        `}</style>
      </section>

      {/* stats repeat */}
      <section className="on-dark section--tight" style={{ background: 'var(--abyss)' }}>
        <div className="wrap grid-4" style={{ gap: 'var(--s-6)' }}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div style={{ borderLeft: '2px solid var(--brand)', paddingLeft: 'var(--s-3)' }}>
                <div className="h-1 mono" style={{ color: 'var(--aqua)', fontSize: 'clamp(36px,4vw,52px)' }}>
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <p className="mono" style={{ color: 'var(--txt-dm)', fontSize: 13, letterSpacing: '.1em', textTransform: 'uppercase', marginTop: 8 }}>{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* values */}
      <section className="on-white section">
        <div className="wrap">
          <SectionHead
            eyebrow="Vision & mission"
            title="What we hold at every depth"
            lead="Six commitments, taken from the company charter — the same on a €800 bit order as on a full rig mobilisation."
          />
          <div className="grid-3" style={{ gap: 'var(--s-3)' }}>
            {values.map((v, i) => (
              <Reveal key={v.k} delay={(i % 3) * 0.08}>
                <div className="val-card">
                  <span className="mono val-card__no">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="h-2" style={{ fontSize: 19 }}>{v.k}</h3>
                  <p className="muted" style={{ fontSize: 14.5 }}>{v.v}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <style>{`
          .val-card {
            display: grid; gap: 10px; padding: var(--s-4);
            border: 1px solid var(--line-l); border-radius: var(--r-m);
            background: var(--foam); position: relative; overflow: hidden;
            transition: transform .35s var(--ease), box-shadow .35s, border-color .35s;
            height: 100%;
          }
          .val-card::after {
            content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
            background: var(--grad-cta); transform: scaleY(0); transform-origin: top;
            transition: transform .4s var(--ease);
          }
          .val-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(6,42,68,.12); border-color: rgba(13,122,184,.4); }
          .val-card:hover::after { transform: scaleY(1); }
          .val-card__no { font-size: 13px; color: var(--brand); letter-spacing: .12em; }
        `}</style>
      </section>

      <CTABand
        title="Want the company profile on paper?"
        sub="Ask for the profile, brand references or trade licences — we send the full pack with our quotation."
        cta="Contact us"
      />
    </>
  )
}
