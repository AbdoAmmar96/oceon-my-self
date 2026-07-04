import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import DrillBit from './DrillBit.jsx'

// Full-screen "descending" loader — plays once on first mount.
export default function Loader({ onDone }) {
  const [depth, setDepth] = useState(0)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const t0 = performance.now()
    const DUR = 1500
    let raf
    const tick = (t) => {
      const p = Math.min((t - t0) / DUR, 1)
      setDepth(Math.round(3200 * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setTimeout(() => { setGone(true); onDone?.() }, 250)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone])

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] } }}
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            display: 'grid', placeItems: 'center',
            background: 'radial-gradient(1200px 700px at 50% 0%, #0a3a5c 0%, #062a44 42%, #041623 100%)',
          }}
          aria-label="Loading"
        >
          <div style={{ display: 'grid', placeItems: 'center', gap: 'var(--s-3)' }}>
            <div style={{ position: 'relative', display: 'grid', placeItems: 'center' }}>
              {/* sonar rings */}
              {[0, 1].map((i) => (
                <span key={i} style={{
                  position: 'absolute', width: 180, height: 180, borderRadius: '50%',
                  border: '1.5px solid rgba(63,198,242,.5)',
                  animation: `sonar 2s ${i * 1}s ease-out infinite`,
                }} />
              ))}
              <div style={{ animation: 'spin 1.4s linear infinite, drillPulse 2.2s ease-in-out infinite' }}>
                <DrillBit size={96} />
              </div>
            </div>
            <div className="mono" style={{ color: 'var(--mist)', fontSize: 13, letterSpacing: '.3em', textTransform: 'uppercase' }}>
              Descending
            </div>
            <div className="mono" style={{ color: 'var(--aqua)', fontSize: 22, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
              −{String(depth).padStart(4, '0')} m
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
