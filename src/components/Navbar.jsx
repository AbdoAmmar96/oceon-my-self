import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { company } from '../data/site.js'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/equipment', label: 'Equipment' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: 'var(--nav-h)',
          transition: 'background .4s var(--ease), border-color .4s, backdrop-filter .4s, box-shadow .4s',
          background: scrolled ? 'rgba(238,246,251,.92)' : 'rgba(238,246,251,.82)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${scrolled ? 'var(--line-l)' : 'rgba(215,231,241,.6)'}`,
          boxShadow: scrolled ? '0 8px 30px rgba(12,30,43,.10)' : 'none',
        }}
      >
        <div className="wrap" style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--s-3)' }}>
          <Link to="/" aria-label="Ocean Drilling & Trading — home" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src="/images/logo.png" alt="" style={{ height: 80, width: 'auto', filter: 'drop-shadow(0 1px 3px rgba(12,30,43,.15))' }} />
          </Link>

          <nav className="nav-desktop" aria-label="Main">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--s-2)' }}>
            <Link to="/contact" className="btn btn--fill btn--sm nav-cta">
              Request a quote <span className="arr">→</span>
            </Link>
            <button
              className="burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span style={{ transform: open ? 'translateY(5px) rotate(45deg)' : 'none' }} />
              <span style={{ opacity: open ? 0 : 1 }} />
              <span style={{ transform: open ? 'translateY(-5px) rotate(-45deg)' : 'none' }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ clipPath: 'circle(0px at calc(100% - 44px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)' }}
            exit={{ clipPath: 'circle(0px at calc(100% - 44px) 36px)' }}
            transition={{ duration: 0.55, ease: [0.22, 0.61, 0.36, 1] }}
            style={{
              position: 'fixed', inset: 0, zIndex: 99,
              background: 'radial-gradient(900px 600px at 80% 0%, var(--ocean), var(--abyss) 70%)',
              display: 'grid', alignContent: 'center', padding: 'var(--s-6)',
            }}
          >
            <nav style={{ display: 'grid', gap: 'var(--s-2)' }} aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06, duration: 0.4 }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className="h-1"
                    style={({ isActive }) => ({
                      color: isActive ? 'var(--aqua)' : 'var(--txt-d)',
                      display: 'flex', alignItems: 'baseline', gap: 16,
                    })}
                  >
                    <span className="mono" style={{ fontSize: 13, color: 'var(--steel)' }}>0{i + 1}</span>
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="mono" style={{ marginTop: 'var(--s-8)', color: 'var(--txt-dm)', fontSize: 13 }}
            >
              {company.email} · {company.phone}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .nav-desktop { display: flex; gap: var(--s-4); }
        .nav-link {
          font-family: var(--f-mono); font-size: 13px; font-weight: 500;
          letter-spacing: .14em; text-transform: uppercase;
          color: var(--ink-2); position: relative; padding-block: 6px;
          transition: color .3s;
        }
        .nav-link::after {
          content: ''; position: absolute; left: 0; bottom: 0;
          width: 100%; height: 2px; background: var(--grad-cta);
          transform: scaleX(0); transform-origin: left;
          transition: transform .35s var(--ease);
        }
        .nav-link:hover { color: var(--ink); }
        .nav-link.is-active { color: var(--brand); }
        .nav-link.is-active::after, .nav-link:hover::after { transform: scaleX(1); }
        .burger { display: none; position: relative; z-index: 102; width: 44px; height: 44px; flex-direction: column; justify-content: center; align-items: center; gap: 5px; }
        .burger span { display: block; width: 24px; height: 2px; background: var(--ink); transition: transform .3s var(--ease), opacity .3s, background .3s; }
        .burger[aria-expanded="true"] span { background: var(--white); }
        @media (max-width: 880px) {
          .nav-desktop, .nav-cta { display: none; }
          .burger { display: flex; }
        }
      `}</style>
    </>
  )
}
