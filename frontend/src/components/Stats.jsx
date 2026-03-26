import { useEffect, useRef, useState } from 'react'

function useInView(threshold = 0.3) {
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

function useCountUp(target, duration = 1400, active = false) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (!active) return
    let v = 0
    const inc = target / (duration / 16)
    const t = setInterval(() => {
      v += inc
      if (v >= target) { setVal(target); clearInterval(t) } else setVal(Math.floor(v))
    }, 16)
    return () => clearInterval(t)
  }, [target, duration, active])
  return val
}

const stats = [
  { prefix: '',   target: 100, suffix: '+',  label: 'Marcas activas',           color: '#1F8040', duration: 1200 },
  { prefix: '$',  target: 5,   suffix: 'M+', label: 'En pauta gestionada',      color: '#F0A823', duration: 900  },
  { prefix: '',   target: 3,   suffix: '',   label: 'Plataformas especializadas', color: '#D63B2F', duration: 700  },
  { prefix: '',   target: 1,   suffix: '',   label: 'Resultados desde el día',   color: '#3A3A3A', duration: 500  },
]

function Stat({ prefix, target, suffix, label, color, duration, active }) {
  const count = useCountUp(target, duration, active)
  return (
    <div className="flex flex-col items-center text-center px-6 py-8 group">
      <span
        className="text-4xl lg:text-5xl font-black tabular-nums mb-2 transition-colors duration-300"
        style={{ color }}
      >
        {prefix}{count}{suffix}
      </span>
      <span className="text-[11px] font-bold text-ink-subtle uppercase tracking-widest">{label}</span>
    </div>
  )
}

export default function Stats() {
  const [ref, v] = useInView(0.3)

  return (
    <div ref={ref} className="bg-bg-card border-y border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-line">
          {stats.map((s, i) => (
            <Stat key={i} {...s} active={v} />
          ))}
        </div>
      </div>
    </div>
  )
}
