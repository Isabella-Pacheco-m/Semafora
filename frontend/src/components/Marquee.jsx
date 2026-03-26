/* ─────────────────────────────────────────────────────────────
   Marquee — fondo claro, dos filas, texto visible y grande
   ───────────────────────────────────────────────────────────── */

const row1 = [
  { text: 'META ADS',      type: 'platform' },
  { text: '—' },
  { text: 'GOOGLE ADS',    type: 'platform' },
  { text: '—' },
  { text: 'TIKTOK ADS',    type: 'platform' },
  { text: '—' },
  { text: '4.8× ROAS',     type: 'metric' },
  { text: '—' },
  { text: '3.2% CTR',      type: 'metric' },
  { text: '—' },
  { text: 'DATA-DRIVEN',   type: 'label' },
  { text: '—' },
  { text: 'PERFORMANCE',   type: 'label' },
  { text: '—' },
]

const row2 = [
  { text: 'CONVERSIONES',  type: 'platform' },
  { text: '—' },
  { text: 'LOOKER STUDIO', type: 'label' },
  { text: '—' },
  { text: 'A/B TESTING',   type: 'label' },
  { text: '—' },
  { text: 'REMARKETING',   type: 'metric' },
  { text: '—' },
  { text: 'HUBSPOT CRM',   type: 'label' },
  { text: '—' },
  { text: 'PIXEL / TAGS',  type: 'label' },
  { text: '—' },
  { text: 'OPTIMIZACIÓN',  type: 'platform' },
  { text: '—' },
]

function Strip({ items, reverse = false }) {
  const doubled = [...items, ...items, ...items, ...items]
  return (
    <div
      className="overflow-hidden py-4"
      style={{
        maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
      }}
    >
      <div className={`flex items-center whitespace-nowrap ${reverse ? 'marquee-track-rev' : 'marquee-track'}`}>
        {doubled.map((item, i) => (
          <span
            key={i}
            className="px-4 text-xs font-black uppercase tracking-[0.18em] select-none"
            style={{
              color: item.type === 'platform'
                ? '#1F8040'
                : item.type === 'metric'
                ? '#F0A823'
                : item.text === '—'
                ? '#D0D0D0'
                : '#B0B0B0',
              fontSize: '0.72rem',
            }}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  return (
    <div
      className="border-y"
      style={{
        background: '#F8F8F8',
        borderColor: '#EBEBEB',
      }}
    >
      <Strip items={row1} />
      <div style={{ height: '1px', background: '#EBEBEB' }} />
      <Strip items={row2} reverse />
    </div>
  )
}
