import { useEffect, useState } from 'react'
import Squares from './ui/Squares'

/* ── tiny sparkline (SVG) ────────────────────────────────── */
function Sparkline({ data, color, width = 80, height = 28 }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width
      const y = height - ((v - min) / range) * (height - 4) - 2
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg width={width} height={height} className="flex-shrink-0">
      <defs>
        <linearGradient id={`sg-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        points={`0,${height} ${pts} ${width},${height}`}
        fill={`url(#sg-${color.replace('#','')})`}
      />
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ── animated mini bar chart ─────────────────────────────── */
function MiniBarChart({ values, colors, active }) {
  const max = Math.max(...values)
  return (
    <div className="flex items-end gap-[3px]" style={{ height: 32 }}>
      {values.map((v, i) => (
        <div
          key={i}
          className="rounded-sm transition-all duration-700 ease-out"
          style={{
            width: 6,
            height: active ? `${(v / max) * 100}%` : '0%',
            background: colors[i % colors.length],
            transitionDelay: `${i * 60}ms`,
          }}
        />
      ))}
    </div>
  )
}

/* ── animated donut ──────────────────────────────────────── */
function DonutChart({ percent, color, size = 52, strokeWidth = 5, active }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (active ? percent / 100 : 0) * circumference

  return (
    <svg width={size} height={size} className="flex-shrink-0 -rotate-90">
      <circle cx={size/2} cy={size/2} r={radius}
        fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth={strokeWidth} />
      <circle cx={size/2} cy={size/2} r={radius}
        fill="none" stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="transition-all duration-[1.4s] ease-out"
      />
    </svg>
  )
}

/* ── count-up ────────────────────────────────────────────── */
function useCountUp(target, duration = 1800, active = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!active) return
    let v = 0
    const step = target / (duration / 16)
    const t = setInterval(() => {
      v += step
      if (v >= target) { setValue(target); clearInterval(t) }
      else setValue(Math.floor(v))
    }, 16)
    return () => clearInterval(t)
  }, [target, duration, active])
  return value
}

