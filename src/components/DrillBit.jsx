// Top-view tricone drill-bit face — the brand's signature ornament.
// Spins on the loader, rotates with scroll in the DepthGauge.
export default function DrillBit({ size = 64, stroke = 'var(--aqua)', accent = 'var(--brand)', style, className }) {
  const teeth = []
  const N = 24
  for (let i = 0; i < N; i++) {
    const a1 = (i / N) * Math.PI * 2
    const a2 = ((i + 0.5) / N) * Math.PI * 2
    const a3 = ((i + 1) / N) * Math.PI * 2
    const r1 = 44, r2 = 50
    teeth.push(
      `M ${50 + r1 * Math.cos(a1)} ${50 + r1 * Math.sin(a1)}
       L ${50 + r2 * Math.cos(a2)} ${50 + r2 * Math.sin(a2)}
       L ${50 + r1 * Math.cos(a3)} ${50 + r1 * Math.sin(a3)}`
    )
  }
  // three cone circles at 120°
  const cones = [90, 210, 330].map((deg) => {
    const rad = (deg * Math.PI) / 180
    return { cx: 50 + 19 * Math.cos(rad), cy: 50 + 19 * Math.sin(rad) }
  })
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      style={style}
      className={className}
      aria-hidden="true"
    >
      <path d={teeth.join(' ')} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="44" stroke={stroke} strokeWidth="2" opacity=".9" />
      <circle cx="50" cy="50" r="33" stroke={accent} strokeWidth="1.5" opacity=".55" strokeDasharray="4 6" />
      {cones.map((c, i) => (
        <g key={i}>
          <circle cx={c.cx} cy={c.cy} r="12.5" stroke={stroke} strokeWidth="1.8" />
          <circle cx={c.cx} cy={c.cy} r="5" stroke={accent} strokeWidth="1.4" />
          <circle cx={c.cx} cy={c.cy} r="1.6" fill={stroke} />
        </g>
      ))}
      <circle cx="50" cy="50" r="3" fill={stroke} />
    </svg>
  )
}
