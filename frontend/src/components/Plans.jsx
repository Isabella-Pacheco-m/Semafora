import { useEffect, useRef, useState } from 'react'

/* ─── Data ──────────────────────────────────────────────── */
const plans = [
  {
    id: 'strategic',
    name: 'Strategic',
    tagline: 'Para marcas que están empezando',
    price: 'Desde $1.500',
    period: 'USD / mes',
    color: '#1F8040',
    bg: '#F0FAF4',
    tag: null,
    features: [
      '1 plataforma publicitaria (Meta o Google)',
      'Gestión de hasta 2 campañas activas',
      'Reporte mensual de desempeño',
      'Reunión mensual de seguimiento',
      'Configuración inicial de pixel/tags',
    ],
    cta: 'Comenzar',
    ctaFill: false,
  },
  {
    id: 'key',
    name: 'Key',
    tagline: 'Crecimiento con estrategia multicanal',
    price: 'Desde $2.800',
    period: 'USD / mes',
    color: '#F0A823',
    bg: '#FFFBF0',
    tag: null,
    features: [
      '2 plataformas (Meta + Google Ads)',
      'Hasta 5 campañas activas',
      'Dashboard en Looker Studio',
      'Reuniones quincenales',
      'Creación de audiencias y remarketing',
    ],
    cta: 'Quiero este plan',
    ctaFill: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Rendimiento máximo con datos en tiempo real',
    price: 'Desde $4.500',
    period: 'USD / mes',
    color: '#D63B2F',
    bg: '#FFF5F4',
    tag: 'Más popular',
    features: [
      'Meta + Google + TikTok Ads',
      'Campañas ilimitadas',
      'Automatización de reportes',
      'Integración con CRM (HubSpot)',
      'A/B testing continuo y optimización creativa',
    ],
    cta: 'Escalar ahora',
    ctaFill: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Solución integral para grandes operaciones',
    price: 'A medida',
    period: '',
    color: '#3A3A3A',
    bg: '#F6F6F6',
    tag: null,
    features: [
      'Estrategia 360° personalizada',
      'Equipo dedicado SEMAFORA',
      'Inteligencia artificial + agentes de datos',
      'Dashboards avanzados y alertas automáticas',
      'Acceso prioritario y SLA garantizado',
    ],
    cta: 'Hablemos',
    ctaFill: true,
  },
]

/* ─── Checkmark ──────────────────────────────────────────── */
function Check({ color }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="8" cy="8" r="8" fill={color} fillOpacity="0.12" />
      <path d="M5 8.5l2 2 4-4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* ─── Single scroll-stack card ───────────────────────────── */
function StackCard({ plan, index, total, stackedCount }) {
  const behind = stackedCount - index - 1   // how many cards are stacked on top
  const isTop  = behind === 0

  const scale     = isTop ? 1 : Math.max(0.88, 1 - behind * 0.035)
  const translateY = isTop ? 0 : -behind * 8

  const scrollTo = () =>
    document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div
      className="sticky w-full"
      style={{
        top: `${88 + index * 24}px`,
        zIndex: index + 1,
        transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1)',
        transform: `scale(${scale}) translateY(${translateY}px)`,
        transformOrigin: 'top center',
      }}
    >
      <div
        className="mx-auto rounded-2xl overflow-hidden flex"
        style={{
          maxWidth: '860px',
          border: `1px solid ${isTop ? plan.color + '55' : 'rgba(0,0,0,0.07)'}`,
          boxShadow: isTop
            ? `0 20px 60px rgba(0,0,0,0.09), 0 4px 16px rgba(0,0,0,0.05)`
            : '0 2px 8px rgba(0,0,0,0.04)',
          background: isTop ? plan.bg : '#FAFAFA',
          transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
        }}
      >
        {/* Left accent bar */}
        <div
          className="w-1 flex-shrink-0 transition-all duration-350"
          style={{ background: isTop ? plan.color : plan.color + '30' }}
        />

        <div className="flex-1 p-8 lg:p-10">
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-start">

            {/* Left: info */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span
                  className="text-xs font-black uppercase tracking-widest"
                  style={{ color: plan.color }}
                >
                  {plan.name}
                </span>
                {plan.tag && (
                  <span
                    className="text-[10px] font-bold px-3 py-1 rounded-full"
                    style={{ background: plan.color + '18', color: plan.color }}
                  >
                    {plan.tag}
                  </span>
                )}
              </div>

              <p className="text-ink-muted text-sm font-medium mb-6">{plan.tagline}</p>

              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check color={plan.color} />
                    <span className="text-sm text-ink-muted font-medium leading-snug">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: price + CTA */}
            <div className="flex flex-col items-start lg:items-end gap-5 lg:min-w-[200px]">
              <div className="lg:text-right">
                <div className="font-bold text-ink-primary leading-none"
                  style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)' }}>
                  {plan.price}
                </div>
                {plan.period && (
                  <div className="text-xs text-ink-subtle font-semibold mt-1.5">{plan.period}</div>
                )}
              </div>

              <button
                onClick={scrollTo}
                className="w-full lg:w-auto px-8 py-3.5 rounded-btn text-sm font-bold transition-all duration-200
                           hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                style={
                  plan.ctaFill
                    ? { background: plan.color, color: '#fff' }
                    : {
                        border: `2px solid ${plan.color}`,
                        color: plan.color,
                        background: 'transparent',
                      }
                }
              >
                {plan.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Section header ─────────────────────────────────────── */
function useInView(threshold = 0.2) {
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

/* ─── ScrollStack wrapper ────────────────────────────────── */
function ScrollStack() {
  const containerRef = useRef(null)
  const [stackedCount, setStackedCount] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current) return
      const rect   = containerRef.current.getBoundingClientRect()
      const progress = Math.max(0, -rect.top / (window.innerHeight * 0.8))
      setStackedCount(Math.floor(progress) + 1)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={containerRef}
      className="flex flex-col gap-5 pb-8"
      style={{ minHeight: `${plans.length * 90 + 40}px` }}
    >
      {plans.map((plan, i) => (
        <StackCard
          key={plan.id}
          plan={plan}
          index={i}
          total={plans.length}
          stackedCount={Math.min(stackedCount, i + 1)}
        />
      ))}
    </div>
  )
}

/* ─── Export ─────────────────────────────────────────────── */
export default function Plans() {
  const [hRef, hVis] = useInView(0.2)

  return (
    <section id="planes" className="py-24 lg:py-32 bg-bg-page">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div ref={hRef} className={`reveal ${hVis ? 'visible' : ''} text-center mb-16`}>
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-red" />
            <span className="text-[11px] font-bold text-ink-subtle tracking-widest uppercase">Planes</span>
          </div>
          <h2
            className="font-extrabold text-ink-primary leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)' }}
          >
            Un plan para cada etapa de tu crecimiento.
          </h2>
          <p className="text-sm font-medium leading-relaxed text-ink-muted mx-auto" style={{ maxWidth: '440px' }}>
            Desde las primeras campañas hasta operaciones de alto volumen.
          </p>
        </div>

        {/* Scroll stack */}
        <ScrollStack />

        <p className="text-center text-ink-subtle text-sm font-medium mt-4">
          Todos los planes incluyen onboarding, reportes y soporte directo.{' '}
          <button
            onClick={() => document.querySelector('#contacto')?.scrollIntoView({ behavior: 'smooth' })}
            className="text-brand-green font-bold hover:underline"
          >
            ¿Preguntas? Hablemos.
          </button>
        </p>
      </div>
    </section>
  )
}
