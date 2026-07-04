import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function ProductCard({ p, i = 0 }) {
  return (
    <motion.article
      className="pcard"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px' }}
      transition={{ duration: 0.6, delay: (i % 4) * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <div className="pcard__stage">
        <img src={p.img} alt={p.title} loading="lazy" />
        <span className="pcard__tag mono">{p.tag}</span>
        {p.forRent && <span className="pcard__rent mono">For rent</span>}
        <span className="pcard__scan" aria-hidden="true" />
      </div>
      <div className="pcard__body">
        <h3 className="h-2" style={{ fontSize: 19 }}>{p.title}</h3>
        <p className="muted" style={{ fontSize: 14.5 }}>{p.meta}</p>
        <div className="pcard__foot">
          <span className={`mono pcard__price${p.price === 'Request price' ? ' is-req' : ''}`}>{p.price}</span>
          <Link to="/contact" className="link-more">Enquire <span className="arr">→</span></Link>
        </div>
      </div>
    </motion.article>
  )
}

export function CTABand({ title, sub, cta = 'Request a quote', to = '/contact' }) {
  return (
    <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--grad-cta)' }}>
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, opacity: 0.16,
        backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,.9) 0 1px, transparent 1px 88px)',
      }} />
      <div className="wrap" style={{
        position: 'relative', paddingBlock: 'var(--s-12)',
        display: 'grid', gap: 'var(--s-4)', justifyItems: 'start',
      }}>
        <h2 className="h-1" style={{ color: '#fff', maxWidth: 760 }}>{title}</h2>
        {sub && <p className="lead" style={{ color: 'rgba(255,255,255,.92)', maxWidth: 620 }}>{sub}</p>}
        <Link to={to} className="btn" style={{
          background: 'var(--abyss)', color: '#fff',
          boxShadow: '0 12px 32px rgba(4,22,35,.4)',
        }}>
          {cta} <span className="arr">→</span>
        </Link>
      </div>
    </section>
  )
}
