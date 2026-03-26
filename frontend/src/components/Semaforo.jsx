import { useEffect, useRef, useState } from 'react'

const lights = [
  {
    id: 'red',
    color: '#D63B2F',
    colorDim: '#E8C5C3',
    glow: 'rgba(214,59,47,0.18)',
    label: 'PARAR',
    headline: 'Hacemos que las personas paren en tu marca',
    sub: 'Captamos la atención en el momento exacto con creatividades que detienen el scroll y generan impacto inmediato.',
    index: 0,
  },
  {
    id: 'amber',
    color: '#F0A823',
    colorDim: '#F5DFA0',
    glow: 'rgba(240,168,35,0.18)',
    label: 'PREPARAR',
    headline: 'Generamos expectativa en tu público',
    sub: 'Nutrimos a tu audiencia con mensajes progresivos que construyen deseo antes de que decidan comprar.',
    index: 1,
  },
  {
    id: 'green',
    color: '#1F8040',
    colorDim: '#A8D4B8',
    glow: 'rgba(31,128,64,0.18)',
    label: 'AVANZAR',
    headline: "Let's go! Pasa un nuevo cliente",
    sub: 'Convertimos el interés en acción. Cada clic, cada formulario, cada compra — medida, optimizada y repetida.',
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

function LightBulb({ light, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="relative flex flex-col items-center focus:outline-none"
      aria-label={light.label}
    >
      {/* Outer glow ring */}
      <div
        className="absolute inset-[-8px] rounded-full pointer-events-none transition-all duration-500"
        style={{
          opacity: active ? 1 : 0,
          boxShadow: active ? `0 0 32px 10px ${light.glow}` : 'none',
        }}
      />

      {/* Lens */}
      <div
        className="relative w-14 h-14 lg:w-18 lg:h-18 rounded-full transition-all duration-500 flex items-center justify-center"
        style={{
          width: '4rem',
          height: '4rem',
          background: active
            ? `radial-gradient(circle at 38% 35%, ${light.color}FF 0%, ${light.color}CC 55%, ${light.color}99 100%)`
            : `radial-gradient(circle at 38% 35%, ${light.colorDim} 0%, ${light.colorDim}88 100%)`,
          boxShadow: active
            ? `0 0 0 3px rgba(0,0,0,0.08), 0 4px 20px ${light.glow}, inset 0 2px 5px rgba(255,255,255,0.35)`
            : `0 0 0 2px rgba(0,0,0,0.06), inset 0 1px 3px rgba(0,0,0,0.1)`,
          transform: active ? 'scale(1.1)' : 'scale(1)',
        }}
      >
        {/* Specular highlight */}
        <div
          className="absolute top-[18%] left-[22%] w-[28%] h-[18%] rounded-full pointer-events-none"
          style={{
            background: 'rgba(255,255,255,0.55)',
            filter: 'blur(1.5px)',
            opacity: active ? 1 : 0.5,
            transition: 'opacity 0.5s',
          }}
        />
      </div>

      {/* Label */}
      <span
        className="mt-2 text-[9px] font-black tracking-[0.18em] uppercase transition-colors duration-300"
        style={{ color: active ? light.color : '#C0C0C0' }}
      >
        {light.label}
      </span>
    </button>
  )
}

export default function Semaforo() {
  const [active, setActive] = useState(1)
  const [autoPlay, setAutoPlay] = useState(true)
  const [sectionRef, sectionVis] = useInView(0.2)
  const timerRef = useRef(null)

  useEffect(() => {
    if (!autoPlay) return
    timerRef.current = setInterval(() => {
      setActive(prev => (prev + 1) % 3)
    }, 2800)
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
      className="relative overflow-hidden border-t border-line"
      style={{ background: '#FFFFFF' }}
    >
      {/* Soft ambient tint */}
      <div
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 55% 70% at 18% 50%, ${currentLight.glow} 0%, transparent 65%)`,
        }}
      />

      <div
        ref={sectionRef}
        className={`reveal ${sectionVis ? 'visible' : ''} relative max-w-7xl mx-auto px-8 lg:px-14 py-20 lg:py-28`}
      >
        <div className="grid lg:grid-cols-[240px_1fr] gap-14 lg:gap-20 items-center">

          {/* Left — Traffic light */}
          <div className="flex lg:flex-col items-center justify-center lg:justify-start gap-6 lg:gap-0">
            <div
              className="relative flex flex-row lg:flex-col items-center justify-center gap-5 lg:gap-7 px-7 lg:px-9 py-5 lg:py-9 rounded-[24px]"
              style={{
                background: 'linear-gradient(160deg, #1E1E1E 0%, #111111 100%)',
                border: '1px solid rgba(0,0,0,0.12)',
                boxShadow: '0 20px 48px rgba(0,0,0,0.18), 0 4px 12px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
              }}
            >
              <div
                className="hidden lg:block absolute -top-3.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-t-full"
                style={{ background: '#1E1E1E', borderTop: '1px solid rgba(255,255,255,0.05)', borderLeft: '1px solid rgba(255,255,255,0.05)', borderRight: '1px solid rgba(255,255,255,0.05)' }}
              />

              {lights.map((light, i) => (
                <LightBulb key={light.id} light={light} active={active === i} onClick={() => handleClick(i)} />
              ))}

              <div
                className="hidden lg:block absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-b-full"
                style={{ background: '#1E1E1E', borderBottom: '1px solid rgba(255,255,255,0.05)', borderLeft: '1px solid rgba(255,255,255,0.05)', borderRight: '1px solid rgba(255,255,255,0.05)' }}
              />
            </div>

            <p className="lg:mt-5 text-[10px] font-semibold uppercase tracking-widest text-center text-ink-subtle">
              Toca cada luz
            </p>
          </div>

          {/* Right — Content */}
          <div className="flex flex-col justify-center min-h-[200px]">

            {/* Eyebrow — active state */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-2 h-2 rounded-full transition-all duration-500"
                style={{ background: currentLight.color, boxShadow: `0 0 6px ${currentLight.color}` }}
              />
              <span
                className="text-[10px] font-black tracking-[0.22em] uppercase transition-colors duration-500"
                style={{ color: currentLight.color }}
              >
                {currentLight.label}
              </span>
              <div
                className="flex-1 h-px transition-all duration-500"
                style={{ background: `linear-gradient(to right, ${currentLight.color}50, transparent)` }}
              />
            </div>

            {/* Headline */}
            <div key={`h-${active}`} style={{ animation: 'semaforoFade 0.45s cubic-bezier(0.16,1,0.3,1) both' }}>
              <h2
                className="font-extrabold leading-[1.1] tracking-tight mb-5 text-ink-primary"
                style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.8rem)' }}
              >
                {currentLight.headline.split(' ').map((word, i) => {
                  const accents = { 0: 'paren', 1: 'expectativa', 2: "go!" }
                  const clean = w => w.toLowerCase().replace(/[^a-záéíóú!]/g, '')
                  const isAccent = clean(word) === clean(accents[active] || '')
                  return (
                    <span key={i} className="inline-block mr-[0.22em]"
                      style={{ color: isAccent ? currentLight.color : '#1A1A1A' }}>
                      {word}
                    </span>
                  )
                })}
              </h2>
            </div>

            <div key={`s-${active}`} style={{ animation: 'semaforoFade 0.45s cubic-bezier(0.16,1,0.3,1) 0.08s both' }}>
              <p className="text-base font-medium leading-relaxed mb-8 max-w-lg text-ink-muted">
                {currentLight.sub}
              </p>
            </div>

            {/* Dot nav */}
            <div className="flex items-center gap-3">
              {lights.map((l, i) => (
                <button key={l.id} onClick={() => handleClick(i)} className="focus:outline-none">
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: active === i ? '24px' : '8px',
                      height: '8px',
                      background: active === i ? l.color : '#DCDCDC',
                    }}
                  />
                </button>
              ))}
              {autoPlay && (
                <span className="ml-1 text-[10px] font-semibold text-ink-subtle">auto</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes semaforoFade {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  )
}
