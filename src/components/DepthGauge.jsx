import { useEffect, useState } from 'react'
import { useScroll, useSpring, useTransform, motion, useMotionValueEvent } from 'framer-motion'
import DrillBit from './DrillBit.jsx'

// Fixed scroll HUD: a drill bit that rotates as you scroll,
// plus a live depth read-out (0 m at top → −3,200 m at page end).
export default function DepthGauge() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 })
  const rotate = useTransform(smooth, [0, 1], [0, 1080])
  const trackY = useTransform(smooth, [0, 1], ['0%', '100%'])
  const [depth, setDepth] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useMotionValueEvent(smooth, 'change', (v) => setDepth(Math.round(v * 3200)))

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 880px)')
    const set = () => setIsMobile(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])

  if (isMobile) {
    // slim top progress bar on mobile
    return (
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: 3, zIndex: 90,
          transformOrigin: '0 50%', scaleX: smooth,
          background: 'var(--grad-cta)',
        }}
        aria-hidden="true"
      />
    )
  }

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed', right: 24, top: '50%', transform: 'translateY(-50%)',
        zIndex: 90, display: 'grid', justifyItems: 'center', gap: 12,
        pointerEvents: 'none',
      }}
    >
      <motion.div style={{ rotate }}>
        <DrillBit size={44} />
      </motion.div>
      <div style={{
        position: 'relative', width: 2, height: 160,
        background: 'rgba(191,227,245,.18)', borderRadius: 2, overflow: 'hidden',
      }}>
        <motion.div style={{
          position: 'absolute', top: 0, left: 0, width: '100%', height: trackY,
          background: 'var(--grad-cta)',
        }} />
      </div>
      <div className="mono" style={{
        writingMode: 'vertical-rl',
        fontSize: 11, letterSpacing: '.18em',
        color: 'var(--txt-dm)',
        fontVariantNumeric: 'tabular-nums',
        mixBlendMode: 'difference',
      }}>
        DEPTH −{String(depth).padStart(4, '0')} M
      </div>
    </div>
  )
}
