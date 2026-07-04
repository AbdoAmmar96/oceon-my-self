import { Link } from 'react-router-dom'
import { company, categories } from '../data/site.js'
import DrillBit from './DrillBit.jsx'

const YEAR = new Date().getFullYear()

const SOCIALS = [
  { k: 'facebook',  label: 'Fb' },
  { k: 'twitter',   label: 'X' },
  { k: 'linkedin',  label: 'In' },
  { k: 'instagram', label: 'Ig' },
  { k: 'youtube',   label: 'Yt' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--abyss)', color: 'var(--txt-d)', borderTop: '1px solid var(--line-d)', position: 'relative', overflow: 'hidden' }}>
      {/* seabed ornament */}
      <DrillBit size={340} stroke="rgba(63,198,242,.06)" accent="rgba(13,122,184,.06)"
        style={{ position: 'absolute', right: -80, bottom: -120, animation: 'spin 80s linear infinite' }} />

      <div className="wrap" style={{ position: 'relative', paddingBlock: 'var(--s-12) var(--s-6)' }}>
        <div className="foot-grid">
          <div style={{ display: 'grid', gap: 'var(--s-3)', alignContent: 'start' }}>
            <img src="/images/logo-light.png" alt="Ocean Drilling & Trading" style={{ height: 96, width: 'auto' }} />
            <p className="muted" style={{ maxWidth: 320, fontSize: 15 }}>
              Rigs, bits, pumps and hard-to-find parts — sold, sourced and rented from Larnaca, Cyprus to sites worldwide.
            </p>
            <div style={{ display: 'flex', gap: 'var(--s-1)' }}>
              {SOCIALS.map((s) => (
                <a key={s.k} href={company.social[s.k]} target="_blank" rel="noreferrer"
                  aria-label={s.k}
                  className="mono"
                  style={{
                    width: 40, height: 40, display: 'grid', placeItems: 'center',
                    border: '1px solid var(--line-d)', borderRadius: 8,
                    fontSize: 12, color: 'var(--txt-dm)', transition: 'all .3s var(--ease)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--aqua)'; e.currentTarget.style.color = 'var(--aqua)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--line-d)'; e.currentTarget.style.color = 'var(--txt-dm)'; e.currentTarget.style.transform = 'none' }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="foot-h">Explore</h3>
            <ul style={{ display: 'grid', gap: 12 }}>
              {[['/', 'Home'], ['/about', 'About us'], ['/equipment', 'Equipment'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, l]) => (
                <li key={to}><Link to={to} className="foot-link">{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="foot-h">Equipment</h3>
            <ul style={{ display: 'grid', gap: 12 }}>
              {categories.slice(0, 6).map((c) => (
                <li key={c.id}><Link to="/equipment" className="foot-link">{c.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="foot-h">Head office</h3>
            <ul className="mono" style={{ display: 'grid', gap: 12, fontSize: 13.5, color: 'var(--txt-dm)' }}>
              <li>{company.address}</li>
              <li><a href={`mailto:${company.email}`} className="foot-link">{company.email}</a></li>
              <li><a href={`tel:${company.phone.replace(/\s/g, '')}`} className="foot-link">{company.phone}</a></li>
              {company.mobiles.map((m) => (
                <li key={m}><a href={`tel:${m.replace(/\s/g, '')}`} className="foot-link">{m}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{
          marginTop: 'var(--s-10)', paddingTop: 'var(--s-4)',
          borderTop: '1px solid var(--line-d)',
          display: 'flex', flexWrap: 'wrap', gap: 'var(--s-2)',
          alignItems: 'center', justifyContent: 'space-between',
          fontSize: 13.5, color: 'rgba(143,178,198,.75)',
        }}>
          <span>© {YEAR} {company.name}. All rights reserved.</span>
          <span>
            © {YEAR} <a href="#" className="foot-link" style={{ color: 'rgba(143,178,198,.9)' }}>Business Partner for Information Technology</a>. All rights reserved.
          </span>
        </div>
      </div>

      <style>{`
        .foot-grid { display: grid; grid-template-columns: 1.4fr 1fr 1.2fr 1.3fr; gap: var(--s-8); }
        @media (max-width: 980px) { .foot-grid { grid-template-columns: 1fr 1fr; gap: var(--s-6); } }
        @media (max-width: 600px) { .foot-grid { grid-template-columns: 1fr; } }
        .foot-h {
          font-family: var(--f-mono); font-size: 12px; font-weight: 600;
          letter-spacing: .22em; text-transform: uppercase;
          color: var(--cyan); margin-bottom: var(--s-3);
        }
        .foot-link { color: var(--txt-dm); font-size: 15px; transition: color .25s, padding-left .25s; }
        .foot-link:hover { color: var(--aqua); padding-left: 4px; }
      `}</style>
    </footer>
  )
}
