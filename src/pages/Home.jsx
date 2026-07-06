import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Reveal, Counter, SectionHead } from '../components/Shared.jsx'
import { ProductCard, CTABand } from '../components/ProductCard.jsx'
import DrillBit from '../components/DrillBit.jsx'
import { company, categories, products, brands, services, stats, partners } from '../data/site.js'

// ════════════════════════════════════════════════════ HERO ══
function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const yTxt = useTransform(scrollYProgress, [0, 1], ['0%', '34%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} className="hero on-dark" aria-label="Intro">
      {/* strata + glow backdrop */}
      <div className="strata" />
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(900px 520px at 78% 30%, rgba(35,169,222,.16), transparent 65%)',
      }} />

      {/* giant slow drill ornament */}
      <DrillBit size={620} stroke="rgba(63,198,242,.07)" accent="rgba(13,122,184,.07)"
        style={{ position: 'absolute', left: '-220px', bottom: '-260px', animation: 'spin 90s linear infinite', pointerEvents: 'none' }} />

      <div className="wrap hero__grid">
        {/* ── copy ── */}
        <motion.div style={{ y: yTxt, opacity: fade }} className="hero__copy">
          <motion.span className="eyebrow"
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
            Larnaca, Cyprus — shipping worldwide
          </motion.span>

          <h1 className="h-display" style={{ color: '#fff' }}>
            {['From', 'surface', 'to', 'source.'].map((w, i) => (
              <motion.span key={i} style={{ display: 'inline-block', marginRight: '0.24em' }}
                initial={{ opacity: 0, y: 56, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.2 + i * 0.09, duration: 0.75, ease: [0.22, 0.61, 0.36, 1] }}>
                {i === 3 ? <em style={{ fontStyle: 'normal', color: 'var(--aqua)' }}>{w}</em> : w}
              </motion.span>
            ))}
          </h1>

          <motion.p className="lead" style={{ color: 'var(--txt-dm)', maxWidth: 540 }}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}>
            Drill rigs, DTH hammers, mud pumps and the parts nobody else can find —
            sold, sourced and <strong style={{ color: 'var(--mist)' }}>rented</strong> to
            water-well and oilfield crews across three continents.
          </motion.p>

          <motion.div style={{ display: 'flex', gap: 'var(--s-2)', flexWrap: 'wrap', marginBottom: 'var(--s-4)' }}
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.74, duration: 0.7 }}>
            <Link to="/contact" className="btn btn--fill">Request a quote <span className="arr">→</span></Link>
            <Link to="/equipment" className="btn btn--ghost">Browse equipment</Link>
          </motion.div>

          <motion.div className="hero__ticks mono"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.8 }}>
            <span>SALES</span><i />/<i /><span>SOURCING</span><i />/<i /><span>RENTAL</span>
          </motion.div>
        </motion.div>

        {/* ── visual ── */}
        <motion.div className="hero__visual" style={{ y: yImg }}
          initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 0.61, 0.36, 1] }}>
          <div className="hero__frame">
            <img src="/images/products/p1.jpg" alt="Rotary drilling rig, 750 HP — from the Ocean Drilling fleet" />
            <div className="hero__frame-tint" />
            {/* depth ticks on frame edge */}
            <div className="hero__ruler mono" aria-hidden="true">
              {['0m', '−800m', '−1600m', '−2400m', '−3200m'].map((d) => <span key={d}>{d}</span>)}
            </div>
          </div>
          {/* floating spec chips */}
          <motion.div className="chip chip--a mono" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <b>750 HP</b> rotary rig · field-ready
          </motion.div>
          <motion.div className="chip chip--b mono" animate={{ y: [0, 9, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}>
            <span className="dot" /> Load-tested before dispatch
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div className="hero__cue mono" style={{ opacity: fade }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        <span>SCROLL TO DESCEND</span>
        <span className="hero__cue-line"><i /></span>
      </motion.div>

      <style>{`
        .hero { position: relative; min-height: 100svh; display: grid; align-items: center; padding-block: calc(var(--nav-h) + var(--s-8)) var(--s-12); overflow: hidden; }
        .hero__grid { display: grid; grid-template-columns: 1.05fr .95fr; gap: var(--s-8); align-items: center; position: relative; }
        .hero__grid > * { min-width: 0; }
        .hero__copy { display: grid; gap: var(--s-4); }
        .hero__ticks { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; font-size: 12px; letter-spacing: .26em; color: var(--steel); }
        .hero__ticks i { width: 24px; height: 1px; background: var(--line-d); }
        .hero__ticks span { color: var(--txt-dm); }
        .hero__visual { position: relative; }
        .hero__frame {
          position: relative; border-radius: var(--r-l); overflow: hidden;
          border: 1px solid var(--line-d);
          box-shadow: 0 40px 80px rgba(2,10,18,.6);
          clip-path: polygon(0 0, 100% 0, 100% calc(100% - 48px), calc(100% - 48px) 100%, 0 100%);
        }
        .hero__frame img { width: 100%; height: clamp(360px, 46vw, 560px); object-fit: cover; transform: scale(1.02); transition: transform 1.2s var(--ease); }
        .hero__frame:hover img { transform: scale(1.07); }
        .hero__frame-tint {
          position: absolute; inset: 0;
          background: linear-gradient(200deg, rgba(6,42,68,.05) 30%, rgba(4,22,35,.55) 100%),
                      linear-gradient(90deg, rgba(13,122,184,.22), transparent 40%);
          mix-blend-mode: multiply;
        }
        .hero__ruler {
          position: absolute; top: 0; bottom: 0; right: 12px;
          display: flex; flex-direction: column; justify-content: space-between;
          padding-block: 14px; font-size: 10.5px; letter-spacing: .12em;
          color: rgba(191,227,245,.85); text-align: right;
        }
        .hero__ruler span::after { content: ''; display: inline-block; width: 14px; height: 1px; background: var(--aqua); margin-left: 6px; vertical-align: middle; }
        .chip {
          position: absolute; display: flex; align-items: center; gap: 8px;
          background: rgba(4,22,35,.8); border: 1px solid var(--line-d);
          backdrop-filter: blur(10px); border-radius: 10px;
          padding: 12px 16px; font-size: 12.5px; letter-spacing: .04em; color: var(--mist);
          box-shadow: 0 16px 32px rgba(2,10,18,.5);
        }
        .chip b { color: var(--aqua); font-weight: 600; }
        .chip--a { top: 26px; left: -28px; }
        .chip--b { bottom: 34px; right: -18px; }
        .chip .dot { width: 8px; height: 8px; border-radius: 50%; background: #37d67a; box-shadow: 0 0 10px #37d67a; }
        .hero__cue {
          position: absolute; bottom: 28px; left: 50%; transform: translateX(-50%);
          display: grid; justify-items: center; gap: 10px;
          font-size: 10.5px; letter-spacing: .3em; color: var(--txt-dm);
        }
        .hero__cue-line { width: 1px; height: 48px; background: var(--line-d); position: relative; overflow: hidden; display: block; }
        .hero__cue-line i { position: absolute; top: -40%; left: 0; width: 100%; height: 40%; background: var(--aqua); animation: cueDrop 1.8s var(--ease) infinite; }
        @keyframes cueDrop { to { top: 110%; } }
        @media (max-width: 980px) {
          .hero__grid { grid-template-columns: 1fr; gap: var(--s-6); }
          .chip--a { left: 8px; } .chip--b { right: 8px; }
          .hero__cue { display: none; }
        }
      `}</style>
    </section>
  )
}

// ═══════════════════════════════════════════ BRAND MARQUEE ══
function BrandMarquee() {
  const row = [...brands, ...brands]
  return (
    <div className="on-dark" style={{ borderBlock: '1px solid var(--line-d)', background: 'var(--abyss)' }}>
      <div className="marquee">
        <div className="marquee__track">
          {row.map((b, i) => <span className="marquee__item" key={i}>{b}</span>)}
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════ STATS ══
function Stats() {
  return (
    <section className="on-dark section--tight" style={{ background: 'var(--abyss)' }}>
      <div className="wrap">
        <div className="grid-4" style={{ gap: 'var(--s-6)' }}>
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div style={{ borderLeft: '2px solid var(--brand)', paddingLeft: 'var(--s-3)' }}>
                <div className="h-1 mono" style={{ color: 'var(--aqua)', fontSize: 'clamp(36px,4vw,52px)' }}>
                  <Counter to={s.n} suffix={s.suffix} />
                </div>
                <p className="mono" style={{ color: 'var(--txt-dm)', fontSize: 13, letterSpacing: '.1em', textTransform: 'uppercase', marginTop: 8 }}>
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ══════════════════════════════════════ CATEGORY STRATA ══
function CategoryStrata() {
  return (
    <section className="on-light section">
      <div className="wrap">
        <SectionHead
          split
          eyebrow="13 layers of stock"
          title={<>Every layer of the <span style={{ color: 'var(--brand)' }}>operation</span></>}
          lead="From the rig on the surface to the bit at the bottom of the hole — thirteen categories, one supplier."
          right={<Link to="/equipment" className="link-more">All equipment <span className="arr">→</span></Link>}
        />
        <div role="list">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={Math.min(i * 0.03, 0.3)} y={20}>
              <Link to="/equipment" className="stratum" role="listitem">
                <span className="mono stratum__no">{String(i + 1).padStart(2, '0')}</span>
                <span className="stratum__name h-2">{c.name}</span>
                <span className="stratum__note muted mono">{c.note}</span>
                <span className="stratum__arr arr" aria-hidden="true">→</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .stratum {
          display: grid; grid-template-columns: 64px 1.2fr 1fr 40px;
          align-items: center; gap: var(--s-3);
          padding: var(--s-3) var(--s-2);
          border-bottom: 1px solid var(--line-l);
          position: relative; transition: padding-left .35s var(--ease);
          overflow: hidden;
        }
        .stratum::before {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(90deg, rgba(13,122,184,.08), rgba(63,198,242,.03));
          transform: scaleX(0); transform-origin: left;
          transition: transform .45s var(--ease);
          z-index: 0;
        }
        .stratum:hover::before { transform: scaleX(1); }
        .stratum:hover { padding-left: var(--s-4); }
        .stratum > * { position: relative; z-index: 1; }
        .stratum__no { color: var(--brand); font-size: 13px; letter-spacing: .1em; }
        .stratum__name { font-size: clamp(18px, 2.2vw, 26px); transition: color .3s; }
        .stratum:hover .stratum__name { color: var(--brand); }
        .stratum__note { font-size: 12.5px; letter-spacing: .04em; text-align: right; }
        .stratum__arr { color: var(--brand); font-size: 22px; opacity: 0; transform: translateX(-8px); transition: all .35s var(--ease); }
        .stratum:hover .stratum__arr { opacity: 1; transform: translateX(0); }
        @media (max-width: 720px) {
          .stratum { grid-template-columns: 40px 1fr 28px; }
          .stratum__note { display: none; }
        }
      `}</style>
    </section>
  )
}

// ═══════════════════════════════════ FEATURED EQUIPMENT ══
function Featured() {
  return (
    <section className="on-white section">
      <div className="wrap">
        <SectionHead
          split
          eyebrow="Live from the yard"
          title="Featured equipment"
          lead="Real machines from the current catalogue — inspected, documented and ready to ship or rent."
          right={<Link to="/equipment" className="link-more">Full catalogue <span className="arr">→</span></Link>}
        />
        <div className="grid-4" style={{ gap: 'var(--s-4) var(--s-3)' }}>
          {products.slice(0, 8).map((p, i) => <ProductCard key={i} p={p} i={i} />)}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════ SERVICES ══
function ServicesHome() {
  return (
    <section className="on-dark section" style={{ overflow: 'hidden' }}>
      <div className="strata" />
      <div className="wrap" style={{ position: 'relative' }}>
        <SectionHead
          eyebrow="Three ways to work with us"
          title={<>Sell it. Source it. <span style={{ color: 'var(--aqua)' }}>Rent it.</span></>}
          lead="One supplier for the machine, the missing part, and the fleet you only need for a season."
        />
        <div className="grid-3" style={{ gap: 'var(--s-3)' }}>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <Link to="/services" className="card-d svc" style={{ display: 'grid' }}>
                <div className="svc__top">
                  <span className="mono svc__no">{s.no}</span>
                  <span className="mono svc__depth">{s.depth}</span>
                </div>
                <h3 className="h-2" style={{ color: '#fff' }}>{s.name}</h3>
                <p className="muted" style={{ fontSize: 15 }}>{s.lead}</p>
                <span className="link-more" style={{ marginTop: 'auto' }}>Details <span className="arr">→</span></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
      <style>{`
        .svc { padding: var(--s-4); gap: var(--s-2); min-height: 264px; }
        .svc__top { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: var(--s-1); }
        .svc__no {
          font-size: 40px; font-weight: 600; color: transparent;
          -webkit-text-stroke: 1.2px var(--cyan);
        }
        .svc__depth { font-size: 12px; letter-spacing: .16em; color: var(--steel); }
      `}</style>
    </section>
  )
}

// ══════════════════════════════════════════ ABOUT TEASER ══
function AboutTeaser() {
  return (
    <section className="on-light section">
      <div className="wrap grid-2" style={{ alignItems: 'center', gap: 'var(--s-10)' }}>
        <Reveal>
          <div className="about-frame">
            <img src="/images/products/p8.jpg" alt="Heavy 2000 HP drilling rig from the fleet" loading="lazy" />
            <div className="about-frame__badge mono">
              EST. HQ<br /><b>LARNACA · CY</b>
            </div>
          </div>
        </Reveal>
        <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
          <Reveal><span className="eyebrow">Who we are</span></Reveal>
          <Reveal delay={0.08}><h2 className="h-1">The hard-to-find part, found.</h2></Reveal>
          <Reveal delay={0.14}>
            <p className="lead muted">
              Ocean Drilling & Trading supplies water-well and oilfield crews with rigs, tooling
              and consumables — backed by a full joinery, electrical and fabrication workshop,
              and a reputation for locating the parts nobody else can.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul style={{ display: 'grid', gap: 12 }}>
              {['Factory-authorised distributor for international brands',
                'In-house fabrication, electrical & joinery workshop',
                'Export packing, documents & freight — door to door'].map((t) => (
                <li key={t} style={{ display: 'flex', gap: 12, alignItems: 'start' }}>
                  <span className="mono" style={{ color: 'var(--brand)', fontWeight: 600 }}>◆</span>
                  <span style={{ color: 'var(--ink-2)' }}>{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.26}>
            <Link to="/about" className="btn btn--ghost" style={{ justifySelf: 'start', marginTop: 'var(--s-1)' }}>
              More about us <span className="arr">→</span>
            </Link>
          </Reveal>
        </div>
      </div>
      <style>{`
        .about-frame { position: relative; border-radius: var(--r-l); overflow: hidden; box-shadow: 0 32px 64px rgba(6,42,68,.18); }
        .about-frame img { width: 100%; height: clamp(320px, 40vw, 520px); object-fit: cover; }
        .about-frame__badge {
          position: absolute; bottom: 16px; left: 16px;
          background: var(--abyss); color: var(--mist);
          padding: 14px 18px; border-radius: 12px;
          font-size: 11px; letter-spacing: .18em; line-height: 1.7;
          border: 1px solid var(--line-d);
        }
        .about-frame__badge b { color: var(--aqua); font-size: 13px; }
      `}</style>
    </section>
  )
}

// ═══════════════════════════════════════════════ PARTNERS ══
function Partners() {
  return (
    <section className="on-white section--tight" style={{ borderTop: '1px solid var(--line-l)' }}>
      <div className="wrap" style={{ display: 'grid', gap: 'var(--s-6)' }}>
        <Reveal><span className="eyebrow" style={{ color: 'var(--brand)' }}>Trusted alongside</span></Reveal>
        <div className="grid-4" style={{ alignItems: 'center', gap: 'var(--s-6)' }}>
          {partners.map((src, i) => (
            <Reveal key={src} delay={i * 0.07}>
              <img src={src} alt={`Partner ${i + 1}`} loading="lazy"
                style={{ maxHeight: 64, width: 'auto', margin: '0 auto', filter: 'grayscale(1) contrast(.7)', opacity: 0.7, transition: 'all .4s var(--ease)' }}
                onMouseEnter={(e) => { e.currentTarget.style.filter = 'none'; e.currentTarget.style.opacity = 1 }}
                onMouseLeave={(e) => { e.currentTarget.style.filter = 'grayscale(1) contrast(.7)'; e.currentTarget.style.opacity = 0.7 }}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═════════════════════════════════════════════════ PAGE ══
export default function Home() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <Stats />
      <CategoryStrata />
      <Featured />
      <ServicesHome />
      <AboutTeaser />
      <Partners />
      <CTABand
        title="Tell us the part number. We'll do the rest."
        sub={`Send a photo, a spec sheet or just the machine model — a quotation lands in your inbox, usually within one working day. ${company.email}`}
      />
    </>
  )
}
