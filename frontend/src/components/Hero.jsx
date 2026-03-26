import { useEffect, useRef, useState } from 'react'
import Squares from './ui/Squares'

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

function DashboardCard() {
  const [active, setActive] = useState(false)
  useEffect(() => { const t = setTimeout(() => setActive(true), 700); return () => clearTimeout(t) }, [])

  const roas      = useCountUp(48, 1800, active)
  const ctr       = useCountUp(32, 1800, active)
  const cpc       = useCountUp(42, 1800, active)
  const campaigns = useCountUp(12, 1400, active)

  const rows = [
    { platform: 'Meta Ads',   label: 'ROAS', value: `${(roas/10).toFixed(1)}×`,  change: '+23%', up: true,  color: '#1F8040' },
    { platform: 'Google Ads', label: 'CTR',  value: `${(ctr/10).toFixed(1)}%`,   change: '+11%', up: true,  color: '#F0A823' },
    { platform: 'TikTok Ads', label: 'CPC',  value: `$0.${String(cpc).padStart(2,'0')}`, change: '−8%', up: false, color: '#D63B2F' },
  ]

  return (
    <div
      className="w-full rounded-2xl overflow-hidden border border-line"
      style={{
        animation: 'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.5s both',
        boxShadow: '0 20px 50px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)',
      }}
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 px-5 py-3.5 border-b border-line bg-bg-card">
        <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
        <span className="w-2.5 h-2.5 rounded-full bg-brand-amber" />
        <span className="w-2.5 h-2.5 rounded-full bg-brand-green" />
        <span className="ml-3 text-[10px] font-bold tracking-widest text-ink-subtle uppercase">
          Semafora · Live Dashboard
        </span>
        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-green"
          style={{ animation: 'pulseDot 2s ease-in-out infinite' }} />
      </div>

      {/* Metric rows */}
      <div className="bg-white divide-y divide-line">
        {rows.map(r => (
          <div key={r.platform} className="flex items-center justify-between gap-4 px-5 py-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
              <div>
                <p className="text-[11px] text-ink-subtle font-semibold">{r.platform}</p>
                <p className="text-[10px] text-ink-subtle/70 font-medium">{r.label}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <span className="text-xl font-black text-ink-primary tabular-nums">{r.value}</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums"
                style={{ background: r.up ? '#F0FAF4' : '#FFF5F5', color: r.up ? '#1F8040' : '#D63B2F' }}>
                {r.change} {r.up ? '↑' : '↓'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Progress */}
      <div className="px-5 py-4 border-t border-line bg-bg-card">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-ink-subtle uppercase tracking-wide">Budget utilizado</span>
          <span className="text-[10px] font-bold text-brand-green">74%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-line overflow-hidden">
          <div className="h-full rounded-full bg-brand-green transition-all duration-1000 ease-out"
            style={{ width: active ? '74%' : '0%' }} />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 px-5 py-3 bg-ink-primary">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-green"
          style={{ animation: 'pulseDot 1.8s ease-in-out infinite' }} />
        <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
          {campaigns} campañas activas · 3 plataformas
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  const scrollTo = href => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="hero" className="relative overflow-hidden bg-white"
      style={{ minHeight: '100svh', paddingTop: '76px' }}>

      {/* Squares — visible on white */}
      <div className="absolute inset-0 z-0">
        <Squares speed={0.35} squareSize={48} direction="diagonal"
          borderColor="#EBEBEB" hoverFillColor="#DFF2E5" />
      </div>

      {/* Softer overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 85% 85% at 25% 50%, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0.4) 100%)',
        }} />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="grid lg:grid-cols-[1fr_420px] gap-10 xl:gap-20 items-center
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

            {/* H1 — más ligero y proporcionado */}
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

          {/* Right */}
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
