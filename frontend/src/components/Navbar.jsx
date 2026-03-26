import { useEffect, useState } from 'react'

const links = [
  { label: 'Servicios', href: '#diferenciadores' },
  { label: 'Planes',    href: '#planes' },
  { label: 'Contacto',  href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active,   setActive]   = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    /* Outer wrapper — centers the pill */
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">

      {/* ── Desktop pill ──────────────────────────────────── */}
      <div
        className="hidden md:flex items-center gap-1 pointer-events-auto transition-all duration-350"
        style={{
          background: scrolled ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.90)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(232,232,232,0.8)',
          borderRadius: '9999px',
          padding: '6px 8px 6px 14px',
          boxShadow: scrolled
            ? '0 4px 24px rgba(0,0,0,0.09), 0 1px 4px rgba(0,0,0,0.05)'
            : '0 2px 12px rgba(0,0,0,0.06)',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); scrollTo('#hero') }}
          className="flex-shrink-0 mr-2"
        >
          <img src="/semafora-logo.png" alt="Semafora" className="h-10 w-auto" />
        </a>

        {/* Divider */}
        <div className="w-px h-4 bg-line mx-1 flex-shrink-0" />

        {/* Nav links */}
        {links.map(link => (
          <button
            key={link.href}
            onClick={() => { setActive(link.href); scrollTo(link.href) }}
            className={`
              px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200
              ${active === link.href
                ? 'bg-ink-primary text-white'
                : 'text-ink-muted hover:text-ink-primary hover:bg-black/5'}
            `}
          >
            {link.label}
          </button>
        ))}

        {/* Divider */}
        <div className="w-px h-4 bg-line mx-1 flex-shrink-0" />

        {/* CTA */}
        <button
          onClick={() => scrollTo('#contacto')}
          className="btn-ripple bg-brand-green text-white px-5 py-2 rounded-full text-sm font-bold
                     hover:bg-opacity-90 hover:shadow-md hover:-translate-y-px transition-all duration-200"
        >
          Empieza ahora
        </button>
      </div>

      {/* ── Mobile pill ───────────────────────────────────── */}
      <div
        className="flex md:hidden items-center justify-between w-full max-w-sm pointer-events-auto"
        style={{
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(232,232,232,0.8)',
          borderRadius: '9999px',
          padding: '8px 10px 8px 14px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
        }}
      >
        <a
          href="#hero"
          onClick={e => { e.preventDefault(); scrollTo('#hero') }}
        >
          <img src="/semafora-logo.png" alt="Semafora" className="h-9 w-auto" />
        </a>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-8 h-8 flex flex-col items-center justify-center gap-1.5 rounded-full hover:bg-black/5 transition-colors"
          aria-label="Menú"
        >
          <span className={`block w-4 h-0.5 bg-ink-primary transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-4 h-0.5 bg-ink-primary transition-all duration-200 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-4 h-0.5 bg-ink-primary transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* ── Mobile dropdown ───────────────────────────────── */}
      {menuOpen && (
        <div
          className="absolute top-[72px] left-4 right-4 md:hidden pointer-events-auto rounded-2xl border border-line shadow-lg overflow-hidden"
          style={{ background: 'rgba(255,255,255,0.98)', backdropFilter: 'blur(20px)' }}
        >
          <div className="flex flex-col p-3 gap-1">
            {links.map(link => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left px-4 py-3 rounded-xl text-sm font-semibold text-ink-muted hover:text-ink-primary hover:bg-black/4 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo('#contacto')}
              className="mt-1 bg-brand-green text-white px-4 py-3 rounded-xl text-sm font-bold"
            >
              Empieza ahora
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
