import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

// ── scroll-reveal wrapper ─────────────────────────────────────
export function Reveal({ children, delay = 0, y = 32, once = true, style, className }) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-64px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

// ── animated counter ──────────────────────────────────────────
export function Counter({ to, suffix = '', duration = 1600 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - t0) / duration, 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>{n}{suffix}</span>
}

// ── section heading block ─────────────────────────────────────
export function SectionHead({ eyebrow, title, lead, split = false, right = null }) {
  return (
    <div className={`sec-head${split ? ' sec-head--split' : ''}`}>
      <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
        {eyebrow && <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>}
        {title && <Reveal delay={0.08}><h2 className="h-1">{title}</h2></Reveal>}
        {lead && <Reveal delay={0.16}><p className="lead muted" style={{ maxWidth: 640 }}>{lead}</p></Reveal>}
      </div>
      {split && right && <Reveal delay={0.2}>{right}</Reveal>}
    </div>
  )
}
