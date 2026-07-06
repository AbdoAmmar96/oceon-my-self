import { useState } from 'react'
import { Reveal } from '../components/Shared.jsx'
import DrillBit from '../components/DrillBit.jsx'
import { company } from '../data/site.js'

const CHANNELS = [
  { k: 'Head office', v: company.address, mono: false },
  { k: 'Email', v: company.email, href: `mailto:${company.email}`, mono: true },
  { k: 'Phone — Cyprus', v: company.phone, href: `tel:${company.phone.replace(/\s/g, '')}`, mono: true },
  { k: 'Mobile', tels: company.mobiles, mono: true },
]

const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(company.mapsQuery)}&z=15&output=embed`

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(f) {
  const e = {}
  const name = f.name.trim()
  const email = f.email.trim()
  const msg = f.msg.trim()

  if (!name) e.name = 'Please enter your name.'
  else if (name.length < 2) e.name = 'Name is too short.'

  if (!email) e.email = 'Please enter your email.'
  else if (!EMAIL_RE.test(email)) e.email = 'Enter a valid email address.'

  if (!msg) e.msg = 'Tell us what you need.'
  else if (msg.length < 10) e.msg = 'Please add a little more detail (at least 10 characters).'

  return e
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Request a quote', msg: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    if (touched[k]) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(form))
  }

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    setTouched({ name: true, email: true, msg: true })
    if (Object.keys(found).length) {
      const first = ['name', 'email', 'msg'].find((k) => found[k])
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    const subject = encodeURIComponent(`[${form.topic}] from ${form.name || 'website visitor'}`)
    const body = encodeURIComponent(`${form.msg}\n\n— ${form.name}\n${form.email}`)
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="on-dark" style={{ paddingBlock: 'calc(var(--nav-h) + var(--s-12)) var(--s-16)', position: 'relative', overflow: 'hidden' }}>
        <div className="strata" />
        <DrillBit size={480} stroke="rgba(63,198,242,.06)" accent="rgba(13,122,184,.06)"
          style={{ position: 'absolute', right: -160, bottom: -200, animation: 'spin 80s linear infinite', pointerEvents: 'none' }} />

        <div className="wrap" style={{ position: 'relative', display: 'grid', gap: 'var(--s-10)' }}>
          <div style={{ display: 'grid', gap: 'var(--s-3)' }}>
            <Reveal><span className="eyebrow">Contact</span></Reveal>
            <Reveal delay={0.08}>
              <h1 className="h-display" style={{ color: '#fff', fontSize: 'clamp(40px,6.4vw,88px)' }}>
                Send the part number.<br /><span style={{ color: 'var(--aqua)' }}>We'll do the rest.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="lead" style={{ color: 'var(--txt-dm)', maxWidth: 620 }}>
                A photo, a spec sheet or just the machine model — quotations usually land within one working day.
              </p>
            </Reveal>
          </div>

          <div className="contact-grid">
            {/* channels */}
            <Reveal>
              <div style={{ display: 'grid', gap: 'var(--s-2)', alignContent: 'start' }}>
                {CHANNELS.map((c) => (
                  <div key={c.k} className="card-d" style={{ padding: 'var(--s-3)', display: 'grid', gap: 6 }}>
                    <span className="mono" style={{ fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--cyan)' }}>{c.k}</span>
                    {c.tels
                      ? c.tels.map((t) => (
                          <a key={t} href={`tel:${t.replace(/\s/g, '')}`} className="mono"
                            style={{ color: 'var(--txt-d)', fontSize: 15, transition: 'color .25s', width: 'fit-content' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--aqua)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--txt-d)'}>{t}</a>
                        ))
                      : c.href
                        ? <a href={c.href} className={c.mono ? 'mono' : ''} style={{ color: 'var(--txt-d)', fontSize: c.mono ? 15 : 15.5, transition: 'color .25s' }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'var(--aqua)'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--txt-d)'}>{c.v}</a>
                        : <span className={c.mono ? 'mono' : ''} style={{ color: 'var(--txt-d)', fontSize: c.mono ? 15 : 15.5 }}>{c.v}</span>}
                  </div>
                ))}
                <div className="card-d" style={{ padding: 'var(--s-3)', display: 'grid', gap: 6 }}>
                  <span className="mono" style={{ fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--cyan)' }}>Working hours</span>
                  <span style={{ color: 'var(--txt-d)' }}>Mon – Sat · 08:00 – 18:00 (EET)</span>
                  <span className="muted" style={{ fontSize: 13.5 }}>Urgent breakdown? Call the mobile lines any day.</span>
                </div>
              </div>
            </Reveal>

            {/* form */}
            <Reveal delay={0.12}>
              <form onSubmit={submit} noValidate className="card-d" style={{ padding: 'var(--s-5)', display: 'grid', gap: 'var(--s-3)' }}>
                <div className="grid-2" style={{ gap: 'var(--s-3)' }}>
                  <div className={`field${errors.name ? ' has-error' : ''}`}>
                    <label htmlFor="cf-name">Your name</label>
                    <input id="cf-name" value={form.name} onChange={set('name')} onBlur={blur('name')}
                      placeholder="e.g. Karim Mansour"
                      aria-invalid={!!errors.name} aria-describedby={errors.name ? 'cf-name-err' : undefined} />
                    {errors.name && <span id="cf-name-err" className="field-err" role="alert">{errors.name}</span>}
                  </div>
                  <div className={`field${errors.email ? ' has-error' : ''}`}>
                    <label htmlFor="cf-email">Email</label>
                    <input id="cf-email" type="email" value={form.email} onChange={set('email')} onBlur={blur('email')}
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? 'cf-email-err' : undefined} />
                    {errors.email && <span id="cf-email-err" className="field-err" role="alert">{errors.email}</span>}
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="cf-topic">Topic</label>
                  <select id="cf-topic" value={form.topic} onChange={set('topic')}>
                    <option>Request a quote</option>
                    <option>Equipment rental</option>
                    <option>Spare parts enquiry</option>
                    <option>Drilling services</option>
                    <option>Something else</option>
                  </select>
                </div>
                <div className={`field${errors.msg ? ' has-error' : ''}`}>
                  <label htmlFor="cf-msg">Machine, part number or job details</label>
                  <textarea id="cf-msg" value={form.msg} onChange={set('msg')} onBlur={blur('msg')}
                    placeholder="e.g. Need 2 × mud pump fluid ends for Gardner Denver PZ-9, delivery to Port Sudan."
                    aria-invalid={!!errors.msg} aria-describedby={errors.msg ? 'cf-msg-err' : undefined} />
                  {errors.msg && <span id="cf-msg-err" className="field-err" role="alert">{errors.msg}</span>}
                </div>
                <button type="submit" className="btn btn--fill" style={{ justifySelf: 'start' }}>
                  Send enquiry <span className="arr">→</span>
                </button>
                <p className="muted mono" style={{ fontSize: 12 }}>Opens your mail app — nothing is stored on this site.</p>
              </form>
            </Reveal>
          </div>

          {/* location map */}
          <Reveal delay={0.1}>
            <div className="card-d" style={{ padding: 'var(--s-3)', display: 'grid', gap: 'var(--s-3)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 'var(--s-2)' }}>
                <div style={{ display: 'grid', gap: 6 }}>
                  <span className="mono" style={{ fontSize: 11, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--cyan)' }}>Find us</span>
                  <span style={{ color: 'var(--txt-d)', fontSize: 15.5 }}>{company.address}</span>
                </div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.mapsQuery)}`}
                  target="_blank" rel="noreferrer" className="mono foot-link"
                  style={{ color: 'var(--aqua)', fontSize: 13.5 }}>
                  Get directions →
                </a>
              </div>
              <iframe
                title="Ocean Drilling & Trading — Larnaca office location"
                src={MAP_SRC}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ width: '100%', height: 360, border: 0, borderRadius: 'var(--r-s)', filter: 'grayscale(.25) contrast(1.05)' }}
              />
            </div>
          </Reveal>
        </div>

        <style>{`
          .contact-grid { display: grid; grid-template-columns: .9fr 1.1fr; gap: var(--s-6); }
          @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } }
          .field select option { color: var(--ink); }
          .field.has-error input, .field.has-error textarea {
            border-color: #ff6b6b;
            box-shadow: 0 0 0 3px rgba(255,107,107,.15);
          }
          .field-err {
            font-family: var(--f-mono); font-size: 12px; letter-spacing: .02em;
            color: #ff8a8a; display: flex; align-items: center; gap: 6px;
          }
          .field-err::before { content: '!'; display: grid; place-items: center;
            width: 15px; height: 15px; border-radius: 50%;
            background: rgba(255,107,107,.2); color: #ff8a8a; font-weight: 700; font-size: 10px; }
        `}</style>
      </section>
    </>
  )
}
