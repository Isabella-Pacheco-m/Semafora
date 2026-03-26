import { useEffect, useRef, useState } from 'react'
import axios from 'axios'

function useInView(t = 0.1) {
  const ref = useRef(null)
  const [v, setV] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setV(true); obs.unobserve(e.target) } },
      { threshold: t }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [t])
  return [ref, v]
}

/* ── Confetti ────────────────────────────────────────────── */
function Confetti() {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    x: Math.random() * 100,
    color: ['#1F8040', '#F0A823', '#D63B2F', '#3A3A3A', '#1F8040'][i % 5],
    delay: Math.random() * 0.5,
    dur: 0.9 + Math.random() * 0.5,
    size: 4 + Math.random() * 4,
  }))
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${p.x}%`,
          top: '-10px',
          width: p.size,
          height: p.size,
          borderRadius: i % 2 === 0 ? '50%' : '2px',
          background: p.color,
          animation: `confettiFall ${p.dur}s ease ${p.delay}s both`,
        }} />
      ))}
    </div>
  )
}

/* ── Step indicator ──────────────────────────────────────── */
const STEPS = ['Tu información', 'Tu proyecto', 'Cuéntanos más']

function StepIndicator({ current }) {
  return (
    <div className="flex items-center mb-10">
      {STEPS.map((label, i) => {
        const done   = i < current
        const active = i === current
        return (
          <div key={i} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold
                           transition-all duration-400"
                style={{
                  background: done ? '#1F8040' : active ? '#1A1A1A' : '#F0F0F0',
                  color: done || active ? '#fff' : '#A0A0A0',
                  boxShadow: active ? '0 0 0 4px rgba(31,128,64,0.12)' : 'none',
                }}
              >
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2.5 6l2.5 2.5L9.5 3.5"
                      stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : i + 1}
              </div>
              <span className={`text-[10px] font-semibold hidden sm:block ${active ? 'text-ink-primary' : 'text-ink-subtle'}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 mx-3 mb-5 h-px relative overflow-hidden bg-line">
                <div className="absolute inset-y-0 left-0 bg-brand-green transition-all duration-500"
                  style={{ width: done ? '100%' : '0%' }} />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* ── Input field ─────────────────────────────────────────── */
