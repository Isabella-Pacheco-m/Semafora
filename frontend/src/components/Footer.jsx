const navLinks = [
  { label: 'Servicios',   href: '#diferenciadores' },
  { label: 'El método',   href: '#semaforo' },
  { label: 'Planes',      href: '#planes' },
  { label: 'Contacto',    href: '#contacto' },
]

export default function Footer() {
  const scrollTo = (href) =>
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer style={{ background: '#0D0D0C' }}>

      {/* CTA band */}
      <div className="border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 lg:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p
              className="font-extrabold text-white leading-tight mb-2"
              style={{ fontSize: 'clamp(1.4rem, 2.5vw, 2rem)' }}
            >
              ¿Listo para escalar?
            </p>
            <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.55)' }}>
              La primera conversación es gratis. Sin compromisos, sin letra chica.
            </p>
          </div>
          <button
            onClick={() => scrollTo('#contacto')}
            className="flex-shrink-0 bg-brand-green text-white px-8 py-4 rounded-btn text-sm font-bold
                       hover:opacity-90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
          >
            Hablar con el equipo →
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10 lg:gap-16">

          {/* Brand */}
          <div>
            <img
              src="/semafora-logo.png"
              alt="Semafora"
              className="w-auto mb-5"
              style={{ height: '2.75rem', filter: 'brightness(0) invert(1)' }}
            />
            <p className="text-sm leading-relaxed mb-8 max-w-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.58)' }}>
              Agencia especializada en paid media y desempeño digital. Escalamos marcas en
              Meta, Google Ads y TikTok con estrategia data-driven y resultados medibles.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 p-1.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.07)' }}>
                <span className="w-2.5 h-2.5 rounded-full bg-brand-red" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-amber" />
                <span className="w-2.5 h-2.5 rounded-full bg-brand-green" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em]"
                style={{ color: 'rgba(255,255,255,0.35)' }}>
                Dirigimos tu camino
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-5"
              style={{ color: 'rgba(255,255,255,0.4)' }}>
              Navegación
            </p>
            <ul className="flex flex-col gap-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm font-medium transition-colors duration-200"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] mb-5"
              style={{ color: 'rgba(255,255,255,0.4)' }}>
              Contacto
            </p>
            <div className="flex flex-col gap-4">
              {[
                { label: 'Email',       value: 'hola@semafora.co' },
                { label: 'Plataformas', value: 'Meta · Google · TikTok' },
                { label: 'Respuesta',   value: 'En menos de 24 h' },
              ].map(item => (
                <div key={item.label}>
                  <p className="text-[10px] font-bold uppercase tracking-wide mb-0.5"
                    style={{ color: 'rgba(255,255,255,0.4)' }}>
                    {item.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.65)' }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.38)' }}>
            © {new Date().getFullYear()} Semafora. Todos los derechos reservados.
          </p>
          <div className="flex gap-5">
            {['Política de privacidad', 'Términos de uso'].map(l => (
              <a key={l} href="#"
                className="text-xs font-medium transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.38)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.38)')}>
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