/* ── Dashboard Card ──────────────────────────────────────── */
function DashboardCard() {
  const [active, setActive] = useState(false)
  useEffect(() => { const t = setTimeout(() => setActive(true), 600); return () => clearTimeout(t) }, [])

  const roas = useCountUp(48, 1800, active)
  const ctr  = useCountUp(32, 1800, active)
  const cpc  = useCountUp(42, 1800, active)
  const conv = useCountUp(156, 1600, active)
  const budget = useCountUp(74, 1400, active)

  const sparkData1 = [12, 19, 14, 22, 18, 26, 31, 28, 35, 38, 42, 48]
  const sparkData2 = [8, 12, 10, 15, 18, 14, 20, 24, 22, 28, 30, 32]
  const sparkData3 = [50, 42, 38, 35, 30, 28, 22, 20, 18, 15, 12, 10]

  const barValues = [65, 45, 80, 55, 70, 90, 60, 75, 85, 50]
  const barColors = ['#1F8040', '#25A050', '#1F8040', '#25A050', '#1F8040',
                     '#25A050', '#1F8040', '#25A050', '#1F8040', '#25A050']

  return (
    <div
      className="w-full max-w-[460px] rounded-2xl overflow-hidden"
      style={{
        animation: 'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s both',
        background: 'linear-gradient(145deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)',
        backdropFilter: 'blur(20px)',
        boxShadow: `
          0 0 0 1px rgba(0,0,0,0.06),
          0 4px 6px rgba(0,0,0,0.04),
          0 12px 24px rgba(0,0,0,0.06),
          0 32px 64px rgba(0,0,0,0.08)
        `,
      }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-black/[0.06]">
        <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F57]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#FEBC2E]" />
        <span className="w-[10px] h-[10px] rounded-full bg-[#28C840]" />
        <span className="ml-3 text-[10px] font-bold tracking-widest text-ink-subtle/70 uppercase">
          Semafora Dashboard
        </span>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-[6px] h-[6px] rounded-full bg-brand-green"
            style={{ animation: 'pulseDot 2s ease-in-out infinite' }} />
          <span className="text-[9px] font-semibold text-brand-green">Live</span>
        </div>
      </div>

      {/* Top metrics row */}
      <div className="grid grid-cols-3 divide-x divide-black/[0.06] border-b border-black/[0.06]">
        {[
          { label: 'ROAS', value: `${(roas/10).toFixed(1)}×`, change: '+23%', up: true, color: '#1F8040', data: sparkData1 },
          { label: 'CTR', value: `${(ctr/10).toFixed(1)}%`, change: '+11%', up: true, color: '#F0A823', data: sparkData2 },
          { label: 'CPC', value: `$0.${String(cpc).padStart(2,'0')}`, change: '−8%', up: false, color: '#D63B2F', data: sparkData3 },
        ].map((m) => (
          <div key={m.label} className="px-4 py-3.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[9px] font-bold text-ink-subtle/60 uppercase tracking-wider">{m.label}</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md"
                style={{
                  background: m.up ? 'rgba(31,128,64,0.08)' : 'rgba(214,59,47,0.08)',
                  color: m.up ? '#1F8040' : '#D63B2F',
                }}>
                {m.change}
              </span>
            </div>
            <span className="text-[1.15rem] font-black text-ink-primary tabular-nums block mb-1.5">{m.value}</span>
            <Sparkline data={m.data} color={m.color} width={100} height={24} />
          </div>
        ))}
      </div>

      {/* Middle section — campaign performance + donut */}
      <div className="grid grid-cols-[1fr_auto] gap-4 px-5 py-4 border-b border-black/[0.06]">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[9px] font-bold text-ink-subtle/60 uppercase tracking-wider">Rendimiento semanal</span>
          </div>
          <MiniBarChart values={barValues} colors={barColors} active={active} />
          <div className="flex items-center gap-3 mt-2.5">
            {[
              { label: 'Meta', color: '#1F8040' },
              { label: 'Google', color: '#F0A823' },
              { label: 'TikTok', color: '#D63B2F' },
            ].map(p => (
              <div key={p.label} className="flex items-center gap-1">
                <span className="w-[6px] h-[6px] rounded-full" style={{ background: p.color }} />
                <span className="text-[8px] font-semibold text-ink-subtle/70">{p.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="relative">
            <DonutChart percent={budget} color="#1F8040" size={56} strokeWidth={5} active={active} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[11px] font-black text-ink-primary">{budget}%</span>
            </div>
          </div>
          <span className="text-[8px] font-bold text-ink-subtle/60 uppercase tracking-wide">Budget</span>
        </div>
      </div>

      {/* Campaign rows */}
      <div className="divide-y divide-black/[0.06]">
        {[
          { name: 'Meta Ads — Retargeting', status: 'Activa', conv: 67, spend: '$1.2k', color: '#1F8040' },
          { name: 'Google Search — Brand', status: 'Activa', conv: 52, spend: '$890', color: '#F0A823' },
          { name: 'TikTok — Awareness', status: 'Optimizando', conv: 37, spend: '$650', color: '#D63B2F' },
        ].map((c) => (
          <div key={c.name} className="flex items-center gap-3 px-5 py-3">
            <div className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: c.color }} />
            <div className="flex-1 min-w-0">
              <p className="text-[10px] font-bold text-ink-primary truncate">{c.name}</p>
              <p className="text-[9px] font-medium text-ink-subtle/70">{c.status} · {c.spend}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <span className="text-[11px] font-black text-ink-primary tabular-nums">{c.conv}</span>
              <span className="text-[8px] font-semibold text-ink-subtle/60">conv</span>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-5 py-2.5"
        style={{ background: 'rgba(26,26,26,0.96)' }}>
        <div className="flex items-center gap-2">
          <span className="w-[5px] h-[5px] rounded-full bg-brand-green"
            style={{ animation: 'pulseDot 1.8s ease-in-out infinite' }} />
          <span className="text-[9px] font-bold text-white/50 uppercase tracking-widest">
            {conv} conversiones · 3 plataformas
          </span>
        </div>
        <span className="text-[9px] font-semibold text-white/30">Hoy</span>
      </div>
    </div>
  )
}

/* ── Hero Section ────────────────────────────────────────── */
export default function Hero() {
  const scrollTo = href => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative overflow-hidden bg-white"
      style={{ minHeight: '100svh', paddingTop: '76px' }}>

      {/* Squares background */}
      <div className="absolute inset-0 z-0">
        <Squares speed={0.35} squareSize={48} direction="diagonal"
          borderColor="#EBEBEB" hoverFillColor="#DFF2E5" />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 85% at 25% 50%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.4) 100%)',
        }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-[1fr_460px] gap-10 xl:gap-16 items-center
                        min-h-[calc(100svh-76px)] py-16 lg:py-0">

          {/* Left */}
          <div className="flex flex-col justify-center">

            {/* Eyebrow */}
            <div className="mb-6 inline-flex items-center gap-3 self-start px-4 py-2
                            rounded-full border border-line bg-white/80"
              style={{ animation: 'fadeUp 0.5s cubic-bezier(0.16,1,0.3,1) 0s both' }}>
              <span className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-brand-red" />
                <span className="w-2 h-2 rounded-full bg-brand-amber" />
                <span className="w-2 h-2 rounded-full bg-brand-green" />
              </span>
              <span className="text-[11px] font-bold tracking-[0.14em] text-ink-muted uppercase">
                Desempeño Digital · Meta · Google · TikTok
              </span>
            </div>

            {/* H1 */}
            <h1
              className="font-extrabold text-ink-primary leading-[1.05] tracking-tight mb-6"
              style={{
                fontSize: 'clamp(2rem, 4.2vw, 3.4rem)',
                animation: 'fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.1s both',
              }}
            >
              Convertimos datos en<br />
              <span className="relative inline-block" style={{ color: '#1F8040' }}>
                decisiones
                <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 280 8"
                  height="8" fill="none" preserveAspectRatio="none">
                  <path d="M2 6 Q35 2 70 5 Q140 8 210 4 Q245 2 278 5"
                    stroke="#1F8040" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                </svg>
              </span>{' '}
              que venden.
            </h1>

            {/* Subtitle */}
            <p className="text-ink-muted text-base lg:text-[1.05rem] leading-relaxed mb-10
                          max-w-[500px] font-medium"
              style={{ animation: 'fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.22s both' }}>
              Somos el equipo de desempeño digital que necesitas para escalar en
              Meta, Google Ads y TikTok con estrategia data-driven y resultados
              medibles desde el primer mes.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-12"
              style={{ animation: 'fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.34s both' }}>
              <button
                onClick={() => scrollTo('#contacto')}
                className="btn-ripple group relative overflow-hidden bg-brand-green text-white
                           px-8 py-4 rounded-btn font-bold text-sm
                           hover:shadow-lg hover:-translate-y-0.5 transition-all duration-250"
              >
                Quiero resultados
              </button>
              <button
                onClick={() => scrollTo('#planes')}
                className="border-2 border-ink-primary text-ink-primary px-8 py-4 rounded-btn
                           font-bold text-sm hover:bg-ink-primary hover:text-white transition-all duration-250"
              >
                Ver planes →
              </button>
            </div>

            {/* Trust */}
            <div className="flex flex-wrap gap-x-8 gap-y-3"
              style={{ animation: 'fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) 0.46s both' }}>
              {[
                { n: '100+',  l: 'marcas activas' },
                { n: '$5M+',  l: 'en pauta gestionada' },
                { n: 'Día 1', l: 'resultados desde' },
              ].map((s, i) => (
                <div key={i} className="flex items-baseline gap-2">
                  <span className="text-lg font-black text-ink-primary">{s.n}</span>
                  <span className="text-xs text-ink-subtle font-semibold">{s.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Dashboard */}
          <div className="hidden lg:flex items-center justify-end">
            <DashboardCard />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ animation: 'fadeIn 1s ease 1.4s both' }}>
        <div className="w-px h-10 bg-line overflow-hidden relative rounded-full">
          <div className="absolute inset-x-0 top-0 h-1/2 bg-brand-green rounded-full"
            style={{ animation: 'scrollLine 1.6s ease-in-out infinite' }} />
        </div>
      </div>

      <style>{`
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.35;transform:scale(.7)} }
        @keyframes scrollLine { 0%{transform:translateY(-100%)} 100%{transform:translateY(300%)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn  { from{opacity:0} to{opacity:1} }
      `}</style>
    </section>
  )
}
