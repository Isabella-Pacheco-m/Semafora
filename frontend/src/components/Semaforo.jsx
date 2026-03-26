import { useEffect, useRef, useState } from 'react'

const lights = [
  {
    id: 'red',
    color: '#D63B2F',
    colorDim: '#E8C5C3',
    glow: 'rgba(214,59,47,0.18)',
    glowStrong: 'rgba(214,59,47,0.35)',
    label: 'PARAR',
    headline: 'Hacemos que las personas paren en tu marca',
    sub: 'Captamos la atención en el momento exacto con creatividades que detienen el scroll y generan impacto inmediato.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4" /><path d="M12 16h.01" />
      </svg>
    ),
    metrics: [
      { label: 'Impresiones', value: '2.4M', trend: '+34%' },
      { label: 'Alcance', value: '890K', trend: '+22%' },
      { label: 'Frecuencia', value: '2.7×', trend: 'óptimo' },
    ],
    index: 0,
  },
  {
    id: 'amber',
    color: '#F0A823',
    colorDim: '#F5DFA0',
    glow: 'rgba(240,168,35,0.18)',
    glowStrong: 'rgba(240,168,35,0.35)',
    label: 'PREPARAR',
    headline: 'Generamos expectativa en tu público',
    sub: 'Nutrimos a tu audiencia con mensajes progresivos que construyen deseo antes de que decidan comprar.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2v4" /><path d="M12 18v4" /><path d="m4.93 4.93 2.83 2.83" /><path d="m16.24 16.24 2.83 2.83" /><path d="M2 12h4" /><path d="M18 12h4" /><path d="m4.93 19.07 2.83-2.83" /><path d="m16.24 4.93 2.83-2.83" />
      </svg>
    ),
    metrics: [
      { label: 'Engagement', value: '12.8%', trend: '+18%' },
      { label: 'Consideración', value: '67%', trend: '+15%' },
      { label: 'Tiempo medio', value: '2m 14s', trend: '+41%' },
    ],
    index: 1,
  },
  {
    id: 'green',
    color: '#1F8040',
    colorDim: '#A8D4B8',
    glow: 'rgba(31,128,64,0.18)',
    glowStrong: 'rgba(31,128,64,0.35)',
    label: 'AVANZAR',
    headline: "Let's go! Pasa un nuevo cliente",
    sub: 'Convertimos el interés en acción. Cada clic, cada formulario, cada compra — medida, optimizada y repetida.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    metrics: [
      { label: 'Conversiones', value: '1,247', trend: '+52%' },
      { label: 'ROAS', value: '4.8×', trend: '+23%' },
      { label: 'CPA', value: '$12.40', trend: '−31%' },
    ],
    index: 2,
  },
]

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.unobserve(e.target) } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, v]
}