function Field({ label, type = 'text', value, onChange, placeholder, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide">
        {label} {required && <span className="text-brand-red">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 py-3.5 rounded-btn border text-sm text-ink-primary font-medium
                   placeholder:text-ink-subtle transition-all duration-200 bg-white input-glow"
        style={{
          borderColor: focused ? '#1F8040' : '#E8E8E8',
          boxShadow: focused ? '0 0 0 3px rgba(31,128,64,0.10)' : 'none',
          outline: 'none',
        }}
      />
    </div>
  )
}

/* ── Steps ───────────────────────────────────────────────── */
const platforms = ['Meta Ads', 'Google Ads', 'TikTok Ads']
const budgets   = ['Menos de $500 USD/mes', '$500–$1.500 USD/mes', '$1.500–$3.000 USD/mes', '$3.000–$8.000 USD/mes', 'Más de $8.000 USD/mes']
const goals     = ['Generar ventas o conversiones', 'Aumentar reconocimiento de marca', 'Captar leads calificados', 'Escalar campañas existentes', 'Lanzar producto o servicio nuevo']

function Step1({ data, onChange }) {
  return (
    <div className="grid sm:grid-cols-2 gap-5" style={{ animation: 'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both' }}>
      <Field label="Nombre" value={data.name} onChange={v => onChange('name', v)} placeholder="Tu nombre completo" required />
      <Field label="Empresa" value={data.company} onChange={v => onChange('company', v)} placeholder="Nombre de tu empresa" />
      <Field label="Email" type="email" value={data.email} onChange={v => onChange('email', v)} placeholder="tu@empresa.com" required />
      <Field label="Teléfono" type="tel" value={data.phone} onChange={v => onChange('phone', v)} placeholder="+1 (555) 000-0000" />
    </div>
  )
}

function Step2({ data, onChange }) {
  const toggle = p => onChange('platforms', (data.platforms || []).includes(p)
    ? (data.platforms || []).filter(x => x !== p)
    : [...(data.platforms || []), p])

  return (
    <div className="flex flex-col gap-7" style={{ animation: 'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both' }}>
      {/* Platforms */}
      <div>
        <p className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide mb-3">Plataformas</p>
        <div className="flex flex-wrap gap-2.5">
          {platforms.map((p, i) => {
            const on = (data.platforms || []).includes(p)
            return (
              <button key={p} type="button" onClick={() => toggle(p)}
                className="px-5 py-2.5 rounded-btn text-sm font-semibold border-2 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: on ? '#1A1A1A' : '#fff',
                  color: on ? '#fff' : '#6B6860',
                  borderColor: on ? '#1A1A1A' : '#E8E8E8',
                  animation: `slideInLeft 0.35s cubic-bezier(0.16,1,0.3,1) ${i * 0.08}s both`,
                }}>
                {p}
              </button>
            )
          })}
        </div>
      </div>

      {/* Budget */}
      <div>
        <p className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide mb-3">Presupuesto mensual</p>
        <div className="grid sm:grid-cols-2 gap-2">
          {budgets.map((b, i) => {
            const on = data.budget === b
            return (
              <button key={b} type="button" onClick={() => onChange('budget', b)}
                className="text-left px-4 py-3 rounded-btn text-sm font-medium border transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: on ? '#F0FAF4' : '#fff',
                  borderColor: on ? '#1F8040' : '#E8E8E8',
                  color: on ? '#1F8040' : '#6B6860',
                  fontWeight: on ? 700 : 500,
                  animation: `fadeUp 0.35s cubic-bezier(0.16,1,0.3,1) ${i * 0.06}s both`,
                }}>
                {b}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Step3({ data, onChange }) {
  const [focused, setFocused] = useState(false)
  return (
    <div className="flex flex-col gap-6" style={{ animation: 'fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both' }}>
      <div className="flex flex-col gap-1.5">
        <label className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide">
          Cuéntanos sobre tu proyecto <span className="text-brand-red">*</span>
        </label>
        <textarea value={data.message} onChange={e => onChange('message', e.target.value)}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          placeholder="¿Qué quieres lograr? ¿Qué has probado antes? Cuanta más contexto, mejor podemos ayudarte."
          rows={5} required
          className="w-full px-4 py-3.5 rounded-btn border text-sm text-ink-primary font-medium
                     placeholder:text-ink-subtle resize-none transition-all duration-200 bg-white"
          style={{
            borderColor: focused ? '#1F8040' : '#E8E8E8',
            boxShadow: focused ? '0 0 0 3px rgba(31,128,64,0.10)' : 'none',
            outline: 'none',
          }} />
      </div>
      <div>
        <p className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide mb-3">¿Cómo nos conociste?</p>
        <div className="flex flex-wrap gap-2">
          {['Redes sociales', 'Recomendación', 'Google', 'LinkedIn', 'Otro'].map(s => {
            const on = data.source === s
            return (
              <button key={s} type="button" onClick={() => onChange('source', s)}
                className="px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200"
                style={{
                  background: on ? '#1A1A1A' : '#fff',
                  color: on ? '#fff' : '#6B6860',
                  borderColor: on ? '#1A1A1A' : '#E8E8E8',
                }}>
                {s}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ── Success ─────────────────────────────────────────────── */
function SuccessView() {
  return (
    <div className="relative flex flex-col items-center text-center py-12 gap-5"
      style={{ animation: 'scaleIn 0.5s cubic-bezier(0.16,1,0.3,1) both' }}>
      <Confetti />
      <div className="w-20 h-20 rounded-full bg-brand-green/10 flex items-center justify-center">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
          <circle cx="18" cy="18" r="17" stroke="#1F8040" strokeWidth="2" />
          <path
            d="M11 18.5l5 5 9-10"
            stroke="#1F8040" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            strokeDasharray="40"
            strokeDashoffset="0"
            style={{ animation: 'checkDraw 0.5s ease 0.3s both' }}
          />
        </svg>
      </div>
      <div>
        <h3 className="text-xl font-black text-ink-primary mb-2">Mensaje recibido</h3>
        <p className="text-ink-muted text-sm font-medium max-w-xs leading-relaxed">
          Nuestro equipo te contactará en menos de 24 horas para agendar una primera conversación.
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs font-semibold text-ink-subtle mt-1">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-green"
          style={{ animation: 'pulseDot 2s ease-in-out infinite' }} />
        Revisaremos tu proyecto hoy
      </div>
    </div>
  )
}

/* ── Main ────────────────────────────────────────────────── */
export default function ContactForm() {
  const [ref, v] = useInView(0.1)
  const [step,      setStep]      = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')

  const [form, setForm] = useState({
    name: '', company: '', email: '', phone: '',
    platforms: [], budget: '', goal: '', message: '', source: '',
  })
  const update = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const validate = () => {
    if (step === 0) {
      if (!form.name.trim() || !form.email.trim()) { setError('Nombre y email son obligatorios.'); return false }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError('Email inválido.'); return false }
    }
    if (step === 2 && !form.message.trim()) { setError('Por favor cuéntanos sobre tu proyecto.'); return false }
    setError(''); return true
  }

  const next = () => { if (validate()) setStep(s => Math.min(s + 1, 2)) }
  const prev = () => { setError(''); setStep(s => Math.max(s - 1, 0)) }

  const submit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      await axios.post('/api/contact', form)
      setSubmitted(true)
    } catch {
      setError('Hubo un error al enviar. Intenta de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contacto" className="py-24 lg:py-32 bg-white border-t border-line">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* Left info */}
          <div ref={ref} className={`reveal ${v ? 'visible' : ''}`}>
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2 h-2 rounded-full bg-brand-amber" />
              <span className="text-[11px] font-bold text-ink-subtle tracking-widest uppercase">Contacto</span>
            </div>
            <h2 className="font-extrabold text-ink-primary leading-tight mb-5"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}>
              ¿Listos para<br />escalar juntos?
            </h2>
            <p className="text-ink-muted text-base font-medium leading-relaxed mb-12">
              Cuéntanos tu proyecto y te contactamos en menos de 24 horas.
            </p>

            {[
              { dot: '#1F8040', label: 'Respuesta', value: 'En menos de 24 horas' },
              { dot: '#F0A823', label: 'Plataformas', value: 'Meta · Google Ads · TikTok' },
              { dot: '#D63B2F', label: 'Primera reunión', value: 'Sin costo, sin compromiso' },
            ].map((item, i) => (
              <div key={i}
                className={`reveal ${v ? 'visible' : ''} reveal-delay-${i + 1} flex items-start gap-4 mb-5 last:mb-0`}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: item.dot }} />
                <div>
                  <p className="text-[11px] font-bold text-ink-subtle uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-sm font-semibold text-ink-primary">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form card */}
          <div className="rounded-2xl border border-line bg-bg-card p-7 lg:p-10 shadow-sm">
            {submitted ? (
              <SuccessView />
            ) : (
              <>
                <StepIndicator current={step} />

                {/* Content */}
                <div className="min-h-64">
                  {step === 0 && <Step1 data={form} onChange={update} />}
                  {step === 1 && <Step2 data={form} onChange={update} />}
                  {step === 2 && <Step3 data={form} onChange={update} />}
                </div>

                {error && (
                  <p className="mt-4 text-sm text-brand-red font-semibold" style={{ animation: 'fadeUp 0.3s ease both' }}>
                    {error}
                  </p>
                )}

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-line">
                  <button type="button" onClick={prev}
                    className={`text-sm font-semibold text-ink-muted hover:text-ink-primary transition-colors ${step === 0 ? 'invisible' : ''}`}>
                    ← Atrás
                  </button>

                  {step < 2 ? (
                    <button type="button" onClick={next}
                      className="btn-ripple bg-ink-primary text-white px-8 py-3 rounded-btn text-sm font-bold
                                 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200">
                      Siguiente →
                    </button>
                  ) : (
                    <button type="button" onClick={submit} disabled={loading}
                      className="btn-ripple bg-brand-green text-white px-8 py-3 rounded-btn text-sm font-bold
                                 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200
                                 disabled:opacity-60 disabled:cursor-not-allowed">
                      {loading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                          Enviando...
                        </span>
                      ) : 'Enviar mensaje'}
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseDot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.35;transform:scale(.7)} }
        @keyframes scaleIn { from{opacity:0;transform:scale(.85)} to{opacity:1;transform:scale(1)} }
        @keyframes checkDraw { from{stroke-dashoffset:40} to{stroke-dashoffset:0} }
        @keyframes confettiFall { 0%{transform:translateY(-10px) rotate(0deg) scale(1);opacity:1} 100%{transform:translateY(180px) rotate(480deg) scale(.5);opacity:0} }
        @keyframes slideInLeft { from{opacity:0;transform:translateX(-12px)} to{opacity:1;transform:translateX(0)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>
    </section>
  )
}
