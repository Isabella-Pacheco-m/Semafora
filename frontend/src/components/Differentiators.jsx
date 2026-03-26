import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.1) {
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

const blocks = [
  {
    num: '01',
    title: 'Datos, no intuición',
    body: 'Cada decisión está respaldada por métricas en tiempo real. Looker Studio, HubSpot y dashboards a medida para que nunca pierdas el control.',
    stat: '4.8×',
    statLabel: 'ROAS promedio',
    color: '#1F8040',
    tag: 'Analytics & BI',
  },
  {
    num: '02',
    title: 'Especialistas, no generalistas',
    body: 'Meta, Google Ads y TikTok son nuestro foco. No hacemos todo — hacemos lo que genera resultados medibles en paid media.',
    stat: '3',
    statLabel: 'plataformas dominadas',
    color: '#F0A823',
    tag: 'Paid Media',
  },
  {
    num: '03',
    title: 'Velocidad + precisión',
    body: 'Campañas activas en días, no semanas. Implementamos, medimos y optimizamos en ciclos cortos para que tu inversión trabaje de inmediato.',
    stat: '72h',
    statLabel: 'de onboarding a live',
    color: '#D63B2F',
    tag: 'Ejecución rápida',
  },
  {
    num: '04',
    title: 'Aliados estratégicos',
    body: 'No somos un proveedor, somos parte de tu equipo. Reuniones periódicas, reportes claros y comunicación directa sin intermediarios.',
    stat: '100%',
    statLabel: 'equipo dedicado',
    color: '#1A1A1A',
    tag: 'Equipo dedicado',
  },
]

function Strip({ block, index, total }) {
  const [ref, v] = useInView(0.15)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`reveal ${v ? 'visible' : ''} relative cursor-default`}
      style={{
        transitionDelay: `${index * 0.08}s`,
        borderBottom: index < total - 1 ? '1px solid rgba(0,0,0,0.07)' : 'none',
      }}
    >
      {/* Left color accent */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1 rounded-r-full transition-all duration-300"
        style={{
          background: block.color,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'scaleY(1)' : 'scaleY(0)',
          transformOrigin: 'top',
        }}
      />

      <div className="max-w-7xl mx-auto px-8 lg:px-14 py-10 lg:py-12">
        <div className="grid grid-cols-[56px_1fr] lg:grid-cols-[72px_1fr_220px] gap-6 lg:gap-10 items-start">

          {/* Number */}
          <div className="flex flex-col gap-1 pt-0.5">
            <span
              className="text-3xl lg:text-4xl font-black leading-none tabular-nums transition-colors duration-300"
              style={{ color: hovered ? block.color : 'rgba(0,0,0,0.12)' }}
            >
              {block.num}
            </span>
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <h3 className="text-lg lg:text-xl font-bold text-ink-primary leading-snug">
                {block.title}
              </h3>
              <span
                className="hidden sm:inline-flex text-[10px] font-bold px-2.5 py-0.5 rounded-full border uppercase tracking-wide"
                style={{
                  borderColor: `${block.color}30`,
                  color: block.color,
                  background: `${block.color}0D`,
                }}
              >
                {block.tag}
              </span>
            </div>
            <p className="text-sm font-medium leading-relaxed max-w-lg text-ink-muted">
              {block.body}
            </p>
          </div>

          {/* Stat — desktop only */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-1">
            <span
              className="text-4xl font-black tabular-nums transition-all duration-300"
              style={{
                color: hovered ? block.color : 'rgba(0,0,0,0.1)',
                transform: hovered ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              {block.stat}
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-subtle">
              {block.statLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Differentiators() {
  const [hRef, hVis] = useInView(0.2)

  return (
    <section
      id="diferenciadores"
      className="border-t border-line"
      style={{ background: '#FFFFFF' }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-8 lg:px-14 pt-20 pb-10 lg:pt-24 lg:pb-12">
        <div ref={hRef} className={`reveal ${hVis ? 'visible' : ''}`}>
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green" />
            <span className="text-[11px] font-bold tracking-widest uppercase text-ink-subtle">
              Por qué Semafora
            </span>
          </div>
          <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-end max-w-4xl">
            <h2
              className="font-extrabold text-ink-primary leading-tight"
              style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2.4rem)' }}
            >
              No somos una agencia de servicios genéricos.
            </h2>
            <p className="text-sm font-medium leading-relaxed lg:text-right max-w-xs text-ink-muted">
              Especialistas en desempeño digital con sistemas que trabajan para ti 24/7.
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: 'rgba(0,0,0,0.07)' }} />

      {/* Strips */}
      {blocks.map((block, i) => (
        <Strip key={block.num} block={block} index={i} total={blocks.length} />
      ))}

      <div className="pb-8 lg:pb-12" />
    </section>
  )
}