/* ── Modern Traffic Light ────────────────────────────────── */
function TrafficLight({ active, onSelect }) {
  return (
    <div className="relative">
      {/* Housing */}
      <div
        className="relative flex flex-row lg:flex-col items-center gap-4 lg:gap-5 px-5 lg:px-6 py-4 lg:py-8 rounded-[20px]"
        style={{
          background: 'linear-gradient(165deg, #1A1A1A 0%, #0D0D0D 100%)',
          boxShadow: `
            0 24px 48px rgba(0,0,0,0.25),
            0 8px 16px rgba(0,0,0,0.15),
            inset 0 1px 0 rgba(255,255,255,0.06),
            inset 0 -1px 0 rgba(0,0,0,0.3)
          `,
        }}
      >
        {/* Top cap */}
        <div className="hidden lg:block absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-3 rounded-t-xl"
          style={{ background: '#1A1A1A', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)' }} />

        {lights.map((light, i) => {
          const isActive = active === i
          return (
            <button
              key={light.id}
              onClick={() => onSelect(i)}
              className="relative group focus:outline-none"
              aria-label={light.label}
            >
              {/* Outer glow */}
              <div
                className="absolute inset-[-12px] rounded-full pointer-events-none transition-all duration-500"
                style={{
                  opacity: isActive ? 1 : 0,
                  background: `radial-gradient(circle, ${light.glowStrong} 0%, transparent 70%)`,
                }}
              />

              {/* Lens housing ring */}
              <div
                className="relative rounded-full transition-all duration-500 flex items-center justify-center"
                style={{
                  width: 52,
                  height: 52,
                  background: isActive
                    ? `radial-gradient(circle at 35% 30%, ${light.color} 0%, ${light.color}BB 60%, ${light.color}88 100%)`
                    : `radial-gradient(circle at 35% 30%, ${light.colorDim}80 0%, ${light.colorDim}40 100%)`,
                  boxShadow: isActive
                    ? `0 0 24px 4px ${light.glow}, 0 0 48px 8px ${light.glow}, inset 0 -4px 8px rgba(0,0,0,0.2), inset 0 2px 4px rgba(255,255,255,0.3)`
                    : `inset 0 -2px 6px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.05)`,
                  transform: isActive ? 'scale(1.08)' : 'scale(0.95)',
                  border: `2px solid ${isActive ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.04)'}`,
                }}
              >
                {/* Specular highlight */}
                <div
                  className="absolute top-[14%] left-[18%] w-[35%] h-[25%] rounded-full pointer-events-none"
                  style={{
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 100%)',
                    filter: 'blur(2px)',
                    opacity: isActive ? 1 : 0.2,
                    transition: 'opacity 0.5s',
                  }}
                />
              </div>
            </button>
          )
        })}

        {/* Bottom cap */}
        <div className="hidden lg:block absolute -bottom-3 left-1/2 -translate-x-1/2 w-10 h-3 rounded-b-xl"
          style={{ background: '#1A1A1A', boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.03)' }} />
      </div>
    </div>
  )
}

/* ── Content Card ────────────────────────────────────────── */
function ContentCard({ light, isActive }) {
  if (!isActive) return null

  return (
    <div
      key={`card-${light.id}`}
      className="flex flex-col"
      style={{ animation: 'semaforoSlideIn 0.5s cubic-bezier(0.16,1,0.3,1) both' }}
    >
      {/* Eyebrow */}
      <div className="flex items-center gap-3 mb-5">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-300"
          style={{
            background: `${light.color}12`,
            color: light.color,
          }}>
          {light.icon}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black tracking-[0.2em] uppercase"
            style={{ color: light.color }}>
            {light.label}
          </span>
          <div className="h-px w-12" style={{ background: `${light.color}40` }} />
        </div>
      </div>

      {/* Headline */}
      <h2
        className="font-extrabold leading-[1.1] tracking-tight mb-4 text-ink-primary"
        style={{ fontSize: 'clamp(1.6rem, 3vw, 2.6rem)' }}
      >
        {light.headline.split(' ').map((word, i) => {
          const accents = { 0: 'paren', 1: 'expectativa', 2: "go!" }
          const clean = w => w.toLowerCase().replace(/[^a-záéíóú!]/g, '')
          const isAccent = clean(word) === clean(accents[light.index] || '')
          return (
            <span key={i} className="inline-block mr-[0.22em]"
              style={{ color: isAccent ? light.color : '#1A1A1A' }}>
              {word}
            </span>
          )
        })}
      </h2>

      <p className="text-[0.95rem] font-medium leading-relaxed mb-8 max-w-lg text-ink-muted">
        {light.sub}
      </p>

      {/* Metrics cards */}
      <div className="grid grid-cols-3 gap-3">
        {light.metrics.map((m, i) => (
          <div
            key={m.label}
            className="rounded-xl px-4 py-3.5 transition-all duration-300"
            style={{
              background: `${light.color}08`,
              border: `1px solid ${light.color}15`,
              animationDelay: `${i * 80}ms`,
              animation: 'semaforoMetricIn 0.4s cubic-bezier(0.16,1,0.3,1) both',
            }}
          >
            <span className="text-[9px] font-bold text-ink-subtle/70 uppercase tracking-wider block mb-1">
              {m.label}
            </span>
            <span className="text-lg font-black tabular-nums block mb-0.5" style={{ color: light.color }}>
              {m.value}
            </span>
            <span className="text-[10px] font-bold"
              style={{ color: m.trend.startsWith('−') ? '#D63B2F' : m.trend.startsWith('+') ? '#1F8040' : light.color }}>
              {m.trend}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Main Section ────────────────────────────────────────── */
export default function Semaforo() {
  const [active, setActive] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const [sectionRef, sectionVis] = useInView(0.2)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!autoPlay) return
    timerRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % 3)
    }, 3200)
    return () => clearInterval(timerRef.current)
  }, [autoPlay])

  const handleClick = (idx) => {
    setAutoPlay(false)
    clearInterval(timerRef.current)
    setActive(idx)
  }

  const currentLight = lights[active]

  return (
    <section
      id="semaforo"
      className="relative overflow-hidden"
      style={{ background: '#FAFAFA' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `
            radial-gradient(ellipse 50% 60% at 15% 50%, ${currentLight.glow} 0%, transparent 60%),
            radial-gradient(ellipse 30% 40% at 85% 80%, ${currentLight.glow} 0%, transparent 50%)
          `,
        }}
      />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div
        ref={sectionRef}
        className={`reveal ${sectionVis ? 'visible' : ''} relative max-w-7xl mx-auto px-8 lg:px-14 py-20 lg:py-28`}
      >
        {/* Section header */}
        <div className="text-center mb-14 lg:mb-20">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-black/[0.06] bg-white/80">
            <span className="flex gap-1.5">
              <span className="w-[6px] h-[6px] rounded-full bg-brand-red" />
              <span className="w-[6px] h-[6px] rounded-full bg-brand-amber" />
              <span className="w-[6px] h-[6px] rounded-full bg-brand-green" />
            </span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-ink-subtle">
              Nuestra metodología
            </span>
          </div>
          <h2 className="font-extrabold text-ink-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.6rem)' }}>
            Tres fases. Un sistema.{' '}
            <span className="text-brand-green">Resultados reales.</span>
          </h2>
          <p className="text-sm font-medium text-ink-muted max-w-lg mx-auto">
            Como un semáforo que guía el tráfico, nosotros guiamos a tu audiencia
            desde la atención hasta la conversión.
          </p>
        </div>

        <div className="grid lg:grid-cols-[180px_1fr] gap-12 lg:gap-20 items-center">

          {/* Left — Traffic light */}
          <div className="flex flex-col items-center gap-5">
            <TrafficLight active={active} onSelect={handleClick} />

            {/* Step dots */}
            <div className="flex items-center gap-2 mt-2">
              {lights.map((l, i) => (
                <button key={l.id} onClick={() => handleClick(i)} className="focus:outline-none p-1">
                  <div
                    className="rounded-full transition-all duration-400"
                    style={{
                      width: active === i ? 20 : 6,
                      height: 6,
                      background: active === i ? l.color : '#DCDCDC',
                    }}
                  />
                </button>
              ))}
            </div>

            {autoPlay && (
              <span className="text-[9px] font-semibold text-ink-subtle/60 uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-green" style={{ animation: 'pulseDot 2s infinite' }} />
                auto
              </span>
            )}
          </div>

          {/* Right — Content */}
          <div className="min-h-[340px] flex flex-col justify-center">
            {lights.map((light, i) => (
              <ContentCard key={light.id} light={light} isActive={active === i} />
            ))}
          </div>
        </div>

        {/* Bottom phase indicators */}
        <div className="hidden lg:grid grid-cols-3 gap-4 mt-16 pt-12 border-t border-black/[0.06]">
          {lights.map((l, i) => (
            <button
              key={l.id}
              onClick={() => handleClick(i)}
              className="group flex items-center gap-3 px-5 py-4 rounded-xl transition-all duration-300 text-left"
              style={{
                background: active === i ? `${l.color}08` : 'transparent',
                border: `1px solid ${active === i ? `${l.color}20` : 'transparent'}`,
              }}
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 text-[12px] font-black"
                style={{
                  background: active === i ? l.color : 'rgba(0,0,0,0.05)',
                  color: active === i ? 'white' : 'rgba(0,0,0,0.3)',
                }}
              >
                {i + 1}
              </div>
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider block transition-colors duration-300"
                  style={{ color: active === i ? l.color : '#A0A0A0' }}>
                  {l.label}
                </span>
                <span className="text-[11px] font-medium text-ink-muted">
                  {['Captación', 'Nutrición', 'Conversión'][i]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes semaforoSlideIn {
          from { opacity: 0; transform: translateY(16px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes semaforoMetricIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%      { opacity: 0.35; transform: scale(0.7); }
        }
      `}</style>
    </section>
  )
}
